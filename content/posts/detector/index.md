---
title: "Detector R&D"
description: ""
cascade:
  showReadingTime: false
---

Muons in the beam decay as they circulate, and their decay products create a heavy
background in the detector.
<!--more-->
Detectors at a muon collider need precise timing and smart on-chip electronics to pick
out the real collisions.

## The challenge: beam-induced background

Electrons from muon decays hit the accelerator near the detector and shower. Tungsten cones
(the "nozzles") around the beam pipe absorb most of this, but about 100 million particles
still reach the detector each time the beams cross. They are mostly low-energy and arrive at slightly
the wrong time or from the wrong direction, which is what makes it possible to reject them.
The radiation levels are similar to those at the High-Luminosity LHC, and the detector
sees up to ten times as many hits, but the beams cross about a thousand times less often.

## A detector for 10 TeV

During the Snowmass process, a 3 TeV detector concept was adapted from one designed for
CLIC and showed in full simulation that precise physics is possible despite the
background. The focus now is a 10 TeV design, such as the
[MAIA concept](https://arxiv.org/abs/2502.00181). At higher energy the detector has to be
larger, with a stronger magnet, to measure very energetic particles well.

## Tracker

The tracker is made entirely of silicon. Because of the background, every layer needs
timing at the level of about 30 picoseconds, so that hits from the collision can be
separated from background hits that arrive a little earlier or later. Much of the
technology is shared with the LHC detector upgrades, including several kinds of silicon
sensors and readout chips, but a muon collider needs precise timing in every layer.
Detector development will rely heavily on simulation of the background, and eventually on
test facilities that reproduce realistic conditions.

## Calorimeter

The calorimeters measure the energy of particles and need very fine segmentation and timing
of about 100 picoseconds or better. Several technologies are being studied, from silicon
and tungsten to crystals and noble liquids. Simulation and machine learning will guide the
design, and a near-term goal is a small test section of tracker, timing layers, and
calorimeter that can show, in a high-background environment such as the LHC, that
background is removed while real particles are kept.

## Forward region and the machine-detector interface

Many open questions concern the area near the beam, and especially the nozzles. Smaller
nozzles would let the detector see closer to the beam line. Detecting muons that travel
very close to the beam would help separate important collision processes and open up new
Higgs measurements. A dedicated system to measure the collision rate (luminosity) is also
needed. Each change to the nozzles requires a new simulation of the background, so
building expertise in these simulations in the US is a priority.

## Other systems

The muon detectors, the data acquisition, and the trigger are less developed so far.
Early studies suggest that reading out all data continuously, without a traditional
trigger, is feasible, but the bandwidth and power needed by the on-detector chips are a
challenge.
