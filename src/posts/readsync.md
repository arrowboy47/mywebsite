---
title: "One Bookmark for Everything"
date: "2026-12-09"
description: "Keeping my place in a book across a Kindle, a Kobo, a phone, and audiobooks."
---

I read the same book on a Kindle, a Kobo, and in a web reader, and sometimes I listen to it instead. Every one of those keeps its own idea of where I am. Switching meant hunting for my page.

**readsync** is my fix. [Kavita](https://www.kavitareader.com/) holds the one true position, and everything else syncs to it. I'm building on [BookBridge](https://github.com/cporcellijr/BookBridge), an existing open-source project, and patching it where my setup needs something different.

## Spikes First

Before building anything, I ran a series of small experiments to find out whether each piece could work at all: whether highlights anchor to the right text, whether the e-reader plugin survives the device going to sleep, whether two readers stay fully separate. It's much cheaper to learn something is impossible before you've designed around it.

## Where It Is

Both e-readers now push progress on their own, and the audiobook follows about a minute later. Along the way I found a bug where one book was being rewritten every five minutes even though nothing had changed. I wrote a failing test for it first, then the fix.

Highlights and notes are the next frontier.
