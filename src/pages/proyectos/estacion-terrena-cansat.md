---
layout: ../../layouts/ProjectDetail.astro
lang: es
alternatePath: en/projects/cansat-ground-station/
repository: https://github.com/NicolasFontana-creator/cansat-ground-station-design
title: Diseño de Estación Terrena y Sistema de Comunicaciones para CanSat
description: Diseño preliminar del enlace Zigbee de 2,4 GHz y de la estación terrena. Comparación de antenas y emplazamientos bajo deriva, telemetría y confirmación de telecomandos.
---

CanSat Universitario 2026–2027 · Universidad Tecnológica Nacional, Facultad Regional Paraná · CONAE. Revisión preliminar de diseño (PDR), rev. 2.0, 20 de noviembre de 2026.

El equipo de la UTN-FRP diseñó la misión. Nicolás Fontana estuvo a cargo de Ground Station & Communications: análisis RF, presupuesto de enlace, comparación de antenas y diseño de la estación terrena. El objetivo es recibir telemetría durante el descenso, registrar los datos y verificar los comandos enviados desde tierra.

## Estación terrena y enlace bidireccional

La antena vertical se conecta directamente por RP-SMA a la radio del trípode de mesa. El adaptador SparkFun XBee Explorer USB (WRL-11812) proporciona alimentación regulada e interfaz serie. Llevar USB de 3 m hasta la computadora evita la pérdida de un tramo largo de coaxial a 2,4 GHz. La laptop funciona a batería y dispone de respaldo USB-C PD de al menos 65 W. Se prevén dos copias del registro, una interna y otra en una unidad USB.

![Contexto de misión y flujos de información](../../assets/cansat/context.webp)

*Figura 1. Contexto de misión y flujos de información · PDR 2.0.*

![Componentes y alimentación de la estación](../../assets/cansat/hardware.webp)

*Figura 2. Componentes y alimentación de la estación · PDR 2.0.*

![Montaje propuesto y emplazamiento de la antena](../../assets/cansat/mount.webp)

*Figura 6. Montaje propuesto y emplazamiento de la antena · PDR 2.0.*

## Presupuesto de enlace y geometría

El modelo usa 2450 MHz, 0,4 dB de pérdidas en conectores, sensibilidad de −102 dBm y potencias alternativas de +10 y +18 dBm según la variante S2B. Con equipos distintos limita el sentido de transmisión de menor potencia. La pérdida de espacio libre usa la distancia oblicua; la elevación depende de la altura y de la separación horizontal. El margen mínimo de diseño es 6 dB y el objetivo es 10 dB.

La potencia recibida suma potencia transmitida y ganancias direccionales y resta pérdidas de espacio libre y conectores. Restar la sensibilidad da el margen en dB. A 600 m sin deriva, G1 con +18 dBm pasa de 6,96 dB a 200 m a 18,97 dB a 1000 m.

![Separación horizontal, elevación y trayectoria de descenso](../../assets/cansat/geometry.webp)

*Figura 3. Separación horizontal, elevación y trayectoria de descenso · PDR 2.0.*

## Patrones, deriva y selección de antena

La antena de vuelo TE ANT-2.4-CW-RAH tiene 1,6 dBi de ganancia nominal. G1 es una omni vertical de 2 dBi; G2, un monopolo de cuarto de onda con cuatro radiales de unos 30,6 mm y 2 dBi supuestos. Ambos cubren 360° en azimut. El patch fijo G3 supone 8 dBi, polarización lineal y haz de 70° a media potencia. A 600 m de altura y 200 m horizontales, la elevación es 71,6°: el modelo de G1 pierde unos 10 dB en cada extremo. Acercar la estación puede reducir el margen.

![Patrones idealizados y margen mínimo según la distancia](../../assets/cansat/margin.webp)

*Figura 4. Patrones idealizados y margen mínimo según la distancia · PDR 2.0.*

![Margen según el rumbo de la deriva a 200 y 800 m](../../assets/cansat/drift.webp)

*Figura 5. Margen según el rumbo de la deriva a 200 y 800 m · PDR 2.0.*

## Telemetría y telecomandos

La GCS se propone como coordinador Zigbee y el CanSat como router. Ambos Digi XBee-PRO ZB S2B intercambian unicast de 64 bits en modo API con UART de 3,3 V a 115200 baud. La solicitud 0x10 origina el envío; 0x90 entrega los datos al receptor. El estado local 0x8B informa el resultado de entrega de radio. APP_ACK devuelve identificador de solicitud y estado de ejecución. La telemetría posterior permite comprobar el efecto de la orden.

La trama v2 de 76 bytes a 1 Hz nominal reúne UTC, contador, presión, temperatura, actitud, GNSS y energía. El CRC16-CCITT-FALSE cubre los primeros 74 bytes.

## Software de la GCS

El diseño separa la recepción serie (pyserial), el parser API y el decodificador de aplicación del modelo de datos y la interfaz PySide6. El modelo alimenta gráficos pyqtgraph con ventanas de 300 s. El checksum API y el CRC de aplicación protegen niveles distintos. Se cuentan paquetes válidos únicos y saltos de secuencia. El log crudo conserva bytes para reproducir sesiones y cada fila CSV se sincroniza en ambos destinos. La pantalla de la figura 8 contiene datos ficticios.

![Recepción, decodificación y salidas del software](../../assets/cansat/software.webp)

*Figura 7. Recepción, decodificación y salidas del software · PDR 2.0.*

![Prototipo de pantalla con datos ficticios](../../assets/cansat/gui.webp)

*Figura 8. Prototipo de pantalla con datos ficticios · PDR 2.0.*

## Decisión preliminar y ensayos pendientes

La propuesta utiliza G1 fija, preferentemente a barlovento, a 800–1000 m de la rampa si el sitio lo permite. Con apogeo de 673 m, viento de 5 m/s y +10 dBm, el mínimo modelado sobre 24 direcciones es 9,9 dB a 800 m y 10,1 dB a 1000 m. A 200 m cae a −17,6 dB. El patch es una contingencia de emplazamiento: a 200 m su margen de 5,2 dB tampoco alcanza el umbral. Con deriva de 8 m/s, el modelo requiere 900 m para sostener 6 dB con G1 en todas las direcciones.

Quedan pendientes la identificación de los módulos reales, la potencia y el canal autorizados, la medición de adaptación con VNA, los ensayos de alcance y cobertura, la autonomía, la legibilidad al sol y las pruebas de telemetría y software. El PDR no aporta registros de vuelo ni mediciones de recepción.

[Documentación técnica y referencias](https://github.com/NicolasFontana-creator/cansat-ground-station-design)
