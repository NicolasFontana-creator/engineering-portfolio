---
layout: ../../layouts/ProjectDetail.astro
lang: es
alternatePath: en/coursework/rs485-distributed-control/
collection: coursework
repository: https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/digital-techniques-iii/rs485-distributed-control-system
title: Sistema Distribuido de Control mediante RS-485 y ESP32
description: Cuatro ESP32 coordinan el acceso, el ambiente y el consumo eléctrico por un bus RS-485. Técnicas Digitales III · UTN-FRP · 2026.
---

Trabajo práctico n.º 10 · Técnicas Digitales III · Ingeniería Electrónica · UTN Facultad Regional Paraná · 2026.

Nicolás Fontana · Nicolás Molo · Malena Silvestre

Un ESP32 maestro consulta tres ESP32 esclavos sobre el par diferencial A/B. S1 integra lector RFID, contacto magnético, servomotor y LED para el acceso. S2 regula el ambiente con DHT11, ventilador y buzzer. S3 mide con INA219 y administra el relé y la iluminación.

El maestro presenta los estados en un LCD 1602A por I²C, sirve una interfaz web por Wi-Fi y brinda supervisión remota con Ubidots mediante MQTT. El ciclo local de consultas continúa independientemente de Internet.

![Los cuatro ESP32 del prototipo cableado](../../assets/rs485/prototype.webp)

Fotografía del equipo. Ilustración 24, p. 30.

## Mi contribución al proyecto

Mi responsabilidad principal (Nicolás Fontana) fue diseñar el bus y desarrollar el firmware de comunicaciones. Caractericé los módulos, dimensioné la carga y la polarización, y analicé la geometría, las reflexiones y el establecimiento de la señal. En firmware trabajé sobre el direccionamiento, las funciones P6, CRC-8, polling y la temporización de UART y DE. Las aplicaciones de los tres nodos y la integración del sistema corresponden al trabajo conjunto.

## Diseño eléctrico del bus

La señalización diferencial y los transmisores de alta impedancia al deshabilitarse permiten compartir un par UTP entre cuatro nodos. El MAX485 alimentado a 5 V conecta la UART de cada ESP32 al par. El informe contempla adaptación de nivel en la salida RO hacia el ESP32 de 3,3 V y masa común.

El troncal lineal mide 40 cm, con separación nominal de 13,33 cm y derivaciones externas de 3 cm. Cada módulo comercial incorpora 120 Ω entre A y B y dos resistencias de polarización de 20 kΩ. Las cuatro terminaciones en paralelo dan **30 Ω**. Esta carga es más exigente que los 54 Ω del ensayo de referencia del transceptor.

Con UTP de 100 Ω y 120 Ω al extremo, Γ = (120 − 100)/(120 + 100) ≈ +0,091. En un nodo intermedio, el modelo idealizado da |Γ| ≈ 0,294. Para un factor de velocidad de 0,66 el recorrido de ida y vuelta del troncal es de 4,04 ns. Los flancos rápidos justifican contrastar el modelo con el osciloscopio.

En reposo, cada rama interna equivale a 5 kΩ. Con alimentación de 5 V, el divisor simétrico da 5 × 30/(5000 + 30 + 5000) ≈ 15 mV. Para superar el umbral de 200 mV con 50 mV adicionales se agregó un pull-up en A y un pull-down en B. La selección preliminar de 270 Ω se contrastó con 220 y 470 Ω en banco. Fuente: §2.1, pp. 5–13.

## Firmware y acceso al medio

El maestro inicia cada intercambio. Los esclavos escuchan con el driver deshabilitado. Una lectura RFID válida, por ejemplo, queda registrada en una bandera hasta que S1 recibe su consulta. S1 devuelve la máscara de estado; el maestro decide la acción siguiente. Sólo el destinatario de la consulta ocupa el bus durante la respuesta.

![Secuencia consulta, liberación y respuesta](../../assets/rs485/polling-es.svg)

