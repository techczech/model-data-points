---
id: 2026-12-09-olmo-post-training-comparison
title: "Olmo 3 7B Base, Instruct and Think on seven prompts"
date: 2026-12-09
task_type: local-models
models:
  - name: Olmo 3 7B Base
    provider: Ai2
    open_weights: true
    access: local
    version: Olmo-3-1025-7B
  - name: Olmo 3 7B Instruct
    provider: Ai2
    open_weights: true
    access: local
    version: Olmo-3-7B-Instruct
  - name: Olmo 3 7B Think
    provider: Ai2
    open_weights: true
    access: local
    version: Olmo-3-7B-Think
purpose: "How often does a model finish its answer before it runs out of space? We gave three versions of Olmo 3 the same limit. [Base](https://huggingface.co/allenai/Olmo-3-1025-7B) continues a text, [Instruct](https://huggingface.co/allenai/Olmo-3-7B-Instruct) follows instructions and [Think](https://huggingface.co/allenai/Olmo-3-7B-Think) also generates reasoning that uses up part of the allowance."
context: "Each version received the same seven prompts. We counted how many responses ended within 512 new tokens, including reasoning. The models ran on an M3 Ultra Mac Studio with MPS, bfloat16, PyTorch 2.11.0 and Transformers 5.15.1."
method: >-
  Ran seven prompts through each model with greedy decoding and a common cap of
  512 new tokens. Base received the raw prompt. Instruct and Think used their
  own chat templates. Counts include the end-of-text token when emitted.
headline: "Instruct ended all seven responses within 512 tokens. Think answered one and was still generating reasoning text in the other six."
results:
  columns: [Release, Prompts, Tokens generated in total, Seconds generating in total, Responses ending before the cap]
  rows:
    - [Base, 7, 2421, 84.27, 3]
    - [Instruct, 7, 1138, 37.74, 7]
    - [Think, 7, 3306, 119.03, 1]
caveats:
  - Seven fixed prompts, one pass per setting on a shared machine.
  - The comparison includes the official chat templates as well as the weights.
  - Think's token count includes its generated reasoning text.
  - Base used the end-of-text token declared in its model config after a first pass continued past that token.
suggests: "For short answers under a fixed token budget, the Instruct release finished more often on these prompts."
status: complete
sources:
  - https://huggingface.co/allenai/Olmo-3-1025-7B
  - https://huggingface.co/allenai/Olmo-3-7B-Instruct
  - https://huggingface.co/allenai/Olmo-3-7B-Think
---
