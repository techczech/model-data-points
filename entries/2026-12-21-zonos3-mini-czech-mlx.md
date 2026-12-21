---
id: 2026-12-21-zonos3-mini-czech-mlx
title: Czech speech synthesis with ZONOS3-Mini on an M4 Max
date: 2026-12-21
task_type: speech
models:
  - name: ZONOS3-Mini
    provider: Zyphra
    open_weights: true
    access: local
    version: "weights 8843977, quantised PTQ backbone, Zyphra MLX runtime 77a3baf, MLX 0.32.5"
purpose: >-
  How long does [ZONOS3-Mini](https://huggingface.co/Zyphra/ZONOS3-Mini)
  take to turn short Czech texts into speech on a Mac once the model and
  voice profile are ready?
context: >-
  We ran the model on an Apple M4 Max with 128 GB of memory. We used the
  same speaker embedding from a single 12.5-second recording for all seven texts.
method: >-
  We passed the texts unchanged, one at a time in the order shown, with no
  warm-up or retakes. We set the language to Czech and the seed to 42,
  switched off streaming and text normalisation, and timed synthesis for
  each text. We measured the duration of the resulting audio at 44.1 kHz.
  Loading the model and creating the voice profile took a separate 2.903 seconds.
  Synthesis times also exclude downloads and MP3 encoding.
headline: >-
  In one run on an M4 Max, ZONOS3-Mini took 7.838 seconds after setup to
  generate 63.268 seconds of audio from seven Czech texts. One reading ended early.
results:
  columns: [Input order, Synthesis (s), Audio (s)]
  rows:
    - [1, "2.223", "7.267"]
    - [2, "0.893", "9.467"]
    - [3, "0.637", "6.267"]
    - [4, "0.595", "6.200"]
    - [5, "1.739", "16.133"]
    - [6, "0.740", "7.467"]
    - [7, "1.011", "10.467"]
    - [Total, "7.838", "63.268"]
caveats:
  - We ran each text once on one machine. These timings apply to this run only.
  - All seven outputs decoded successfully. One reading stopped before the end of the text, so the total counts only the audio produced.
suggests: >-
  For these seven inputs, each second of synthesis produced about 8.1 seconds
  of audio overall. That rate tells us nothing about how faithfully the model
  read the texts.
status: complete
sources:
  - data/2026-12-21-zonos3-mini-czech-mlx-timings.csv
  - https://huggingface.co/Zyphra/ZONOS3-Mini
  - https://github.com/Zyphra/ZONOS3-Mini
---
