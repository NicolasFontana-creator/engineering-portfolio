---
layout: ../../../../layouts/ProjectDetail.astro
lang: en
collection: coursework
alternatePath: trabajos-universitarios/electronica-de-potencia/mig-mag-wire-feed-controller/
repository: https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/power-electronics/mig-mag-wire-feed-controller/README.en.md
title: MIG/MAG Wire Feed Speed Controller
description: Speed control of a 24 V wire-feed motor using rectification and synchronized SCR triggering.
---

**Lab 1 · Nicolás Fontana · Matías Masat · UTN Facultad Regional Paraná · 2024**

Implemented and tested prototype.

## Problem and objective

In MIG/MAG welding, rollers feed the consumable electrode into the arc. Wire feed depends on DC motor speed. Starting, unloaded and loaded current waveforms were recorded using a 0.22 Ω shunt.

## Design and method

A rectifier bridge supplies the power stage. Zero-crossing detection synchronizes the Arduino Uno, which reads the setpoint and delays the gate pulse each half-cycle. The SCR thus controls average motor voltage. The team compared analog and digital control and used input and output optocouplers to isolate noise-sensitive stages. The report includes PC817 and 4N25 devices, a KiCad schematic and the fabricated board.

## Results and scope

At 24 V the team reported 0.986 A unloaded and 1.17 A under load. Traces at the midpoint of the potentiometer show how conduction changes when the motor is connected. The report demonstrates electrical control but gives no calibrated wire-speed curve.

![Controller PCB](../../../../assets/power/mig-mag-wire-feed-controller/pcb.webp)

*Controller PCB · Team report, p. 18.*

![KiCad control and power schematic](../../../../assets/power/mig-mag-wire-feed-controller/schematic.webp)

*KiCad control and power schematic · Team report, p. 18.*

![Unloaded motor current](../../../../assets/power/mig-mag-wire-feed-controller/motor-current.webp)

*Unloaded motor current · Team report, p. 9.*

[← Power Electronics](../)
