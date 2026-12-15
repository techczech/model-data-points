---
id: 2026-12-15-omni-motion
title: Five-second image-to-video takes with Gemini Omni 1.2 Flash
date: 2026-12-15
task_type: other
models:
  - name: Gemini Omni 1.2 Flash
    provider: Google
    open_weights: false
    access: api
    version: gemini-omni-1.2-flash
purpose: Measure output duration, frame counts and token use for short illustrated scenes.
context: Five fictional paintings, each with two different motion prompts.
method: Ten sequential Interactions API requests with 720p and five seconds specified. Read usage from each response and probed the saved video streams.
headline: All ten clips returned 120 frames each, with 28,960 video tokens per clip.
results:
  columns: [Measure, Total]
  rows:
    - [Completed requests, 10]
    - [Video seconds, 50]
    - [Video tokens, 289600]
    - [Input tokens, 11673]
    - [Thinking tokens, 6790]
caveats:
  - One run per prompt. Duration alone says nothing about prop continuity or usable footage.
suggests: Allow for input and thinking tokens in addition to the video token estimate.
status: complete
sources:
  - https://ai.google.dev/gemini-api/docs/pricing
---
