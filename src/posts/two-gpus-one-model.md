---
title: "Two GPUs, One Model"
date: "2026-12-07"
description: "A second V620, a move to vLLM, and a BIOS setting that was keeping my two cards from talking to each other."
---

In September I wrote about getting a fanless server GPU to survive inside a desktop tower. Since then the cooling got sorted with blowers, a second V620 joined it, and the box now has 64 GB of VRAM to play with.

## Moving to vLLM

My main model is now a 35B Qwen split across both cards and served by [vLLM](https://github.com/vllm-project/vllm), using a community fork built for this older generation of AMD hardware. Compared with my previous llama.cpp setup, it reads long prompts several times faster and writes about twice as fast. That matters a lot for an agent that sends tens of thousands of tokens of context with a single request.

The tradeoff is a more compressed version of the model, and more moving parts.

## The Part That Saved Me

Before switching, I built a one-command profile switcher that snapshots the current setup, swaps in the new one, runs a set of smoke tests, and rolls back automatically if anything fails. The very first real switch failed a test and rolled itself back in under a minute.

## The Cards Weren't Talking

The two GPUs couldn't transfer data directly to each other. The cause turned out to be a virtualization setting (VT-d) that was off in the BIOS. Turning it on, plus one kernel flag, enabled peer-to-peer and gave a small but real speedup of a few percent.

Not dramatic, but I like knowing why.

<figure>
  <img src="/posts/nvtop.jpg" alt="Checking on the cards from my phone with nvtop (one working hard, one napping)" />
  <figcaption>Checking on the cards from my phone with nvtop (one working hard, one napping)</figcaption>
</figure>
