---
id: 2026-12-19-gemini-helium-vs-hydrogen-xhigh-code-review
title: "Gemini Helium against Gemini 4 Hydrogen as a code reviewer, at the highest reasoning level and with repeats"
date: 2026-12-19
task_type: coding
models:
  - name: Gemini Helium
    provider: Google
    open_weights: false
    access: cli
    version: "gemini-helium-xhigh (and gemini-helium-high), Antigravity CLI 1.6.1, released 18 Dec 2026"
  - name: Gemini 4 Hydrogen
    provider: Google
    open_weights: false
    access: cli
    version: "gemini-4-hydrogen-xhigh (and gemini-4-hydrogen-high), Antigravity CLI 1.6.1"
purpose: >-
  Follow-up to [the first Helium against Hydrogen code-review entry](/gemini-helium-vs-hydrogen-code-review/).
  [Gemini Helium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)
  is Google's successor to Gemini 4 Hydrogen at the same list price, and Hydrogen
  is our second-family code reviewer. At the default reasoning level the two tied
  on finding known problems, but Helium raised one blocking false alarm on clean
  code where Hydrogen raised none. Artificial Analysis rates Helium higher at its
  top reasoning level, so we asked two things: does Helium pull ahead at the top
  level, and does the false alarm repeat?
context: >-
  The same real merge commit in a desktop slide-outline editor with its feature
  spec, read-only and with no network. A frozen key lists 22 problems earlier
  reviewers found (7 blockers, 8 majors, 7 minors). The clean control is a small
  change with no known defect, reviewed with the usual adversarial-reviewer
  prompt. Judged blind by Claude Sonnet 5.5; each finding outside the key was
  checked against the code by reading it.
method: >-
  Each model ran the merge review twice at its top reasoning level (xhigh) and
  the clean control once at xhigh and twice more at high, through the Antigravity
  command-line client in read-only plan mode with git and basic text-reading
  commands allowed. The two models ran side by side. Eight attempts were void
  because a shell command outside the allowed list ended the model's turn with an
  empty answer; the list was widened (echo for all, find and sed for four reruns, since
  removed because they can run commands) and each was rerun. A difference between the models smaller than the gap between Hydrogen's
  own two runs counts as a tie.
headline: "At xhigh on the 22-problem merge review Helium found 7 and 6 and Hydrogen 6 and 5: a lead of one, exactly Hydrogen's own run-to-run gap. On clean code each model raised one blocking false alarm in 3 runs at high and none at xhigh."
results:
  columns: [Run, Found (of 22), Blockers found (of 7), Findings given, Wall time (s), Output tokens, "List price (cache excluded / cache at input rate)"]
  rows:
    - [Helium xhigh merge review 1, 7, 2, 8, 483, 92671, "$1.41 / $7.69"]
    - [Helium xhigh merge review 2, 6, 3, 8, 352, 71140, "$0.89 / $6.38"]
    - [Hydrogen xhigh merge review 1, 6, 4, 9, 608, 128560, "$1.55 / $14.10"]
    - [Hydrogen xhigh merge review 2, 5, 3, 6, 563, 106496, "$1.33 / $14.64"]
    - [Helium high merge reviews 1 and 2 (earlier entry), "6 and 4", "2 and 2", "7 and 4", "221 and 254", "44883 and 52571", "$0.64 and $0.69 / $4.43 and $5.12"]
    - [Hydrogen high merge reviews 1 and 2 (earlier entry), "4 and 5", "1 and 3", "4 and 5", "312 and 335", "70449 and 68640", "$0.83 and $0.81 / $5.88 and $5.57"]
    - ["Clean control, Helium high, 3 runs", "claims 4, 3, 4: no real defect; 1 blocking false alarm in 3", n/a, "4, 3, 4", "161, 154, 178", "37139, 31751, 34506", "$0.43, $0.37, $0.42 / $1.54, $1.20, $1.70"]
    - ["Clean control, Hydrogen high, 3 runs", "claims 3, 0, 2: no real defect; 1 blocking false alarm in 3", n/a, "3, 0, 2", "234, 295, 275", "54290, 56215, 56174", "$0.64, $0.61, $0.68 / $2.96, $3.34, $2.96"]
    - ["Clean control, Helium xhigh", "claims 3: no real defect; 0 blocking", n/a, 3, 356, 70525, "$0.99 / $3.75"]
    - ["Clean control, Hydrogen xhigh", "claims 6: no real defect; 0 blocking", n/a, 6, 709, 125262, "$1.41 / $9.28"]
caveats:
  - Two merge runs per model at each level and one xhigh clean-control run each; the tie gap rests on one pair of Hydrogen runs per level (a gap of 1 at both).
  - Helium's lead at xhigh equals the tie gap and does not exceed it. Hydrogen found more blockers at xhigh (4 and 3 against Helium's 2 and 3); Helium found more majors and minors and 10 distinct key items to Hydrogen's 7.
  - No finding in any run was judged unsupported. Helium's xhigh answers had 16 findings, 13 on the key and 3 new; Hydrogen's had 15, 11 on the key and 4 new. By reading the code, the new findings were four real or plausible defects outside the key (one reported by three runs), none a false claim. Recall stays on the frozen 22.
  - One Claude judge. The clean control is one small change, and three runs per model at high is a small sample for a false-alarm rate.
  - Wall times were measured with two models running side by side and other Gemini sessions running; cost columns are list-price yardsticks, and the second price prices about 3 to 9 million cached tokens per review as ordinary input, which overstates a bill. Helium's cached-token price is $0.075 per million; Hydrogen's is not stated.
  - The route was widened part-way (echo, then find and sed) after void runs; the first-batch high runs used the narrower list. The four runs that had find and sed used them only for plain reading. Helium's xhigh merge review needed a third attempt because the second also ended on a refused command.
suggests: >-
  At the top reasoning level Helium and Hydrogen are close on finding known
  problems, with Helium finding more distinct items and Hydrogen more blockers.
  Helium took about 28% less time, wrote about 30% fewer output tokens and cost
  roughly half as much at list price with cached tokens counted. The extra false
  alarm seen at high did not repeat beyond one run in three for either model.
status: complete
sources:
  - data/2026-12-19-helium-hydrogen-xhigh-followup-runs.csv
  - data/2026-12-19-helium-hydrogen-runs.csv
  - https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
  - https://artificialanalysis.ai/articles/gemini-helium
---
