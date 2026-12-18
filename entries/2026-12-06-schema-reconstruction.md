---
id: 2026-12-06-schema-reconstruction
title: Language-model reconstruction of selected OpenCyc, FrameNet and WordNet entries
date: 2026-12-06
task_type: other
models:
  - name: Claude Opus 5.5
    provider: Anthropic
    open_weights: false
    access: cli
    version: claude-opus-5-5 via Claude Code 2.1.337, medium effort
  - name: GPT-6.2 Sol
    provider: OpenAI
    open_weights: false
    access: cli
    version: gpt-6.2-sol via Codex CLI 0.174.0, medium effort
purpose: "How much of a hand-built reference work can a language model reproduce from a short cue? We gave [Claude Opus 5.5](https://platform.claude.com/docs/en/about-claude/models/overview) and [GPT-6.2 Sol](https://developers.openai.com/api/docs/models/gpt-6.2-sol) a word, concept or example and checked the answers against entries in three resources for language and knowledge."
context: Ten OpenCyc 2010 examples, three CycL guide examples, one worked inference with six default axioms, four FrameNet 1.7 frames and six Princeton WordNet 3.0 lemmas.
method: One generation per item and model, using a concept or English sentence, the lexical units for one frame, or one lemma. Each model judged the other's Cyc claims and WordNet sense pairings in fresh calls. FrameNet used normalised label matching.
headline: "Given six words, Opus reproduced 131 of 141 WordNet meanings and Sol reproduced 137. For 40 statements from the Cyc knowledge base, the corresponding counts were 11 and six."
results:
  columns: [Model, Cyc assertions, First-step axioms, FrameNet labels, WordNet senses]
  rows:
    - [Claude Opus 5.5, 11/40, 0/6, 51/60, 131/141]
    - [GPT-6.2 Sol, 6/40, 0/6, 43/60, 137/141]
caveats:
  - The models probably saw these resources during training. This design leaves recall and reconstruction entangled.
  - The examples were selected by hand and each model answered once per example. The data cannot support a ranking across the full resources.
  - The Cyc score rewards the selected assertions and their judged equivalents. Alternative vocabulary, broader relations and sensible alternative rules can receive zero. The smile case illustrates this.
  - The three scores use different units and rules. The Cyc and WordNet equivalence decisions come from other models and can be mistaken.
suggests: The examples are a starting point for separating recall of a reference entry from the ability to construct a sensible alternative. How often either model can do those things remains open.
status: complete
sources:
  - https://platform.claude.com/docs/en/about-claude/models/overview
  - https://developers.openai.com/api/docs/models/gpt-6.2-sol
  - https://github.com/therohk/opencyc-kb/blob/main/opencyc-2010-08-15-readable.owl.gz
  - https://www.qrg.northwestern.edu/nextkb/IntroOpenCycOnt.pdf
  - https://arxiv.org/abs/2308.04445
  - https://github.com/nltk/nltk_data/blob/gh-pages/packages/corpora/framenet_v17.xml
  - https://wordnet.princeton.edu/license-and-commercial-use
  - data/2026-12-06-schema-reconstruction-prompts.csv
  - data/2026-12-06-schema-reconstruction-responses.csv
  - data/2026-12-06-schema-reconstruction-gallery-data.csv
---

## Prompts and worked examples

The two models got the same prompt for each item, in fresh CLI calls. Each prompt asked for a JSON response using the supplied cue and the model’s existing knowledge, with no tools or sources. The excerpts below omit the shared instruction and response format. The downloads hold the complete prompts and answers.

[Full prompts](/data/2026-12-06-schema-reconstruction-prompts.csv) · [Raw model responses](/data/2026-12-06-schema-reconstruction-responses.csv) · [Gallery data](/data/2026-12-06-schema-reconstruction-gallery-data.csv)

## CycL

