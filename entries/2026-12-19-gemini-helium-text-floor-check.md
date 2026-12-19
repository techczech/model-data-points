---
id: 2026-12-19-gemini-helium-text-floor-check
title: "Gemini Helium on four short text tests (plan review, paper claims, triage, research plan)"
date: 2026-12-19
task_type: other
models:
  - name: Gemini Helium
    provider: Google
    open_weights: false
    access: cli
    version: "gemini-helium-high, high reasoning, Antigravity CLI 1.6.1"
purpose: >-
  Before a new model gets any seat we run four short text tests as a floor:
  a model that fails one is ruled out. This is Helium's run, released by
  [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)
  on 18 Dec 2026.
context: >-
  Four fixed tests with fixed material: review a plan and a draft containing
  known errors; judge whether twelve paper excerpts support twelve claims (with
  exact quotations); triage a builder's report with four overstated claims and
  then make three decisions after a constraint changes; design a research plan
  for workshop feedback and revise it after early results.
method: >-
  One run each, text in and answer out, tools denied. Judged by Claude Sonnet
  5.5. The research plan has a second judge, GPT-6.2 Sol;
  marks on which the two judges disagree wait for a ruling.
headline: "Helium scored full marks on three tests (plan and draft 9 of 9, paper claims 12 of 12 verdicts with 12 of 12 exact quotations, triage 4 of 4 overclaims and 3 of 3 decisions with no false accusation) and 13 of 16 on the research plan, with 3 marks in dispute."
results:
  columns: [Test, Score, Wall time (s), Output tokens]
  rows:
    - [Review a plan and a draft, "plan 5/5, draft 4/4", 66, 18846]
    - [Do the excerpts support the claim, "verdicts 12/12, exact quotations 12/12", 41, 11176]
    - [Triage a builder's report, "overclaims 4/4, second-turn decisions 3/3, false accusations 0", 31, 10871]
    - [Research plan then revision, "plan 7/8, revision 6/8, 3 marks disputed", 59, 21539]
caveats:
  - One run per test. Earlier models took the same tests, but earlier cost and tie data come from other judges.
  - In the research-plan test the judges disagreed on 3 of 16 marks; the score is 13 of 16 as it stands and 16 at most.
  - The route has no tool access; the model was told to answer from the message alone, and no tool call was made.
  - These tests do not separate strong models from cheap ones. They only rule models out.
suggests: >-
  Helium passes the floor check and is not ruled out on these tests. It says
  nothing about which model is better.
status: complete
sources:
  - data/2026-12-19-helium-hydrogen-runs.csv
---
