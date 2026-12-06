---
layout: ../../../../layouts/ProjectDetail.astro
lang: en
collection: coursework
alternatePath: trabajos-universitarios/electronica-de-potencia/ac-phase-angle-controller/
repository: https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/power-electronics/ac-phase-angle-controller/README.en.md
title: AC Voltage Controller Using Phase-Angle Control
description: Digital dimming of a 42 W incandescent lamp through symmetrical phase control.
---

**Lab 2 · Nicolás Fontana · Matías Masat · UTN Facultad Regional Paraná · 2024**

Implemented and tested prototype.

## Problem and objective

The filament has lower resistance when cold. At 220 V RMS, 42 W corresponds to approximately 0.19 A in steady state. The report estimates inrush using a multiple of the nominal current.

## Design and method

The team compared analog triggering with digital timing. The selected circuit uses a 4N25 zero-crossing detector, Arduino timing and a MOC3011M optotriac driving the power TRIAC. For an ideal resistive load with symmetrical firing at α radians, Vout,rms/Vline,rms = √[1 − α/π + sin(2α)/(2π)]. Filament resistance and brightness vary with temperature.

## Results and scope

The team tested the circuit and assembled the PCB. Oscilloscope captures show the detector output and chopped lamp voltage. For a 0.75 V setpoint the report estimates a 134° delay. The test used a 1:1 isolation transformer and a measurement divider. The evidence covers a laboratory prototype without product certification.

![Controller PCB layout](../../../../assets/power/ac-phase-angle-controller/pcb.webp)

*Controller PCB layout · Team report, p. 14.*

![Zero-crossing detector output](../../../../assets/power/ac-phase-angle-controller/zero-crossing.webp)

*Zero-crossing detector output · Team report, p. 15.*

![Phase-controlled lamp voltage](../../../../assets/power/ac-phase-angle-controller/lamp-voltage.webp)

*Phase-controlled lamp voltage · Team report, p. 16.*

[← Power Electronics](../)
