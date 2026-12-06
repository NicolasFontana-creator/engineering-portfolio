---
layout: ../../layouts/ProjectDetail.astro
lang: es
alternatePath: en/projects/lte-coverage/
repository: https://github.com/NicolasFontana-creator/cellular-network-coverage-analysis
title: Planificación y Análisis de Cobertura de Redes Celulares
description: Diseño y planificación de una estación base de telefonía móvil en un entorno rural, incluyendo selección del emplazamiento, infraestructura del sitio, evaluación de enlaces de transporte y análisis de cobertura radioeléctrica en las bandas de 900 y 1900 MHz.
---

## Planificación del sitio celular en La Picada

El Trabajo Práctico Integrador de Comunicaciones II (Ingeniería Electrónica, UTN-FRP) plantea diseñar una estación base rural en La Picada, Entre Ríos, en el entorno de la intersección de las rutas 10 y 12.

El diseño comprende el relevamiento y la justificación del emplazamiento, la infraestructura necesaria, el tipo y la altura de torre y la ubicación de las antenas. Para el transporte se comparan dos alternativas antes de seleccionar el enlace: **Acceso Norte – La Picada (17 km)** y **La Loma – La Picada (13 km)**.

La consigna prevé simular la cobertura con Xirio Online en 900 y 1900 MHz, evaluar los parámetros radioeléctricos y ajustar el diseño para optimizar la cobertura rural.

**Documentación técnica del diseño en preparación**

## Sistema Automatizado de Adquisición y Análisis Geográfico de Mediciones LTE

Como actividad complementaria de Comunicaciones II, desarrollé el sistema de medición que se documenta a continuación. Los resultados corresponden a la campaña LTE.

### Problema y método

Comunicaciones II — Comunicaciones Móviles, UTN Facultad Regional Paraná, 2026. Nicolás Nahuel Fontana registró la celda servidora y sus parámetros durante recorridos de campo. La consigna proponía G-NetTrack Lite para Android. En iOS se utilizó Field Test y se automatizó la asociación de capturas con la ubicación de cada observación.

### Arquitectura de adquisición

![Flujo desde el iPhone hasta Worldmap y MATLAB](../../assets/lte/architecture-es.svg)

El bot recibe la captura y luego la ubicación. Node-RED prepara la imagen, ejecuta Tesseract, estructura los campos en JSON y los asocia con las coordenadas antes de preparar e insertar el registro SQL. La confirmación de almacenamiento cierra la adquisición. Worldmap y MATLAB acceden luego a los registros para representarlos y analizarlos.

### Parámetros radioeléctricos

| Campo | Interpretación |
|---|---|
| Cell ID | Celda registrada |
| PCI | Identidad física de celda |
| EARFCN | Número de canal LTE |
| Band / BW | Banda y ancho de banda |
| RSRP (dBm) | Potencia recibida de señales de referencia |
| RSRQ (dB) | Calidad de la señal de referencia |
| SNR (dB) | Relación señal a ruido registrada |
| Latitude / Longitude | Coordenadas de adquisición |
| Timestamp | Fecha y hora del registro |

### Procesamiento y consultas

SQLite permite contar registros y celdas distintas, agrupar estadísticas por Cell ID, localizar extremos de RSRP y clasificar niveles. La consulta temporal compara identificadores sucesivos para seleccionar posibles transiciones. Las figuras del anexo muestran los flujos implementados.

### Cobertura y evolución temporal

Se identificaron 17 Cell ID en el recorrido. La ilustración 1 del informe permite seguir los cambios de potencia en el tiempo por celda. La ilustración 2 agrupa las observaciones por nivel de señal. Las muestras son puntuales y su distribución depende del recorrido y del momento de adquisición.

#### Representación geográfica

Las ilustraciones 3–6 del informe relacionan las muestras con una estación de referencia. Las distancias indican la separación respecto de ese punto.

### Cambios de celda servidora

Las ilustraciones 7–11 delimitan cuatro tramos entre la última muestra de origen y la primera de destino el 26/10/2026. La señalización necesaria para distinguir handover de reselección no está disponible. La posición exacta del cambio entre ambos registros es desconocida.

| Figura | Origen (hora · Cell ID · dBm) | Destino (hora · Cell ID · dBm) |
|---|---|---|
| 7 | 05:59:46 · 17933057 · −87 | 06:01:04 · 17933069 · −77 |
| 8 | 06:02:24 · 17933069 · −85 | 06:04:10 · 17933064 · −56 |
| 9 | 06:05:02 · 17933064 · −94 | 06:06:11 · 17933062 · −92 |
| 10 | 06:26:28 · 17933057 · −74 | 06:27:19 · 17933063 · −89 |

### Resultados y limitaciones

Dentro de un radio de análisis de **800 m** hubo **cinco** registros superiores a −75 dBm. El mejor fue **−71 dBm a 308,7 m** y el peor **−113 dBm a 494,7 m** de la estación de referencia. El círculo delimita la consulta geográfica. Quedó sin verificar la asociación entre los Cell ID y estaciones físicas.

El registro más débil se tomó desde un automóvil en una zona arbolada. La carrocería y la vegetación pudieron contribuir a la atenuación. No se observó pérdida completa de servicio. El procedimiento permitió pasar de capturas de iOS a series temporales y mapas consultables. Una campaña posterior con registros de señalización permitiría clasificar los cambios de celda.

![Extremos de RSRP dentro del radio de análisis de 800 m](../../assets/lte/rsrp-es.svg)
