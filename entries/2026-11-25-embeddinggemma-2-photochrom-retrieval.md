---
id: 2026-11-25-embeddinggemma-2-photochrom-retrieval
title: "EmbeddingGemma 2 retrieval across catalogue descriptions and Photochrom pictures"
date: 2026-11-25
task_type: local-models
models:
  - name: EmbeddingGemma 2
    provider: Google
    open_weights: true
    access: local
    version: "914f7f89142e33e77833254d9c9b90c3cef7303b, 768-dimensional float32, Sentence Transformers 6.1.0 on Apple MPS"
purpose: >-
  Measure document and photo search beyond a seven-query shape smoke test,
  and compare reciprocal-rank fusion with the two rankings it combines.
context: >-
  Apple M4 Max. A public archive with 355 Library of Congress Photochrom prints,
  three Project Gutenberg books and two Internet Archive PDFs.
method: >-
  In round 1, freeze 51 catalogue-labelled queries before scoring, with 41 answerable and
  10 absent. Embed the 360 catalogue descriptions and 355 photographs.
  Query with words, a picture, or an equally weighted combination of the two
  embeddings. Exclude the picture seed from all rankings for that query.
  Compare cosine rankings and reciprocal-rank fusion over the first 40 of each
  list, with all methods scored at ranks 1, 5 and 10. Full MRR uses all candidates.
headline: >-
  In round 1, catalogue text recalled 92.7% of labelled items at ten, versus
  87.8% for the shipped fusion function with joined item inputs and 72.8% for pictures.
  On picture queries, fusion added
  a net half-target at ten in query-normalised units and trailed pictures at five.
  Round 1 queries reused catalogue names. In round 2, without them, fusion led at
  eight: 83.7% against 72.4% for text with joined items, and 77.2% against 76.0%
  with separate picture and text results.
results:
  columns: [Candidate ranking, Recall at 1, Recall at 5, Recall at 10, MRR at 10, Full MRR]
  rows:
    - [Combined, "56.1%", "76.8%", "87.8%", "0.735", "0.732"]
    - [Catalogue text only, "73.2%", "90.2%", "92.7%", "0.878", "0.881"]
    - [Picture only, "48.0%", "69.5%", "72.8%", "0.649", "0.655"]
caveats:
  - The labeller knew the seven-query smoke test from 2 November on the same model and archive. Round 1 labels were frozen before scoring and received no independent relevance assessment.
  - Fifteen of 17 answerable typed queries contain the target’s distinctive catalogue name. Ten of 12 answerable mixed queries use the target’s distinguishing caption term. This favours catalogue text at rank one.
  - Multi-target queries cap recall at one at 86.2% overall, 84.3% for typed queries, 80.6% for pictures and 94.4% for mixed queries.
  - The test uses the shipped fusion function with experimental inputs. A photo’s sidecar and pixels shared an item ID and could receive two votes. The shipped search keeps the JPEG and Markdown results separate. The test also summed mixed query vectors and used 40 candidates per view for a page of ten. The shipped search uses words or a picture, with a default page of eight and 32 candidates per view. The test used one vault, dropped the seed and skipped live reachability checks.
  - The five documents were represented by catalogue descriptions. The picture ranking could not return them.
  - The top cosine ranges for answerable and absent queries overlapped. The search included no rejection rule.
suggests: >-
  When text and images share an item ID, two votes can push a text-only record
  down the ranking. The picture-query gain was small at ten and reversed at five
  (70.8% for fusion and 73.6% for picture-only). On queries without catalogue
  names, fusion gave a small gain at eight and, on typed words, tied with text.
status: complete
sources:
  - data/2026-11-25-embeddinggemma-2-photochrom-retrieval-queries.csv
  - data/2026-11-25-embeddinggemma-2-photochrom-retrieval-prompt.md
  - https://www.loc.gov/pictures/collection/pgz/
  - https://huggingface.co/google/embeddinggemma-2
---

The catalogue ranking placed all five documents first. Fusion returned two in its first ten and none first. For the 12 picture queries, recall at ten was 86.1% with fusion, 75.0% with catalogue text and 81.9% with pictures. An independent reviewer recomputed every round 1 number and all 153 top-ten lists from the saved cosines with no differences.

The model writes no text: each query's input is the exact text or picture it was sent, set out in [the exact inputs](/data/2026-11-25-embeddinggemma-2-photochrom-retrieval-prompt.md). The [per-query file](/data/2026-11-25-embeddinggemma-2-photochrom-retrieval-queries.csv) has one row per query and condition: the words sent to the model with their prefix, the picture sent, the labelled answers, and the first labelled rank on the first page for each method. An empty rank means the first page contained no labelled hit. Absent-answer rows have three empty ranks.

A follow-up froze a second set of descriptions without distinctive catalogue terms. The same item-level method reached 83.7% recall at eight with fusion, 72.4% with text and 78.5% with pictures. With separate JPEG and Markdown results, words or picture input, and an eight-result page, recall at eight was 77.2% for fusion, 76.0% for text and 65.4% for pictures. Text here is the ranking of Markdown passages for every query, picture-seeded ones included; on typed queries fusion and text tied at rank one (41.2% each). All five document sidecars remained first in the latter fusion ranking. The two follow-up conditions also use different text inputs and candidate budgets.
