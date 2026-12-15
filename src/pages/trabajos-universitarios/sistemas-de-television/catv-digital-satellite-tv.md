---
layout: ../../../layouts/ProjectDetail.astro
lang: es
collection: coursework
alternatePath: en/coursework/television-systems/catv-digital-satellite-tv/
repository: https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/television-systems/catv-digital-satellite-tv/README.md
title: "Sistemas de Televisión: Redes CATV/HFC, Televisión Digital y Comunicaciones Satelitales"
description: "Trabajo final integrador orientado al análisis de sistemas de televisión y sus infraestructuras de transmisión. Comprende el estudio de redes CATV/HFC y tecnología DOCSIS, el relevamiento de una red de distribución coaxial en Paraná, el análisis de sistemas de recepción satelital y la arquitectura de televisión digital terrestre ISDB-Tb utilizada en Argentina."
---

**Nicolás Nahuel Fontana** · Trabajo Final Integrador · 2026

Ingeniería Electrónica · Universidad Tecnológica Nacional, Facultad Regional Paraná · Docente Ing. Carlos Granero.

¿Cómo llega un programa desde la cabecera o el transmisor hasta la pantalla? El trabajo compara tres medios de distribución y relaciona los diagramas de red con fotografías de la planta externa de Paraná.

## Arquitectura y Funcionamiento de Redes CATV/HFC

La cabecera recibe contenidos satelitales, terrestres y locales. Codifica el audio y el video, reúne programas en un flujo MPEG-TS y modula portadoras QAM. En una red HFC convencional, la fibra transporta las señales hasta un nodo óptico. Allí se recupera la señal de radiofrecuencia (RF) que alimenta las ramas coaxiales.

![Combinación de televisión y datos antes del transporte óptico y la distribución coaxial](../../../assets/television/hfc.webp)

*Combinación de televisión y datos antes del transporte óptico y la distribución coaxial · Nicolás Nahuel Fontana, TFI 2026, il. 1, p. 2.*

El cable módem intercambia tráfico IP con el CMTS mediante DOCSIS. El video distribuido directamente por QAM puede compartir coaxial con esos datos. En Remote PHY, el núcleo conserva el control de acceso al medio y el nodo remoto genera la RF.

## Relevamiento de una Red de Distribución CATV/HFC en Paraná

En un sector urbano de Paraná, Entre Ríos, seguí visualmente el cableado sobre postes para reconstruir el recorrido hacia los abonados. El gabinete blanco presenta rejillas y una conexión posterior aparentemente coaxial. Podría alojar una fuente de alimentación. La ubicación del nodo óptico quedó sin confirmar.

![Gabinete ventilado en poste, de función sin confirmar](../../../assets/television/cabinet.webp)

*Gabinete ventilado en poste, de función sin confirmar · Nicolás Nahuel Fontana, TFI 2026, il. 13, p. 14.*

En una bifurcación, la carcasa con aletas es compatible con un amplificador de RF. Más adelante, los cables finos que salen de dispositivos con múltiples puertos permiten interpretar la función de los taps. La continuidad del tendido distingue la línea de paso de las acometidas.

![Bifurcación coaxial y equipo con aletas en la rama izquierda](../../../assets/television/branch.webp)

*Bifurcación coaxial y equipo con aletas en la rama izquierda · Nicolás Nahuel Fontana, TFI 2026, il. 15, p. 16.*

![Carcasa compatible con un amplificador de distribución](../../../assets/television/amplifier.webp)

*Carcasa compatible con un amplificador de distribución · Nicolás Nahuel Fontana, TFI 2026, il. 16, p. 17.*

![Derivadores y cables de menor diámetro hacia las acometidas](../../../assets/television/taps.webp)

*Derivadores y cables de menor diámetro hacia las acometidas · Nicolás Nahuel Fontana, TFI 2026, il. 17, p. 17.*

## Arquitectura de Recepción de Televisión Satelital

Para ARSAT-1, a 71,8° O en banda Ku, el informe calcula desde Paraná un **azimut geográfico de 339,2°**, una **elevación de 51,0°** y un giro del LNB de **17,6°** según la vista del esquema. Son valores de apuntamiento teórico.

![Recorrido de la señal Ku desde ARSAT-1 hasta el televisor y control del LNB por coaxial](../../../assets/television/receiver.webp)

*Recorrido de la señal Ku desde ARSAT-1 hasta el televisor y control del LNB por coaxial · Nicolás Nahuel Fontana, TFI 2026, il. 21, p. 20.*

La antena parabólica concentra la señal en el LNB. Este amplifica y convierte la portadora a frecuencia intermedia. El receptor DVB-S/DVB-S2 demodula, corrige errores y decodifica el programa seleccionado para el televisor.

![Apuntamiento calculado desde Paraná y giro ilustrativo del LNB](../../../assets/television/pointing.webp)

*Apuntamiento calculado desde Paraná y giro ilustrativo del LNB · Nicolás Nahuel Fontana, TFI 2026, il. 26, p. 27.*

## Análisis de Cobertura Satelital y Canales de Televisión Abiertos

Los mapas de pisada muestran contornos de potencia isotrópica radiada equivalente (PIRE) en dBW. Permiten estimar la cobertura de cada haz en banda C o Ku. La recepción depende también del reflector, el LNB y el margen frente a la lluvia.

El relevamiento de diciembre de 2026 usó LyngSat para identificar señales abiertas (FTA). La sintonización requiere frecuencia, polarización, tasa de símbolos, sistema DVB-S/S2, modulación y corrección de errores (FEC). La disponibilidad puede cambiar.

## Arquitectura de Transmisión de Televisión Digital Terrestre ISDB-Tb

La cadena combina video H.264/AVC y audio AAC/HE-AAC en un MPEG-2 TS con paquetes de 188 bytes. El adaptador genera un BTS de 204 bytes por paquete para organizar la transmisión jerárquica. La codificación Reed–Solomon y convolucional, junto con el entrelazado, protege los datos frente a errores.

![Cadena ISDB-Tb desde las fuentes de audio y video hasta el receptor UHF](../../../assets/television/isdb.webp)

*Cadena ISDB-Tb desde las fuentes de audio y video hasta el receptor UHF · Nicolás Nahuel Fontana, TFI 2026, il. 28, p. 29.*

BST-OFDM organiza 13 segmentos dentro del canal de 6 MHz. El ejemplo reserva el central para One-Seg. El informe estudia el codificador Ateme KYRION CM5000e, el adaptador ENENSYS SmartGate ISDB y el transmisor UHF Rohde & Schwarz TMU9compact como referencias de cada etapa.

![Ejemplo de recepción parcial en el segmento central y recepción de los trece segmentos](../../../assets/television/segments.webp)

*Ejemplo de recepción parcial en el segmento central y recepción de los trece segmentos · Nicolás Nahuel Fontana, TFI 2026, il. 34, p. 34.*

## Resultados y conclusiones

El recorrido permitió reconocer una red coaxial ramificada y distinguir la función de los derivadores. Para interpretar la parte óptica, la cobertura satelital y la transmisión terrestre recurrí a modelos y documentación técnica. En los tres medios, seleccionar un programa exige distinguir la portadora física del flujo que agrupa los servicios.

## Bibliografía

Nicolás Nahuel Fontana, *TFI CATV, TV Digital y TV Satelital*, UTN-FRP, 2026, pp. 2–36. Apuntes de cátedra de CATV y TV Satelital, ARSAT, LyngSat Maps y SatLex. Marco argentino del SATVD-T citado en el informe: Decreto 1148/2009 y Resolución 7/2013.

[← Sistemas de Televisión](../)
