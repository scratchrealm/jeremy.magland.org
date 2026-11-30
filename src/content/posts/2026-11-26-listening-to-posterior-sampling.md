---
title: Listening to a Posterior Sampling
---

The usual way to determine whether a Monte Carlo sampler has sufficiently converged to the posterior is to use statistics such as Rhat, but visualizations can complement this and provide greater intuition into the sampling chain. While several dimensions can be shown in separate trace plots, you can typically see channels independently from one another. Here we explore sonification as a way to get further insight, complementary to visualization, and allow simultaneous sensing of six (or perhaps more) dimensions.

The human ear has evolved to hear multiple data streams or channels simultaneously. Think of multiple instruments in a song. You can resolve them in your mind individually, but also hear them working together during the course of the performance. In the context of sampling a posterior distribution, this could be used to simultaneously hear multiple parameters or dimensions in order to get insight into the convergence behavior as well as to hear the effective correlation time. It could also be used to hear differences between chains that may be sampling different parts of the posterior distribution.

I tried this out by assigning each of six parameters to its own frequency band. For simplicity I allocated one octave per channel/parameter. The range of human hearing is roughly 20 Hz to 20 kHz, or around 10 octaves. However, the low and high ends are not as easy to hear. So I selected six comfortably audible octaves in the middle of this range, from 80 Hz up to 5120 Hz.

Each sample for parameter k (ranging between 1 and 6) can be mapped to a frequency/pitch in the kth octave by scaling the value appropriately, with the median of the parameter corresponding to the middle of that octave.  Each standard deviation moves the pitch by 2 semitones, and the shift is capped at ±6 semitones (values beyond 3 SD are clipped). Now suppose we want to play back the chain at a rate of 1000 draws per second. This would mean playing a 6-tone chord for 1 millisecond each sample. However, 1 millisecond per sample is impossible to resolve, especially for lower frequencies. I found that instead it worked well to play N (default 10) simultaneous sine voices for each octave to form a continuously modulating chord with 6N voices.

The best way to get a feel for how this works is to try try out the live demo.

[Open stan-sonify](https://magland.github.io/stan-sonify/).


![stan-sonify with the "Slow start: a winding valley" model in the editor, sampling progress for four chains, and a posterior summary table with R-hat values](../../assets/posts/2026-11-26-listening-to-posterior-sampling/screenshot-1.png)

![The Listen panel: playback settings, six octave channels each assigned a quantity with a trace strip and histogram, and a scatter plot of x1 against x2 following the current chain](../../assets/posts/2026-11-26-listening-to-posterior-sampling/screenshot-2.png)

This web application uses [Stan Playground](https://stan-playground.flatironinstitute.org/) technology to compile and sample from [Stan](https://mc-stan.org/) models entirely in the browser. Select example model from the dropdown, click "Sample", and then "Play" to hear the sonified draws of each chain.

In the first example "Independent normals", the chains converge very quickly to sampling the Gaussian posterior, so you immediately hear the steady, uniform hum. [Listen](/audio/2026-11-26-listening-to-posterior-sampling/normal.wav)

"Eight schools (centered: a funnel)" has a funnel: when tau gets small, the thetas are pinned close to mu and the sampler struggles to get back out. If you listen closely you can hear segments where the sampler gets briefly stuck in the funnel. [Listen](/audio/2026-11-26-listening-to-posterior-sampling/eightSchoolsCentered.wav)

In "Three modes, mixing slowly", the modes are far apart, so the chain lingers in one before hopping to another. Each hop is heard as the whole chord shifting at once, for example about 1 second and again about 7 seconds into the clip. [Listen](/audio/2026-11-26-listening-to-posterior-sampling/threeModesSlow.wav)

In "Slow start: a winding valley", the chain crawls along a narrow, curving valley for hundreds of draws before reaching the bulk. At 1000 draws per second that is the first second of the clip, where the some channels start low and then settle. [Listen](/audio/2026-11-26-listening-to-posterior-sampling/slowStart.wav)



