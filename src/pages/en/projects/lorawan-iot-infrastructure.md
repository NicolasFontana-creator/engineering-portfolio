---
layout: ../../../layouts/ProjectDetail.astro
lang: en
alternatePath: proyectos/infraestructura-iot-lorawan/
repository: https://github.com/NicolasFontana-creator/lorawan-iot-infrastructure
title: LoRaWAN IoT Infrastructure
description: Nine-board monitoring, time series and reporting at the UTN FR Paraná Telecommunications Laboratory.
---

**Nicolás Nahuel Fontana · Telecommunications Laboratory, UTN Facultad Regional Paraná.**

To study resource management in smart cities, the laboratory brought readings from nine boards, signal quality and device locations into one platform. An operator can inspect an update, retrieve earlier samples and preserve an observation in a report.

![Nine LoRaWAN nodes → Gateway A → TTN → MQTT → Node-RED. Node-RED updates FlowFuse, generates PDF reports and writes to InfluxDB. Grafana queries the time series and RStudio accesses stored data.](../../../assets/lorawan/architecture-en.svg)

The laboratory’s nine LoRaWAN nodes communicate with Gateway A and are managed through The Things Network (TTN). Nicolás Nahuel Fontana developed the software platform that receives readings from TTN over MQTT, processes and stores them, and supports visualization and reporting.

## Processing and storage

Node.js provides the backend runtime. Node-RED receives MQTT events from TTN, writes readings to InfluxDB and updates FlowFuse Dashboard. An incoming event updates the corresponding sensor card. Independently, the dashboard queries InfluxDB once a minute for statistics.

## Dashboards and queries

FlowFuse shows the latest temperature per board and the Cold, Normal and Hot states. Indicators include mean, extremes and spread of temperature, RSSI in dBm and SNR in dB. Operators select a board and time range for historical queries. Grafana queries data stored in InfluxDB to display temperature, geographic location, RSSI and SNR.

![Nine temperature cards with their recorded states](../../../assets/lorawan/sensores.webp)

Figure 2 · Nine temperature cards with their recorded states.

Historical dashboard capture. The example retrieves ten minutes of readings from one board, whereas the temperature and radio indicators query the database once a minute.

## Grafana

These screenshots come from the report. The basemap was removed to show relative positions while protecting site locations.

![Temperature and trends in Grafana](../../../assets/lorawan/grafana-temperatura.webp)

Figure 13 · Temperature and trends in Grafana.

![Relative device positions; basemap removed](../../../assets/lorawan/grafana-ubicacion.webp)

Figure 14 · Relative device positions; basemap removed.

![SNR and RSSI panels in Grafana](../../../assets/lorawan/grafana-radio.webp)

Figure 15 · SNR and RSSI panels in Grafana.

## Device reports

From the dashboard, the operator selects a device and application, enters observations and saves the report. The platform keeps the PDF in a directory, with the device and timestamp in its filename.

## Results and future work

The report confirms functional integration of the software tools. Screenshots record the state of the trial. No latency, availability or energy measurements were reported. The author confirmed that RStudio connects to InfluxDB to access stored time series. Predictive analysis and support for larger data volumes are possible extensions. No trained models, predictions or statistical validations have been documented.

## Research: Comparative Evaluation of IoT and LoRaWAN Platforms

*Exploración y Evaluación de Plataformas IoT para el Monitoreo y Gestión de Datos en Tiempo Real*

Nicolás Nahuel Fontana · Telecommunications Laboratory, UTN Facultad Regional Paraná. Supervised by Ing. Roberto Daniel Giannini Álvarez.

Who operates the network when a monitoring pilot grows? Taking the laboratory’s nine-node network as its starting point, the report compares the responsibilities of the provider and the local team. This desk study examines architectures, interfaces and operating conditions. Its conclusions describe those characteristics without comparative performance tests.

### From measurement to application

**Perception:** a sensor converts a physical quantity into a reading. **Network:** one or more gateways receive the LoRa transmission and forward the frame to the LoRaWAN network server (LNS). **Processing:** an MQTT subscription or HTTPS webhook delivers application events for decoding and storage. **Application:** a dashboard, alert or report turns the time series into information for an operator.

### The Things Stack

In The Things Stack, the **Gateway Server** maintains gateway connections and schedules downlinks. The **Network Server** removes duplicate receptions, processes MAC commands and manages adaptive data rate (ADR). The **Application Server** handles application payloads and delivers them to integrations. During over-the-air activation (OTAA), the **Join Server** authenticates the join and derives session keys. The **Identity Server** manages user, device and application registries and access rights.

The Things Network (TTN) is the community network used by the laboratory. The Things Industries (TTI) offers The Things Stack as a managed cloud service and as a self-hosted Enterprise edition. The report describes self-hosting on AWS, Kubernetes or Docker. In those deployments the team controls data placement and handles upgrades, backups and recovery.

### Platform comparison

<div class="table-scroll" role="region" aria-label="LoRaWAN platform comparison" tabindex="0">

| Alternative | Operations and security | Scaling, integration and costs |
|---|---|---|
| The Things Stack (TTI) | Cloud delegates LNS operations to TTI. Enterprise supports self-hosting. The Join Server handles activation and the Identity Server controls access. | MQTT and webhooks allow applications to be replaced. Cloud costs depend on the plan and support. Scaling Enterprise also requires infrastructure and staff. |
| ChirpStack | Self-hosted, open-source LNS. The operator configures credentials, permissions and MQTT broker security and maintains databases and backups. | MQTT and the gRPC API support custom integrations. Growth requires sizing the broker, servers and storage. Open source reduces licensing costs but takes staff time to operate. |
| AWS IoT Core for LoRaWAN | AWS operates the LNS. The customer registers devices and manages gateway certificates and IAM permissions. | Destinations connect telemetry to AWS IoT rules, reducing LNS maintenance. As traffic grows, account for quotas, messaging and charges for downstream services. |
| LNS integrated with Azure IoT Hub | The operator or a provider manages the LNS and LoRaWAN keys. Microsoft operates IoT Hub. The integrator configures cloud identities and access. | IoT Hub routes data to other Azure services. Size the LNS and messaging capacity separately. Budget for both layers and maintenance of the integration. |

</div>

Commercial examples and plans in the report date from 2025. The table compares cost drivers and responsibilities. The source notes explain the Azure terminology and the context for Senet.

### Applications studied

In smart cities, bay occupancy guides parking. In Industry 4.0, machine telemetry informs inspections. In agriculture, soil moisture informs irrigation. In logistics, position updates support asset tracking. Cold-chain monitoring depends on temperature history and excursions. In smart buildings, occupancy and air quality inform ventilation decisions.

### Selection criteria

Start with the messages per device and expected growth. Identify who must hold the keys and where data may reside. Compare infrastructure, support and staffing costs against the budget. Finally, check that the interfaces deliver data to existing tools and that the team can operate the chosen solution.

[Read the full study, additional alternatives and references](https://github.com/NicolasFontana-creator/lorawan-iot-infrastructure/blob/main/docs/research/README.en.md)
