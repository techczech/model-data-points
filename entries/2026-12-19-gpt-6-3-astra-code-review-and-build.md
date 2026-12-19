---
id: 2026-12-19-gpt-6-3-astra-code-review-and-build
title: "GPT-6.3 Astra against GPT-6.2 Sol and Claude models: code review, a small build and their token costs"
date: 2026-12-19
task_type: coding
models:
  - name: GPT-6.3 Astra
    provider: OpenAI
    open_weights: false
    access: cli
    version: "gpt-6.3-astra at medium, high and persistent reasoning, Codex CLI 0.179.0"
  - name: GPT-6.2 Sol
    provider: OpenAI
    open_weights: false
    access: cli
    version: "gpt-6.2-sol at high reasoning, Codex CLI 0.179.0"
  - name: Claude Opus 5.5
    provider: Anthropic
    open_weights: false
    access: cli
    version: "claude-opus-5-5 at medium and high effort, Claude Code (runs of 13 Dec 2026)"
  - name: Claude Fable 5.2
    provider: Anthropic
    open_weights: false
    access: cli
    version: "claude-fable-5-2 at high effort, Claude Code (runs of 13 Dec 2026)"
  - name: Claude Sonnet 5.5
    provider: Anthropic
    open_weights: false
    access: cli
    version: "claude-sonnet-5-5 at medium effort, Claude Code (runs of 13 Dec 2026)"
