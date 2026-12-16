---
layout: ../../../layouts/ProjectDetail.astro
lang: es
collection: coursework
alternatePath: en/coursework/television-systems/digital-television/
repository: https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/television-systems/digital-television-image-processing/README.md
title: "Televisión Digital: Procesamiento de Imagen y Compresión de Video"
description: "Trabajo práctico orientado al estudio de los fundamentos de la televisión digital, incluyendo la comparación con los sistemas analógicos, la adquisición y el procesamiento de imágenes mediante sensores CCD y CMOS, los formatos de muestreo de luminancia y crominancia, y las técnicas de compresión de video MPEG-2 y H.264/AVC."
---

**Nicolás Nahuel Fontana** · Sistemas de Televisión · TP N.º 7 · 2026

Ingeniería Electrónica · Universidad Tecnológica Nacional, Facultad Regional Paraná · Docente Ing. Carlos Granero.

¿Cuántos datos hacen falta para transmitir una imagen en color? El objetivo de este análisis documental es seguir la señal desde la captación hasta el transporte e identificar qué información se conserva, qué se estima y qué se descarta. Las cifras son ejemplos del material de clase, sin ensayos propios.

## De la señal analógica al múltiplex digital

Una señal digital necesita más que un conversor. La codificación de fuente reduce el caudal y la codificación de canal agrega redundancia controlada para recuperar bits afectados por ruido.

| Aspecto | TV analógica convencional | TV digital |
| --- | --- | --- |
| Representación y proceso | Video continuo, filtrado y mezcla | Muestras cuantificadas, procesamiento y compresión |
| Imagen y ruido | Degradación gradual, ruido y ecos | Con corrección suficiente la imagen se mantiene estable. Al superar el umbral pueden aparecer bloques o congelamientos |
| Modulación | Video AM de banda lateral vestigial y audio FM en PAL-N | Depende de la norma. ISDB-Tb emplea BST-OFDM |
| Espectro y servicios | Habitualmente un programa por canal de RF | Un múltiplex puede combinar programas SD o HD, audio y datos en el canal argentino de 6 MHz |

La distribución de capacidad entre programas depende de la robustez elegida y de las tasas de codificación.

## De los fotones a los valores RGB

Cada fotodiodo acumula carga durante la exposición. En un CCD típico, los registros desplazan paquetes de carga hasta una o más salidas donde se convierten en tensión. En un CMOS de píxel activo la conversión ocurre localmente y las columnas pueden leerse en paralelo. La uniformidad, el ruido de lectura, el consumo y la velocidad se evalúan para cada sensor.

![CCD transfiere carga q hacia una salida y CMOS lee tensiones V por columnas antes de la digitalización](../../../assets/television/readout.svg)

*Esquema conceptual propio de las consignas 2 y 3. Las flechas resumen la lectura. ADC indica conversión analógico-digital.*

Con un mosaico Bayer, cuatro fotositos registran dos muestras verdes, una roja y una azul. El interpolador estima los dos canales faltantes en cada posición. Pasar de 8 bits por fotosito a RGB de 24 bits por píxel aumenta los datos almacenados, sin triplicar la información observada. Otra configuración separa la luz con un prisma y tres sensores.

## Luma y submuestreo de crominancia

La consigna 2 (p. 4) emplea este modelo YUV, con la notación original.

- Y = 0,299R + 0,587G + 0,114B
- U = 0,493(B − Y)
- V = 0,877(R − Y)

Los pesos suman 1. Para R = G = B, ambas diferencias se anulan. En video con componentes no lineales se habla de luma Y′. El formato digital Y′CbCr utiliza escalas y niveles de referencia definidos por la norma. Los valores U y V del modelo analógico no se copian directamente como códigos Cb y Cr. El redondeo puede introducir error incluso en 4:4:4.

![Muestras por componente en cuatro columnas y dos filas. La luma mantiene ocho muestras en los tres formatos](../../../assets/television/chroma.svg)

*Diagrama propio de recuentos, sin fijar la posición de fase de la crominancia.*

| Formato | Y′ + Cb + Cr en 4 × 2 | Bits por píxel a 8 bits por muestra |
| --- | --- | --- |
| 4:4:4 | 8 + 8 + 8 | 24 |
| 4:2:2 | 8 + 4 + 4 | 16 |
| 4:2:0 | 8 + 2 + 2 | 12 |

En 4:2:2 se reduce a la mitad la resolución horizontal del color. En 4:2:0 también se reduce la vertical. El filtrado previo limita el aliasing. El ahorro aprovecha la menor sensibilidad al detalle cromático, pero puede afectar bordes de color y rótulos. Es una decisión de muestreo anterior a la codificación.

## Compresión espacial y temporal

