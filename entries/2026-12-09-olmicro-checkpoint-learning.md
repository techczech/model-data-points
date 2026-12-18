---
id: 2026-12-09-olmicro-checkpoint-learning
title: "Does a language model get better at the same question as it trains?"
date: 2026-12-09
task_type: local-models
models:
  - name: Olmicro 275M
    provider: Ai2
    open_weights: true
    access: local
    version: "Released checkpoint branches from step zero through the long-context final"
purpose: "If a model gets better at predicting text on average, does it also get better at completing a familiar sentence? We tried “The capital of the Czech Republic is” on successive versions of [Olmicro 275M](https://huggingface.co/allenai/olmicro-275m-base) saved during training."
context: "M3 Ultra Mac Studio, MPS, PyTorch 2.11.0 and Transformers 5.15.1."
method: >-
  Measured next-token cross-entropy across 4,333 scored tokens of NASA prose released
  after the model. Ran the same five completion prompts at 17 checkpoints with greedy decoding.
  The table shows selected checkpoints for the prompt The capital of the Czech Republic is.
headline: "Between steps 4,000 and 6,000, Olmicro predicted the astronomy articles better overall. Yet the probability it gave “Prague” as the next word fell from 9.45% to 0.80%."
results:
  columns: [Checkpoint, Held-out loss in nats per token, "Probability of Prague", First decoded token]
  rows:
    - [Initialisation, 11.629, 0.00085%, .localtime]
    - ["Step 1,000", 3.828, 0.0240%, the]
    - ["Step 4,000", 3.443, 9.45%, Prague]
    - ["Step 6,000", 3.409, 0.80%, the]
    - [Long-context final, 3.155, 45.46%, Prague]
caveats:
  - One pass on a fixed astronomy text sample and five prompts.
  - The token includes the space that comes before Prague.
  - The final checkpoint includes mid-training and long-context extension after pre-training.
suggests: "A single completion can get worse between checkpoints whose average text loss improves."
status: complete
sources:
  - https://huggingface.co/allenai/olmicro-275m-base
  - https://github.com/allenai/olmicro/blob/main/docs/checkpoints.md
  - https://allenai.org/papers/olmicro
---
