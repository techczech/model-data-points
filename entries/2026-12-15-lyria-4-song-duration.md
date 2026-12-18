---
id: 2026-12-15-lyria-4-song-duration
title: "How closely did Lyria 4 follow a requested song length?"
date: 2026-12-15
task_type: other
models:
  - {name: Lyria 4, provider: Google, open_weights: false, access: api, version: lyria-4}
purpose: "[Lyria 4](https://ai.google.dev/gemini-api/docs/music-generation) produces a song plan as well as a recording. Can an editor time an animation from the plan before hearing the song?"
context: One English song with supplied lyrics and performance directions. The prompt requested a duration of 4 minutes 40 seconds.
method: Compare the requested length with the duration in the returned plan and the MP3 duration measured by ffprobe.
headline: "The plan matched the requested 4 minutes 40 seconds. The recording ended 4.744 seconds early, enough to leave almost five seconds of animation without music."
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
