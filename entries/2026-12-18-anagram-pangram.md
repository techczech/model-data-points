---
id: 2026-12-18-anagram-pangram
title: "How Anagram and Pangram classified clarity edits and rewrites"
date: 2026-12-18
task_type: local-models
models:
  - name: Anagram Ettin 400M
    provider: cal-data-audit
    open_weights: true
    access: local
    version: "2026-11-28-400m-ettin_research (68493e3c)"
  - name: Pangram
    provider: Pangram Labs
    open_weights: false
    access: api
    version: "3.3.2"
  - name: Pangram
    provider: Pangram Labs
    open_weights: false
    access: api
    version: "4.0"
purpose: >-
  Can a local detector distinguish an AI clarity edit from a new version
  written from an outline? Can it identify a generated passage inside a longer text?
context: >-
  Five English originals by one writer. GPT-6 Astra and ChatGPT Instant each
  edited all five originals for clarity. Each model also wrote a new version
  from a shared outline without seeing the original prose.
method: >-
  Anagram ran locally on 25 files previously assessed by both Pangram versions.
  We verified each file against its recorded hash. The table counts documents
  labelled Mixed or AI. A separate experiment moved a generated passage to
  five positions in each original. A further 90 tests varied passage length, source and surrounding prose.
headline: >-
  Anagram and Pangram 4 flagged all ten rewrites and none of the ten AI clarity
  edits. Pangram 3 flagged three rewrites and none of the edits.
results:
  columns: ["Texts labelled Mixed or AI", "Anagram 400M", "Pangram 3.3.2", "Pangram 4.0"]
  rows:
    - ["Originals", "0 of 5", "0 of 5", "0 of 5"]
    - ["Clarity edits", "0 of 10", "0 of 10", "0 of 10"]
    - ["Rewrites from outlines", "10 of 10", "3 of 10", "10 of 10"]
caveats:
  - "All versions come from five originals. Each position test reuses the same passage five times."
  - "Anagram skipped the 25 Czech files and one English placement in the position test on language grounds. We excluded them from the relevant totals."
  - "The detectors use different rules for assigning passage labels. Neither detector measures whether an edit preserves meaning."
suggests: >-
  Check which passages the detector marked before interpreting a Human verdict.
  In ten of the 24 insertion cases Anagram assessed, it marked part or all of the
  added passage while still labelling the document Human.
status: complete
sources:
  - data/2026-12-18-anagram-pangram-results.csv
  - data/2026-12-18-anagram-pangram-positions.csv
  - data/2026-12-18-anagram-pangram-length.csv
  - https://anagram.cal-data-audit.org/
  - https://huggingface.co/cal-data-audit/anagram-detector
---

## What the verdicts conceal

Anagram and Pangram 4 agreed on 23 of 25 document verdicts. On two rewrites of the same original, Anagram returned Mixed and Pangram 4 returned AI. Across the ten rewrites, Anagram marked an average of 65% of the text generated and 21% assisted. Pangram 4 marked 90% generated and 9% assisted. Each document counts equally.

Anagram marked no passage in the clarity edits. Yet its underlying assistance score rose for all ten edits compared with their own originals. We averaged segment scores by character length. The median rose from 0.000034 for originals to 0.000363 for edits. These small scores cannot establish authorship. We have no comparable set of human clarity edits.

## Moving the same passage

We took one passage of 147 to 188 words from each Astra rewrite and inserted it at five paragraph boundaries in the corresponding original. We also scored the five passages and the five originals separately. We counted assessed characters marked AI-assisted or AI-generated inside and outside the insertions.

Anagram marked at least part of every insertion it assessed, and no surrounding original prose. For one 177-word passage, it marked 20% in the middle and 95% at the end. The whole document received Human both times.

In another case, Anagram marked every assessed character of a 149-word passage in both positions. It labelled more of it assisted in the middle and more of it generated at the end. Assisted characters count half as much in the document score. Moving the passage took the score from 9.95% to 12.64%, across the 10% boundary between Human and Mixed.


## What happens when an excerpt becomes part of a longer text?

Anagram labelled 29 of 30 generated excerpts Mixed or AI when it saw them alone. After we inserted the exact same excerpts into longer human texts, only five of those 30 documents received either label. The detector still marked at least part of the inserted passage in 21 cases.

| Generated words | Excerpt alone labelled Mixed or AI | Insertion with at least one character flagged | Whole document labelled Mixed or AI |
|---|---:|---:|---:|
| 75 | 10 of 10 | 5 of 10 | 0 of 10 |
| 150 | 9 of 10 | 7 of 10 | 0 of 10 |
| 300 | 10 of 10 | 9 of 10 | 5 of 10 |

We took the first 75, 150 and 300 words of each of the ten rewrites. For each length, we tested the excerpt alone and then inserted it near the middle of a different original. We used the same five pairings at every length and for both generators. We repeated the procedure with excerpts of the five human originals as controls. All 90 cases passed the language check.

Anagram marked no characters in the 30 human control cases or in the surrounding original prose. These controls test whether inserting an unrelated passage triggered a flag. They leave open what happens when a human editor improves the wording of the same text.

Two things changed when we added context. Short passages made up less of the document, so even a fully marked passage could fall below the document threshold. Anagram also marked less of the passage itself. For example, across the ten 75-word excerpts, the mean proportion of assessed characters marked fell from 81% alone to 37% inside another text. Each passage counts equally. The lengths overlap and the passages come from only ten rewrites of five sources.
