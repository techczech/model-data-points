---
id: 2026-12-15-lyria-4-song-duration
title: "How closely did Lyria 4 follow a requested song length?"
date: 2026-12-15
task_type: other
models:
  - {name: Lyria 4, provider: Google, open_weights: false, access: api, version: lyria-4}
purpose: Check whether an editor can use the written song plan to time an animation.
context: One English song with supplied lyrics and performance directions. The prompt requested a duration of 4 minutes 40 seconds.
method: Compare the requested length with the duration in the returned plan and the MP3 duration measured by ffprobe.
headline: The plan specified 280 seconds. The MP3 ran 4.744 seconds shorter.
results:
  columns: [Measurement, Seconds]
  rows:
    - [Requested duration, 280]
    - [Duration in the song plan, 280]
    - [MP3 duration, 275.256]
caveats:
  - One generation from a text prompt. The prompt gave a target length and allowed some flexibility.
suggests: Use the recording to time the final cut. Following the plan alone would have left nearly five seconds of picture after the audio ended.
status: complete
sources:
  - data/2026-12-15-lyria-4-song-duration.csv
  - https://ai.google.dev/gemini-api/docs/music-generation
---
