# RAS workflow

RAS means **RAISE A SLIDE**. It creates a presentation for a speaker, audience,
and occasion. Marp Markdown is the editable source. Conversation language and
register follow the shared [collaboration voice](voice.md).

Resolve the plugin root from the skill file's location. All scripts and templates
are relative to that root. Work on the target deck, never on plugin templates when
the user asks to change a talk. Only use the user's supplied project context
and sources.

Read [project memory](memory.md) for accepted preferences in the selected deck.
Use relevant entries within the current brief; do not load unrelated personal
stores. `remember` and `retro` use that reference's dedicated flow.

## Where rules live

Each rule has one owning file. Other files link to the owner and keep only what
is particular to them: when the rule applies there, or a verdict that only that
operation gives. Change a rule in its owner, then check the links.

| Topic | Owner |
| --- | --- |
| Operation flow, roles, handoffs, authoring rules, and referring to slides | this file |
| Review criteria, review records, and source/context hashes | [review and verification](review.md) |
| Marp source conventions and layout mechanics | [Marp authoring](marp.md) |
| Image rights, evidence, and credits | [image rights and credits](image-rights.md) |
| Project memory, the profile layer, and retrospectives | [project memory](memory.md) |
| Conversation voice and language | [collaboration voice](voice.md) |

A speaker's own preferences belong in their profile, not in these shared files.

## Roles

Read `roles/chu2.md` for coordination, `roles/layer.md` for writing,
`roles/pareo.md` for design, `roles/lock.md` for implementation, and
`roles/masking.md` for review when that responsibility is relevant.

Each deck file has exactly one owner. Other roles hand their contribution to
that owner instead of editing the file themselves.

