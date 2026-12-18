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
purpose: "Could [Muse Video 2](https://dev.meta.ai/docs/muse-video) animate part of a painting while keeping the lettering readable? That would let an editor use the generated shot without having to animate the labelled object separately."
context: Four distinct painted reference images. One request also supplied an audio excerpt.
method: Requested three six-second shots and one four-second insert. Probed the MP4 streams and sampled frames once a second.
headline: "In the shot with a moving indicator, it reached the requested mark and all five labels stayed legible in the frames we checked. The four shots totalled 22 seconds at 720p and 24 frames per second."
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
