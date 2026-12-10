#!/usr/bin/env node
import { cp, mkdir, readFile, writeFile, stat, realpath, rm } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { existsSync, createReadStream } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createServer } from 'node:http';
import puppeteer from 'puppeteer';
const require = createRequire(import.meta.url);
import { PDFDocument } from 'pdf-lib';
import { browserPath, marp, render, compileDiagrams } from './project.mjs';
import { renderHash, contentHash, toolingHash } from './hash.mjs';
import { readConfig } from './config.mjs';
import { prepareFonts } from './fonts.mjs';
import { runMain } from './cli.mjs';
import { probeSlide } from './probe.mjs';
import { field, kinds, reviewState } from './review.mjs';
import { missingOutlineTitles } from './outline.mjs';

export async function build(root = process.cwd()) {
  root = path.resolve(root);
  const dist = path.join(root, 'dist');
  // Output is disposable: removed source assets must not survive a fresh build.
  await rm(dist, { recursive: true, force: true });
  await rm(path.join(root, '.ras', 'check.json'), { force: true });
  await mkdir(dist, { recursive: true });
  await mkdir(path.join(root, '.ras'), { recursive: true });
  // Keep the legacy root notices when building an older generated project.
  for (const notice of ['licenses', 'RAS-LICENSE', 'RAS-NOTICE.md']) {
    if (existsSync(path.join(root, notice))) await cp(path.join(root, notice), path.join(dist, notice), { recursive: true });
  }
  const original = await readFile(path.join(root, 'slides.md'), 'utf8');
  const themeSource = await readFile(path.join(root, 'theme.css'), 'utf8');
  const sourceHash = await renderHash(root);
  const content = await contentHash(root);
  const tooling = await toolingHash(root);
  if (existsSync(path.join(root, 'assets'))) await cp(path.join(root, 'assets'), path.join(dist, 'assets'), { recursive: true });
  const kitCss = await readFile(new URL('./kit.css', import.meta.url), 'utf8');
  const theme = themeSource + '\n' + kitCss + '\n' + await prepareFonts(dist);
  const source = await compileDiagrams(original, root, dist);
  const result = render(source, theme);
  if (!result.count) throw new Error('The source contains no slides');
  await writeFile(path.join(dist, 'slides.md'), source);
  await writeFile(path.join(dist, 'theme.css'), theme);
  await marp(['slides.md', '--no-config', '--html', '--theme-set', 'theme.css', '--output', 'index.html'], dist);
  const notes = result.comments.map((comments, index) => `Slide ${index + 1}\n${comments.join('\n\n')}`).join('\n\n---\n\n');
  await writeFile(path.join(dist, 'notes.txt'), notes + '\n');
  // sourceHash is the render hash, the key reviews and machine checks compare against.
  const manifest = { sourceHash, contentHash: content, toolingHash: tooling, slides: result.count, builtAt: new Date().toISOString() };
  await writeFile(path.join(dist, 'build.json'), JSON.stringify(manifest, null, 2) + '\n');
  console.log(`Built ${result.count} slides → dist/index.html`);
  return { ...manifest, root, dist, source, theme, result };
}

