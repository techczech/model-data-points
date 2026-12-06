---
id: 2026-12-06-schema-reconstruction
title: Language-model reconstruction of selected OpenCyc, FrameNet and WordNet entries
date: 2026-12-06
task_type: other
models:
  - name: Claude Opus 5.5
    provider: Anthropic
    open_weights: false
    access: cli
    version: claude-opus-5-5 via Claude Code 2.1.337, medium effort
  - name: GPT-6.2 Sol
    provider: OpenAI
    open_weights: false
    access: cli
    version: gpt-6.2-sol via Codex CLI 0.174.0, medium effort
purpose: Compare which parts of selected hand-built knowledge and lexical entries the models can reconstruct from short cues.
context: Ten OpenCyc 2010 examples, three CycL guide examples, one worked inference with six default axioms, four FrameNet 1.7 frames and six Princeton WordNet 3.0 lemmas.
method: One generation per item and model, using a concept or English sentence, the lexical units for one frame, or one lemma. Each model judged the other's Cyc claims and WordNet sense pairings in fresh calls. FrameNet counted normalised labels in the same core or non-core group.
headline: The models recovered 131 and 137 of 141 WordNet senses, compared with 11 and 6 of 40 selected Cyc assertions.
results:
  columns: [Model, Cyc assertions, First-step axioms, FrameNet labels, WordNet senses]
  rows:
    - [Claude Opus 5.5, 11/40, 0/6, 51/60, 131/141]
    - [GPT-6.2 Sol, 6/40, 0/6, 43/60, 137/141]
caveats:
  - Both models probably saw these resources during training. The selected examples and single runs measure neither recovery across the databases nor performance as a logical inference engine.
  - Cyc and WordNet use cross-model judgements. Cyc scores count matched assertions and leave additional assertions ungraded.
  - The FrameNet score covers role labels and their core designation. The WordNet score uses one-to-one sense matching by meaning and part of speech.
suggests: For these examples, WordNet senses were easier to reproduce than OpenCyc's chosen assertions. Both models gave a plausible argument that the parent might smile using different assumptions from the reference.
status: complete
sources:
  - https://github.com/therohk/opencyc-kb/blob/main/opencyc-2010-08-15-readable.owl.gz
  - https://www.qrg.northwestern.edu/nextkb/IntroOpenCycOnt.pdf
  - https://arxiv.org/abs/2308.04445
  - https://github.com/nltk/nltk_data/blob/gh-pages/packages/corpora/framenet_v17.xml
  - https://wordnet.princeton.edu/license-and-commercial-use
---

## Examples

The Cyc examples covered cats, planets, Paris, eating, buying, containers, suitcases, spoons, bottles and physical covering. The four frames were Commerce_buy, Containing, Cause_motion and Placing. The six lemmas were bank, trophy, suitcase, run, fit and light.

The Cyc comparison counted exact or equivalent assertions. For the planetary-atmosphere rule, the source guide's written expansion differs from the order documented in the OpenCyc macro. The score uses the guide's written expansion.
