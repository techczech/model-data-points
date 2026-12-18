---
id: 2026-12-18-anagram-pangram
title: "Can Anagram tell when AI wrote the whole text?"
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
  [Anagram](https://huggingface.co/cal-data-audit/anagram-detector) is an open-weight detector of AI writing in English that runs on a laptop.
  The [Anagram research report](https://anagram.cal-data-audit.org/) describes how the team built a local alternative
  to [Pangram](https://www.pangram.com/). Both tools label individual passages as well as the whole document.
  We had already checked the same texts with two versions of Pangram.
  Would Anagram distinguish a text written entirely by AI from one that AI had only edited?
context: >-
  We chose five English texts by one writer from an archive of work dated before 2023.
  They ranged from 1,142 to 1,269 words and included three thesis extracts.
  For each text we kept the original and made four more versions, giving us 25 English documents.
method: |
  For the ten clarity edits, GPT-6 Astra and ChatGPT Instant each received the original prose and instructions to improve its clarity.

  For the ten entirely AI-written texts, each model received the same outline of about 300 words and the same style instructions. Neither saw the original prose in that session. Astra had helped prepare the outlines. The ideas came from the writer, but the models wrote the prose of the new texts, which ran from 1,058 to 1,172 words.

  We checked that the files matched the ones Pangram had scored, then ran Anagram Ettin 400M locally. We compared each detector’s verdict for the whole document. In two separate tests we also measured how much of a passage Anagram marked when we inserted it into an original.
headline: >-
  Of ten English texts written entirely by AI from outlines, Anagram labelled six AI, four Mixed and none Human.
  It labelled all five originals and all ten texts edited by AI for clarity Human.
results:
  columns: ["Detector", "Originals labelled Human", "AI edits labelled Human", "AI-written labelled Human", "AI-written labelled Mixed", "AI-written labelled AI"]
  rows:
    - ["Anagram 400M", "5 of 5", "10 of 10", "0 of 10", "4 of 10", "6 of 10"]
    - ["Pangram 3.3.2", "5 of 5", "10 of 10", "7 of 10", "3 of 10", "0 of 10"]
    - ["Pangram 4.0", "5 of 5", "10 of 10", "0 of 10", "2 of 10", "8 of 10"]
caveats:
  - "The two writing models used the same five outlines. These ten texts tell us little about other writers, other generators or writing from a short prompt."
  - "Anagram skipped all 25 Czech files and one English placement on language grounds. The separate Pangram 3 comparison includes the five Czech originals and their ten edits."
  - "The detectors use different rules for assigning passage labels. Neither detector measures whether an edit preserves meaning."
suggests: >-
  If we count any sign of AI writing, Anagram picked up all ten texts. If we require an AI verdict, it picked up six.
  A Human verdict also covered every clarity edit. It cannot tell us whether the writer used AI to revise the prose.
status: complete
sources:
  - data/2026-12-18-anagram-pangram-results.csv
  - data/2026-12-18-anagram-pangram-edits.csv
  - data/2026-12-18-anagram-pangram-positions.csv
  - data/2026-12-18-anagram-pangram-length.csv
  - https://www.pangram.com/
  - https://anagram.cal-data-audit.org/
  - https://huggingface.co/cal-data-audit/anagram-detector
---

## Why did a fully AI-written text get a Mixed verdict?

Anagram labels passages as human, AI-assisted or AI-generated. It counts each generated character once and each assisted character as half, then divides by the number of characters it assessed. A score of 10% or less gives Human. A score of 80% or more gives AI. Anything in between gives Mixed.

Take the first English text that Astra wrote from an outline. Anagram marked 85% as assisted and only 5% as generated. That gave the document a score of about 48%, well inside the Mixed range. Pangram 4 also called it Mixed, but marked 68% as generated. Pangram 3 called the whole thing Human. The bars show how each detector classified the text it assessed.

[How three detectors labelled one text written by AI](../data/2026-12-18-anagram-pangram-results.csv)

Anagram and Pangram 4 agreed on 23 of 25 document verdicts. On two rewrites of the same original, Anagram returned Mixed and Pangram 4 returned AI. Across the ten AI-written texts, Anagram marked an average of 65% of the text generated and 21% assisted. Pangram 4 marked 90% generated and 9% assisted. Each document counts equally.

## What changed after a clarity edit?

Anagram marked no passage in the clarity edits. Yet its underlying assistance score rose for all ten edits compared with their own originals. We averaged segment scores by character length. The median rose from 0.000034 for originals to 0.000363 for edits. These small scores cannot establish authorship. We chose to look at these scores after seeing the verdicts. We have no comparable set of human clarity edits.

Pangram 3.3.2 also gave every clarity edit a higher assistance score than its original, including the edits of five Czech texts that Anagram skipped. Pangram 3 labelled all ten originals and all twenty edits Human.

Each row compares two edits of the same original. Pangram 3 scores short sections of text called windows. We averaged the window scores for each edit and divided by the average for its original. The bars use a logarithmic scale from 1× (unchanged) to 30×. The largest increase was from 0.0025 to 0.069. The score cannot tell us what proportion of the words AI wrote.

[How much did Pangram 3’s assistance score rise after editing?](../data/2026-12-18-anagram-pangram-edits.csv)

## Moving the same passage

We took one passage of 147 to 188 words from each text Astra wrote from an outline and inserted it at five paragraph boundaries in the corresponding original. We also scored the five passages and the five originals separately. We counted assessed characters marked AI-assisted or AI-generated inside and outside the insertions.

Each row follows one passage. The percentage shows how much of that passage Anagram marked. The verdict applies to the whole document. Anagram skipped one placement because of its language check.

[What changes when the same passage moves?](../data/2026-12-18-anagram-pangram-positions.csv)

Anagram marked at least part of all 24 insertions it assessed and none of the surrounding original prose. It labelled 14 whole documents Mixed and ten Human. For one 177-word passage, it marked 20% in the middle and 95% at the end. The whole document received Human both times.

Anagram marked all 1,070 assessed characters of the 149-word passage both in the middle and at the end. It labelled more of the passage assisted in the middle and more of it generated at the end. Assisted characters count half as much in the document score. Moving the passage took the score from 9.95% to 12.64%, across the 10% boundary between Human and Mixed.


## What happens when an excerpt becomes part of a longer text?

We took the first 75, 150 and 300 words of each of the ten AI-written texts. For each length, we tested the excerpt alone and then inserted it near the middle of a different original. We used the same five pairings at every length and for both generators. We repeated the procedure with excerpts of the five human originals as controls. All 90 cases passed the language check.

Anagram labelled 29 of 30 generated excerpts Mixed or AI when it saw them alone. After we inserted the exact same excerpts into longer human texts, five documents received Mixed and none received AI. The detector still marked at least part of the inserted passage in 21 cases.

[Does Anagram flag the same writing in a longer document?](../data/2026-12-18-anagram-pangram-length.csv)

At 75 and 150 words, every document received a Human verdict. At 300 words, five of the ten received Mixed.

Anagram marked no characters in the 30 human control cases or in the surrounding original prose. These controls test whether inserting an unrelated passage triggered a flag. They leave open what happens when a human editor improves the wording of the same text.

Two things changed when we added context. Short passages made up less of the document, so even a fully marked passage could fall below the document threshold. Anagram also marked less of the passage itself. For example, across the ten 75-word excerpts, the mean proportion of assessed characters marked fell from 81% alone to 37% inside another text. Each passage counts equally. The lengths overlap and the passages come from only ten rewrites of five sources.
