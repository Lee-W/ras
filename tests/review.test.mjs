import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { recordReview, status } from '../scripts/review.mjs';
import { renderHash, contentHash } from '../scripts/hash.mjs';

async function fixture(t) {
  const root = await mkdtemp(path.join(os.tmpdir(), 'ras-review-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await writeFile(path.join(root, 'slides.md'), '# Original review exercise\n');
  await mkdir(path.join(root, '.ras'));
  const current = await status(root);
  await writeFile(path.join(root, '.ras/check.json'), JSON.stringify({ sourceHash: current.sourceHash, slides: 2, passed: true }));
  const candidate = kind => ({ kind, sourceHash: current.sourceHash, contextHash: current.contextHash, verdict: 'passed', reviewer: 'Test fixture', pages: [1, 2], observations: 'Original fixture observations for both pages.' });
  return { root, candidate };
}

test('review status separates machine checks from recorded visual, factual, and audience reviews', async t => {
  const { root, candidate } = await fixture(t);
  assert.equal((await status(root)).visualReview, 'pending');
  assert.equal((await status(root)).audienceReview, 'pending');
  assert.equal((await status(root)).ready, false);
  const visual = await recordReview(root, candidate('visual'));
  assert.equal(visual.visualReview, 'passed');
  assert.equal(visual.factualReview, 'pending');
  assert.equal(visual.ready, false);
  const factual = await recordReview(root, candidate('factual'));
  assert.equal(factual.factualReview, 'passed');
  assert.equal(factual.audienceReview, 'pending');
  assert.equal(factual.ready, false, 'visual and factual passes are not enough without an audience review');
  const audience = await recordReview(root, candidate('audience'));
  assert.equal(audience.audienceReview, 'passed');
  assert.equal(audience.ready, true);
  assert.equal((await recordReview(root, { ...candidate('audience'), verdict: 'needs_changes', pages: [1] })).ready, false);
  assert.equal((await status(root)).audienceReview, 'needs_changes');
  await recordReview(root, candidate('audience'));
  assert.equal((await recordReview(root, { ...candidate('factual'), verdict: 'needs_changes', pages: [2] })).ready, false);
  assert.equal((await status(root)).factualReview, 'needs_changes');
  const cli = JSON.parse(execFileSync(process.execPath, [new URL('../scripts/review.mjs', import.meta.url).pathname, 'status'], { cwd: root, encoding: 'utf8' }));
  assert.equal(cli.factualReview, 'needs_changes');
});

test('brief, outline, and source ledger edits and deletions invalidate review but preserve machine evidence', async t => {
  for (const file of ['brief.md', 'outline.md', 'sources.md']) await t.test(file, async t => {
    const { root, candidate } = await fixture(t);
    for (const kind of ['visual', 'factual', 'audience']) await recordReview(root, candidate(kind));
    await writeFile(path.join(root, file), '# New review context\n');
    let current = await status(root);
    assert.equal(current.machine, 'passed');
    assert.equal(current.visualReview, 'stale');
    assert.equal(current.factualReview, 'stale');
    assert.equal(current.audienceReview, 'stale');
    await assert.rejects(recordReview(root, candidate('factual')), /changed since review/);
    for (const kind of ['visual', 'factual', 'audience']) await recordReview(root, { ...candidate(kind), contextHash: current.contextHash });
    await rm(path.join(root, file));
    current = await status(root);
    assert.equal(current.factualReview, 'stale');
    assert.equal(current.visualReview, 'stale');
    assert.equal(current.audienceReview, 'stale');
    assert.equal(current.machine, 'passed');
  });
});

test('slide edits stale all evidence and review records survive rebuild-style check replacement', async t => {
  const { root, candidate } = await fixture(t);
  await recordReview(root, candidate('visual'));
  await recordReview(root, candidate('audience'));
  const before = await readFile(path.join(root, '.ras/reviews.json'), 'utf8');
  await rm(path.join(root, '.ras/check.json'));
  assert.equal((await status(root)).visualReview, 'passed');
  assert.equal((await status(root)).audienceReview, 'passed');
  assert.equal((await status(root)).machine, 'pending');
  await writeFile(path.join(root, 'slides.md'), '# Revised story\n');
  await writeFile(path.join(root, '.ras/check.json'), JSON.stringify({ sourceHash: candidate('visual').sourceHash, slides: 2, passed: true }));
  const current = await status(root);
  assert.equal(current.machine, 'stale');
  assert.equal(current.visualReview, 'stale');
  assert.equal(current.audienceReview, 'stale', 'a render hash change stales the audience review');
  assert.equal(await readFile(path.join(root, '.ras/reviews.json'), 'utf8'), before);
  await assert.rejects(recordReview(root, candidate('visual')), /Source changed/);
  await assert.rejects(recordReview(root, candidate('audience')), /Source changed/);
});

test('recording rejects incomplete coverage, missing observations, and malformed state', async t => {
  const { root, candidate } = await fixture(t);
  for (const pages of [[1], [1, 1], [1, 3], [0, 1], []]) {
    await assert.rejects(recordReview(root, { ...candidate('visual'), pages }));
  }
  await assert.rejects(recordReview(root, { ...candidate('visual'), observations: '' }), /observations/);
  await assert.rejects(recordReview(root, candidate('content')), /visual, factual, or audience/);
  await writeFile(path.join(root, '.ras/reviews.json'), '{');
  assert.equal((await status(root)).visualReview, 'invalid');
  await assert.rejects(recordReview(root, candidate('visual')), SyntaxError);
  assert.equal(await readFile(path.join(root, '.ras/reviews.json'), 'utf8'), '{');
  await writeFile(path.join(root, '.ras/reviews.json'), 'null');
  assert.equal((await status(root)).visualReview, 'invalid');
  await assert.rejects(recordReview(root, candidate('visual')), /Invalid project state/);
  assert.equal(await readFile(path.join(root, '.ras/reviews.json'), 'utf8'), 'null');
  await writeFile(path.join(root, '.ras/check.json'), '{}');
  assert.equal((await status(root)).machine, 'invalid');
});

test('reviews survive tooling changes but not content changes', async t => {
  const { root, candidate } = await fixture(t);
  await recordReview(root, candidate('visual'));
  await mkdir(path.join(root, 'scripts'));
  await writeFile(path.join(root, 'scripts/deck.mjs'), '// upgraded kit\n');
  await writeFile(path.join(root, 'package.json'), '{"version":"9.9.9"}');
  assert.equal((await status(root)).visualReview, 'passed', 'tooling edits do not stale a review');
  await writeFile(path.join(root, 'slides.md'), '# Edited\n');
  assert.equal((await status(root)).visualReview, 'stale');
});

test('proposal drafts under proposals/ leave hashes, reviews, and the machine check current', async t => {
  const { root, candidate } = await fixture(t);
  await recordReview(root, candidate('visual'));
  await recordReview(root, candidate('factual'));
  await recordReview(root, candidate('audience'));
  const before = await status(root);
  const hashes = [await renderHash(root), await contentHash(root)];
  await mkdir(path.join(root, 'proposals'));
  const proposal = path.join(root, 'proposals/example-conf-2027.md');
  await writeFile(proposal, '# CFP: Example Conference 2027\n\n- Deadline: 2027-03-31\n- Status: draft\n- Submitted: not yet\n\n## Title\n\nOriginal fixture answer.\n');
  for (const step of ['created', 'edited']) {
    const current = await status(root);
    assert.equal(current.sourceHash, before.sourceHash, `${step}: source hash`);
    assert.equal(current.contextHash, before.contextHash, `${step}: context hash`);
    assert.equal(current.machine, 'passed', `${step}: machine check`);
    assert.equal(current.visualReview, 'passed', `${step}: visual review`);
    assert.equal(current.factualReview, 'passed', `${step}: factual review`);
    assert.equal(current.audienceReview, 'passed', `${step}: audience review`);
    assert.equal(current.ready, true, `${step}: ready`);
    assert.deepEqual([await renderHash(root), await contentHash(root)], hashes, `${step}: render and content hashes`);
    await writeFile(proposal, '# CFP: Example Conference 2027\n\n- Deadline: 2027-03-31\n- Status: submitted\n- Submitted: 2027-03-30\n\n## Title\n\nRevised fixture answer.\n');
  }
  await writeFile(path.join(root, 'brief.md'), '# Changed brief\n');
  assert.equal((await status(root)).visualReview, 'stale', 'a brief edit in the same fixture still stales the review');
});

test('status accepts a precomputed hash and explains an invalid machine report', async t => {
  const { root } = await fixture(t);
  const fake = 'a'.repeat(64);
  assert.equal((await status(root, fake)).sourceHash, fake);
  await writeFile(path.join(root, '.ras/check.json'), '{}');
  const invalid = await status(root);
  assert.equal(invalid.machine, 'invalid');
  assert.match(invalid.machineError, /Invalid machine report/);
});
