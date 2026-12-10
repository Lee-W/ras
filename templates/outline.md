# Outline: Plan a talk around one takeaway

The outline plans the talk by section, in talk order, and describes only the plan
as it stands now. The section is the unit of time budget and of correspondence
with `slides.md`; pages are listed by title only. LAYER owns this file. Edit
history stays out of it: git and `review.md` keep that.

A section heading reads `## <id>. <section title> (<budget m:ss>, cum. <cumulative m:ss>)`.
The id is a short alphanumeric slug such as `replay`, not a number, so it survives
reordering. Every section has:

- `purpose`: one sentence.
- `speaker`: only when the talk has more than one speaker.
- `pages`: the titles of its slides, one per line, as they read in `slides.md`.
  Write a title once and add `×N` when N slides share it (a staged reveal).
  Describe a slide that has no title in parentheses. Refer to slides by heading;
  page numbers shift when slides are added or split.

In `slides.md`, the first slide of each section starts its speaker notes with
`[m:ss] Section <id>: "<section title>" (budget m:ss)`, where the time in
brackets is when the section starts. It is a cue for the speaker, so it states the current
plan only, never a version or a change.

Backup slides form the last section, `## backup. Backup (0:00)`, and sit after the
closing slide in `slides.md` under the same marker; add it only when there are
backup slides. `## Cuts if long` lists only what can still be cut and the time each
cut saves; delete what has already been cut. Until `slides.md` exists, a page
title may be followed by a short note on its layout: PAREO decides the theme class
(such as `title`, `statement`, `section`, `compare`, `code`, `image`, or `closing`)
and LAYER records it here. Once the slides are written, their `_class` is the
layout and this file stops tracking it. Image entries and claims that need a
source become entries in `sources.md`.

`## Commitments` comes before the first section. When the talk was accepted from a
proposal (the one under `proposals/` whose `Status` is `accepted`), list every
promise it made to reviewers: the title, each concrete "you will see X" or "you
will take away Y" in the abstract, each section of its outline field, the length,
the level, and what the notes told the reviewers. One line per promise, in one of
three states: kept, with the section id it lands in; narrowed, with what it became;
or dropped, with the reason and the date the speaker confirmed it. Without an
accepted proposal, write `none`.

Replace the example sections below with the actual talk.

## Commitments

none; this example talk was not accepted from a proposal

## open. Open on the question (1:00, cum. 1:00)

- purpose: Name the talk and make the audience choose what they would want to remember.
- pages:
  - "Plan a talk around / one takeaway." (title; let the question carry the opening)
  - "What should they / remember?" (statement; one sentence, large type, with a pause)
  - "That answer goes / into the brief." (statement)

## build. Build the argument from the takeaway (2:30, cum. 3:30)

- purpose: Show what each slide is for and how the screen and the voice share the work.
- pages:
  - "Build the argument from the takeaway." (section)
  - "A slide sets up, explains, shows, or resolves."
  - "Question first, then example, insight, and action." (diagram)
  - "The screen shows the claim; your voice explains it." (compare)
  - "Code shows only the lines you explain." (code)

## close. Close on the same question (1:30, cum. 5:00)

- purpose: Return to the opening question and hand the audience the first step.
- pages:
  - "Pause before / the closing question." (statement; demonstrate the pause)
  - "What will they / remember?" (closing)

## Cuts if long

- "Code shows only the lines you explain." saves 0:30.
