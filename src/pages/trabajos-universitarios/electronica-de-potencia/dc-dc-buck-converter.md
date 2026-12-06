---
layout: ../../../layouts/ProjectDetail.astro
lang: es
collection: coursework
alternatePath: en/coursework/power-electronics/dc-dc-buck-converter/
repository: https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/power-electronics/dc-dc-buck-converter/README.md
title: Diseño e Implementación de un Convertidor DC-DC Buck
description: Evaluación del rizado de un reductor de 5 V antes y después de incorporar filtrado LC.
---

**TP 3 · Nicolás Fontana · Matías Masat · UTN Facultad Regional Paraná · 2024**

Prototipo implementado y ensayado.

## Problema y objetivo

Se especificaron 10–30 V de entrada, salida nominal de 5 V y corriente máxima de 500 mA. En conducción continua ideal, D = Vsal/Vent; en conducción discontinua la corriente del inductor llega a cero y la carga también determina la conversión. Se compararon reguladores comerciales y se seleccionó el LM2596 de 150 kHz.

## Diseño y método

Para 30 V y 150 mA de rizado de corriente, el modelo ideal da L ≈ 185 µH. Debe comprobarse que el núcleo conserva inductancia a la corriente pico. Se simularon el esquema y sus señales; el protoboard utilizó 470 µH, 100 µF y 3075 Ω en la rama ajustada de realimentación. La placa inicial permitió identificar transitorios y evaluar filtrado adicional.

## Resultados y alcance

En la primera PCB se documentaron 4,8 V de salida y 600 mV de rizado. Tras agregar un filtro LC en el laboratorio, se informó un rango de 60–108 mV con entradas de 10–30 V. Las capturas muestran los extremos de entrada. El máximo supera la meta de 100 mV. El nuevo trazado y su vista 3D documentan un rediseño; el informe no aporta otro ensayo de esa revisión.

![Filtro LC agregado al prototipo](../../../assets/power/dc-dc-buck-converter/lc-filter.webp)

*Filtro LC agregado al prototipo · Informe del grupo, p. 29.*

![Ensayo de rizado con entrada de 10 V](../../../assets/power/dc-dc-buck-converter/ripple-10v.webp)

*Ensayo de rizado con entrada de 10 V · Informe del grupo, p. 30.*

![Ensayo de rizado con entrada de 30 V](../../../assets/power/dc-dc-buck-converter/ripple-30v.webp)

*Ensayo de rizado con entrada de 30 V · Informe del grupo, p. 31.*

![Vista 3D del rediseño de PCB](../../../assets/power/dc-dc-buck-converter/pcb-revision.webp)

*Vista 3D del rediseño de PCB · Informe del grupo, p. 32.*

[← Electrónica de Potencia](../)
