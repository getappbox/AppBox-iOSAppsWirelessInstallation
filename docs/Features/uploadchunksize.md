---
title: Upload Chunk Size
description: Choose how much of a large IPA AppBox sends to Dropbox at once.
---

# Upload Chunk Size

AppBox sends an IPA of more than 150 MB in parts, 100 MB at a time by default. You can choose a size between 10 and 150 MB in **Preferences > General**. A smaller IPA is sent in one piece, whatever you choose.

![AppBox Preferences, with an arrow to the upload chunk size](../Images/ABUploadChunkSize.webp){ width=2076 height=1258 loading=lazy }

## Which size is best?

- **On an unstable connection, choose a small one.** When the connection breaks, AppBox only repeats the part it was sending.
- **On a fast and stable connection, choose a large one.** Fewer parts mean fewer requests.

## Example { #examples- }

A 2 GB IPA (2048 MB) is sent like this:

| Chunk size | Parts |
| --- | --- |
| 50 MB | 40 × 50 MB + 48 MB |
| 100 MB | 20 × 100 MB + 48 MB |
| 150 MB | 13 × 150 MB + 98 MB |

On the command line, use `--chunksize` with any number from 1 to 150. See [Install Page Settings](../CommandLineInterface/index.md#install-page-settings).
