# Review and verification

Review content and visuals independently of successful compilation.

`.ras/reviews.json`, written by `npm run review:record`, is the authoritative
review record: it alone decides `ready`. `review.md` is optional human-readable
notes for findings and their resolution; it never stands in for a record.

## Content review

Read the brief and complete deck, including notes. Check the core argument,
audience assumptions, transitions, code/claim consistency, source attribution,
and the payoff. Match the requested scope: review reports findings; create/revise
can fix them. Identify findings by heading plus page number from the latest build.
Whether the audience can follow the deck is decided by the recorded audience
review below, not by this read.

Page numbers in user feedback drift. The speaker often reads from a previous PDF,
and any added or deleted slide shifts every later number. Before acting on
page-numbered feedback, list the headings at those numbers in the current source
and compare them with what the feedback describes; the described content usually
identifies the slide. After the change, report the new total page count and say
which build the speaker's numbers matched. Otherwise follow the RAS workflow's
rule for referring to slides by heading (`references/workflow.md` in the plugin).

Speaker notes are for delivery, not internal editing history. Check their meaning,
not just their presence. Estimate section duration and suggest cuts; label estimates
as untested until the speaker rehearses. Do not impose a fixed slides-per-minute rule.

Audit every included image, including user-supplied assets, under
[image rights and credits](image-rights.md); it decides what a passing factual
review needs and which credits the visual review inspects.

## Machine checks

`npm run check` builds the current source, opens all pages in a local browser,
blocks remote network resources, waits for fonts and images, and reports overflow,
clipped text, small body/code text, missing images, browser errors, and page-count
disagreement. It writes `.ras/check.json` and `.ras/previews/slide-NNN.png`.

`npm run export` requires the machine check, exports a PDF, checks the PDF page
count against Marp's count, and writes `dist/verification.json`. Presenter notes
are also written to `dist/notes.txt`. Notes are not added as PDF annotations.
The HTML presenter view includes notes; it is a speaker artifact, not a private
notes channel. Choose a PDF when sharing audience-only slides.

`npm run check` rebuilds `.ras/previews/` from scratch, so it never keeps
orphans. Artifacts a deck keeps outside that folder (hand-exported screenshot
folders, contact sheets, a separate PDF) do not follow deletions: a screenshot
step that only overwrites same-numbered files leaves stale images of removed
slides. After deleting slides, reconcile the three counts: slides in the source,
pages in the PDF, and images in any kept screenshot folder. Remove files
numbered above the slide count, then re-count. A passing HTML-versus-source check
does not cover a screenshot folder.

Do not modify generated HTML to repair layout. Do not weaken thresholds just to
make a failure disappear. Intentional full-bleed images are allowed; unexpected
text overlap/clipping still needs correction. Visual, factual, and audience
reviews remain pending until a reviewer records them; automated checks cannot
certify any of them.

## Visual checks

Inspect every final page as an image or in the browser; a contact sheet can guide
which pages need a closer look. Check hierarchy, whitespace, image crop, contrast,
wrapping, readable code/tables, diagrams and connectors, credits, consistent chrome,
and reveal sequences. Test slide navigation and presenter notes separately.
When a screenshot is evidence, check whether the audience can read the exact
result, state, or choice the speaker points to. If the interface is too dense,
crop to the relevant area or keep the screenshot alongside a readable, labeled
excerpt or summary.

After changes, inspect the new rendering. During iteration, inspect affected
pages; before final delivery, cover the complete latest deck. Record the source
hash, reviewed pages, and actual observations with `review:record`; remaining
findings can also go in `review.md` as notes.
Never report a previous render's review as evidence for a newer source hash.

## Audience review

The audience review (`kind: audience`) decides whether the audience can follow
the deck. The machine check, the visual review, and the factual review say
nothing about this: a deck can pass all three and lose the audience on page one.

- Reviewer: someone who did not write the pages under review. For an agent, a
  fresh context that has not seen the outline discussion or the drafting. The
  author's own read does not count.
- Reader: the audience named in `brief.md`, knowing only what the brief says
  the audience knows.
- Scope: the whole deck from the first page, every time, even when only a few
  pages changed. A change twenty pages earlier can break a later page.

Ask four questions of every page:

