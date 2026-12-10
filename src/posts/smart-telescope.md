---
title: "Next Build: A Telescope That Learns Where It's Pointing"
date: "2026-12-10"
description: "I got a Raspberry Pi Zero for my birthday, and I want to turn it into the brain of a 3D-printed smart telescope."
---

I got a Raspberry Pi Zero for my birthday, and I knew pretty quickly what I wanted it to become: the brain of a telescope that can find things in the sky on its own and get better at it over time.

This one is still in the planning stage, so treat it as a proposal and not a build log.

## Why I Want to Build It

I want to learn more astronomy, and I learn best when I have something real in my hands. Reading about the night sky is one thing. Having to explain to a motor where Saturn is supposed to be is another.

It's also a data science project hiding inside a telescope. Every time the mount points at something, I can record where it meant to point and where it actually ended up. That's a dataset I collect myself, from hardware I built, with a clear question to answer. It touches almost everything I want to get better at: statistics, modeling, embedded hardware, and a bit of AI.

## The Plan

<figure>
  <img src="/posts/jiji-print.jpg" alt="Proof the 3D printer works. This is Jiji, not a telescope part." />
  <figcaption>Proof the 3D printer works. This is Jiji, not a telescope part.</figcaption>
</figure>


The telescope breaks down into six pieces: optics, mount, motors and drivers, control software, focuser, and camera. The mount is the hard part, and it's also where my 3D printer earns its keep. The frame, axis housings, and motor brackets will be printed in carbon fiber nylon. The optics I'm buying (a used small refractor or reflector), not building.

The Pi rides on the mount and handles pointing, tracking, and logging, so it works out in the field without a laptop. My home server does the heavier work afterwards: storing photos, plate solving (matching a photo's stars to a star map to learn exactly where the scope was looking), and retraining the model.

## The "Smart" Part

There are two layers:

1. **Standard GoTo.** Pick an object, point at it, track it. This is well-trodden ground thanks to projects like OnStep, INDI, and Stellarium, and I'm not going to reinvent the sky math.
2. **A correction layer.** Printed parts flex, gears have backlash, and the mount will never be perfectly aligned. The model learns those systematic errors and predicts a small offset to cancel them.

I'm starting with the simplest thing that could work, a six-coefficient least squares fit. If the errors turn out to be more complicated than that, I can try binned corrections or a small neural network. But the linear model has to be beaten first.

## Milestones

1. It points
2. It tracks
3. It logs
4. It learns
5. It takes photos
6. It gets written up, with the data and error maps

The first build will probably be alt-az because it's simpler, with an equatorial mount later for astrophotography. The target is under about $200 for a working GoTo version.

If you've built a mount like this, I'd love to hear what you wish you'd known at the start.
