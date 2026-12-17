---
id: 2026-12-17-muse-video-2-motion
title: Muse Video 2 with painted reference frames
date: 2026-12-17
task_type: api-behaviour
models:
  - name: Muse Video 2
    provider: Meta
    open_weights: false
    access: api
    version: muse-video-2.0
purpose: Check timing and preservation of fixed details during motion.
context: Four distinct painted reference images. One request also supplied an audio excerpt.
method: Requested three six-second shots and one four-second insert. Probed the MP4 streams and sampled frames once a second.
headline: All four shots returned at 720p and 24 fps. A moving indicator reached the requested mark while five labels remained legible in sampled frames.
results:
  columns: [Measure, Result]
  rows:
    - [Completed requests, 4]
    - [Seconds returned, 22]
    - [Frames per second, 24]
    - [Resolution, 1280x720]
caveats:
  - One take per prompt. Sampling can miss brief artefacts. Audio synchronisation was not measured.
suggests: Test a labelled prop in a locked shot before deciding whether to animate it separately.
status: complete
sources:
  - https://dev.meta.ai/docs/muse-video
---
