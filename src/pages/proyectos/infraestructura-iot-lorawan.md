---
layout: ../../layouts/ProjectDetail.astro
lang: es
alternatePath: en/projects/lorawan-iot-infrastructure/
repository: https://github.com/NicolasFontana-creator/lorawan-iot-infrastructure
title: Infraestructura IoT LoRaWAN
description: Monitoreo de nueve placas, series temporales y reportes en el Laboratorio de Telecomunicaciones de la UTN FR Paraná.
---

**Nicolás Nahuel Fontana · Laboratorio de Telecomunicaciones, UTN Facultad Regional Paraná.**

Para estudiar la gestión de recursos en ciudades inteligentes, el laboratorio reunió en una plataforma las lecturas de nueve placas, la calidad de señal y la posición de los dispositivos. El operador puede observar una actualización, recuperar el historial y conservar una observación en un reporte.

![Nueve nodos LoRaWAN → Gateway A → TTN → MQTT → Node-RED. Node-RED alimenta FlowFuse, genera reportes PDF y escribe en InfluxDB. Grafana consulta las series y RStudio accede a los datos almacenados.](../../assets/lorawan/arquitectura-es.svg)

Los nueve nodos LoRaWAN del laboratorio se comunican con el Gateway A y están gestionados mediante The Things Network (TTN). Sobre esa infraestructura preexistente, Nicolás Nahuel Fontana desarrolló la plataforma que recibe las lecturas de TTN mediante MQTT, las procesa, las almacena y permite visualizarlas y generar reportes.

## Procesamiento y almacenamiento

Node.js proporciona el entorno de ejecución del backend. Node-RED recibe los eventos MQTT de TTN, escribe las lecturas en InfluxDB y actualiza FlowFuse Dashboard. Una llegada MQTT actualiza la tarjeta del sensor correspondiente; FlowFuse obtiene las estadísticas mediante consultas a InfluxDB cada minuto.

## Dashboards y consultas

FlowFuse muestra la última temperatura por placa y los estados Frío, Normal y Calor. Los indicadores incluyen promedio, extremos y dispersión de temperatura, RSSI en dBm y SNR en dB. El formulario histórico permite elegir placa y período. Grafana consulta las series almacenadas en InfluxDB para visualizar temperatura, ubicación geográfica, RSSI y SNR.

![Nueve tarjetas de temperatura y sus estados](../../assets/lorawan/sensores.webp)

Ilustración 2 · Nueve tarjetas de temperatura y sus estados.

Captura histórica del dashboard. La consulta de ejemplo recupera diez minutos de una placa, mientras que los indicadores de temperatura y radio se actualizan con consultas cada minuto.

## Grafana

Las siguientes capturas provienen del informe. Se retiró el mapa base para conservar la distribución relativa sin exponer los emplazamientos.

![Temperaturas y tendencias en Grafana](../../assets/lorawan/grafana-temperatura.webp)

Ilustración 13 · Temperaturas y tendencias en Grafana.

![Ubicación relativa de las placas; cartografía retirada](../../assets/lorawan/grafana-ubicacion.webp)

Ilustración 14 · Ubicación relativa de las placas; cartografía retirada.

![Paneles de SNR y RSSI en Grafana](../../assets/lorawan/grafana-radio.webp)

Ilustración 15 · Paneles de SNR y RSSI en Grafana.

## Reportes por dispositivo

Desde el dashboard, el operador selecciona dispositivo y aplicación, escribe observaciones y guarda el reporte. La plataforma conserva el PDF en un directorio con el dispositivo y la marca temporal en el nombre.

## Resultados y próximos pasos

El informe confirma la interconexión funcional de las herramientas. Las capturas registran el estado del ensayo. No se publicaron mediciones de latencia, disponibilidad o consumo. El autor confirmó la conexión de RStudio con InfluxDB para acceder a las series almacenadas. El análisis predictivo y el manejo de mayores volúmenes de datos son posibles extensiones. No se documentaron modelos entrenados, predicciones ni validaciones estadísticas.

## Investigación: Evaluación Comparativa de Plataformas IoT y LoRaWAN

*Exploración y Evaluación de Plataformas IoT para el Monitoreo y Gestión de Datos en Tiempo Real*

Nicolás Nahuel Fontana · Laboratorio de Telecomunicaciones, UTN Facultad Regional Paraná. Dirección del Ing. Roberto Daniel Giannini Álvarez.

