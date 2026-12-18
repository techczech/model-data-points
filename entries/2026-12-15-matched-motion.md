---
id: 2026-12-15-matched-motion
title: Matched five-second motion requests from painted stills
date: 2026-12-15
task_type: other
models:
  - {name: HappyWan Prime, provider: Alibaba, open_weights: false, access: api, version: happywan_prime}
  - {name: Gen-4.5, provider: Runway, open_weights: false, access: api, version: gen4.5}
purpose: "If an editor swaps one generated shot for another, will the timing match and will objects keep their shape? We asked two [video models available through Runway](https://docs.dev.runwayml.com/guides/models/), HappyWan Prime and Gen-4.5, to animate the same five paintings."
context: Five fictional paintings supplied at 1280 by 720 through the same API.
method: One matched five-second prompt per painting on each model. A second direction per painting on HappyWan Prime. Probe frame counts and visually sample each second.
headline: "Both models gave us 121 frames at 24 frames per second for a five-second request, one frame more than an exact five seconds. In one Gen-4.5 shot a ring split apart."
results:
  columns: [Model, Clips, Frames per clip, Total credits]
  rows:
    - [HappyWan Prime, 10, 121, 700]
    - [Gen-4.5, 5, 121, 300]
caveats:
  - One attempt per direction and model. One prop failure cannot establish a general quality ranking.
suggests: Align the first 120 frames of each clip when comparing with an exactly five-second 24 fps source.
status: complete
sources:
  - https://docs.dev.runwayml.com/guides/models/
  - https://docs.dev.runwayml.com/guides/pricing/
---
