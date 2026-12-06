---
layout: ../../../../layouts/ProjectDetail.astro
lang: en
collection: coursework
alternatePath: trabajos-universitarios/electronica-de-potencia/single-phase-inverter/
repository: https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/power-electronics/single-phase-inverter/README.en.md
title: Single-Phase Inverter Design Using SPWM
description: Characterization of a shaded-pole motor and H-bridge design for the fan.
---

**Lab 4 · Nicolás Fontana · Matías Masat · UTN Facultad Regional Paraná · 2024**

Proposed design with experimental load characterization.

## Problem and objective

An inverter converts DC into AC. The team compared push-pull, half-bridge and full-bridge topologies. The proposed H-bridge regulates the fundamental internally by varying pulse width against a sinusoidal reference.

## Design and method

The motor was tested with a 24 V AC transformer and a 0.1 Ω shunt. Time-domain traces compare voltage and current. In X–Y mode, the ratio 30/35 yields a phase-angle magnitude of arcsin(6/7) ≈ 59°. The proposed bridge uses IRF630N MOSFETs and IR2110 drivers with a floating bootstrap supply for the high-side switches.

## Results and scope

The report includes load measurements and the inverter schematic. The bootstrap calculation gives 1.38 µF and the team proposes 22 µF after allowing margin. Bootstrap refresh under SPWM, output RMS voltage, distortion and bridge temperature remain to be verified.

![Voltage and current during the motor test](../../../../assets/power/single-phase-inverter/motor-waveforms.webp)

*Voltage and current during the motor test · Team report, p. 13.*

![Load characterization setup](../../../../assets/power/single-phase-inverter/load-test.webp)

*Load characterization setup · Team report, p. 12.*

![Proposed inverter schematic](../../../../assets/power/single-phase-inverter/bridge-design.webp)

*Proposed inverter schematic · Team report, p. 19.*

[← Power Electronics](../)
