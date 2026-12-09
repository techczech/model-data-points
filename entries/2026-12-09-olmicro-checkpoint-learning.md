---
id: 2026-12-09-olmicro-checkpoint-learning
title: "Olmicro 275M across training checkpoints"
date: 2026-12-09
task_type: local-models
models:
  - name: Olmicro 275M
    provider: Ai2
    open_weights: true
    access: local
    version: "Released checkpoint branches from step zero through the long-context final"
purpose: Observe how held-out text loss and the probability of a single next token change during training.
context: "M3 Ultra Mac Studio, MPS, PyTorch 2.11.0 and Transformers 5.15.1."
method: >-
  Measured next-token cross-entropy across 4,333 scored tokens of NASA prose released
  after the model. Ran the same five completion prompts at 17 checkpoints with greedy decoding.
  The table shows selected checkpoints for the prompt The capital of the Czech Republic is.
headline: "The chance of Prague fell from 9.45% at step 4,000 to 0.80% at step 6,000 even as text loss fell."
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
