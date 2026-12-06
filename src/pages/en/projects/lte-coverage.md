---
layout: ../../../layouts/ProjectDetail.astro
lang: en
alternatePath: proyectos/cobertura-lte/
repository: https://github.com/NicolasFontana-creator/cellular-network-coverage-analysis
title: Cellular Network Planning and Coverage Analysis
description: Academic planning and design of a rural cellular base station, including site selection, infrastructure requirements, backhaul link assessment, and radio coverage analysis in the 900 MHz and 1900 MHz bands.
---

## Cellular site planning in La Picada

The Communications II integrative assignment (Electronic Engineering, UTN-FRP) calls for the design of a rural base station in La Picada, Entre Ríos, near the intersection of Routes 10 and 12.

The scope includes surveying and justifying the site, specifying the required infrastructure, selecting the tower type and height, and determining antenna placement. Two backhaul alternatives are to be compared before selecting a link: **Acceso Norte – La Picada (17 km)** and **La Loma – La Picada (13 km)**.

The assignment calls for coverage simulation in Xirio Online at 900 and 1900 MHz, evaluation of radio parameters and design adjustments to optimize rural coverage.

**Technical design documentation in preparation**

## Automated LTE Measurement Acquisition and Geographic Analysis System

As a complementary Communications II assignment, I developed the measurement system described below. The results in this section are from the LTE survey.

### Problem and method

Mobile Communications, UTN Facultad Regional Paraná, 2026. Nicolás Nahuel Fontana recorded the serving cell and its parameters along field routes. The assignment specified G-NetTrack Lite for Android. On iOS, Field Test supplied diagnostic readings and an automated workflow paired screenshots with the location of each observation.

### Acquisition architecture

![Data path from iPhone to Worldmap and MATLAB](../../../assets/lte/architecture-en.svg)

The bot receives the screenshot followed by its location. Node-RED prepares the image, runs Tesseract, structures the fields as JSON and pairs them with the coordinates before preparing and inserting the SQL record. A storage acknowledgement completes acquisition. Worldmap and MATLAB then use the stored observations for mapping and analysis.

### Radio parameters

| Field | Interpretation |
|---|---|
| Cell ID | Recorded serving cell |
| PCI | Physical cell identity |
| EARFCN | LTE radio channel number |
| Band / BW | Operating band and channel bandwidth |
| RSRP (dBm) | Reference signal received power |
| RSRQ (dB) | Reference signal received quality |
| SNR (dB) | Recorded signal-to-noise ratio |
| Latitude / Longitude | Measurement coordinates |
| Timestamp | Acquisition date and time |

### Processing and queries

SQLite supports record and distinct-cell counts, statistics grouped by Cell ID, RSRP extremes and signal classification. Comparing successive identifiers in time selects candidate transitions. The appendix figures show the implemented flows.

### Coverage and time series

The survey identified 17 Cell IDs. Figure 1 of the report tracks received power over time by cell. Figure 2 groups readings by signal level. The observations are discrete and their distribution depends on the route and sampling times.

#### Spatial representation

Figures 3–6 in the original report relate the samples to a reference station. Distances below describe separation from that reference point.

### Serving-cell changes

Figures 7–11 identify four segments between the last source sample and first destination sample on 26 October 2026. The signalling needed to distinguish handover from cell reselection is unavailable. The exact transition point between observations is unknown.

| Figure | Source (time · Cell ID · dBm) | Destination (time · Cell ID · dBm) |
|---|---|---|
| 7 | 05:59:46 · 17933057 · −87 | 06:01:04 · 17933069 · −77 |
| 8 | 06:02:24 · 17933069 · −85 | 06:04:10 · 17933064 · −56 |
| 9 | 06:05:02 · 17933064 · −94 | 06:06:11 · 17933062 · −92 |
| 10 | 06:26:28 · 17933057 · −74 | 06:27:19 · 17933063 · −89 |

### Results and limitations

Within the **800 m** analysis radius, **five** readings exceeded −75 dBm. The strongest was **−71 dBm at 308.7 m** and the weakest **−113 dBm at 494.7 m** from the reference station. The circle defines the geographic query. The mapping from Cell IDs to physical sites remains unverified.

The weakest sample was taken inside a car in a wooded area. The vehicle body and vegetation may have contributed to attenuation. No complete service loss was observed. The workflow converted iOS screenshots into queryable time series and maps. A future campaign with signalling traces could classify the cell changes.

![Strongest and weakest observations within the 800 m analysis radius](../../../assets/lte/rsrp-en.svg)