La consigna 4 (p. 8) compara señales de origen con flujos comprimidos. La tasa de línea HD-SDI incluye estructura de interfaz y no equivale solo a píxeles activos.

| Señal | Referencia sin comprimir | Ejemplo comprimido |
| --- | --- | --- |
| SD de 8 bits | 216 Mbit/s | MPEG-2 de 2 a 7 Mbit/s |
| HD 1080i, HD-SDI | 1,485 Gbit/s | MPEG-2 ≈ 20 Mbit/s |
| HD 1080i, HD-SDI | 1,485 Gbit/s | AVC ≈ 10 Mbit/s |
| PCM estéreo, 48 kHz, 16 bits | 1,536 Mbit/s | ≈ 192 kbit/s |

**Revisión de la tabla original.** El informe imprime «4:4:2». Interpretamos 4:2:2 porque con BT.601 se obtienen (13,5 + 6,75 + 6,75) × 8 = 216 Mbit/s. Para PCM, 48 000 × 16 × 2 = 1 536 000 bit/s. Las cifras comprimidas son orientativas.

La compresión sin pérdida permite recuperar las muestras exactamente. En un codificador con pérdida, la transformada discreta del coseno (DCT) concentra energía en pocos coeficientes en regiones suaves. La cuantificación reduce precisión y el codificador de entropía asigna menos bits a los símbolos frecuentes. En audio, el enmascaramiento perceptual puede guiar la cuantificación.

### Imágenes I, P y B

En el grupo de imágenes (GOP) ilustrativo **I₀ B₁ B₂ P₃**, I₀ se codifica sin otras imágenes. P₃ puede predecirse desde I₀ mediante vectores de movimiento y un residuo. En MPEG-2, B₁ y B₂ pueden combinar ambas referencias, por lo que P₃ se decodifica antes de mostrar B₁. Las B convencionales de MPEG-2 no sirven de referencia. AVC permite que algunas B sí lo hagan.

## MPEG-2 Video frente a H.264/AVC

| Herramienta | MPEG-2 Video | H.264/AVC |
| --- | --- | --- |
| Transformación | DCT 8 × 8 | Entera 4 × 4 y, según perfil, 8 × 8 |
| Movimiento | Predicción por bloques, medio píxel | Particiones variables, cuarto de píxel en luma |
| Referencias | Imágenes I y P | Múltiples referencias y predicción intra direccional |
| Entropía | VLC | CAVLC o CABAC según perfil |
| Desbloqueo | Sin filtro normativo en el bucle | Filtro dentro del bucle de reconstrucción |
| Complejidad y eficiencia | Menor complejidad típica, mayor tasa a calidad comparable | Más decisiones de codificación, generalmente menor tasa |

En el ejemplo HD de la consigna 7, pasar de 20 a 10 Mbit/s libera 10 Mbit/s para otros servicios. El ahorro depende de la escena, del codificador y del criterio de calidad.

En ISDB-Tb argentino, H.264/AVC codifica video. MPEG-2 Transport Stream multiplexa paquetes de video, audio y datos antes de la codificación de canal y modulación. Usar ese transporte no obliga a codificar las imágenes con MPEG-2 Video.

## Conclusiones

El paso de 4:4:4 a 4:2:0 reduce a la mitad las muestras del ejemplo, con pérdida de detalle cromático. La predicción temporal ahorra bits por otro mecanismo, al describir los cambios entre imágenes. Distinguir ambos procesos permite evaluar la calidad y la capacidad del múltiplex por separado.

## Bibliografía

- Nicolás Nahuel Fontana (2026). *TP N.º 7 – Televisión Digital*. UTN-FRP, pp. 2–11. *Clase Televisión Digital – parte 1* · *Compresión de video para la televisión*.
- [Basler · YUV](https://www.baslerweb.com/en-in/learning/yuv-color-coding/) · [Hamamatsu · CCD, EM-CCD & CMOS](https://camera.hamamatsu.com/eu/en/learn/technical_information/thechnical_guide/visual_guide.html) · [Teledyne · CCD vs CMOS](https://www.teledynevisionsolutions.com/learn/learning-center/imaging-fundamentals/ccd-vs-cmos/).
- [ITU-R BT.601](https://www.itu.int/rec/R-REC-BT.601) · [ITU-T H.222.0](https://www.itu.int/rec/T-REC-H.222.0) · [ITU-T H.262](https://www.itu.int/rec/T-REC-H.262) · [ITU-T H.264](https://www.itu.int/rec/T-REC-H.264).
- [Argentina · Resolución 7/2013, anexos I y II](https://www.argentina.gob.ar/normativa/nacional/resoluci%C3%B3n-7-2013-218527).
