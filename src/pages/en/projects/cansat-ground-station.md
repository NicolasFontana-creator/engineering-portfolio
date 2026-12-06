---
layout: ../../../layouts/ProjectDetail.astro
lang: en
alternatePath: proyectos/estacion-terrena-cansat/
repository: https://github.com/NicolasFontana-creator/cansat-ground-station-design
title: CanSat Ground Station and Communications System Design
description: Preliminary design of a 2.4 GHz Zigbee link and ground station. Antennas and station locations are compared under wind drift, alongside telemetry and command verification.
---

CanSat Universitario 2026–2027 · Universidad Tecnológica Nacional, Facultad Regional Paraná · CONAE. Preliminary Design Review (PDR), revision 2.0, 20 November 2026.

The UTN-FRP team designed the mission. Nicolás Fontana was responsible for Ground Station & Communications, covering RF analysis, link budgeting, antenna selection and ground station design. The station must receive telemetry throughout descent, record the data and verify commands sent from the ground.

## Ground station and two-way link

The vertical antenna connects directly to the radio on the tabletop tripod via RP-SMA. A SparkFun XBee Explorer USB (WRL-11812) provides regulated power and a serial interface. A 3 m USB cable reaches the laptop, avoiding a long coaxial run at 2.4 GHz. The laptop uses battery power with a USB-C PD backup rated at least 65 W. Internal storage and a USB drive hold separate copies of each record.

![Mission context and information flows](../../../assets/cansat/context.webp)

*Figure 1. Mission context and information flows · PDR 2.0.*

![Station components and power paths](../../../assets/cansat/hardware.webp)

*Figure 2. Station components and power paths · PDR 2.0.*

![Proposed antenna mounting and siting](../../../assets/cansat/mount.webp)

*Figure 6. Proposed antenna mounting and siting · PDR 2.0.*

## RF link budget and geometry

The model uses 2450 MHz, 0.4 dB connector loss, −102 dBm receiver sensitivity and either +10 or +18 dBm transmit power depending on the S2B variant. With different variants, the lower-power direction limits the link. Free-space loss uses slant range. Elevation depends on height and horizontal separation. The design minimum is 6 dB and the target is 10 dB.

Received power is transmit power plus directional gains minus free-space and connector losses. Subtracting sensitivity gives margin in dB. At 600 m altitude without drift, G1 at +18 dBm increases from 6.96 dB at 200 m separation to 18.97 dB at 1000 m.

![Horizontal separation, elevation and descent path](../../../assets/cansat/geometry.webp)

*Figure 3. Horizontal separation, elevation and descent path · PDR 2.0.*

## Antenna patterns, drift and selection

The airborne TE ANT-2.4-CW-RAH has a nominal gain of 1.6 dBi. G1 is a vertical 2 dBi omnidirectional antenna. G2 is a quarter-wave monopole with four approximately 30.6 mm radials and an assumed 2 dBi gain. Both cover 360° in azimuth. The fixed G3 patch assumes 8 dBi, linear polarization and a 70° half-power beamwidth. At 600 m altitude and 200 m horizontal separation, elevation reaches 71.6°. The G1 model loses about 10 dB at each end. Moving the station closer can reduce margin.

![Modeled patterns and minimum margin versus distance](../../../assets/cansat/margin.webp)

*Figure 4. Modeled patterns and minimum margin versus distance · PDR 2.0.*

![Margin by drift heading at 200 and 800 m](../../../assets/cansat/drift.webp)

*Figure 5. Margin by drift heading at 200 and 800 m · PDR 2.0.*

## Telemetry and commands

The proposed Zigbee coordinator is on the ground and the router is aboard the CanSat. Both Digi XBee-PRO ZB S2B modules exchange 64-bit unicast messages in API mode over a 3.3 V, 115200-baud UART. A 0x10 request initiates transmission and 0x90 delivers received data. Local 0x8B status reports radio delivery. APP_ACK returns the request identifier and execution status. Subsequent telemetry allows the operator to verify the effect.

The 76-byte v2 frame at a nominal 1 Hz carries UTC, sequence count, pressure, temperature, attitude, GNSS and power data. CRC16-CCITT-FALSE covers the first 74 bytes.

## GCS software architecture

The design separates serial reception (pyserial), API parsing and application decoding from the data model and PySide6 interface. The model feeds pyqtgraph plots with 300 s windows. The API checksum and application CRC cover different protocol layers. The station counts unique valid packets and sequence gaps. A raw log supports replay and every CSV row is synchronized to both storage destinations. Figure 8 is a GUI mock-up with fictitious values.

![Software reception, decoding and outputs](../../../assets/cansat/software.webp)

*Figure 7. Software reception, decoding and outputs · PDR 2.0.*

![Screen mock-up with fictitious data](../../../assets/cansat/gui.webp)

*Figure 8. Screen mock-up with fictitious data · PDR 2.0.*

## Preliminary decision and outstanding tests

The preliminary choice is a fixed G1, preferably upwind, 800–1000 m from the launch point where authorized. At 673 m apogee, 5 m/s drift and +10 dBm, the modeled minimum across 24 headings is 9.9 dB at 800 m and 10.1 dB at 1000 m. At 200 m it drops to −17.6 dB. A patch is a siting contingency, but its 5.2 dB margin at 200 m also misses the threshold. At 8 m/s drift the model requires 900 m to maintain 6 dB with G1 in every direction.

Module identification, permitted power and channel, VNA matching measurements, field range and coverage, endurance, sunlight readability, telemetry and software tests remain open. The PDR provides no flight logs or measured reception rates.

[Technical documentation and references](https://github.com/NicolasFontana-creator/cansat-ground-station-design)
