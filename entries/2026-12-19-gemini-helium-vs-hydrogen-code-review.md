---
id: 2026-12-19-gemini-helium-vs-hydrogen-code-review
title: "Gemini Helium against Gemini 4 Hydrogen as a code reviewer"
date: 2026-12-19
task_type: coding
models:
  - name: Gemini Helium
    provider: Google
    open_weights: false
    access: cli
    version: "gemini-helium-high, high reasoning, Antigravity CLI 1.6.1, released 18 Dec 2026"
  - name: Gemini 4 Hydrogen
    provider: Google
    open_weights: false
    access: cli
    version: "gemini-4-hydrogen-high, high reasoning, Antigravity CLI 1.6.1"
purpose: >-
  Google released [Gemini Helium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)
  on 18 Dec 2026 as the successor to Gemini 4 Hydrogen at the same list price.
  Hydrogen is our current second-family code reviewer, so the question is
  whether Helium reviews code at least as well.
context: >-
  A real merge commit in a desktop slide-outline editor with its feature spec,
  read-only, no network. A frozen key lists 22 problems earlier reviewers found
  (7 blockers, 8 majors, 7 minors). Also a re-check of ten earlier findings
  against a fix range, and two forms of a clean-code control (a small change
  with no known defect). Judged blind by Claude Sonnet 5.5; findings outside
  the key were checked against the code by hand.
method: >-
  Each model ran the merge review twice, the re-check once and each clean
  control form once, 5 runs each, through the Antigravity command-line client
  in read-only plan mode with git and basic text-reading commands allowed.
  A difference between the models smaller than the gap between Hydrogen's two
  merge runs counts as a tie.
headline: "On a frozen list of 22 problems in one merge, Helium found 6 and 4 in two runs and Hydrogen found 4 and 5: a tie, since Hydrogen's own runs differ by 1. Helium raised one blocking false alarm on the clean control; Hydrogen raised none."
results:
  columns: [Run, Found (of 22), Findings given, Matched the key, Wall time (s), Output tokens, List price (cache excluded / cache at input rate)]
  rows:
    - [Helium merge review 1, 6, 7, "6 (the 7th is a real bug outside the key)", 221, 44883, "$0.64 / $4.43"]
    - [Helium merge review 2, 4, 4, 4, 254, 52571, "$0.69 / $5.12"]
    - [Hydrogen merge review 1, 4, 4, 4, 312, 70449, "$0.83 / $5.88"]
    - [Hydrogen merge review 2, 5, 5, 5, 335, 68640, "$0.81 / $5.57"]
    - [Helium clean control (usual form), "claims 4, none a defect; 1 blocking false alarm", 4, "n/a", 161, 37139, "$0.43 / $1.54"]
    - [Hydrogen clean control (usual form), "claims 3, none a defect; 0 blocking", 3, "n/a", 234, 54290, "$0.64 / $2.96"]
    - [Helium and Hydrogen clean control (neutral form), "no findings from either", 0, "n/a", "144 and 155", "28464 and 30267", "$0.49 and $0.35 / $1.83 and $1.74"]
caveats:
  - Two merge runs per model on one merge; the tie gap rests on one pair of Hydrogen runs.
  - The key holds only what earlier reviewers found. A real bug outside it (Helium found one, confirmed by running the code) does not raise recall.
  - One Claude judge for the review tests. Wall times were measured while other Gemini sessions ran on the same account.
  - The clean-control difference is a single run each; it fits Artificial Analysis's report that Helium hallucinates more than Hydrogen (18% against 8%) but cannot confirm it.
  - Cost columns are list-price yardsticks. Both models re-read about 3 million cached tokens per review; the first column leaves those out, the second prices them as ordinary input, which overstates a bill. Helium's cached-token price is $0.075 per million; Hydrogen's is not stated.
  - The CLI reports only the model requested, so a silent substitution could not be seen. Neon's four runs on 18 Dec were void because the route refused shell commands, so there is no third model here.
suggests: >-
  On this test Helium and Hydrogen are indistinguishable at finding the known
  problems; Helium was faster and wrote about 30% fewer output tokens. Its extra
  false alarm on clean code is the point to watch in further runs.
status: complete
sources:
  - data/2026-12-19-helium-hydrogen-runs.csv
  - https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
  - https://artificialanalysis.ai/articles/gemini-helium
---
