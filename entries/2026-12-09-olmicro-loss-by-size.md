---
id: 2026-12-09-olmicro-loss-by-size
title: "Olmicro held-out text loss by model size"
date: 2026-12-09
task_type: local-models
models:
  - name: Olmicro
    provider: Ai2
    open_weights: true
    access: local
    version: "275M, 450M, 810M, 1.4B and 2.7B long-context finals"
purpose: Compare prediction loss for all five released Olmicro sizes on one shared text sample.
context: "M3 Ultra Mac Studio, paired with the data from the Olmicro technical report."
method: >-
  Scored the same 4,333 next-token targets from three NASA articles published
  after the model release. Used 512-token windows and float32 inference on MPS.
  Parameter counts and training tokens come from Table 3 of the technical report.
  Benchmark averages come from Table 16. The same text was scored at the end of pre-training.
headline: "Measured loss fell from 3.155 to 2.460 nats per token across the five final checkpoints."
results:
  columns: [Model, Total parameter count, Total training tokens, Loss at end of pre-training (nats/token), Loss at long-context final (nats/token), Ai2 benchmark average]
  rows:
    - [275M, 275.5M, 623B, 3.013, 3.155, 27.4%]
    - [450M, 454.2M, 954B, 2.852, 2.997, 34.1%]
    - [810M, 810.4M, 1.62T, 2.676, 2.768, 41.5%]
    - [1.4B, 1.42B, 2.79T, 2.509, 2.593, 48.6%]
    - [2.7B, 2.69B, 5.27T, 2.394, 2.460, 56.6%]
caveats:
  - Three related astronomy articles and one pass per model.
  - Model size and training tokens both increase across the series.
  - The paper's benchmark average is a separate measure from loss on the astronomy sample.
suggests: "Larger models in this series assigned the observed text a higher average next-token probability."
status: complete
sources:
  - https://allenai.org/papers/olmicro#page=7
  - https://allenai.org/papers/olmicro#page=42
  - https://www.nasa.gov/news-release/nasa-releases-first-images-from-nancy-grace-roman-space-telescope/
  - https://science.nasa.gov/missions/roman-space-telescope/nasas-roman-image-of-orion-nebula-showcases-widespread-star-birth/
  - https://science.nasa.gov/missions/roman-space-telescope/nasas-roman-reveals-milky-way-heart-home-of-monster-black-hole/
---