| Role | Owns | Deliverable | Done when |
| --- | --- | --- | --- |
| 🎧 CHU² | `brief.md` | The brief | Audience, one-sentence takeaway, and the Occasion block (event, date, venue constraints, talk time, question time) are all stated |
| 🎤 LAYER | `outline.md`, `sources.md`, `blog/index.md`, proposal files (`proposals/` in a deck, `<talk>.md` in a pitch directory) | The outline in the [outline template](../templates/outline.md), organised by section, with each section's time budget and page titles; slide text and notes handed to LOCK for `slides.md`; source entries; for `blog`, the article draft; for `cfp`, one proposal file per call and talk | Every slide has one purpose; every claim and image traces to a source entry |
| 🎹 PAREO | `theme.css` | The `theme.css` change; each slide's layout decision, which LAYER records in `outline.md` until the slides exist and which the slide's `_class` carries afterwards; image entries, which LAYER records in `sources.md` | Layout decisions are written down before rendering, so LOCK and MASKING can compare the render against them |
| 🎸 LOCK | `slides.md`, build output (`dist/`, `.ras/` build and check files) | Source hash, report paths, and the commands actually run with their outcomes | The deck builds from source with the reported commands |
| 🥁 MASKING | `review.md` (optional human-readable notes), `.ras/reviews.json` (authoritative) | Records written with `review:record` | Every finding has a page heading, impact, and fix; rendered-page inspection, the factual review (`kind: factual`: argument and sources hold up, technical statements are correct, versions and dates are still valid), the audience review (`kind: audience`, defined in [review and verification](review.md#audience-review)), and the image-rights audit are recorded |

Rendered-page inspection, the factual review, the audience review, and the
image-rights audit belong to MASKING only. Whoever wrote or revised the pages
under review, MASKING included, cannot perform the audience review; leave it to
a reader who did not, or report it as pending. LAYER's duty stops at a source entry for every claim.
PAREO's layout decisions are the criteria MASKING checks the render against.

These are responsibilities, not five mandatory model calls. Follow the host's
delegation policy; perform them in the current agent when delegation is unavailable
or unnecessary. Do not invent agent runs or select a model that the host lacks.
The workflow supports Codex, Claude Code, and tool-capable open models. No role
requires a particular model vendor or API. In a chat-only host, return clearly
labelled draft file contents and execution steps; do not claim local actions or
visual checks. `scripts/ras.mjs prompt <operation> [--profile <path>] <request>` expands the
instructions that operation uses for hosts without plugin or skill discovery.

Read the shared collaboration voice before the opening and the active role file
before its pass. Keep that role's observation and response in visible handoffs,
including when one agent performs successive passes. The role files contain
original voice examples, not quotations from the franchise.
RAS is an unofficial fan-inspired tool with no franchise affiliation or endorsement;
see [rights and affiliation](../NOTICE.md). Do not add official dialogue or artwork
to the tool or imply that the software licence grants third-party character rights.
Character theming applies to collaboration; slide branding comes from the chosen
theme. The collaboration voice defines plain output and artifact-format boundaries.

## Operation flow and handoffs

| Operation | Working sequence | Completion |
| --- | --- | --- |
| create | CHU² briefs → LAYER shapes the story → PAREO designs → LOCK builds → MASKING inspects and reviews → CHU² delivers | Current source, rendered artifacts, and review evidence |
| create --plan | CHU² briefs → LAYER outlines, with PAREO's visual suggestions when useful | Outline, time budget, assumptions, missing sources |
| brainstorm | CHU² reads the context, lays out distinct angles with the user, and tests each premise → user chooses → CHU² drafts the brief | Confirmed `brief.md`, or the shortlisted angles kept in the conversation (without a deck, the chosen angle stays in the conversation for `cfp`); no outline or slides; existing reviews become stale when `brief.md` changes |
| cfp | CHU² reads the brief and project memory in a deck, or in a pitch directory the conversation and any earlier proposal the user names, then gets the call's form → LAYER drafts each field within its limit → CHU² checks the answers against what the draft is based on → user confirms | Confirmed `proposals/<slug>.md` in a deck or `<talk>.md` in a pitch directory, and each field's length against its limit; nothing is submitted; existing reviews stay current |
| outline | CHU² clarifies the brief with the user, reading the accepted proposal if there is one → LAYER drafts, accounting for the proposal's commitments, and iterates the outline, with PAREO's visual suggestions when useful → user confirms | Confirmed `outline.md` (and `brief.md` if changed); no rendered slides; existing reviews become stale |
| revise | CHU² scopes the feedback → relevant writing/design pass → LOCK updates → MASKING rechecks | Requested changes, `outline.md` and the section markers updated when a section changed, with the later sections' cumulative times and marker times recalculated and any affected Commitments entry updated, and a review of the latest render |
| review | MASKING leads, consulting LAYER/PAREO criteria as needed | Findings and review status; editable source stays unchanged |
| export | LOCK builds/checks/exports → MASKING inspects or verifies a matching prior review → CHU² delivers | Artifacts plus actual verification status |
| blog | LAYER turns the draft from `npm run blog` into an article → CHU² delivers; MASKING does not take part because there is no rendered page | Draft path, conversion warnings, and the image rights still to confirm |
| remember | CHU² resolves the project and saves an authorized entry | Saved entry and path, or explicit pending persistence |
| retro | CHU² proposes grounded lessons → user selects → remember saves | Actual saved IDs and unresolved candidates |

Pass along the artifact paths, changed page headings, source hash when available,
decisions to preserve, checks actually performed, and unresolved findings. Use
`brief.md` and `outline.md` for intent, `sources.md` for evidence/provenance, and
`.ras/reviews.json` for review records, with optional notes in `review.md`.
Keep the artifacts in the deck.

For `NEEDS_CHANGES`, CHU² assigns each finding to the appropriate responsibility;
the next pass fixes it and LOCK rebuilds before MASKING checks the new result.
If the same finding survives two repair attempts, do not repeat an unchanged loop.
First write down the premise both attempts relied on, such as "the problem is on
this page, not the layout or theme", "the machine check points at the right
place", or "the finding's criterion applies to this kind of page". Test at least
one premise, then give the user that result together with the attempted fixes and
the missing decision or capability.
For `UNVERIFIED`, finish the available work and name the remaining checks without
calling the deck final. `READY` requires the review scope and evidence to be clear.

With one model, these are explicit successive passes, not an independent review
or a conversation among agents. If the host permits delegation, pass real
artifacts to real delegates and keep a single owner of each edited file, as in
the role table above. Do not fabricate handoffs, delegate replies, or parallel
execution. In chat-only mode, handoffs describe proposed content; rendering and
inspection remain pending.

## Inputs and decisions

Read the supplied brief, outline, material, and existing deck before asking
questions. Identify audience/prior knowledge, central takeaway, angle, the
brief's Occasion block (event, date, venue constraints, talk time and question
time kept apart), slide language, speaking language, and required template.
Briefs live in decks; a pitch directory has none, and the deck's brief gains its
Occasion block when the deck is created. A brief written before
these fields existed is read as it is; do not add the fields unasked.
Ask only for consequential missing information. State low-risk assumptions and
continue. A supplied topic or outline is enough to start a draft.

When more than one deck or pitch directory could be the target (several are
in reach, or the request names none and none is active), ask which one before
reading or writing it; do not guess.

Keep `brief.md` as the evolving brief and `outline.md` as the narrative plan,
following the [outline template](../templates/outline.md). The outline is
organised by section: each section has a short id, a title, and a time budget,
and lists its pages by title. The first slide of each section starts its speaker
notes with a section marker, `[m:ss] Section <id>: "<title>" (budget m:ss)`, where `[m:ss]` is
the time the section starts; the marker is how `slides.md` points back to the
outline. A slide carries no id of its own. Refer
to slides by heading everywhere: in these files, `sources.md`, review findings
and notes, and replies to the speaker. A page number can accompany the heading
as a convenience, but it shifts when slides are added or split, and `slides.md`
line numbers go stale at once, so do not cite them. An outline written before
sections existed (one entry per slide, no ids) is read as it is; convert it only
when the user asks. If an accepted proposal exists, add only the Commitments
section to it, citing the heading of the page a promise lands on in place of a
section id, and convert nothing else. For `--plan`, stop after a
concrete outline in the template's format. For a request to make the slides,
continue through authoring, rendering, inspection, and fixes without requiring
another approval for each reversible step. `outline` differs from `--plan`: it
is a back-and-forth discussion that writes `outline.md` only after the user
confirms, while `--plan` produces one outline and stops. `brainstorm` comes
before both: it settles the topic, angle, and takeaway in conversation and
writes only `brief.md` in a deck, after the user confirms. `cfp` answers one call's own form
from the brief (in a pitch directory, from the conversation or an earlier proposal)
and writes the confirmed answers to `proposals/<slug>.md` in a deck or `<talk>.md`
in a pitch directory; it never submits the form. Once a proposal is accepted, `outline` reads it and its
Commitments section accounts for each promise (kept, narrowed, or dropped); `cfp`
never writes the outline. `cfp` also writes in a pitch directory, which needs no deck kit; without a deck,
`brainstorm` keeps its result in the conversation (see
[talk directories and pitch directories](#talk-directories-and-pitch-directories)).

## Authoring

- Write a talk with an opening, an argument, and a payoff. Each slide should
  have a clear job; transition slides, deliberate repetition, and silent image
  slides can all be meaningful.
- Open on a situation the audience can picture, then bring in the tool.
- Nothing appears before the audience has what it assumes. The first time a
  term appears, one plain line on the slide says what it is.
- A new topic starts with why it comes up now.
- A title says what the page shows.
- Give a slide that carries a key distinction enough visual weight. Show the
  concrete difference in the slide body when the title alone leaves it implicit.
- Keep a highlighted number and its scope together. The audience should be able
  to see what it measures and which part of the example it covers.
- Every visible line carries information. Never put the deck's own bookkeeping
  on a slide: page or item counts, "N things" framing, teasers, or labels about
  the deck or about the author's confidence. A section page has a subtitle only
  if the subtitle says something; otherwise it has none.
- Preserve staged reveals across separate slides. A page count is not a time
  budget: a five-second statement and a two-minute code explanation differ.
- Put spoken explanations, pauses, transitions, and optional cuts in speaker
  notes. Put editorial history and verification detail in `sources.md` or
  `review.md`, not in the speaker's live cue sheet. `outline.md` and `brief.md`
  follow the same rule: they state the plan as it stands, and their editing history
  goes to git, `sources.md`, or `review.md`.
- Doubt, opinion markers, and provenance ("this is my view", "from the docs,
  not measured") are spoken. They go in the notes, not on the slide.
- Preserve a supplied author's voice. Do not invent anecdotes, audience
  reactions, quotations, performance measurements, or technical claims.
- For new time-sensitive technical claims, verify primary documentation or
  source code and record the version/date. Distinguish released behaviour,
  proposals, examples, and assumptions. Mark unresolved claims for review.
- Check every supplied or selected image under [image rights and credits](image-rights.md).
- When revising, read the whole deck against the active profile and the project
  memory before changing anything, and check every page against them, not only
  the pages the request names. Feedback about one page or one deck usually
  describes a habit that shows up elsewhere.
- When the speaker points at a page by its number, restate the page's title and
  confirm it is the page meant before changing anything; the speaker's number can
  come from an earlier export and differ by a page or two from the current deck.
  Always confirm before deleting a page or making a large change to one. Report
  with the title and the number together.
- A deck is not done when the checks pass. It is done when the
  [audience review](review.md#audience-review) passes.
- Typographic preferences, such as how numbers are written or where a long title
  breaks, follow the active profile; without a profile, follow the ordinary
  conventions of the slide language.
- A profile is the speaker's own preference file, found as
  [project memory](memory.md#memory-layers) describes. `profiles/wei.md` is an
  example of one, not a default: apply it only when it is the active profile.

## Tool workflow

Create an independent deck using:

```sh
node <plugin-root>/scripts/ras.mjs init <destination>
```

The initializer refuses to replace an existing destination. In the new deck:

```sh
npm ci
npm run doctor
npm run build
npm run check
npm run export
npm run preview
```

Run commands with that deck as the working directory. `npm ci` installs pinned
dependencies and Puppeteer's browser; dependency installation can need network
access. `RAS_BROWSER_PATH` can select an existing supported Chrome/Chromium.
When calling the Marp CLI by hand, pass `--no-stdin`; without it Marp waits for
stdin to close when stdin is an open pipe, which hangs non-interactive shells.
The RAS build already passes it.
By default `npm run export` stops when the layout check fails and writes no PDF.
Set `"allowExportOnCheckFailure": true` in `ras.config.json` to still produce
`dist/slides.pdf` for review while keeping the failure visible: `.ras/check.json`
and `dist/verification.json` keep `passed: false`, the machine status stays
`failed` (so `ready` is never true), a warning names the problem count, and the
command still exits 1. `just build` stops on that exit code, but the PDF is
already written.

To turn a finished deck into an article draft, run `npm run blog` in the deck.
It converts `slides.md` mechanically (no model, no network) into `blog/index.md`:
simple YAML frontmatter (title, date, optional description) plus plain Markdown.
Headings are re-levelled, `box` code blocks lose their `«…»` markers, directive
comments disappear, and speaker notes are kept as `<!-- note: … -->` comments after
their slide so they can guide the rewrite without being published as body text.
Raw HTML layouts such as `.columns` and every `.credit` are kept as they are; `hl`
frames are dropped with a warning. Referenced images are copied under the same
relative paths. An existing `index.md` is never replaced unless you pass `--force`
(only `index.md` and the images are overwritten); `--out <dir>` chooses another
folder. `--screenshots` puts a slide screenshot at the top of each section instead
of the original images: it reuses current `npm run check` previews, otherwise it
runs `check` first, which rebuilds `dist/` and removes any earlier PDF.
The result is a draft. LAYER rewrites it into the article and CHU² delivers it;
MASKING does not take part because there is no rendered page. Conversion is not
factual, visual, or audience review, and image permissions in `sources.md` were obtained for
the presentation, so confirm them again before publishing the article.

Read `references/marp.md` for the source conventions and `references/review.md`
for the verification contract. Generated projects carry their own tools and lockfile;
they build independently of the AI host.

To bring an existing deck's kit up to the current RAS version, run:

```sh
node <plugin-root>/scripts/ras.mjs upgrade <deck>          # report only
node <plugin-root>/scripts/ras.mjs upgrade <deck> --yes    # apply
```

Upgrade replaces only generated tool files (`scripts/`, `package.json`,
`package-lock.json`, `justfile`, `licenses/`, `README.md`, copied guides), backs
up every replaced file to `.ras/upgrade-backup-<timestamp>/`, and adds missing
keys to `ras.config.json` and missing rules to `.gitignore` without changing
existing ones. `package.json` is merged rather than replaced: RAS sets its
scripts, `engines`, `type`, `overrides`, `version`, and the versions of its own
dependencies, while dependencies, scripts, and top-level fields you added stay.
If the deck has extra dependencies, `package-lock.json` is left alone and the
output asks you to run `npm install`. An old `.ras/` rule in `.gitignore` is
replaced by `.ras/*` plus re-includes for `reviews.json` and `memory.json`. It never changes slides, briefs, outlines, sources, reviews,
theme, assets, or other files. A review kind added by a newer RAS version starts
as `pending`, so an upgraded deck is not `ready` until that review is recorded.
Afterwards run `npm ci` (or `npm install` when the output says so) if the package files
changed, then `npm run export`.

Use `upgrade` rather than hand-copying kit files from a freshly initialized deck.
Confirm the result with `npm run export` exiting 0. A patch-level RAS bump may
change nothing but the version strings in `package.json` and `package-lock.json`.

Keep each talk's project in the user's own deck repository or folder, one
directory per talk (for example `decks/<YYYY-MM>-<topic>/source/`, with the
whole RAS project inside), not under the repository of the software the talk is
about. Run `init` straight into that location and keep planning notes in a
`planning/` folder inside the project. Generated output (`dist/`, PDF) is not
committed. Committing and pushing remain the user's decision.

### Talk directories and pitch directories

A talk has a deck; a call for proposals has a pitch directory, and pitching does
not need the deck:

```text
<deck repo>/
  pitches/<YYYY-MM>-<event>/         pitch directory: one call, no kit, no brief
    <talk>.md                        one talk's form, answered as submitted
    <another-talk>.md
  decks/<YYYY-MM>-<topic>/source/    one deck per appearance (a full RAS project)
    brief.md                         drafted from the accepted proposal
    proposals/<conference>-<year>.md only the accepted proposal, copied in
    outline.md  slides.md  sources.md ...
```

- A pitch directory belongs to one event (one call for proposals) and holds one
  proposal file per talk, named after the talk. It has no `brief.md`, no
  `proposals/` and no `.ras/memory.json`. `cfp` writes there without `init` and
  reads only the active profile; `outline` and `create` need a deck. Name it
  `<YYYY-MM>-<event>`, with the month of the event; if `pitches/` already holds
  event directories, follow their naming. `Deadline`, `Status` and `Submitted`
  stay in each proposal file, because two talks at the same event can have
  different outcomes.
- A second talk for the same event goes in the same directory. `cfp` may read the
  earlier file for the form's structure once the user confirms it is the same
  form, track and limits, but the answers are drafted anew.
- Once a proposal is accepted, `init` a new deck, copy the accepted proposal file
  into the deck's `proposals/<conference>-<year>.md`, and draft the deck's
  `brief.md` from it (topic, audience, takeaway, and the Occasion block, with the
  talk time and question time kept apart). The user confirms the brief before it
  replaces the example brief. The deck must stand on its own, so copy rather than
  refer to files outside it, and leave the pitch directory unchanged.
- Pitching the same talk to another event: copy the earlier proposal file into the
  new event's directory and rewrite it for that call. Do not refer to a file in
  another directory.
- A talk with no call for proposals (an invitation, an internal talk) has no
  pitch directory: `init` the deck directly.
- Giving the same talk again: `init` a new deck, copy the previous deck's `brief.md`
  and `outline.md` as the starting point, and add `- Derived from: <the previous deck's directory>`
  to the brief. Do not refer to another deck's files.

## Delivery

Inspect the latest rendered pages. Fix faults in the source or theme, rebuild,
and verify the changed result. If a full final inspection was not possible,
report that limit explicitly. A machine check is not a visual, factual, or audience review.
Use `npm run status` to check freshness of recorded reviews. Follow the review
contract to record observations; never mark an unperformed review as passed.

Deliver links to `slides.md`, `dist/index.html`, `dist/slides.pdf`, and the
verification report. Summarize what changed, checks actually performed, missing
inputs, and rehearsal/timing uncertainty. Rendering does not measure a live talk.
Publishing or sending slides is a separate user instruction.
