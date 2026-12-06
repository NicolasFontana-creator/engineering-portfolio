---
layout: ../../../../layouts/ProjectDetail.astro
lang: en
collection: coursework
alternatePath: trabajos-universitarios/electronica-de-potencia/dc-dc-buck-converter/
repository: https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/power-electronics/dc-dc-buck-converter/README.en.md
title: DC-DC Buck Converter Design and Implementation
description: Ripple evaluation of a 5 V buck converter before and after adding an LC filter.
---

**Lab 3 · Nicolás Fontana · Matías Masat · UTN Facultad Regional Paraná · 2024**

Implemented and tested prototype.

## Problem and objective

The design specified 10–30 V input, nominal 5 V output and a maximum load current of 500 mA. In ideal continuous conduction, D = Vout/Vin. In discontinuous conduction the inductor current reaches zero and conversion also depends on the load. The team compared commercial regulators and selected the 150 kHz LM2596.

## Design and method

For 30 V input and 150 mA current ripple, the ideal model gives L ≈ 185 µH. The core must retain inductance at peak current. The team simulated the circuit and waveforms. The breadboard used 470 µH, 100 µF and 3075 Ω in the adjusted feedback leg. The first board exposed switching transients and provided a baseline for additional filtering.

## Results and scope

The initial PCB produced a reported 4.8 V output and 600 mV ripple. After adding an LC filter in the laboratory, the reported range was 60–108 mV for 10–30 V inputs. Captures cover the input endpoints. The maximum exceeds the 100 mV target. The revised layout and 3D view document a redesign, with no further test of that revision reported.

![LC filter added to the prototype](../../../../assets/power/dc-dc-buck-converter/lc-filter.webp)

*LC filter added to the prototype · Team report, p. 29.*

![Ripple test at 10 V input](../../../../assets/power/dc-dc-buck-converter/ripple-10v.webp)

*Ripple test at 10 V input · Team report, p. 30.*

![Ripple test at 30 V input](../../../../assets/power/dc-dc-buck-converter/ripple-30v.webp)

*Ripple test at 30 V input · Team report, p. 31.*

![3D rendering of the revised PCB](../../../../assets/power/dc-dc-buck-converter/pcb-revision.webp)

*3D rendering of the revised PCB · Team report, p. 32.*

[← Power Electronics](../)
