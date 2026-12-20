# Exact inputs sent to the model

EmbeddingGemma 2 is an embedding model: it turns each input into a vector, and the search ranks items by cosine similarity between vectors. It writes no text. Its "prompt" is therefore the exact input it was given, and that input is recorded here for every query and every indexed item.

## Typed words

Every typed query was sent through the model's `SearchQuery` prompt, which puts a fixed prefix before the words:

```
task: search result | query: {WORDS}
```

`{WORDS}` is the query text. The full string sent for each query, prefix included, is in the `words_sent_to_model` column of the [per-query file](/data/2026-11-25-embeddinggemma-2-photochrom-retrieval-queries.csv).

## Pictures

A picture query sent one Photochrom print as an image, resized so that its longer edge was at most 1,536 pixels. The `picture_sent_to_model` column names the print by its Library of Congress page. The seed print was excluded from that query's rankings.

## Mixed queries

In round 1 and in the round 2 item-level condition, a mixed query sent the words and the picture as two separate inputs. Their two vectors were added and normalised. In the round 2 condition with separate picture and passage results, a mixed query sent only the picture, as the shipped search does when a picture is given; the `words_sent_to_model` column is empty for those rows.

## Indexed items

The model received no prompt prefix for indexed items.

- Each of the 355 prints was sent as an image, prepared as above.
- In round 1 and the round 2 item-level condition, each of the 360 catalogue records was sent as one string: `title: {TITLE} | text: {DETAIL}`. For a print, `{DETAIL}` is its Library of Congress subject headings joined by spaces. For a book or PDF, it is the creator followed by the catalogue description.
- In the round 2 condition with separate results, each record's Markdown description was split into passages in the way the shipped search splits them, and each passage was sent as `title: {FILE TITLE} | text: {PASSAGE}`, where the title is the file name without its extension, for example `photochrom-2002708028`.

Titles, subjects and descriptions come from the public Library of Congress, Project Gutenberg and Internet Archive catalogue pages for each item.