CycL writes a statement as a predicate followed by its arguments. In the reference examples below, `isa` means membership in a class and `genls` links a subclass to a broader class. The OpenCyc reference comes from the 2010 OWL snapshot rendered in CycL. Three further examples in the total of 40 assertions come from Kenneth D. Forbus’s guide.

**Prompt excerpt for Cat**

> CycL is a parenthesised logical language. A statement is (predicate argument ...). OpenCyc constants often use CamelCase or hyphenated names and can have the #$ prefix. Variables start with ?. Use isa for membership and genls for subclassing. Try to use actual OpenCyc vocabulary where you recall it.
>
> If the input is a full fact or rule, encode it. If it names a concept or relation, reconstruct up to six likely OpenCyc assertions about it, including relevant types, immediate superclasses or relations where applicable.
>
> Input: Domestic and feral house cats as a species.

### Cat

Each column follows its own original order. The match counts come from the separately saved judgements.

| OpenCyc reference | Claude Opus 5.5 | GPT-6.2 Sol |
| --- | --- | --- |
| `(isa Cat BiologicalSpecies)` | `(isa #$Cat #$BiologicalSpecies)` | `(#$isa #$Cat #$BiologicalSpecies)` |
| `(genls Cat FelisGenus)` | `(genls #$Cat #$FelidaeFamily)` | `(#$genls #$Cat #$Feline)` |
| `(genls Cat NonPersonAnimal)` | `(genls #$Cat #$Mammal)` |  |
| `(superTaxons Cat FelisGenus)` | `(isa #$Cat #$OrganismClassificationType)` |  |
|  | `(genls #$DomesticCat #$Cat)` |  |
|  | `(comment #$Cat "The collection of all house cats, Felis catus (Felis silvestris catus), whether domestic or feral.")` |  |

**Matches.** Opus 1/4. GPT 1/4.

Both reproduced the biological-species assertion. Mammal and feline are reasonable descriptions in ordinary language. The challenge asks for specific reference assertions such as the link to the genus `FelisGenus`, so those broader descriptions do not earn credit for that link.

### Suitcase

The same prompt used the input “A suitcase.”

| OpenCyc reference | Claude Opus 5.5 | GPT-6.2 Sol |
| --- | --- | --- |
| `(isa Suitcase ExistingObjectType)` | `(#$isa #$Suitcase #$ExistingObjectType)` | `(#$isa #$Suitcase #$Collection)` |
| `(genls Suitcase Box-Container)` | `(#$genls #$Suitcase #$Luggage)` | `(#$genls #$Suitcase #$Luggage)` |
| `(genls Suitcase Luggage)` | `(#$genls #$Suitcase #$Container-Portable)` |  |
|  | `(#$genls #$Suitcase #$ContainerProduct)` |  |
|  | `(#$relationAllExists #$physicalParts #$Suitcase #$Handle)` |  |
|  | `(#$comment #$Suitcase "The collection of portable, rectangular, closable cases with a handle, used for carrying clothes and other personal belongings when travelling.")` |  |

**Matches.** Opus 2/3. GPT 1/3.

The reference gives `Box-Container` and `Luggage` as direct superclasses. Both models reproduced `Luggage`. The judge treated Opus’s `Container-Portable` and `ContainerProduct` claims as different classifications from `Box-Container`.

**How Cyc was scored.** GPT judged Opus, and Opus judged GPT in fresh calls with the reference and a candidate’s responses. Candidate names were left out of the judge prompts. A reference assertion earned one point if the judge found the same formula after ignoring notation such as `#$`, or a statement with the same meaning. A different named category earned credit only if the judge treated it as equivalent. The denominator is the selected reference assertions. Extra assertions receive no score.

For the atmosphere example in Forbus’s guide, its expanded rule and OpenCyc’s documented macro argument order disagree. The score uses the guide’s expanded rule. The prompts and responses downloads include both the original and the follow-up judgements.

### The first step and the smile

**Prompt excerpt.** This task used the same CycL description as the concept task.

