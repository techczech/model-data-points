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
  Can a local detector distinguish an AI edit of an existing text from a new
  version written by AI from an outline?
context: >-
  The first available set covers one English original and four versions based on it.
  GPT-6 Astra and ChatGPT Instant each edited the original for clarity and separately
  wrote a new version from the same outline without seeing the original prose.
method: >-
  Anagram ran locally on the same files previously assessed by both versions
  of Pangram. Input hashes were checked against the original records. The table
  counts documents labelled Mixed or AI by each detector. Only the first five
  verdicts were available for comparison when the connection to the scoring machine dropped.
headline: >-
  Anagram and Pangram 4 labelled both rewrites Mixed and both clarity edits Human.
  Pangram 3 labelled all five documents Human.
results:
  columns: ["English texts", "Anagram 400M", "Pangram 3.3.2", "Pangram 4.0"]
  rows:
    - ["First original", "0 of 1", "0 of 1", "0 of 1"]
    - ["Its clarity edits", "0 of 2", "0 of 2", "0 of 2"]
    - ["Its rewrites", "2 of 2", "0 of 2", "2 of 2"]
    - ["All five originals", "pending", "0 of 5", "0 of 5"]
    - ["All clarity edits", "pending", "0 of 10", "0 of 10"]
    - ["All rewrites", "pending", "3 of 10", "10 of 10"]
caveats:
  - "The first three rows cover a single source and are included in the full sample below them. All five originals come from one writer."
  - "A Human verdict can include passages marked as AI-assisted. The detectors use different thresholds."
  - "Anagram is intended for English. The Czech part of the earlier experiment is excluded."
suggests: >-
  Compare passage labels as well as document verdicts. On the Astra rewrite,
  Anagram labelled 85% of the assessed text AI-assisted and 5% AI-generated.
  Pangram 4 labelled 32% AI-assisted and 68% AI-generated. Both called the document Mixed.
status: partial
sources:
  - data/2026-12-18-anagram-pangram-results.csv
  - https://anagram.cal-data-audit.org/
  - https://huggingface.co/cal-data-audit/anagram-detector
---
