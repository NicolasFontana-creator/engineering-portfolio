---
layout: ../../../../layouts/ProjectDetail.astro
lang: en
collection: coursework
alternatePath: trabajos-universitarios/sistemas-de-television/television-digital/
repository: https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/television-systems/digital-television-image-processing/README.en.md
title: "Digital Television: Image Processing and Video Compression"
description: "This assignment examines the fundamentals of digital television, comparing it with analogue systems and exploring image acquisition and processing with CCD and CMOS sensors, luma and chroma sampling formats, and MPEG-2 and H.264/AVC video compression."
---

**Nicolás Nahuel Fontana** · Television Systems · Assignment 7 · 2026

Electronic Engineering · Universidad Tecnológica Nacional, Facultad Regional Paraná · Instructor Ing. Carlos Granero.

How much data does it take to transmit a colour image? This literature study follows the signal from capture to transport to identify which information is retained, estimated or discarded. Rates are classroom examples. No equipment tests were performed for this study.

## From analogue signals to a digital multiplex

Digitisation alone does not solve the transmission problem. Source coding reduces the bit rate, while channel coding adds controlled redundancy to recover bits affected by noise.

| Aspect | Conventional analogue TV | Digital TV |
| --- | --- | --- |
| Representation and processing | Continuous video, filtering and mixing | Quantised samples, processing and compression |
| Picture quality and noise | Gradual degradation, noise and ghosting | Error correction stabilises the picture until decoding fails, causing blocking or freezing |
| Modulation | Vestigial-sideband AM video and FM audio in PAL-N | Standard-dependent, with BST-OFDM in ISDB-Tb |
| Spectrum and services | Typically one programme per RF channel | A multiplex can carry SD or HD programmes, audio and data in a 6 MHz channel in Argentina |

Capacity per programme depends on the chosen level of protection and encoding rates.

## From photons to RGB values

Each photodiode accumulates charge during exposure. A typical CCD shifts charge packets through registers to one or more outputs for voltage conversion. An active-pixel CMOS sensor converts charge locally and can read columns in parallel. Uniformity, read noise, power consumption and speed depend on the sensor design.

![A CCD shifts charge q to an output while CMOS reads column voltages V before digitisation](../../../../assets/television/readout.svg)

*Original conceptual diagram for questions 2 and 3. Arrows summarise readout. ADC denotes analogue-to-digital conversion.*

In a Bayer mosaic, four photosites record two green samples, one red and one blue. Demosaicing estimates the two missing channels at each position. Converting 8 bits per photosite to 24-bit RGB pixels increases storage without tripling the observed information. An alternative design uses a prism and three sensors.

## Luma and chroma subsampling

Question 2 (p. 4) uses the following YUV model in the original notation.

- Y = 0.299R + 0.587G + 0.114B
- U = 0.493(B − Y)
- V = 0.877(R − Y)

The weights sum to 1. When R = G = B, both differences vanish. Nonlinear video components yield luma Y′. Digital Y′CbCr uses standard-specific scaling and reference levels. Analogue U and V values cannot simply be copied into Cb and Cr codes. Rounding can introduce errors even at 4:4:4.

![Sample counts by component over four columns and two rows. All formats retain eight luma samples](../../../../assets/television/chroma.svg)

*Original count diagram. Dot positions do not specify chroma siting.*

| Format | Y′ + Cb + Cr over 4 × 2 | Bits per pixel at 8 bits per sample |
| --- | --- | --- |
| 4:4:4 | 8 + 8 + 8 | 24 |
| 4:2:2 | 8 + 4 + 4 | 16 |
| 4:2:0 | 8 + 2 + 2 | 12 |

4:2:2 halves horizontal colour resolution. 4:2:0 also halves vertical colour resolution. Prefiltering limits aliasing. This sampling choice precedes encoding and exploits reduced sensitivity to colour detail, although coloured edges and captions can suffer.

## Spatial and temporal compression

Question 4 (p. 8) compares source signals with compressed streams. The HD-SDI line rate includes interface framing as well as active pixels.

