---
id: 2026-12-25-dating-old-photos
title: Dating undated photos with two local vision models, from the scene and from people's ages
date: 2026-12-25
task_type: local-models
models:
  - name: Qwen3-VL-30B-A3B-Instruct
    provider: Alibaba Qwen
    open_weights: true
    access: local
    version: "4-bit MLX conversion"
  - name: Gemma 4 26B A4B it
    provider: Google
    open_weights: true
    access: local
    version: "4-bit MLX conversion"
purpose: >-
  Can vision models that run on a Mac tell when an undated photo was taken?
  We tried [Qwen3-VL-30B-A3B](https://huggingface.co/Qwen/Qwen3-VL-30B-A3B-Instruct)
  and Gemma 4 26B in two ways: guessing the year from what the picture shows,
  and guessing how old a person looks, which gives the year when the birth date is known.
context: >-
  The year test used 103 public photos from Wikimedia Commons with known years from 1930 to 1995.
  The age test used 286 faces cut from dated photos in a private collection, of people whose
  birth dates are known, at most one face for each person and month. Both ran on a Mac Studio M3 Ultra with 512 GB of memory.
method: >-
  Each model saw one picture at a time and answered in JSON with a best guess and a range,
  at temperature 0. It got no names, dates or file names. The error is the guess minus the known year or age.
  For the age test we also took the mean of the two models.
headline: >-
  On 103 public photos from 1930 to 1995, half of each model's year guesses were within 7 years.
  On 286 faces with known ages, the mean of both models was within 2.3 years for 8 in 10 children
  aged 3 to 12, but only within 9.3 years for 8 in 10 people aged 20 to 35.
results:
  columns: [Test, Items, "Qwen: 8 in 10 within (years)", "Gemma: 8 in 10 within (years)", "Mean of both: 8 in 10 within (years)"]
  rows:
    - [Year of a photo from 1930 to 1995, 103, "15", "21", "15"]
    - [Age under 3, 13, "1.0", "1.3", "0.8"]
    - [Age 3 to 6, 34, "2.5", "2.3", "2.3"]
    - [Age 7 to 12, 46, "1.9", "2.7", "2.2"]
    - [Age 13 to 19, 16, "3.4", "5.8", "3.8"]
    - [Age 20 to 35, 43, "11.8", "9.5", "9.3"]
    - [Age 36 to 55, 55, "6.9", "5.8", "6.4"]
    - [Age 56 to 75, 55, "8.9", "8.8", "8.4"]
    - [Age 76 and over, 24, "12.6", "54.9", "39.3"]
caveats:
  - Several very large errors for people over 75 come from pictures with a baby in the frame, or from a name attached to the wrong face, so that row says little about judging old age.
  - Few people appear in the age test, and most are related. Other groups may give other results.
  - The year photos are public, and the models may have seen some of them in training.
  - Both models answered with a year far off for a few photos. The median error on the 103 photos is 7 years for each model.
  - The groups of 13 and 16 faces are small. Each picture was asked about once.
suggests: >-
  A child whose birth date is known dated a photo far more closely than the scene did.
  For adults, the apparent age is about as useful as the scene, so it helps to combine the two.
status: complete
sources:
  - data/2026-12-25-dating-old-photos-years.csv
  - https://huggingface.co/Qwen/Qwen3-VL-30B-A3B-Instruct
---
