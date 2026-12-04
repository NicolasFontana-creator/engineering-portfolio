---
layout: ../../../layouts/ProjectDetail.astro
lang: en
alternatePath: trabajos-universitarios/control-distribuido-rs485/
collection: coursework
repository: https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/digital-techniques-iii/rs485-distributed-control-system
title: Distributed Control System Using RS-485 and ESP32
description: Four ESP32 boards coordinate access, environmental control and energy management over RS-485. Digital Techniques III · UTN-FRP · 2026.
---

Practical assignment 10 · Digital Techniques III · Electronic Engineering · UTN Facultad Regional Paraná · 2026.

Nicolás Fontana · Nicolás Molo · Malena Silvestre

One master ESP32 polls three slave ESP32s on the A/B differential pair. S1 combines RFID, a magnetic door contact, a servo and LEDs for access control. S2 uses a DHT11, a fan and a buzzer for environmental control. S3 measures with an INA219 and manages a relay and lighting.

The master presents status on an I²C 1602A LCD, serves a local web interface over Wi-Fi and provides remote supervision through Ubidots over MQTT. Local polling runs independently of Internet connectivity.

![Four interconnected ESP32 prototype boards](../../../assets/rs485/prototype.webp)

Team photograph. Figure 24, p. 30.

## My Contributions

My main responsibility (Nicolás Fontana) was bus design and communications firmware. I characterized the modules, sized the load and bias network, and analysed bus geometry, reflections and signal settling. My firmware work covered addressing, P6 functions, CRC-8, polling, UART timing and DE control. The three node applications and system integration were team efforts.

## Electrical bus design

Differential signalling and high-impedance disabled drivers let four nodes share one UTP pair. A 5 V MAX485 connects each ESP32 UART to the pair. The report specifies level adaptation from RO to the 3.3 V ESP32 input and a common reference.

The linear trunk is 40 cm long with nominal 13.33 cm node spacing and 3 cm external stubs. Each commercial module has 120 Ω across A/B and two 20 kΩ bias resistors. Four parallel terminations give **30 Ω**, a heavier load than the 54 Ω transceiver reference test.

For 100 Ω UTP and a 120 Ω end load, Γ = (120 − 100)/(120 + 100) ≈ +0.091. At an intermediate node the idealized model gives |Γ| ≈ 0.294. With a velocity factor of 0.66 the trunk round-trip delay is 4.04 ns. Fast edges make an oscilloscope check of settling important.

At idle each internal bias leg is equivalent to 5 kΩ. With a 5 V supply the symmetric divider gives 5 × 30/(5000 + 30 + 5000) ≈ 15 mV. An external pull-up on A and pull-down on B targeted 50 mV above the 200 mV threshold. The initial 270 Ω choice was tested alongside 220 and 470 Ω. Source: §2.1, pp. 5–13.

## Firmware and medium access

The master initiates each exchange. Slaves listen with their drivers disabled. A valid RFID read, for example, sets a local flag until S1 is polled. S1 returns its status mask and the master selects the next action. Only the addressed slave drives the bus during the reply.

![Request, release and response sequence](../../../assets/rs485/polling-en.svg)

Conceptual sequence after §2.4.1, pp. 30–32.

One signal controls DE and /RE. A transmitter enables its driver, observes the leading guard, sends six bytes and returns to receive mode after the last stop bit and trailing guard. The slave turnaround delay leaves the pair free during the direction change.

## P6 protocol and UART timing

![Order of the six P6 fields](../../../assets/rs485/frame-en.svg)

Conceptual frame layout. Source: Tables 7–10, pp. 33–36.

START = 0xAA and END = 0x55 delimit the frame. ADDR encodes the source in its high nibble and the destination in its low nibble. The master uses 0, S1–S3 use 1–3 and 0xF identifies broadcast. FUNCTION selects an operation and DATA holds a value, command or bit mask. A normal reply sets bit 7 of FUNCTION; 0x7F signals an error.

For example, S3 voltage query 0x30 receives reply 0xB0. ADDR changes from 0x03 to 0x30 when source and destination swap. CRC-8 covers ADDR, FUNCTION and DATA using x⁸ + x² + x + 1 (0x07). A mismatch on recomputation invalidates the frame.

At 115200 baud with 8N1 framing, each octet occupies ten bit periods. Six octets require 60/115200 s = 520.83 µs. Leading and trailing 10 µs guards bring nominal driver enable time to 540.83 µs. With a configured 100 µs turnaround, the simplified two-transmission model gives 1.182 ms (pp. 36–39).

## Experimental validation

With the system powered down, the multimeter read **30.2 Ω** against **30 Ω** calculated. With one, two, three and four modules the measured differential swing was **5.36 / 4.84 / 4.32 / 3.96 Vpp**, respectively (Table 11).

![Multimeter connected to the prototype](../../../assets/rs485/load.webp)

Team photograph, Figure 43, p. 49.

| External bias per leg | Calculated idle voltage | Measured idle voltage |
|---|---:|---:|
| 220 Ω | 332.3 mV | 320 mV |
| 270 Ω | 276.6 mV | 240 mV |
| 470 Ω | 168.7 mV | 160 mV |

Table 13 shows that only 220 Ω exceeded the 250 mV target on the bench. Rising/falling transition times were 5.20/6.40 ns. Settling times were 86.40/110.40 ns within ±140 mV (Table 15).

| Quantity | Nominal | Measured |
|---|---:|---:|
| UART bit | 8.68 µs | 8.56 µs |
| Master / slave DE | 540.83 µs each | 584 / 568 µs |
| Transaction | 1.182 ms | 1.361 ms differential / 1.368 ms from DE |

![Scope capture of request and reply on the bus](../../../assets/rs485/transaction.webp)

Figure 70, p. 67. The cursors delimit slave activity. The measured differential intervals sum to 583 + 212 + 566 = 1361 µs (Table 16).

![Enable signals of both drivers](../../../assets/rs485/enable.webp)

Figure 73, p. 69. The master released its driver 216 µs before the slave enabled its driver. The DE pulses did not overlap in the observed transaction.

## Conclusions and limitations

Measurements support orderly exchange and adequate idle margin on the 40 cm prototype. The nominal model underestimates actual transaction duration. The 30 Ω load results from the terminations fitted to these four modules. A longer cable or different node count requires reassessment of loading, bias and reflections. Original firmware files did not accompany the report.

[Full technical documentation](https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/digital-techniques-iii/rs485-distributed-control-system/README.en.md)
