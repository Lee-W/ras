# Wei's presentation profile

Use this optional profile when Wei asks for his presentation style. These are
observed patterns, with authoring suggestions derived from them. The current
brief, audience, venue, and Wei's explicit choices take precedence.

## Reading basis and priority

Reviewed on 2026-10-05: the [SpeakerDeck collection](https://speakerdeck.com/leew)
contained 37 decks. Excluding the first three in its newest-first listing left
34 decks, 3,175 PDF pages, with upload dates from 2016 through 2025. The exclusions
were *Orchestration Still Matters: Apache Airflow in the Age of AI*,
*Asset Partitions: Matching Workflow to the Right Data*, and
*Your Al Is Only As Good As Your Data Pipeline*. They did not inform this profile.

The reading covered extracted text and a visual overview of every included PDF
page, with selected recent sequences enlarged. Image-only pages were included in
the visual reading. This is evidence about slides and their ordering; delivery,
animation, audience response, and actual talk duration were not reviewed.

Give recent examples greater influence using these relative editorial weights:

| Upload year | Weight |
| --- | ---: |
| 2025 | 1.00 |
| 2024 | 0.75 |
| 2023 | 0.50 |
| 2020 | 0.25 |
| 2019 | 0.20 |
| 2018 | 0.15 |
| 2017 | 0.10 |
| 2016 | 0.05 |

These weights express synthesis priority, not a statistical score or a measured
frequency. Upload dates need not equal presentation dates. Read repeated editions
individually, but treat them as one talk family when judging a recurring pattern.
The many *Python Table Manners* editions and the 293-page Flask course should not
outvote newer work through their page counts. Within the recent examples, choose
the talk closest to the new audience and purpose.

The complete inventory, per-deck observations, and reviewed PDF SHA-256 hashes
are retained in the [style study](wei-style-study.md). Conversions of Wei's
older decks follow [Legacy deck format](#legacy-deck-format).

## Narrative and pacing

- Write a sequence for a live speaker: a question, an example, an observation,
  a complication, and a payoff. Keep one conceptual beat per page. A beat can
  be one sentence, a single word, an image, a code focus, or a deliberate pause.
- Preserve successive reveals. Reusing the same title, code, diagram, or image
  while adding one detail or moving a highlight is a central pattern. Do not
  collapse these pages into a summary list or delete them as duplicates.
- Let the audience encounter the problem before supplying the whole solution.
  Openings often use a misconception, a provocative title, a familiar annoyance,
  or a question that anticipates the audience's objection. A provocative title
  must still state what the page shows: the 2026-11-16 feedback (recorded in
  that Tokyo Python deck's project memory) and the 2026-11-30 feedback below
  both rejected slogan titles.
- Keep a concrete problem running through the explanation. A small example can
  establish the mechanism; return to the actual project, pull request, or user
  interface to show why it matters. A failed attempt or a new limitation can
  motivate the next technique.
- Use short chapter dividers and reaction pages to change pace. Reserve a
  separate page for a reversal, a callback, or a line that needs time to land.
- Page count is a poor time budget. Many long decks contain rapid annotation
  changes and very short statements; some also include appendices and event
  promotions. Estimate time by explanation, demonstration, pauses, and rehearsal.

## Technical explanation

- Start with the smallest example that exposes the mechanism. Map code to its
  result or diagram, one relationship at a time. Keep their positions stable
  while changing the focus.
- Reveal code in explainable steps. Crop or enlarge the relevant section, mark
  the active line or node, and dim surrounding material when that helps. A full
  screenshot can establish context before a close view explains the detail.
- Use boxes, arrows, underlines, and local labels as attention cues. Matching
  marks can connect code and diagram. Red/orange boxes often mean “look here”;
  colour alone does not always mean an error or a warning.
- Make diagrams describe the actual relationship being discussed: a workflow,
  sequence, syntax tree, dependency, or before/after change. Choose an appropriate
  diagram tool for the new deck; the historical slides do not require Mermaid
  or ASCII as a particular implementation.
- Explain what something is, how the small example works, why the real project
  needs it, and where it stops helping. This can unfold across a sequence rather
  than fitting a fixed four-part slide template. Introduce unfamiliar names
  when needed; an intuitive example may precede the formal definition.
- Let screenshots and actual project artefacts substantiate the story. Keep
  technical sources and versions current when authoring a new talk; historical
  code, benchmarks, and product screenshots are not current technical guidance.

## Voice, humour, and emotional range

- Keep slide prose short, direct, and conversational. Questions, first/second
  person, brief asides, and a staged “but…” are recurring devices. Avoid expanding
  each visible line into a paragraph of everything the speaker will say.
- Humour is a frequent narrative device in recent public talks. Anime/manga
  panels, film memes, emoji, and reaction images can voice an objection, create
  a pause, carry a reversal, or recall an earlier joke. Choose the image for that
  job and for what this audience will understand.
- A running reference or metaphor can connect a whole talk. Use coherent
  callbacks when the material supports them; do not require a meme on every
  page or impose an arbitrary low humour quota.
- Self-deprecating framing often makes unfamiliar technical or community work
  approachable. Keep the explanation substantive and preserve its limitations.
  Do not invent personal failures, anecdotes, quotations, or audience reactions.
- Images can also carry sincerity. Recent community and travel talks move from
  playful references into belonging, encouragement, gratitude, or an invitation
  to participate. Leave room for that change of tone without adding a joke to
  every earnest statement.
- Slide language varies: English, traditional Chinese, and mixed technical
  vocabulary all appear. Choose it with the brief. Taiwanese Mandarin speaking
  notes can accompany English slides; neither language pairing is compulsory.

## Visual direction

- A common recent technical-talk frame is a black-to-muted-blue/grey-purple
  gradient, white text, generous empty space, and a dominant content block.
  Large centred statements alternate with a top heading above code, a diagram,
  or a screenshot. Text/image pairs and full reaction images are also common.
- Recent English display text often has a rounded, handwritten-looking,
  monospaced character; embedded PDF text frequently names `ComicMono-Bold`.
  Traditional Chinese commonly uses a clean sans serif. Describe and reproduce
  the readable character with available, appropriately licensed fonts rather
  than assuming a condensed font or installing a historical font globally.
- Use a restrained base palette with local emphasis. Amber/gold words, white
  underlines, red/orange or pink focus boxes, and cyan matching marks occur in
  different contexts. Keep each sequence's emphasis consistent; gold/cyan is
  not an obligatory two-colour theme.
- Keep secondary material quiet. A small personal-site footer and QR codes for
  slides, references, projects, or participation recur, but their destinations
  and the need for them belong to the individual talk.
- Adapt the frame to the subject and venue. The 2025 travel talk uses olive
  texture and cream paper panels; conference templates and a concise technical
  update use other typography and layouts. Dark backgrounds are a common option,
  not a requirement for every Wei presentation.

Wei's explicit preference (2026-10-07): write counts, quantities, and
measurements on slides as numerals (`3 retries`, `9 steps`, `1,163 tokens`),
never as spelled-out English words, because digits read faster from the back of
a room. Pronouns such as "the one you already speak" stay words, and speaker
notes may spell numbers out.
(Superseded on 2026-11-16 by the line-break rule under "Explicit preferences (2026-11-16)"; kept for history.)
Also (2026-10-07): when a title is too long for one line, break it by hand with
`<br>` at a phrase boundary (`` `AgentOperator`:<br>a budget across every attempt ``)
rather than letting it wrap wherever the width runs out; an automatic wrap can
strand a single word on the second line.

Type scale (feedback from several rounds): take the baseline from Wei's own
previous deck, not from a general sense of how large slide text should be. Before
styling, scan that deck's `<style>` (for example
`grep -oE 'font-size:\s*[0-9]+px'`) and use the distribution as the bounds.
Wei's June 2026 conference deck used 140 / 190 / 260 / 360 / 540 / 600px, with hero
numbers at 260-360px. A theme built for dense tables and code (body and ASCII
blocks at about 23px, roughly 3% of slide height) applied to a one-idea-per-slide
deck drew "text too small" and "why so empty" comments in six separate messages;
fixing slides one by one could not help because the cause was the theme. Compute
the steps rather than guessing: content column width divided by the font's
advance (about 0.5em for sans, 0.6em for monospace) gives how many characters
each step holds. Keep the title at least 1.5 times the body size; closer sizes
read as one crowd of similar text. Cap the title on slides with a picture or code
block, or it crowds the content out.

Language label: in English-facing material (slides, notes, docs) call Wei's
language "Taiwanese Mandarin", never "Chinese", on any caption, label, or speaker
note. Text in the language itself uses traditional characters and Taiwan wording.

## Opening, introduction, and ending

- Do not force an agenda and full biography before the hook. Several recent
  technical talks place the biography after delivering substantial value;
  introductory, community, and update talks sometimes introduce the speaker
  earlier. Use only the credentials needed for this room.
- A terminal-style Python biography and a following syntax-error joke recur in
  several newer decks. They are an available callback, not a compulsory opening
  or permission to copy outdated employment and role details.
- End by returning to the original problem or title, giving the audience a
  useful next step, or inviting participation. Community talks often make that
  invitation concrete with a project, event, contribution, or QR code.
- Put spoken explanation, transitions, pauses, and optional cuts in notes.
  Keep research and editorial history in project documents. Preserve image
  provenance and required credits when selecting new assets; the reference
  decks' anime images, photos, logos, and fonts are not reusable RAS assets.
- Do not put a speaker self-introduction on the opening slide or anywhere
  before the hook, including for introductory and community talks: event hosts
  introduce Wei. A bio or contact page, if any, goes at the end. (Stated
  2026-10-28 for PyCon mini Tokyo and again 2026-11-02 for Tokyo Python.)

## Representative sequences to consult

Page numbers below are one-based PDF pages, including exported reveal states.
The interpretations concern presentation choices, not the technical claims.

| Source | Pages | What to carry into a new talk |
| --- | --- | --- |
| [觸發觸發器器 (2025)](https://speakerdeck.com/leew/chu-fa-chu-fa-qi-qi-na-ge-ni-ke-neng-bu-shou-de-apache-airflow-yuan-jian) | 33–46 | Alternate actual code and cropped sequence diagrams; move the audience's focus through the same process. |
| [Unlocking the Future of Data Pipeline (2025)](https://speakerdeck.com/leew/unlocking-the-future-of-data-pipeline-942ed56f-0083-4e25-9e30-04850095e824) | 9–14 | Match a small code example to workflow nodes and dependencies through successive highlights. |
| [Unleash the Chaos (2025)](https://speakerdeck.com/leew/unleash-the-chaos-developing-a-linter-for-un-pythonic-code-806b2bae-e161-4762-b0d5-d9fb8efdd24a) | 19–30; 64–88 | Explain a minimal AST gradually; let lost formatting and a later performance limitation motivate subsequent choices. |
| [開源菜雞的隨意雜談 (2025)](https://speakerdeck.com/leew/20251127-kai-yuan-cai-ji-de-sui-yi-za-tan) | 96–117 | Move from a personal/community story into sincere encouragement; split the closing thought across pages. |
| [Hold on! You have a data team in PyCon Taiwan! (2025)](https://speakerdeck.com/leew/hold-on-you-have-a-data-team-in-pycon-taiwan) | 1–90 | Use familiar film reactions and real community artefacts throughout a technical story. |
| [Unlocking Python's Core Magic (2024)](https://speakerdeck.com/leew/unlocking-pythons-core-magic) | 1–135 | Connect language mechanisms to practical project needs and revisit the limits of the explanation. |
| [Starts Airflow task execution directly from the triggerer (2024)](https://speakerdeck.com/leew/starts-airflow-task-execution-directly-from-the-triggerer) | 1–18 | Adapt the style to a compact technical update with a simpler typographic treatment. |
| [朝聖之路 (2025)](https://speakerdeck.com/leew/zhao-sheng-zhi-lu) | 1–182 | Let comparison images, travel photos, and a warmer paper/olive frame serve a personal subject. |

Older work helps explain continuity: the 2016–2017 paper presentations already
build examples and highlight formula components across pages; the 2018 Flask
course develops one application through problems, exercises, and fixes; the
2019–2020 tool talks use more agenda/bullet material while retaining progressive
annotation and humour. Use that history as supporting evidence, with the recent
and relevant examples guiding new work.

## Legacy deck format

Read this when converting one of Wei's decks from his earlier slide builder into
RAS `slides.md`. The general conversion rules (preserve text, reveal order, notes,
code, and credits; keep a page mapping in `sources.md`) are in
[Marp authoring](../references/marp.md#reference-conversion).

For Wei's legacy format, map `layout:` to `_class`, `::: notes` to comments,
`{br}` to `<br>`, and colour tokens to spans. Fenced `html` in the legacy builder
was rendered as HTML; it needs explicit conversion, not a verbatim code fence.
Preserve blank-headline pages. Recreate only layout-specific wrappers in Marp.

Some legacy projects keep a whole deck in one Markdown file, split into slides by
`## ` headings, with speaker notes as plain text. A markdown formatter or linter
can silently corrupt such a file: a note line that begins with `#` (for example a
PR number such as `#65451.` that wrapped onto its own line) is read as a heading,
and the formatter then demotes every later `## ` to `### `. The splitter, which
matches only `^## `, merges those slides into the previous one, yet the build
still reports success with far fewer slides. Such a file has no legitimate
third-level heading, so detect it with `grep "^### " <file>`: any hit means
damage, and a slide-count check alone will not notice. Repair by promoting every
`### ` back to `## ` and rejoining the stray `#NNNN` onto the preceding line. If
trailing punctuation (`?`, `.`, `!`) is still present, the formatter's
trailing-punctuation rule (MD026) did not run and the level shift is fully
recoverable. Two other known formatter damages are MD026 stripping a heading's
trailing punctuation (not recoverable) and MD009 stripping a bare `##`. Make the
splitter refuse to build when it sees any `^### `. In converted RAS `slides.md`,
notes live in HTML comments, which formatters leave alone.

## Explicit preferences (2026-10-28)

- **Density is the rule Wei flags most strongly** (2026-10-28, his words:
  「非常重要」). When a page holds more than one claim, split it. Budget pages
  generously (about 3 pages per minute of progressive reveal was right for a
  26-minute talk) and reserve space so later elements do not shift. Err toward
  splitting; a page that feels slightly empty is correct.

## Explicit preferences (2026-11-16)

Stated during the Tokyo Python Airflow intro deck:

- **No grey for anything the audience reads.** Body text, labels, card text,
  sub-lines and furigana use the normal text colour. Grey is only for page
  numbers, footnotes, and connector lines or arrows. Not-yet-revealed items in
  a progressive reveal may be dimmed, but visibly on purpose.
- **No hand-placed line breaks in titles and large statements.** Let a line
  that fits stay on one line; when it has to wrap, balance the lines (CSS
  `text-wrap: balance`) rather than inserting `<br>`. Keep a manual break only
  where each line is its own beat ("One morning, it fails." / "Nobody is
  told."). This supersedes the 2026-10-07 instruction to break long titles by
  hand; balancing covers its concern about a stranded single word.
- **Centre sparse pages vertically.** A page with little content must not sit
  at the top with an empty lower half.

## Explicit preferences (2026-11-30)

Stated after reading the PyCon mini Tokyo 2026 Airflow deck, which had passed
the machine check and the visual and factual reviews. His verdict:
「非常的爛」. None of his objections were about facts or layout:

- **The opening had no premise.** It showed code and asked a question about a
  class the audience had never heard of.
- **Section subtitles carried no information.** "Airflow in 3 pages. / Just
  enough vocabulary. No more.", "4 needs. 1 page each.", "1 agent, 3 pages."
  count pages and items instead of saying anything.
- **A diagram appeared with no reason given.** Nothing said why it came up
  there, and it was tagged "working view", a label only the author understood.
- **Pages carried labels about the author.** "speaker's view", "speaker's rule,
  not Airflow policy", "my reading", "not a measurement" belong in the notes.
- **Titles were slogans.** A title must say what the page shows.

He had given most of this feedback two weeks earlier on another deck, where it
stayed a stored preference that nothing checked. He asked for the lesson to go
into RAS itself; the shared rules are now the Authoring section of
[the workflow](../references/workflow.md#authoring) and the audience review in
[review and verification](../references/review.md#audience-review).

## Explicit preferences (2026-12-06)

- **Speaker bio lives in one place.** The living copy of the bio, display name
  and links is `pitches/_profile.md` in the ras-decks repo. Start from it for
  any proposal form; the `_profile.md` inside an event directory is the version
  sent to that event.

## Explicit preferences (2026-12-10)

- **Use complete role titles on bio and contact slides.** When listing these
  affiliations, use `Apache Airflow PMC member` and `commitizen-tools maintainer`.

Stated while revising the PyCon mini Tokyo 2026 Airflow deck (2026-12-08 to
2026-12-10), confirmed for every talk in the retro:

- **No final period on titles and big statement lines** (「其實大部分都不用句點」).
  `?` and `!` stay. When a title is two sentences, a line break separates them
  instead of a period.
- **Emphasis on every item is no emphasis.** Highlight only the one or two
  words the page is about; a list with every item in gold drew 「highlight 蠻糟的」.
  Simple emoji (✅ ❌ 🤯) are welcome when they carry meaning (「像這種簡單的
  emoji 都能幫助理解」), at most one idea per page. Small jokes on the page work:
  an LGTM stamp, a full-page 🤯 after a consequence, ~~power~~ money.
- **No small sublines under a diagram or code** (「下面字太小，我都不想看了」,
  「下面小字需要嗎」). Put the point into the picture, or give it its own page.
- **Explain an abstract term with a concrete example or picture, not API code.**
  An example under "model call" and "tool call"; a ✅/❌ list of the tools the
  agent gets instead of the Toolset code (「有更容易理解的 Toolset 嗎」); a risk
  told as a story with a visible consequence (「要一個大家輕鬆能懂的實例，甚至在
  發生後可以有一個後果」).
- **Body text is at least 28px.** New decks get this by default
  (`minTextSize: 28`). An older deck whose `ras.config.json` pins
  `minTextSize: 24` should be raised to 28 before revising it.

Stated while revising the TAIONE Airflow PR deck (2026-12-08 to 2026-12-10),
each confirmed in the retro on 2026-12-10:

- **Show what someone else wrote as a real screenshot.** A GitHub comment, a
  mailing-list post or a blog paragraph goes on the slide as a capture of the
  real page with the author's avatar and the date, not retyped into a quote
  card (「能的話就截圖 github」,「當然也是應該截圖啊」,「截圖截不到大頭貼嗎」).
  Mark the sentence that matters on the screenshot itself
  (「直接 highlight 神清氣爽那段」), and record in `sources.md` that the mark was
  added. Capture logged out, and keep the text untouched.
- **Memes and anime images are never full bleed, and each carries a credit
  line.** The line sits under the image in the form `© 權利人｜出自《作品名》`
  (「所有梗圖應該要標記版權，所以不能滿版」). Images from the same work write the
  rights holder and the work's title the same way (「每一張 mygo 都是一樣的，要寫清楚」);
  when the episode is known, add it to that image's line (for example `第 5 話`).
  Do not remove an episode to make lines match, and do not guess one. This
  supersedes the "full reaction images are also common" observation under
  Visual direction for new decks.
- **Term wording in a talk given mainly in Taiwanese Mandarin** (this applies
  only to those talks). The first time a term appears, write it as
  `臺灣華語譯名（English）`, with the Mandarin term first and the English in
  parentheses, for example `整合套件（provider）` or `資源（asset）`; after that
  use the Mandarin word (「用資源這個詞吧」). The speaker corrected this on
  2026-12-10; it was first recorded in the opposite order. `Dag` is never translated or glossed (「Dag 就是 Dag」). A
  run is `Dag 執行` (「run 原則上我們都使用 Dag 執行」). An everyday word that
  Mandarin already has does not stay in English (「use case 這個英文不用」).
- **A code slide holds only the lines the point needs.** No import the audience
  does not need to read (「顯然太多 import 了」) and no list comprehension where
  a plain list reads faster. Mark one place per page, with a filled tint band
  and not a thin outline (「這個 highlight 太糟」, then of the band:
  「這個做法很好」). Syntax colouring has to tell class and function names and
  keyword-argument names apart from plain text; keyword-and-string-only
  colouring drew 「python 語法的 highlight」 as a complaint.
- **Name the language 臺灣華語, and avoid the word 中文.** In Mandarin text as well as English, slides, notes and conversation say 臺灣華語 (「應該是說臺灣華語，避免用到中文這個詞」). A quotation from someone else keeps its own wording.
- **A review of a proposal or draft leads with the few changes that block submission.** Give at most five, each with the exact replacement text. Offer the fuller review only after that, and ask how much time is left before writing a long one (of a full layered review plus a checklist page, on 2026-12-10: 「太多了，我只剩下10分鐘」).
- **A talk title for a Python conference uses a situation developers would describe themselves.** An incident or a line of code works (「my ai agent just drop the table 之類的」, submitted as "My AI agent just dropped the table (almost)"); a customer-service or business scene does not (of "support ticket": 「it doesn't feel like pycon」).
- **A diagram that claims to show what the source code does needs every box and arrow traced to a file and line before it goes on a slide; a box with no matching code comes out.** Colours keep one meaning across consecutive diagram pages (「顏色代表什麼，程式碼是這樣的嗎？」, 2026-12-10).
- **When simplifying a page for the audience leaves only what the feature's name or the previous page already says, cut the page and keep the detail in the notes for Q&A;** do not keep a diagram that restates the obvious (「這麼簡單的話 p.56 就沒意義了吧」, 2026-12-10).
- **The cover page carries no page number; every other page keeps it** (「第一頁不標頁數」, 2026-12-10).
- **Delete asset files no slide references once their replacement is in place, and drop their rows from `sources.md`;** the build copies the whole `assets/` folder into the shared output (「沒用到就都刪了吧」, 2026-12-10).

## Explicit preferences (2026-12-12)

Stated while finishing the PyCon mini Tokyo 2026 Airflow deck, confirmed in the
retro on 2026-12-12:

- **The QR code that links to the slides gets a page of its own right after the cover.** The page holds a short title such as `Slides` and one large QR code, with no URL text; do not tuck the QR into a corner of a content page (of a QR placed in the corner of the existing page 2: 「不對投影片要單獨一頁」, 2026-12-11).
- **When the same day's keynote touches the talk's topic, bring it into the deck with the speaker's own photos from the room, placed just before the section it relates to** (「放進投影片比較有參與感」, 2026-12-12). A page that holds only such a photo carries no title (「p.44 不需要標題」, 2026-12-12).
- **A question put to the audience on a slide is written the way it is spoken, without a full auxiliary opening such as "Do you".** "Still remember what the keynote just said?" is the accepted form (「加個 do you 太正式」, 2026-12-12).

## Explicit preferences (2026-12-15)

Stated while applying the fourth review of the TAIONE Airflow PR deck, confirmed
in the retro on 2026-12-15:

- **A credit to Q7 as photographer links his name to https://lq7.tw/ on every slide that uses his photos;** the link keeps the credit line's own colour with a thin underline (「Q7 都追加連結到 https://lq7.tw/」, 2026-12-15).
- **The no-final-period rule also covers the translation line under a quote screenshot and any other single sentence shown large on a slide;** commas inside the sentence stay (「P.62 不需要句尾標點符號」, 2026-12-15).
- **To show a repeated check or a state that changes over time, repeat the same diagram over several pages and change only the state; add pages, not words** — no step labels, captions, or extra text (「延伸幾頁，讓過一會兒再看一次有效」「都不用加字加頁數」, 2026-12-15). On the page where the condition is finally met, drop any label that is no longer true.
- **When the state shown on one page of a recurring diagram changes, carry the change through the other pages that show the same moment or follow from it,** and tell the speaker which pages were changed and which were left alone (「p.35 也因此會同步」, 2026-12-15).
