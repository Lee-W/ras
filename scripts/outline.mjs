// Compare the page titles planned in outline.md with the H1 titles in slides.md.
// A mismatch is only a warning: the outline is a plan, and titles may be reworded
// on purpose, but a silent drift makes the outline stop describing the deck.

// Make an outline title and a slide title comparable: the slide source breaks a
// line with <br> where the outline writes " / ", and carries emphasis and code marks.
export function normalizeTitle(title) {
  return title
    .replace(/<br\s*\/?>/gi, ' / ')
    .replace(/\*\*|__|\*|`/g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*\/\s*/g, ' / ')
    .trim()
    .replace(/[.。]+$/, '')
    .trim();
}

// H1 lines of slides.md outside the front matter, fenced code, and HTML comments.
// A hidden title is still an H1 line, so it counts.
export function slideTitles(markdown) {
  const titles = [];
  let text = markdown.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').replace(/<!--[\s\S]*?-->/g, '');
  let fence = null;
  for (const line of text.split(/\r?\n/)) {
    const marker = line.match(/^\s{0,3}(`{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence = marker[1][0].repeat(marker[1].length);
      else if (marker[1][0] === fence[0] && marker[1].length >= fence.length) fence = null;
      continue;
    }
    if (fence) continue;
    const heading = line.match(/^#\s+(.+?)\s*#*\s*$/);
    if (heading) titles.push(heading[1]);
  }
  return titles;
}

// Quoted page titles listed under each section's `pages:`. An outline in the old
// format (one entry per page, no sections) has no `pages:` block and yields none.
export function outlineTitles(markdown) {
  const titles = [];
  let inPages = false;
  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*-\s+pages:\s*$/.test(line)) { inPages = true; continue; }
    if (!inPages) continue;
    if (line.trim() && !/^\s{2,}/.test(line)) { inPages = false; continue; }
    const entry = line.match(/^\s+-\s+"(.+?)"(?:\s*×\d+)?(?:\s*\(.*\))?\s*$/);
    if (entry) titles.push(entry[1]);
  }
  return titles;
}

export function missingOutlineTitles(outlineMarkdown, slidesMarkdown) {
  const have = new Set(slideTitles(slidesMarkdown).map(normalizeTitle));
  return [...new Set(outlineTitles(outlineMarkdown))].filter(title => !have.has(normalizeTitle(title)));
}
