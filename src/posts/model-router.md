---
title: "Not Every Message Needs the Big Model"
date: "2026-11-22"
description: "Building a tiny router that decides which local model answers each message."
---

My AI agent felt slow. Saying "thanks" went to the same large model as a request to debug something, and because that model could only juggle one conversation's cache at a time, side tasks kept forcing it to reread everything from scratch.

So I built a router that sits between the agent and the models. For each message it decides who should answer: a small fast model for quick things, a writing model for drafts, a coding model for planned code, and the big one for anything that needs real thought.

## Rules I Set

- If the router is unsure, use the big model. A slow right answer beats a fast wrong one.
- If the router breaks, the agent keeps working.
- It runs on the CPU, so it doesn't take memory away from the models.
- I can force a route with a command when I know better.

## What I Learned

The classifier is very precise on my hand-labeled test set, but it only catches a small share of the messages that could have gone the quick route. Collecting more real messages didn't fix that, because most of what I send really does need the big model. The problem is class imbalance, not data volume, which is a very statistics-class lesson to run into at home.

I'd rather it stay cautious. It now retrains on a schedule from real traffic, and only ships a new model if it clears a precision bar.