Diagrama conceptual basado en §2.4.1, pp. 30–32.

Una señal común controla DE y /RE. Al transmitir se habilita el driver, se respeta la guarda previa, se emiten los seis bytes y, después del último bit de parada y de la guarda posterior, se retorna a recepción. La espera de retorno del esclavo evita ocupar el par durante el cambio de sentido.

## Protocolo P6 y temporización UART

![Orden de los seis campos P6](../../assets/rs485/frame-es.svg)

Estructura conceptual de la trama. Fuente: tablas 7–10, pp. 33–36.

START = 0xAA y END = 0x55 delimitan la trama. ADDR contiene origen en el nibble alto y destino en el bajo. El maestro usa 0, S1–S3 usan 1–3 y 0xF identifica difusión. FUNCTION selecciona la operación y DATA contiene un valor, orden o máscara. La respuesta normal activa el bit 7 de FUNCTION; 0x7F señala error.

Por ejemplo, la consulta 0x30 de tensión en S3 obtiene la respuesta 0xB0. ADDR cambia de 0x03 a 0x30 al invertirse origen y destino. CRC-8 cubre ADDR, FUNCTION y DATA con el polinomio x⁸ + x² + x + 1 (0x07). Una discrepancia al recalcularlo invalida la trama.

A 115200 baudios en 8N1, cada octeto ocupa diez tiempos de bit. Seis octetos requieren 60/115200 s = 520,83 µs. Las guardas de 10 µs antes y después elevan la habilitación nominal a 540,83 µs. Con un retorno configurado de 100 µs, el modelo simplificado de dos transmisiones da 1,182 ms (pp. 36–39).

## Validación experimental

Con el sistema desenergizado, el multímetro registró **30,2 Ω** frente a **30 Ω** calculados. Con uno, dos, tres y cuatro módulos, la amplitud diferencial medida fue **5,36 / 4,84 / 4,32 / 3,96 Vpp**, respectivamente (tabla 11).

![Multímetro conectado al prototipo](../../assets/rs485/load.webp)

Fotografía del equipo, ilustración 43, p. 49.

| Polarización externa por rama | Reposo calculado | Reposo medido |
|---|---:|---:|
| 220 Ω | 332,3 mV | 320 mV |
| 270 Ω | 276,6 mV | 240 mV |
| 470 Ω | 168,7 mV | 160 mV |

La tabla 13 muestra que sólo 220 Ω superó en banco el objetivo de 250 mV. Los tiempos de transición ascendente/descendente fueron 5,20/6,40 ns; los de establecimiento, 86,40/110,40 ns con tolerancia de ±140 mV (tabla 15).

| Magnitud | Nominal | Medición |
|---|---:|---:|
| Bit UART | 8,68 µs | 8,56 µs |
| DE maestro / esclavo | 540,83 µs cada uno | 584 / 568 µs |
| Transacción | 1,182 ms | 1,361 ms diferencial / 1,368 ms por DE |

![Captura de la consulta y la respuesta sobre el bus](../../assets/rs485/transaction.webp)

Ilustración 70, p. 67. Los cursores delimitan la actividad del esclavo. La suma medida en la señal diferencial fue 583 + 212 + 566 = 1361 µs (tabla 16).

![Canales de habilitación de los dos transmisores](../../assets/rs485/enable.webp)

Ilustración 73, p. 69. Entre la deshabilitación del maestro y la habilitación del esclavo transcurrieron 216 µs. En la transacción observada las señales DE no se superpusieron.

## Conclusiones y limitaciones

Las mediciones respaldan el intercambio ordenado y el margen de reposo del prototipo de 40 cm. El modelo nominal subestima la duración de la transacción real. La carga de 30 Ω responde a las terminaciones instaladas en estos cuatro módulos; extender el cableado o cambiar el número de nodos requiere revisar carga, polarización y reflexiones. Los archivos originales del firmware no acompañan al informe.

[Documentación técnica completa](https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/digital-techniques-iii/rs485-distributed-control-system/README.md)
