import test from 'node:test';
import assert from 'node:assert/strict';
import { missingOutlineTitles, normalizeTitle, outlineTitles, slideTitles } from '../scripts/outline.mjs';

const slides = body => `---\nmarp: true\ntheme: ras\n---\n\n${body}\n`;
const outline = pages => `# Outline: Talk\n\n## Commitments\n\nnone\n\n## open. Open (1:00, cum. 1:00)\n\n- purpose: Open.\n- pages:\n${pages}\n\n## Cuts if long\n\n- "Never a page" saves 0:30.\n`;

test('an outline title that matches a slide title gives no warning', () => {
  const missing = missingOutlineTitles(outline('  - "Plan the talk." (title)\n  - "Second page" ×2 (statement)'), slides('# Plan the talk\n\n---\n\n# **Second** page'));
  assert.deepEqual(missing, []);
});

test('an outline title that no slide carries is reported, and cut-list quotes are not pages', () => {
  const missing = missingOutlineTitles(outline('  - "Plan the talk"\n  - "A page nobody wrote"'), slides('# Plan the talk'));
  assert.deepEqual(missing, ['A page nobody wrote']);
});

test('<br> in a slide title matches " / " in the outline; emphasis, code and a trailing period are ignored', () => {
  const missing = missingOutlineTitles(
    outline('  - "An orchestrator runs the night / You decide what gets posted" (statement)\n  - "Use the `retries` setting."'),
    slides('# An orchestrator runs the night<br>**You decide** what gets posted\n\n---\n\n# Use the retries setting'));
  assert.deepEqual(missing, []);
  assert.equal(normalizeTitle('A<br/>B  C.'), 'A / B C');
});

test('an untitled page keeps its hidden H1, headings in code fences and comments do not count, and unquoted entries are skipped', () => {
  const source = slides('# Hidden but present\n\n```md\n# Not a slide title\n```\n\n<!-- # Also not -->');
  assert.deepEqual(slideTitles(source), ['Hidden but present']);
  assert.deepEqual(outlineTitles(outline('  - (the connection page; no title)\n  - "Hidden but present"')), ['Hidden but present']);
  assert.deepEqual(missingOutlineTitles(outline('  - "Hidden but present"'), source), []);
});

test('an old-format outline with one entry per page and no sections does not crash', () => {
  const old = '# Outline\n\n1. Title page: "Plan the talk"\n2. "Second page" (statement)\n- "Loose quoted line"\n';
  assert.deepEqual(outlineTitles(old), []);
  assert.deepEqual(missingOutlineTitles(old, slides('# Plan the talk')), []);
  assert.deepEqual(missingOutlineTitles('', ''), []);
});
