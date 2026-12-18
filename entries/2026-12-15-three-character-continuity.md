---
id: 2026-12-15-three-character-continuity
title: Three illustrated characters in a new composition
date: 2026-12-15
task_type: image-generation
models:
  - name: ImageGen
    provider: OpenAI
    open_weights: false
    access: cli
    version: "Built-in tool, revision unspecified"
  - name: Nano Banana 3
    provider: Google
    open_weights: false
    access: api
    version: gemini-nano-banana-3
purpose: "Can an illustrator use a group portrait to put the same three people in a new scene? We checked where ImageGen and [Nano Banana 3](https://ai.google.dev/gemini-api/docs/image-generation) placed them and which way they faced. We also looked at distinctive clothing and faces."
context: One painted group portrait and two prompts. Both tools received identical input images at each stage.
method: Each tool made a sheet of four views per person. Both then received the OpenAI sheet and the original portrait and were asked to swap the outer characters in a new scene. One visual assessment per output.
headline: "Both tools swapped the two outer characters correctly. For the three views looking up and to the left, Nano Banana 3 got the direction right in all three and ImageGen in none."
results:
  columns: [Tool, Portraits, Upward views facing screen left, Correct outer positions in scene]
  rows:
    - [ImageGen, 12, 0, 2]
    - [Nano Banana 3, 12, 3, 2]
caveats:
  - A single run per prompt and tool. The shared reference sheet came from one of the tools.
  - Position and viewing direction are observable. Neither measures facial similarity directly.
suggests: Check viewing direction separately from identity before using a generated turnaround as a reference.
status: complete
sources:
  - https://ai.google.dev/gemini-api/docs/image-generation
---