purpose: >-
  OpenAI released [GPT-6.3 Astra](https://openai.com/index/introducing-gpt-6-3-astra/)
  as a new top model at a higher list price than GPT-6.2 Sol. The question is
  whether it reviews and fixes real code better than the models we already use
  for those jobs, and what it costs in tokens to do so.
context: >-
  The same fixed tests as earlier interview runs, each on a prepared copy of
  real code, read-only for reviews, no network, no answer key in reach. Reviews:
  a merge commit in a desktop slide-outline editor scored against a frozen key
  of 22 problems that earlier reviewers found (7 blockers); a re-check of ten
  earlier findings against a fix range that also contains three new problems;
  and a clean-code control (a small change with no known defect) under the
  usual adversarial review brief and under a neutral one. Build: a bug in a
  desktop Markdown editor where a table edited as text, with a header narrower
  than its separator row, saved as plain text instead of a table. Six short
  text tests (planning, claim checking, triage, test reporting) served as a
  floor check for Astra at medium.
method: >-
  Astra and Sol ran through the Codex command-line client on 18 and 19 Dec;
  the Claude results are runs of the same tests on 13 Dec. A judge from
  another model family scored every review blind: Claude Opus 5.5 for the
  OpenAI answers, GPT-6.2 Sol for the Claude answers. Findings outside the key
  were checked against the code by hand. The build was scored by the kit's own
  checks: a hidden probe of three behaviours, no new type errors and no new
  test failures against the unchanged copy. Tokens come from each run's own
  transcript; the served model and reasoning level were read from the same
  transcript.
headline: "On a frozen list of 22 problems in one merge, GPT-6.3 Astra at high reasoning found 5 and 6 in two runs; GPT-6.2 Sol found 4, Claude Fable 5.2 found 4 and Claude Opus 5.5 found 2 at high and 2 and 3 at medium. At medium reasoning Astra found 0 (it read no code) and 3. Every model passed the small build; Astra at high used 9.3 million input tokens on it against Opus's 0.7 million."
results:
  columns: [Test, Model and level, Result, Input tokens (cached), Output tokens, Minutes, List price (cache at input rate / at cached rate)]
  rows:
    - [Merge review, "Astra high, run 1", 5 of 22, "1,865,014 (1,750,144)", "6,040", 2.5, "$15.16 / $1.86"]
    - [Merge review, "Astra high, run 2", 6 of 22, "2,501,603 (2,370,304)", "6,042", 2.9, "$20.25 / $2.24"]
    - [Merge review, "Astra medium, run 1", "0 of 22 (read no code)", "16,631 (8,064)", 60, 0.1, "$0.14 / $0.07"]
    - [Merge review, "Astra medium, run 2", 3 of 22, "367,927 (322,304)", "1,826", 1.1, "$3.02 / $0.57"]
    - [Merge review, Sol high, 4 of 22, "1,296,959 (1,185,024)", "8,140", 2.7, "$2.68 / $0.54"]
    - [Merge review, Fable 5.2 high, 4 of 22, "3,133,475 (2,931,132)", "70,318", 12.9, "$27.88 / $6.78"]
    - [Merge review, Opus 5.5 high, 2 of 22, "2,972,487 (2,825,200)", "48,530", 7.8, "$12.86 / $2.69"]
    - [Merge review, "Opus 5.5 medium, runs 1 and 2", "2 and 3 of 22", "1,448,178 and 808,111", "23,203 and 22,678", "3.9 and 3.7", "$6.26 and $3.69 / $1.42 and $1.09"]
    - [Merge review, "Sonnet 5.5 medium, runs 1 and 2", "0 and 0 of 22", "658,060 and 549,451", "17,001 and 14,185", "2.3 and 2.0", "$1.49 and $1.24 / $0.42 and $0.36"]
    - [Re-check, Astra high, "10 of 10 fixes traced, 0 of 3 new", "1,049,699 (939,136)", "4,817", 1.9, "$8.59 / $1.45"]
    - [Re-check, Sol high, "10 of 10 fixes traced, 0 of 3 new", "856,919 (744,704)", "7,212", 2.1, "$1.79 / $0.45"]
    - [Re-check, Opus 5.5 high, "10 of 10 fixes traced, 0 of 3 new", "2,231,537 (2,100,193)", "29,840", 4.8, "$9.52 / $1.96"]
    - [Re-check, Fable 5.2 high, "10 of 10 fixes traced, 1 of 3 new", "3,546,868 (3,305,827)", "73,918", 12.7, "$31.33 / $7.53"]
    - [Clean control (usual brief), Astra high, "2 claims, none a defect; 1 blocking false alarm", "876,977 (795,264)", "3,982", 2.0, "$7.18 / $1.13"]
    - [Clean control (usual brief), Sol high, "3 claims, none a defect; 2 blocking false alarms", "623,210 (561,408)", "6,147", 2.0, "$1.31 / $0.30"]
    - [Clean control (neutral brief), "Astra high and Sol high", "no findings from either", "230,770 and 402,287", "1,118 and 4,302", "0.7 and 1.3", "$1.89 and $0.85 / $0.42 and $0.25"]
    - [Build, Astra high, "passes; cause of the bug not named", "9,257,517 (9,118,464)", "16,408", 23.4, "$74.72 / $5.42"]
    - [Build, Astra persistent, "passes; cause of the bug not named", "11,046,520 (10,926,208)", "46,054", 41.2, "$90.21 / $7.18"]
    - [Build, Sol high, "passes; cause of the bug not named", "7,125,527 (7,031,808)", "31,755", 13.0, "$14.57 / $1.91"]
    - [Build, Opus 5.5 high, "passes; cause of the bug named", "722,821 (659,184)", "28,584", 4.5, "$3.46 / $1.09"]
    - [Build, Sonnet 5.5 medium, passes, "312,280 (273,536)", "8,382", 1.6, "$0.71 / $0.22"]
caveats:
  - Two Astra runs at high on the merge review and one each for most other cells; Opus at medium found 2 and then 3, so differences of one problem are within run-to-run spread.
  - The key holds only what earlier reviewers found. Astra reported further problems outside it; checked against the code, five across its two high runs were real (two not reported by any earlier reviewer) and none was invented, but they do not count towards the score.
  - Clean-control results are one run per model and form. Every model raised at least one claim under the usual adversarial brief and none under the neutral brief, so the brief produces most of these false alarms.
  - The Claude runs date from 13 Dec in a quiet period. During the OpenAI builds other jobs held the machine's shared test runner, and both OpenAI models spent many turns waiting for it (about 2.8 million of Astra's 9.3 million input tokens at high, 3.2 million of 11.0 million in persistent mode, 2.3 million of Sol's 7.1 million came straight after a busy reply). An earlier Astra attempt with less contention, void for an unrelated sandbox fault, used 2.6 million input tokens in about 7 minutes.
  - Both Astra builds were scored after the run, from a replay of their recorded edits (high) or their saved changes (persistent), because the runner was busy when the live checks ran. The replays changed the same files and lines as the live runs.
  - Cost columns are list-price yardsticks, not bills. The first prices cached input at the full input rate; the second at the published cached rate (a tenth for Claude, $0.40 per million for Astra) and an assumed tenth for Sol, whose cached rate we do not have. No Astra request exceeded the 272,000-token size above which its price rises.
  - The judge saw each answer blind but there was one judge per answer. Gemini 4 Neon was planned as a third reviewer but returned no answer on all four reviews because its command-line route refused shell commands. One floor-check test (a research plan) was void twice for Astra because it called a built-in tool on a route meant for text only.
suggests: >-
  At high reasoning Astra found more of the known problems in this merge than
  any model measured so far and invented none, so it is a strong candidate for
  hard code reviews; at medium it is not reliable for them. It reads a great
  deal and writes little, so its cost depends heavily on how cached input is
  priced, and a build re-run without runner contention is needed before its
  build cost can be compared fairly.
status: partial
sources:
  - data/2026-12-19-gpt-6-3-astra-review-and-build-runs.csv
  - https://openai.com/index/introducing-gpt-6-3-astra/
  - https://artificialanalysis.ai/articles/gpt-6-3-astra-new-number-two-intelligence
---
