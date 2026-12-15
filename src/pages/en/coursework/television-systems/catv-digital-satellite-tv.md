---
layout: ../../../../layouts/ProjectDetail.astro
lang: en
collection: coursework
alternatePath: trabajos-universitarios/sistemas-de-television/catv-digital-satellite-tv/
repository: https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/television-systems/catv-digital-satellite-tv/README.en.md
title: "Television Systems: CATV/HFC Networks, Digital Television and Satellite Communications"
description: "This final integrative project examines television systems and their transmission infrastructure. It covers CATV/HFC networks and DOCSIS, a field survey of a coaxial distribution network in Paraná, satellite TV reception systems and the ISDB-Tb digital terrestrial television architecture used in Argentina."
---

**Nicolás Nahuel Fontana** · Final integrative project · 2026

Electronic Engineering · Universidad Tecnológica Nacional, Facultad Regional Paraná · Instructor Ing. Carlos Granero.

How does a programme reach the screen from a headend or transmitter? This study compares three distribution media and relates network diagrams to photographs of outside plant in Paraná.

## CATV/HFC Network Architecture and Operation

The headend receives satellite, terrestrial and local content. It encodes audio and video, multiplexes programmes into MPEG transport streams and modulates QAM carriers. In conventional HFC, fibre carries the signals to an optical node that recovers RF for the coaxial branches.

![TV and data combined before optical transport and coaxial distribution](../../../../assets/television/hfc.webp)

*TV and data combined before optical transport and coaxial distribution · Nicolás Nahuel Fontana, TFI 2026, fig. 1, p. 2.*

The cable modem exchanges IP traffic with the CMTS over DOCSIS. Broadcast QAM video can share the coax with that traffic. In Remote PHY, the core retains media access control while the remote device generates RF.

## CATV/HFC Distribution Network Field Survey in Paraná

In an urban area of Paraná, Entre Ríos, I visually traced pole-mounted cables towards subscriber drops. The white cabinet has ventilation slots and what appears to be a rear coaxial connection. It may house a power supply. The location of the optical node remains unconfirmed.

![Ventilated pole-mounted cabinet of unconfirmed function](../../../../assets/television/cabinet.webp)

*Ventilated pole-mounted cabinet of unconfirmed function · Nicolás Nahuel Fontana, TFI 2026, fig. 13, p. 14.*

At a branch point, the finned housing is consistent with an RF amplifier. Farther along, thinner cables leaving multiport devices suggest subscriber taps. Following the continuous feeder helps distinguish the through path from individual drops.

![Coaxial branch with a finned unit on the left leg](../../../../assets/television/branch.webp)

*Coaxial branch with a finned unit on the left leg · Nicolás Nahuel Fontana, TFI 2026, fig. 15, p. 16.*

![Housing consistent with a distribution amplifier](../../../../assets/television/amplifier.webp)

*Housing consistent with a distribution amplifier · Nicolás Nahuel Fontana, TFI 2026, fig. 16, p. 17.*

![Taps and smaller cables leading to subscriber drops](../../../../assets/television/taps.webp)

*Taps and smaller cables leading to subscriber drops · Nicolás Nahuel Fontana, TFI 2026, fig. 17, p. 17.*

## Satellite TV Reception Architecture

For ARSAT-1 at 71.8° W in Ku band, the report calculates a **true azimuth of 339.2°**, **51.0° elevation** and **17.6° LNB skew** as viewed in the diagram from Paraná. These are theoretical pointing values.

![Ku-band path from ARSAT-1 to the TV and LNB control over coax](../../../../assets/television/receiver.webp)

*Ku-band path from ARSAT-1 to the TV and LNB control over coax · Nicolás Nahuel Fontana, TFI 2026, fig. 21, p. 20.*

The dish focuses the signal onto the LNB, which amplifies the carrier and converts it to an intermediate frequency. The DVB-S/DVB-S2 receiver demodulates the signal, corrects errors and decodes the selected programme for the TV.

![Calculated pointing angles from Paraná and illustrative LNB rotation](../../../../assets/television/pointing.webp)

*Calculated pointing angles from Paraná and illustrative LNB rotation · Nicolás Nahuel Fontana, TFI 2026, fig. 26, p. 27.*

## Satellite Coverage and Free-to-Air Television Channel Analysis

Footprint maps show equivalent isotropically radiated power (EIRP) contours in dBW. They help estimate C- or Ku-band beam coverage. Reception also depends on dish size, the LNB and rain margin.

The December 2026 review used LyngSat to identify free-to-air (FTA) signals. Tuning depends on frequency, polarization, symbol rate, DVB-S/S2 standard, modulation and forward error correction (FEC). Availability can change.

## ISDB-Tb Digital Terrestrial Television Transmission Architecture

The chain combines H.264/AVC video and AAC/HE-AAC audio in an MPEG-2 TS with 188-byte packets. The adapter creates a BTS with 204-byte packets for hierarchical transmission. Reed–Solomon and convolutional coding work with interleaving to protect the data against errors.

![ISDB-Tb chain from audio and video sources to the UHF receiver](../../../../assets/television/isdb.webp)

*ISDB-Tb chain from audio and video sources to the UHF receiver · Nicolás Nahuel Fontana, TFI 2026, fig. 28, p. 29.*

BST-OFDM organizes 13 segments within a 6 MHz channel. The example assigns the central segment to One-Seg. The report examines the Ateme KYRION CM5000e encoder, ENENSYS SmartGate ISDB adapter and Rohde & Schwarz TMU9compact UHF transmitter as equipment examples.

![Example of central-segment reception and full thirteen-segment reception](../../../../assets/television/segments.webp)

*Example of central-segment reception and full thirteen-segment reception · Nicolás Nahuel Fontana, TFI 2026, fig. 34, p. 34.*

## Findings and conclusions

The survey identified a branching coaxial distribution network and the role of subscriber taps. I used models and technical references to interpret optical transport, satellite coverage and terrestrial broadcasting. In all three media, selecting a programme requires distinguishing the physical carrier from the stream that groups services.

## References

Nicolás Nahuel Fontana, *TFI CATV, TV Digital y TV Satelital*, UTN-FRP, 2026, pp. 2–36. Course notes on CATV and satellite TV, ARSAT, LyngSat Maps and SatLex. Argentine SATVD-T framework cited in the report: Decree 1148/2009 and Resolution 7/2013.

[← Television Systems](../)