1. Premise. Has an earlier page given the audience everything this page
   assumes? Name the missing term, tool, or fact.
2. Information. Does every visible line tell the audience something? It fails
   for counts of pages or items ("3 pages", "4 needs, 1 page each", "3
   takeaways"), teasers, labels about the deck itself or about the author's
   confidence ("working view", "speaker's view", "not a measurement"), and a
   subtitle that restates the title.
3. Title. Does the title say what the page shows? It fails for slogans, figures
   of speech, and a title that only makes sense to someone who has read the
   outline.
4. Lead-in. When a new topic starts, has the deck said why it comes up now?

Then ask two questions of the whole deck: does the opening start from a
situation the audience can picture, and does any section run for more than two
consecutive pages on terms the deck never introduced?

Write a walkthrough with one line per page: page, title, what the audience knows
by now, and why this page comes now. A page whose "why now" line cannot be
written is a finding. List each finding with its page, the question it fails,
and a concrete replacement. Put the walkthrough and findings in the record's
`observations`, or in `review.md` with a summary in `observations`.

A failed whole-deck question is a finding. Record `verdict: passed` only when
no page fails question 1 or 4 and every other finding, including a failed
whole-deck question, is fixed or explicitly accepted by the speaker; otherwise
record `needs_changes`. The authoring rules this review checks are in the Authoring
section of the RAS workflow (`references/workflow.md` in the plugin).

## Recording and checking freshness

Run `npm run status` in the deck. It reports the current `sourceHash` and
`contextHash`, machine-check freshness, each review's state, and `ready`.
It does not build, inspect, or mutate the deck. Hashes cover the speaker's
content only (slides, theme, configuration, `assets/`, `images/`); the copied
kit (`scripts/`, `package.json`, `package-lock.json`, `justfile`, `licenses/`)
is tracked separately, so upgrading RAS does not invalidate a review. The source
hash covers rendering inputs. The context hash additionally covers `brief.md`,
`outline.md`, and `sources.md`, including their creation/deletion, so together
they track every content input. `.ras/build.json` and `.ras/check.json` also
record a `contentHash` (all content) and a `toolingHash` (the kit). A context change invalidates
every review because audience and venue changes can affect visual suitability.
It does not invalidate a machine check when rendered inputs are unchanged.
Other files in the deck, such as the proposals
`cfp` writes under `proposals/`, are not hash inputs, so editing them leaves
reviews and the machine check current.

After actually reviewing the current render/content, prepare a JSON record under
`.ras/` using the hashes obtained **before** the review. Example shape:

```json
{
  "kind": "visual",
  "sourceHash": "<sourceHash from status before inspection>",
  "contextHash": "<contextHash from status before inspection>",
  "verdict": "passed",
  "reviewer": "Reviewer name or actual model/host used",
  "pages": [1, 2],
  "observations": "What was inspected, observed issues, and their resolution."
}
```

Use `kind: factual` for argument/source review; MASKING owns it, covering whether
the argument and sources hold up, whether technical statements are correct, and
whether versions and dates are still valid. Use `kind: audience` for the
audience review above. Use `verdict: needs_changes` for
required fixes. List every page for a passing review; partial inspection cannot
pass the whole deck. Replace the example page list and observations with actual
evidence. Keep detailed findings in `review.md` when useful; it is optional and
does not affect `ready`.

```sh
npm run review:record -- .ras/visual-review.json
npm run status
```

The helper rejects outdated hashes, missing observations, invalid page ranges,
and a passing review without full page coverage. It stores accepted records in
`.ras/reviews.json`, which initialized projects keep in Git so review evidence travels with the deck's repository (the rest of `.ras/` is ignored). States are `pending`, `passed`, `needs_changes`, `stale`, or
`invalid`; machine checks additionally use `failed`. `ready` requires a current
passing machine check and current passing visual, factual, and audience reviews.
A deck recorded before RAS had the audience kind shows `audienceReview: pending`
after an upgrade and is not `ready` until an audience review is recorded. The
records are reviewer attestations, not proof that a person/model actually
performed the work.

Export remains available for drafts. Its verification report reflects current
review status, and exporting never grants a review pass. Rebuilding does
not erase accepted records; changed source/context makes them stale. Older decks
without these helpers keep the manual review contract until explicitly upgraded.