export async function check(root = process.cwd(), { tolerateFailure = false } = {}) {
  const built = await build(root);
  const config = await readConfig(built.root);
  const previews = path.join(built.root, '.ras', 'previews');
  await rm(previews, { recursive: true, force: true });
  await mkdir(previews, { recursive: true });
  const report = { sourceHash: built.sourceHash, contentHash: built.contentHash, toolingHash: built.toolingHash, slides: built.slides, checkedAt: new Date().toISOString(), passed: false, problems: [], pages: [] };
  const browser = await puppeteer.launch({ executablePath: await browserPath(), headless: true });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
    await page.setRequestInterception(true);
    const requests = new Set();
    page.on('request', request => {
      const url = request.url();
      if (/^https?:/i.test(url)) { requests.add(url); void request.abort(); }
      else void request.continue();
    });
    page.on('pageerror', error => report.problems.push(`Browser error: ${error.message}`));
    page.on('requestfailed', request => {
      if (!/^https?:/i.test(request.url())) report.problems.push(`Resource failed: ${request.url()}`);
    });
    // Inspect the real output as well as the unscaled page probes below.
    await page.goto(pathToFileURL(path.join(built.dist, 'index.html')).href, { waitUntil: 'networkidle0' });
    const htmlCount = await page.$$eval('svg[data-marpit-svg] section', sections => sections.length);
    if (htmlCount !== built.slides) report.problems.push(`HTML has ${htmlCount} slides; source has ${built.slides}`);
    for (let index = 0; index < built.slides; index++) {
      const html = `<!doctype html><html><head><meta charset="utf-8"><base href="${pathToFileURL(built.dist + path.sep).href}"><style>${built.result.css}\nhtml,body{margin:0;padding:0;background:#111}section{margin:0!important}</style></head><body><div class="marpit">${built.result.html[index]}</div></body></html>`;
      const probeFile = path.join(built.root, '.ras', 'probe.html');
      await writeFile(probeFile, html);
      await page.goto(pathToFileURL(probeFile).href, { waitUntil: 'load' });
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].map(image => image.decode().catch(() => {})));
      });
      const findings = await page.evaluate(probeSlide, config);
      const section = await page.$('section');
      const filename = `slide-${String(index + 1).padStart(3, '0')}.png`;
      await section.screenshot({ path: path.join(previews, filename) });
      report.pages.push({ page: index + 1, ...findings, preview: `.ras/previews/${filename}` });
    }
    for (const url of requests) report.problems.push(`Remote presentation resource: ${url}`);
  } finally { await browser.close(); }
  if (await renderHash(built.root) !== built.sourceHash) report.problems.push('Source changed during verification; run check again');
  report.passed = !report.problems.length && report.pages.every(page => !page.problems.length);
  const reviews = await reviewState(built.root, built.sourceHash);
  Object.assign(report, { contextHash: reviews.contextHash, ...Object.fromEntries(kinds.map(kind => [field(kind), reviews[field(kind)]])) });
  await writeFile(path.join(built.root, '.ras', 'check.json'), JSON.stringify(report, null, 2) + '\n');
  // Outline titles that no slide carries are a warning only; check still passes.
  if (existsSync(path.join(built.root, 'outline.md'))) {
    for (const title of missingOutlineTitles(await readFile(path.join(built.root, 'outline.md'), 'utf8'), await readFile(path.join(built.root, 'slides.md'), 'utf8'))) {
      console.warn(`Warning: outline.md page "${title}" matches no slide title in slides.md`);
    }
  }
  for (const problem of report.problems) console.error(problem);
  for (const page of report.pages) for (const problem of page.problems) console.error(`Slide ${page.page}: ${problem}`);
  if (!report.passed && !tolerateFailure) throw new Error('Verification failed. See .ras/check.json');
  if (report.passed) console.log(`Checked ${report.slides} slides. Visual, factual, and audience review remain separate.`);
  return { built, report };
}

