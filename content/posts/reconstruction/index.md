---
title: "Dedicated Software"
description: ""
cascade:
  showReadingTime: false
---

**While great progress has been made towards identifying signals and rejecting muon beam-induced background, there is still a lot of low-hanging fruit, ready for new contributions.** <!--more--> 
**Check out software packages [here](https://github.com/MuonColliderSoft), and join the [meetings](https://indico.cern.ch/category/18214/) hosted by IMCC.**

## Simulation today

Every simulated collision at a muon collider has to include the background from muon
decays, and that background is much larger than the collision itself. Storing the
background for a single beam crossing takes anywhere from 0.08 to 36 GB, depending on how
much detail is kept. The simulation also needs a lot of memory and does not yet run on
multiple threads, which makes it hard to use supercomputers efficiently. The background
is now simulated with FLUKA, which replaced the older MARS code.

## What is needed

The most urgent studies over the next few years need about 500 TB of disk space and about
2 million CPU hours a year. Much of the existing storage is outside the US and uses
different logins, so easier access and file transfer between sites is a priority.

On the detector side, a task force within the IMCC is moving the software to key4hep, a
framework shared with other future-collider studies. Faster simulation and more realistic
reconstruction are needed, along with better documentation and user support. The theory
tools are in good shape, and working more closely with the detector studies would help
both sides.
