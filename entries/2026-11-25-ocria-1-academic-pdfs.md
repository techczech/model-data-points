---
id: 2026-11-25-ocria-1-academic-pdfs
title: "OCRia-1, Docling and MinerU on academic PDFs"
date: 2026-11-25
task_type: ocr
models:
  - name: OCRia-1
    provider: LlamaIndex
    open_weights: true
    access: local
    version: "llamaindex/ocria-1:bf16, Ollama 0.40.17"
  - name: Docling
    provider: Docling project
    open_weights: true
    access: cli
    version: "2.93.0, formula enrichment disabled"
  - name: MinerU
    provider: OpenDataLab
    open_weights: true
    access: cli
    version: "3.1.9 (MinerU2.5-Pro model)"
purpose: "[OCRia-1](https://ollama.com/llamaindex/ocria-1) converts page images into text. Can it preserve the numbers, layout and equations in academic papers? We compared its Markdown output with [earlier runs of Docling and MinerU](https://datapoints.semanticmachines.fyi/ocr-comparison/) on the same papers."
context: >-
  The same 10 academic documents totalled 174 pages. They included two-column
  papers, two table-heavy papers, two maths-heavy papers, one scanned book
  chapter, a long report and a Spanish-language paper. OCRia-1 ran on an
  Apple M4 Max. The earlier tools ran on an NVIDIA DGX Spark.
method: >-
  OCRia-1 received one 210 DPI page image per request and produced Markdown.
  The earlier tools received the PDFs. For the follow-up, one checker compared
  the saved output with the rendered pages for eight numbered tables, ten
  displayed equations and two pages of two-column text.
headline: >-
  OCRia-1 and MinerU got all 382 checked cells and all ten equations right.
  OCRia-1 changed the structure of four tables.
results:
  columns: [Tool, Wrong cells / checked, Tables missing / 8, Tables with structure errors / 8, Equations wrong / 10, Equations missing / 10]
  rows:
    - [OCRia-1, "0 / 382", 0, 4, 0, 0]
    - [Docling, "12 / 382", 0, 8, 0, 10]
    - [MinerU, "0 / 382", 0, 0, 0, 0]
caveats:
  - One set of documents, one run per tool and one checker for the page comparison.
  - The timing scopes and hardware differ, so speeds cannot be compared like for like.
  - Word error rate includes differences in reading order, formula syntax and the PDF text layer. The scan reference came from OCRmyPDF and can itself contain errors.
  - The number of emitted tables measures output blocks. A source table can be split across blocks.
  - Six of the eight tables had more than 60 populated cells. The score covers the leading cells in those tables.
suggests: >-
  Correct sampled cell values can coexist with incorrect row groups or table
  boundaries. The equation results apply to the tested configurations.
status: complete
sources:
  - https://datapoints.semanticmachines.fyi/ocr-comparison/
  - https://ollama.com/llamaindex/ocria-1
  - https://huggingface.co/llamaindex/OCRia-1/blob/2b133ff86040704cec5dce1b3c99eec5c7268217/prompt.txt
  - https://huggingface.co/llamaindex/OCRia-1/blob/2b133ff86040704cec5dce1b3c99eec5c7268217/LICENSE
---

## What did the page check measure?

The eight numbered tables came from two papers. The checker took the first
four from each in page order and filled two spare places with the next two
numbered tables in the paper that had more. The cell check covered up to 60
populated cells per table in reading order, including labels and headers.
The structure check covered each whole table, including heading tiers,
merged cells and whether the panels stayed together.

OCRia-1 had two tables with incorrect spans and split two further tables into
separate panels. Docling's 12 cell errors included eight confidence intervals
with corrupted signs or separators. The checker compared the first five
displayed equation blocks in each of two maths-heavy papers for mathematical
meaning. Docling had formula enrichment disabled and left ten placeholders.

On the first two pages of a two-column paper, OCRia-1 and MinerU kept the body
text in order on both pages. Docling interrupted a sentence with the
correspondence note on page one and moved two subsections ahead of the end of
the introduction on page two. MinerU joined the paragraph across the page
break and put the page-two caption after that paragraph.

## What did the ten-document run measure?

The full run also measured elapsed time and compared the extraction with the
PDF text layer on nine documents and with the OCRmyPDF text layer on the
scan. Word error rate counts word insertions, deletions and substitutions
relative to that reference. The comparison keeps the extraction's word
order. The following table uses the same references as the
[earlier OCR comparison](/ocr-comparison/). Unlimited-OCR 2 took part in that
run and was outside the follow-up page check.

| Tool | Total elapsed time | Seconds per page | Word error rate, digital PDFs | Word error rate, scan | Table blocks emitted |
|---|---:|---:|---:|---:|---:|
| OCRia-1 | 123.8 min | 42.68 | 24.99% | 17.43% | 151 |
| Docling | 3.5 min | 1.22 | 21.88% | 37.54% | 81 |
| Unlimited-OCR 2 (SGLang) | 30.9 min | 10.66 | 22.65% | 19.34% | 84 |
| MinerU | 61.7 min | 21.28 | 27.35% | 17.64% | 153 |

OCRia-1 completed all 174 page requests, with zero failures and zero
truncations. Its elapsed time includes image rendering and writing the
output after the model was loaded. Its word scores include text that the
model tagged as page headers, footers or page numbers. Removing only that
tagged text gives 25.54% on the digital PDFs and 17.77% on the scan.

## What prompt did OCRia-1 receive?

The request sent one image and an empty user-text field. The Ollama tag
bundles the transcription instructions and the run had thinking disabled.
The [model card's system prompt](https://huggingface.co/llamaindex/OCRia-1/blob/2b133ff86040704cec5dce1b3c99eec5c7268217/prompt.txt)
starts with this line.

> Transcribe this Page in markdown, be as accurate as possible in your transcription, do not describe/summarize.

The weights are available under a [licence](https://huggingface.co/llamaindex/OCRia-1/blob/2b133ff86040704cec5dce1b3c99eec5c7268217/LICENSE)
that permits personal use, research and evaluation, requires a separate
licence for production use by organisations above US$2 million in
prior-year gross revenue or total funding, and is not open source.