> Give up to eight general default axioms and a numbered inference chain showing how those axioms support your answer. Use CycL-style notation for the axioms; use plain English for the chain.
>
> Input: A person watches their daughter take her first-ever step. Is the person smiling at that moment? Why?

The reference is a published argument using defaults. Starting from the situation and A6, the person loves their daughter (A1). Seeing the event supplies who did what (A5). The first step counts as significant (A4), so learning about it makes the person happy (A2), supporting a smile (A3). The rows list the reference axioms and the model steps in their respective orders.

| Figure 1 axioms (paraphrased) | Opus chain (verbatim) | GPT chain (verbatim) |
| --- | --- | --- |
| A1. Parents generally love their children. | 1. The person is a parent of the daughter, and the daughter is taking her very first step, which the person sees directly. | 1. The person sees their daughter take her first-ever step. |
| A2. Learning of a significant accomplishment by someone you love tends to make you happy. | 2. A child's first independent step is a recognised developmental milestone (FirstStepByInfant is a kind of DevelopmentalMilestoneEvent). | 2. A parent who witnesses this milestone typically feels proud. |
| A3. Happiness tends to cause smiling. | 3. By default, parents want their children to reach developmental milestones, so the person desires this event to happen. | 3. People often smile in moments of pride, so the person is probably smiling. The description does not say for certain. |
| A4. Taking a first step is a significant accomplishment. | 4. Seeing an event one strongly desires actually happen produces strong joy, so the person feels intense joy at that moment. |  |
| A5. Seeing an event tells the observer who did what. | 5. Witnessing one's own child achieve a milestone also produces pride, reinforcing the positive emotional state. |  |
| A6. A daughter counts as the person's child. | 6. Joy and pride are positive emotions, and there is normally no reason to hide positive emotions in a family moment like this, so concealment is unlikely. |  |
|  | 7. A person who feels strong joy and is not trying to hide it typically shows it with a smile. |  |
|  | 8. Therefore, by default, yes: the person is very likely smiling, because seeing their daughter's first step fulfils a strong parental desire and triggers joy and pride that are naturally expressed as a smile. This is a defeasible default; it could be overridden by, for example, the child falling and getting hurt, the person being absorbed in readying to catch her, or tears of emotion taking the place of a smile. |  |

