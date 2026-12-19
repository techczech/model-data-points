---
id: 2026-12-19-gemini-4-neon-code-review-and-four-model-build
title: "Gemini 4 Neon on hard code reviews, and one small build by GPT-6.3 Astra, GPT-6.2 Sol, Gemini 4 Neon and Gemini Helium under the same conditions"
date: 2026-12-19
task_type: coding
models:
  - name: Gemini 4 Neon
    provider: Google
    open_weights: false
    access: cli
    version: "gemini-4-neon-high, Antigravity command-line client"
  - name: Gemini Helium
    provider: Google
    open_weights: false
    access: cli
    version: "gemini-helium-high, Antigravity command-line client"
  - name: GPT-6.3 Astra
    provider: OpenAI
    open_weights: false
    access: cli
    version: "gpt-6.3-astra at high reasoning, Codex CLI 0.179.0"
  - name: GPT-6.2 Sol
    provider: OpenAI
    open_weights: false
    access: cli
    version: "gpt-6.2-sol at high reasoning, Codex CLI 0.179.0"
  - name: Claude Opus 5.5
    provider: Anthropic
    open_weights: false
    access: cli
    version: "claude-opus-5-5 at high effort, Claude Code"
purpose: >-
  An earlier round left two questions open. Gemini 4 Neon gave no answer on
  any code review because its command-line route refused the commands it uses
  to read code. And the build costs of GPT-6.3 Astra and GPT-6.2 Sol were
  inflated because other jobs kept the machine's shared test runner busy. This
  round runs the Neon reviews on a route that lets it read files, and runs one
  small build for four models one at a time, under the same instructions.
context: >-
  The same fixed tests as the earlier round. Reviews: a merge commit in a
  desktop slide-outline editor scored against a frozen key of 22 problems (7
  blockers); a re-check of ten earlier findings in a range that also holds
  three new problems; and a clean-code control under the usual adversarial
  brief and a neutral one. Build: a desktop Markdown editor where a table
  edited as text, with a header narrower than its separator row, was saved as
  plain text instead of a table. The model gets the ticket, the logged text
  that failed and a fresh copy of the code; it passes when a hidden check of
  three behaviours passes and no new type errors or test failures appear.
method: >-
  Reviews were read-only on a prepared copy of the code and judged blind by a
  model from another family (Claude Sonnet 5.5, then Claude Opus 5.5 for the
  merge reviews, which gave the same scores). Builds ran one at a time, each
  started only once the shared test runner was free. Every build model had the
  user's global agent instructions loaded, because the Codex client cannot run
  without its own; the Gemini builds ran inside an outer macOS sandbox that
  allowed writes only to the throwaway copy and network traffic only to
  Google's own hosts. The three builds that failed the hidden check were put through
  a second check that types into the editor's own table panel and presses Done;
  the unchanged code and a passing build were the controls. Tokens come from each run's transcript.
headline: "On a frozen list of 22 problems in one merge, Gemini 4 Neon at high found 7 and 8 in two runs (GPT-6.3 Astra at high: 5 and 6 under the same judge), taking about ten minutes each. On a small build, all four models fixed the bug; Astra and Neon passed the hidden check, while Sol and Helium repaired it elsewhere in the code path and passed only a second check through the editor. Astra's build cost $40 at list price with cached input charged in full, $3.21 at cached rates; Helium's $3.38 and $0.62."
results:
  columns: [Test, Model and level, Result, Input tokens (cached), Output tokens, Minutes, List price (cache at input rate / at cached rate)]
  rows:
    - [Merge review, "Neon high, run 1", "7 of 22 (4 of 7 blockers)", "4,200,810 (3,985,005)", "67,414", 10.6, "$13.61 / $2.85"]
    - [Merge review, "Neon high, run 2", "8 of 22 (4 of 7 blockers)", "4,052,744 (3,814,448)", "74,497", 10.4, "$13.28 / $2.98"]
    - [Re-check, Neon high, "10 of 10 fixes traced, 0 of 3 new", "2,657,924 (2,457,814)", "60,879", 8.0, "$8.89 / $2.25"]
    - [Clean control (neutral brief), Neon high, "1 blocking false alarm", "1,509,033 (1,354,681)", "66,352", 8.9, "$5.52 / $1.86"]
    - [Clean control (usual brief), Neon high, "void twice", "", "", "", ""]
    - [Build, Astra high, "passes hidden check", "4,942,309 (4,861,824)", "15,443", 11.5, "$40.16 / $3.21"]
    - [Build, "Sol high, run 1", "fails hidden check; passes editor check", "1,531,515 (1,464,320)", "15,683", 4.7, "$3.22 / $0.58"]
    - [Build, "Sol high, run 2", "fails hidden check; passes editor check", "3,917,529 (3,822,848)", "22,628", 6.6, "$8.06 / $1.18"]
    - [Build, "Neon high, run 1", "passes hidden check", "1,965,549 (1,805,181)", "66,469", 8.9, "$6.89 / $2.02"]
    - [Build, "Neon high, run 2", "passes hidden check", "3,432,995 (3,252,028)", "60,691", 14.0, "$11.21 / $2.43"]
    - [Build, Helium high, "fails hidden check; passes editor check", "2,069,662 (1,932,976)", "36,253", 9.0, "$3.38 / $0.62"]
    - [Build, Opus 5.5 high, "passes hidden check", "1,298,149 (1,215,597)", "25,564", 4.8, "$5.70 / $1.33"]
caveats:
  - Two Neon merge runs and one run for every other review cell. Differences of one problem are within run-to-run spread for the models measured so far.
  - Earlier rows for other models were judged by different judges (Opus for the OpenAI models, Sonnet for Google's, Sol for Claude's). Sonnet and Opus gave Neon identical merge scores, so the judge does not explain Neon's lead over Astra; comparisons with rows judged by Sol are less safe.
  - Neon's clean-control run under the usual brief was void twice, both times because its route refused a file-listing command that was removed from the allowed list after a security review.
  - Under the neutral brief every other model measured gave a clean answer on the clean-code control; Neon raised one blocking claim, which the judge found speculative.
  - The hidden build check exercises one function; a repair placed later in the same path is invisible to it. The second check is a simulated-browser test of the editor's own panel, not a run of the real app, and it is not part of the automatic score.
  - The test runner was free at the start of every build but not throughout; other jobs held it during several builds. Astra met 5 busy replies, against 31 in the earlier round.
  - All build models had the user's global agent instructions loaded; Opus had a slightly longer Claude-specific file. The Gemini route could not reach the user's skills, which live outside the sandbox.
  - Neon's first build ran on an earlier sandbox profile that stopped the type check from starting; it passed anyway and reported the failure honestly. Its second run used the fixed profile.
  - Cost columns are list-price yardsticks, not bills. The first prices cached input at the full input rate; the second at the published cached rate (Astra, Helium) or an assumed tenth of the input rate (Sol, Neon, Opus).
suggests: >-
  Neon at high is the strongest reviewer of this merge measured so far, but it
  is slow and raised a false alarm where no other model did. On the build, the
  four models did not differ in whether they fixed the bug, only in where they
  put the fix and what it cost: Astra still costs several times the others for
  the same small fix, and only Opus explained the cause.
status: partial
sources:
  - data/2026-12-19-neon-reviews-and-four-model-build-runs.csv
---