| Signal | Uncompressed reference | Compressed example |
| --- | --- | --- |
| 8-bit SD | 216 Mbit/s | MPEG-2 at 2–7 Mbit/s |
| HD 1080i, HD-SDI | 1.485 Gbit/s | MPEG-2 ≈ 20 Mbit/s |
| HD 1080i, HD-SDI | 1.485 Gbit/s | AVC ≈ 10 Mbit/s |
| Stereo PCM, 48 kHz, 16 bits | 1.536 Mbit/s | ≈ 192 kbit/s |

**Review of the original table.** The report prints “4:4:2”. We interpret this as 4:2:2 because BT.601 sampling gives (13.5 + 6.75 + 6.75) × 8 = 216 Mbit/s. For PCM, 48 000 × 16 × 2 = 1 536 000 bit/s. Compressed rates are illustrative.

Lossless coding recovers samples exactly. In a lossy encoder, the discrete cosine transform (DCT) concentrates energy into a few coefficients in smooth regions. Quantisation reduces precision and entropy coding assigns fewer bits to frequent symbols. Perceptual masking can guide audio quantisation.

### I, P and B pictures

In the illustrative group of pictures (GOP) **I₀ B₁ B₂ P₃**, I₀ requires no other picture. P₃ can be predicted from I₀ using motion vectors and a residual. In MPEG-2, B₁ and B₂ can combine both references, so P₃ is decoded before B₁ is displayed. Conventional MPEG-2 B pictures cannot serve as references. AVC allows some B pictures to do so.

## MPEG-2 Video versus H.264/AVC

| Tool | MPEG-2 Video | H.264/AVC |
| --- | --- | --- |
| Transform | 8 × 8 DCT | 4 × 4 integer transform and profile-dependent 8 × 8 |
| Motion | Block prediction, half-pixel precision | Variable partitions, quarter-pixel luma precision |
| References | I and P pictures | Multiple references and directional intra prediction |
| Entropy coding | VLC | CAVLC or CABAC depending on profile |
| Deblocking | No normative in-loop filter | In-loop deblocking filter |
| Complexity and efficiency | Typically simpler, higher rate at comparable quality | More encoding decisions, typically lower rate |

In the HD example from question 7, reducing the rate from 20 to 10 Mbit/s frees 10 Mbit/s for other services. Savings depend on the scene, encoder and quality criterion.

In Argentina’s ISDB-Tb system, H.264/AVC encodes video. MPEG-2 Transport Stream multiplexes video, audio and data packets before channel coding and modulation. That transport format does not require MPEG-2 Video encoding.

## Conclusions

Moving from 4:4:4 to 4:2:0 halves the sample count in this example at the expense of colour detail. Temporal prediction saves bits by describing changes between pictures. Separating these mechanisms helps assess picture quality and multiplex capacity independently.

## References

- Nicolás Nahuel Fontana (2026). *TP N.º 7 – Televisión Digital*. UTN-FRP, pp. 2–11. *Clase Televisión Digital – parte 1* · *Compresión de video para la televisión*.
- [Basler · YUV](https://www.baslerweb.com/en-in/learning/yuv-color-coding/) · [Hamamatsu · CCD, EM-CCD & CMOS](https://camera.hamamatsu.com/eu/en/learn/technical_information/thechnical_guide/visual_guide.html) · [Teledyne · CCD vs CMOS](https://www.teledynevisionsolutions.com/learn/learning-center/imaging-fundamentals/ccd-vs-cmos/).
- [ITU-R BT.601](https://www.itu.int/rec/R-REC-BT.601) · [ITU-T H.222.0](https://www.itu.int/rec/T-REC-H.222.0) · [ITU-T H.262](https://www.itu.int/rec/T-REC-H.262) · [ITU-T H.264](https://www.itu.int/rec/T-REC-H.264).
- [Argentina · Resolución 7/2013, anexos I y II](https://www.argentina.gob.ar/normativa/nacional/resoluci%C3%B3n-7-2013-218527).