export async function exportDeck(root = process.cwd()) {
  // allowExportOnCheckFailure keeps the failed report and the non-zero exit code; it only lets the PDF be produced.
  const allowFailure = (await readConfig(path.resolve(root))).allowExportOnCheckFailure;
  const { built, report } = await check(root, { tolerateFailure: allowFailure });
  await marp(['slides.md', '--no-config', '--html', '--theme-set', 'theme.css', '--allow-local-files', '--browser-path', await browserPath(), '--pdf', '--output', 'slides.pdf'], built.dist);
  const pdf = await PDFDocument.load(await readFile(path.join(built.dist, 'slides.pdf')));
  const pages = pdf.getPageCount();
  if (pages !== built.slides) throw new Error(`PDF has ${pages} pages; expected ${built.slides}`);
  if (await renderHash(built.root) !== built.sourceHash) throw new Error('Source changed during export; export again');
  await writeFile(path.join(built.dist, 'verification.json'), JSON.stringify({ ...report, ...await reviewState(built.root, built.sourceHash), pdfPages: pages }, null, 2) + '\n');
  console.log(`Exported ${pages} PDF pages → dist/slides.pdf`);
  if (!report.passed) {
    const count = report.problems.length + report.pages.reduce((sum, page) => sum + page.problems.length, 0);
    console.warn(`WARNING: exported despite ${count} failed check problem(s) (allowExportOnCheckFailure is true). The PDF is not verified; see .ras/check.json. Exiting with code 1.`);
    process.exitCode = 1;
  }
}

export async function preview(root = process.cwd(), port = 4173) {
  root = path.resolve(root);
  const dist = path.join(root, 'dist');
  let current = false;
  try {
    const manifest = JSON.parse(await readFile(path.join(dist, 'build.json'), 'utf8'));
    current = manifest?.sourceHash === await renderHash(root)
      && manifest?.toolingHash === await toolingHash(root)
      && (await stat(path.join(dist, 'index.html'))).isFile();
  } catch (error) {
    if (error.code !== 'ENOENT' && !(error instanceof SyntaxError)) throw error;
  }
  // Reusing a current export preserves its PDF and verification evidence.
  if (!current) await build(root);
  const base = await realpath(dist);
  const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.pdf': 'application/pdf', '.md': 'text/plain; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.json': 'application/json' };
  const server = createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
      const file = await realpath(path.join(base, pathname === '/' ? 'index.html' : pathname));
      if (!file.startsWith(base + path.sep) || !(await stat(file)).isFile()) throw new Error('Not found');
      response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      createReadStream(file).pipe(response);
    } catch { response.writeHead(404); response.end('Not found'); }
  });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(port, '127.0.0.1', resolve); });
  console.log(`Preview: http://127.0.0.1:${server.address().port} — rebuild after edits; Ctrl+C stops.`);
  return server;
}

// Launch the browser and resolve the toolchain once, listing every failure.
export async function doctor(root = process.cwd(), log = console.log) {
  const failures = [];
  log(`Node ${process.version}\nProject: ${root}`);
  const attempt = async (name, work) => {
    try { log(`${name}: ${await work()}`); }
    catch (error) { failures.push(`${name}: ${error.message}`); log(`${name}: FAILED - ${error.message}`); }
  };
  await attempt('Browser', async () => {
    const executablePath = await browserPath();
    const browser = await puppeteer.launch({ executablePath, headless: true });
    try { return `${executablePath} (${await browser.version()})`; } finally { await browser.close(); }
  });
  await attempt('Marp CLI', async () => require.resolve('@marp-team/marp-cli/marp-cli.js'));
  await attempt('Fonts', async () => {
    const packages = ['@fontsource-variable/noto-sans-tc', '@fontsource/roboto', '@fontsource/roboto-condensed', '@fontsource/roboto-mono'];
    return packages.map(name => { require.resolve(`${name}/package.json`); return name; }).join(', ');
  });
  await attempt('Config', async () => { await readConfig(root); return 'valid'; });
  if (failures.length) throw new Error(`Doctor found ${failures.length} problem(s):\n  ${failures.join('\n  ')}`);
  log('Doctor: all checks passed.');
}

await runMain(import.meta.url, args => args[0] ?? 'deck', async ([mode]) => {
  if (mode === 'build') await build();
  else if (mode === 'check') await check();
  else if (mode === 'export') await exportDeck();
  else if (mode === 'preview') await preview(process.cwd(), Number(process.env.PORT || 4173));
  else if (mode === 'doctor') await doctor();
  else throw new Error('Usage: node scripts/deck.mjs build|check|export|preview|doctor');
});