¿Quién opera la red cuando un piloto de monitoreo crece? A partir de la red de nueve nodos del laboratorio, el informe compara las responsabilidades que asumen el proveedor y el equipo local. La evaluación es documental: examina arquitecturas, interfaces y condiciones de operación. Las conclusiones se refieren a esas características, sin ensayos comparativos de rendimiento.

### De la medición a la aplicación

**Percepción:** un sensor convierte una magnitud física en una lectura. **Red:** uno o más gateways reciben la transmisión LoRa y reenvían la trama al servidor de red LoRaWAN (LNS). **Procesamiento:** una integración MQTT entrega eventos por suscripción, o un webhook los entrega mediante HTTPS, para decodificarlos y almacenarlos. **Aplicación:** un tablero, una alerta o un reporte convierte la serie en información para el operador.

### The Things Stack

En The Things Stack, el **Gateway Server** mantiene la conexión con los gateways y programa transmisiones descendentes. El **Network Server** elimina duplicados, procesa comandos MAC y gestiona ADR (tasa de datos adaptativa). El **Application Server** maneja la carga útil y la entrega a las integraciones. En una activación OTAA, el **Join Server** autentica el alta y deriva claves de sesión. El **Identity Server** administra los registros de usuarios, dispositivos y aplicaciones y sus permisos.

The Things Network (TTN) es la red comunitaria utilizada en el laboratorio. The Things Industries (TTI) ofrece The Things Stack como servicio cloud gestionado y en edición Enterprise autogestionada. El informe describe despliegues propios en AWS, Kubernetes o Docker. En estos últimos, el equipo decide dónde residen los datos y se ocupa de actualizaciones, copias y recuperación.

### Comparación de plataformas

<div class="table-scroll" role="region" aria-label="Comparación de plataformas LoRaWAN" tabindex="0">

| Alternativa | Operación y seguridad | Escala, integración y costos |
|---|---|---|
| The Things Stack (TTI) | Cloud delega la operación del LNS. Enterprise permite alojarlo en infraestructura propia. El Join Server gestiona la activación y el Identity Server controla el acceso. | MQTT y webhooks facilitan cambiar de aplicación. En Cloud pesan el plan y el soporte. En Enterprise se suman infraestructura y personal para ampliar capacidad. |
| ChirpStack | LNS abierto autogestionado. El operador configura credenciales, permisos y seguridad del broker MQTT, y mantiene bases y copias. | MQTT y la API gRPC facilitan integraciones propias. El crecimiento exige dimensionar broker, servidores y almacenamiento. El software abierto reduce licencias, pero requiere horas de operación. |
| AWS IoT Core for LoRaWAN | AWS opera el LNS. El cliente registra equipos, gestiona certificados de gateway y permisos IAM. | Los destinos enlazan la telemetría con reglas de AWS IoT. Reduce el mantenimiento del LNS. Al crecer el tráfico deben revisarse cuotas, mensajería y cargos de los servicios de destino. |
| LNS integrado con Azure IoT Hub | El operador o un proveedor administra el LNS y las claves LoRaWAN. Microsoft opera IoT Hub. El integrador configura identidades y permisos del lado cloud. | IoT Hub enruta datos a otros servicios Azure. Se dimensionan por separado LNS y capacidad de mensajería. Se suman ambos costos y el mantenimiento de la integración. |

</div>

Los planes y ejemplos comerciales del informe corresponden a 2025. La tabla compara factores de costo y responsabilidades. Las notas bibliográficas explican la precisión sobre Azure y el contexto de Senet.

### Aplicaciones estudiadas

En ciudades inteligentes, la ocupación de plazas orienta el estacionamiento. En Industria 4.0, la telemetría de máquinas ayuda a planificar inspecciones. En agricultura, la humedad del suelo orienta el riego. En logística, los eventos de posición permiten seguir activos. En cadena de frío interesa el historial de temperatura y sus excursiones. En edificios, ocupación y calidad del aire sirven de entrada a decisiones de ventilación.

### Criterios de selección

Para elegir, partí de los mensajes por dispositivo y del crecimiento esperado. Identificá quién debe custodiar las claves y dónde pueden residir los datos. Compará el costo conjunto de infraestructura, soporte y operación con el presupuesto. Por último, comprobá que las interfaces entreguen los datos a las herramientas existentes y que el equipo pueda sostener la solución elegida.

[Consultar el estudio completo, las alternativas adicionales y las referencias](https://github.com/NicolasFontana-creator/lorawan-iot-infrastructure/blob/main/docs/research/README.md)