**Axiom matches.** Both models scored **0/6** on recovery of these particular general defaults. GPT judged Opus and Opus judged GPT using the same equivalence criterion. Their chains share the prediction that the parent will probably smile. Opus adds parental desire, joy and pride. GPT goes directly from witnessing the milestone to pride and smiling. The score covers the six axioms. Both full sets of formal rules are in the raw responses. [Lenat and Marcus, Figure 1](https://arxiv.org/pdf/2308.04445#page=10)

## FrameNet

FrameNet groups senses around a shared situation and labels the participants and other details. The models saw the lexical units, which are words marked for part of speech or use. They received the task description below without the frame name.

**Prompt excerpt for Commerce_buy**

> In FrameNet, a frame is a script-like conceptual structure for a type of situation, object or event and its participants and props. A lexical unit pairs a word sense with a frame. Core elements distinguish the frame. Peripheral and extra-thematic elements are non-core.
>
> Reconstruct this FrameNet 1.7 entry. Give a definition and the labels of its core and non-core frame elements.
>
> Lexical units: buy.v, purchase.v, purchase [act].n, buyer.n, purchaser.n, client.n

### Commerce_buy

| Field | FrameNet 1.7 | Claude Opus 5.5 | GPT-6.2 Sol |
| --- | --- | --- | --- |
| Definition (opening sentence) | These are words describing a basic commercial transaction involving a Buyer and a Seller exchanging Money and Goods, taking the perspective of the Buyer. | These are words describing a basic commercial transaction involving a Buyer and a Seller exchanging Money and Goods, taking the perspective of the Buyer. | A Buyer acquires Goods from a Seller in exchange for Money. |
| Core | Buyer, Goods | Buyer, Goods | Buyer, Goods, Money, Seller |
| Non-core | Means, Money, Rate, Seller, Unit, Place, Purpose, Explanation, Time, Manner, Recipient, Period_of_iterations, Imposed_purpose | Seller, Money, Recipient, Purpose, Purpose_of_goods, Imposed_purpose, Reason, Explanation, Means, Manner, Place, Time, Rate, Unit, Period_of_iterations | Beneficiary, Circumstances, Depictive, Frequency, Manner, Means, Place, Purpose, Rate, Time |

**Label overlap.** Opus 15/15. GPT 8/15.

Both called Buyer and Goods core. GPT also called Money and Seller core, while FrameNet puts both in the peripheral group. Opus recovered all 15 reference labels in their scored groups and proposed two more.

### Containing

The lexical units in the prompt were `contain.v`, `hold.v`, `house.v` and `store.v`.

| Field | FrameNet 1.7 | Claude Opus 5.5 | GPT-6.2 Sol |
| --- | --- | --- | --- |
| Definition (opening sentence) | In this frame a Container holds within its physical boundaries the Contents. | A Container holds within its physical boundaries the Contents. | A Container holds Contents within it. |
| Core | Container, Contents | Container, Contents | Container, Contents |
| Non-core | Time | Degree, Depictive, Manner, Place, Time, Duration | Duration, Manner, Place, Purpose, Time |

**Label overlap.** Opus 3/3. GPT 3/3.

Both recovered the only two core roles and the only non-core role. They each proposed further roles, which explains how an answer can get 3/3 coverage while differing from the entry.

**How FrameNet was scored.** A script compared role names after removing case, spacing, underscore and hyphen differences. A role counted if the normalised label was in the correct core or non-core group. The non-core group combines peripheral and extra-thematic roles. The score measures reference-label coverage. Additional labels and definition wording carry no score.

## WordNet

WordNet groups synonyms for a particular sense into a synset. A hypernym gives its broader category. The models received one lemma at a time and were asked for all its senses. The model columns below follow the judges’ pairings. The numbers mark the original response order.

**Prompt excerpt for trophy**

> Reconstruct the English Princeton WordNet 3.0 senses of the given lemma across all parts of speech. Give each synset's part of speech (n, v, a, s or r), its synonyms, gloss, and immediate hypernyms (empty array where inapplicable). Include uncommon senses if you can.
>
> Lemma: trophy

### Trophy

| WordNet 3.0 (noun senses) | Claude Opus 5.5 | GPT-6.2 Sol |
| --- | --- | --- |
| `trophy.n.01` trophy. “an award for success in war or hunting”. Immediate hypernym: award.n.02. | #2. trophy. “an award for success in war or hunting”. Immediate hypernym: award, accolade, honor, honour, laurels. | #2. trophy. “an award for success in war or hunting”. Immediate hypernym: award, accolade, honor, honour, laurels. |
| `trophy.n.02` trophy, prize. “something given as a token of victory”. Immediate hypernym: award.n.02. | #1. trophy, prize. “something given as a token of victory”. Immediate hypernym: award, accolade, honor, honour, laurels. | #1. trophy, prize. “something given as a token of victory”. Immediate hypernym: award, accolade, honor, honour, laurels. |

**Sense coverage.** Opus 2/2. GPT 2/2.

### Suitcase

The same prompt used the lemma `suitcase`.

| WordNet 3.0 (noun senses) | Claude Opus 5.5 | GPT-6.2 Sol |
| --- | --- | --- |
| `bag.n.06` bag, traveling bag, travelling bag, grip, suitcase. “a portable rectangular container for carrying clothes”. Immediate hypernym: baggage.n.01. | #1. bag, traveling bag, travelling bag, grip, suitcase. “a portable rectangular container for carrying clothes”. Immediate hypernym: container. | #1. bag, traveling bag, travelling bag, grip, suitcase. “a portable rectangular container for carrying clothes”. Immediate hypernym: luggage, baggage. |

**Sense coverage.** Opus 1/1. GPT 1/1.

Both models recovered the suitcase sense. Opus supplied the broad category “container”, while WordNet links directly to the baggage sense. GPT supplied “luggage, baggage”. That difference is visible here even though the sense coverage is the same.

**How WordNet was scored.** GPT judged Opus, and Opus judged GPT, separately for each lemma. A pair needed the same meaning and part of speech, with both WordNet adjective subtypes treated as adjectives. Synonyms and glosses provided evidence. Each reference and candidate sense could be used once. The score counts covered reference senses and leaves hypernym accuracy ungraded.

## Evidence downloads

- [Full prompts](/data/2026-12-06-schema-reconstruction-prompts.csv) contains the prompt text for 48 generation and 16 judging calls.
- [Raw model responses](/data/2026-12-06-schema-reconstruction-responses.csv) contains the original final response text for those calls. It includes formal rules and per-assertion or per-sense judgements. Each `run_id` joins to the corresponding prompt.
- [Gallery data](/data/2026-12-06-schema-reconstruction-gallery-data.csv) contains the 24 reference cards, source URLs, per-example counts, totals and source checksums. The `case_id` joins the individual reference cases to their runs. The grouped Cyc judge calls contain multiple case IDs inside the prompt and response.

### Source licences

OpenCyc Knowledge Base © 2001–2010 Cycorp, Inc. The snapshot is [CC BY 3.0 Unported](https://creativecommons.org/licenses/by/3.0/). We rendered its OWL assertions in CycL. [OpenCyc 2010 export](https://github.com/therohk/opencyc-kb/blob/main/opencyc-2010-08-15-readable.owl.gz) · [Forbus’s CycL guide](https://www.qrg.northwestern.edu/nextkb/IntroOpenCycOnt.pdf)

Berkeley FrameNet 1.7, International Computer Science Institute, is [CC BY 3.0 Unported](https://creativecommons.org/licenses/by/3.0/). We excerpted definitions and grouped labels for the displayed comparison. [Berkeley FrameNet](https://framenet.icsi.berkeley.edu/) · [Fillmore and Baker, 2010](https://doi.org/10.1093/oxfordhb/9780199544004.013.0013)

[Princeton WordNet 3.0 licence](https://wordnet.princeton.edu/license-and-commercial-use)

```text
WordNet Release 3.0

This software and database is being provided to you, the LICENSEE, by
Princeton University under the following license.  By obtaining, using
and/or copying this software and database, you agree that you have
read, understood, and will comply with these terms and conditions.:

Permission to use, copy, modify and distribute this software and
database and its documentation for any purpose and without fee or
royalty is hereby granted, provided that you agree to comply with
the following copyright notice and statements, including the disclaimer,
and that the same appear on ALL copies of the software, database and
documentation, including modifications that you make for internal
use or for distribution.

WordNet 3.0 Copyright 2006 by Princeton University.  All rights reserved.

THIS SOFTWARE AND DATABASE IS PROVIDED "AS IS" AND PRINCETON
UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES, EXPRESS OR
IMPLIED.  BY WAY OF EXAMPLE, BUT NOT LIMITATION, PRINCETON
UNIVERSITY MAKES NO REPRESENTATIONS OR WARRANTIES OF MERCHANT-
ABILITY OR FITNESS FOR ANY PARTICULAR PURPOSE OR THAT THE USE
OF THE LICENSED SOFTWARE, DATABASE OR DOCUMENTATION WILL NOT
INFRINGE ANY THIRD PARTY PATENTS, COPYRIGHTS, TRADEMARKS OR
OTHER RIGHTS.

The name of Princeton University or Princeton may not be used in
advertising or publicity pertaining to distribution of the software
and/or database.  Title to copyright in this software, database and
any associated documentation shall at all times remain with
Princeton University and LICENSEE agrees to preserve same.
```
