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
purpose: Check whether three fictional adults retain distinctive clothing and faces when their positions change.
context: One painted group portrait and two prompts. Both tools received identical input images at each stage.
method: Each tool made a sheet of four views per person. Both then received the OpenAI sheet and the original portrait and were asked to swap the outer characters in a new scene. One visual assessment per output.
headline: Both tools swapped the two outer characters correctly. Only Nano Banana 3 turned all three upward views to the requested side.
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
