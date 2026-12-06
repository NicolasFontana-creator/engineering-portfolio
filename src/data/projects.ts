const catalog = [
  {
    "name": [
      "Diseño de red FTTH/GPON",
      "FTTH/GPON access network design"
    ],
    "area": [
      "Fibra óptica",
      "Optical access"
    ],
    "description": [
      "Diseño de planta externa subterránea y presupuesto óptico para 246 unidades potenciales.",
      "Underground outside plant and optical power budgeting for 246 potential premises."
    ],
    "status": [
      "Diseño académico",
      "Academic design"
    ],
    "technologies": [
      "GPON",
      "FTTH"
    ],
    "page": [
      "proyectos/ftth-gpon/",
      "en/projects/ftth-gpon/"
    ],
    "repository": "https://github.com/NicolasFontana-creator/ftth-gpon-network-design",
    "image": "ftth/arquitectura.svg"
  },
  {
    "name": [
      "Radioenlace de microondas",
      "Microwave radio link design"
    ],
    "area": [
      "Radioenlaces",
      "Microwave links"
    ],
    "description": [
      "Perfil del terreno, despejamiento de Fresnel y presupuesto RF para un enlace de 5,88 km.",
      "Terrain profile, Fresnel clearance and RF budget for a 5.88 km link."
    ],
    "status": [
      "Diseño académico",
      "Academic design"
    ],
    "technologies": [
      "Ceragon",
      "RF"
    ],
    "page": [
      "proyectos/radioenlace-microondas/",
      "en/projects/microwave-radio-link/"
    ],
    "repository": "https://github.com/NicolasFontana-creator/microwave-radio-link-design",
    "image": "microondas/balance-rf.svg"
  },
  {
    "name": [
      "Infraestructura IoT LoRaWAN",
      "LoRaWAN IoT infrastructure"
    ],
    "area": [
      "Telemetría",
      "Telemetry"
    ],
    "description": [
      "Desarrollé la plataforma de software sobre una red existente de nueve nodos, Gateway A y TTN.",
      "I developed the software platform on an existing nine-node network using Gateway A and TTN."
    ],
    "status": [
      "Software implementado",
      "Functional software"
    ],
    "technologies": [
      "MQTT",
      "Node-RED",
      "InfluxDB",
      "FlowFuse",
      "Grafana",
      "RStudio"
    ],
    "page": [
      "proyectos/infraestructura-iot-lorawan/",
      "en/projects/lorawan-iot-infrastructure/"
    ],
    "repository": "https://github.com/NicolasFontana-creator/lorawan-iot-infrastructure",
    "image": "lorawan/grafana-temperatura.webp"
  },
  {
    "name": [
      "Planificación y Análisis de Cobertura de Redes Celulares",
      "Cellular Network Planning and Coverage Analysis"
    ],
    "area": [
      "Redes Móviles",
      "Mobile Networks"
    ],
    "description": [
      "Diseño y planificación de una estación base de telefonía móvil en un entorno rural, incluyendo selección del emplazamiento, infraestructura del sitio, evaluación de enlaces de transporte y análisis de cobertura radioeléctrica en las bandas de 900 y 1900 MHz.",
      "Academic planning and design of a rural cellular base station, including site selection, infrastructure requirements, backhaul link assessment, and radio coverage analysis in the 900 MHz and 1900 MHz bands."
    ],
    "status": [
      "Diseño académico — Documentación en preparación",
      "Academic design — Documentation in preparation"
    ],
    "technologies": [
      "GSM-900",
      "1900 MHz",
      "Xirio Online",
      [
        "Radioenlaces",
        "Backhaul"
      ],
      [
        "Planificación RF",
        "RF planning"
      ]
    ],
    "page": [
      "proyectos/cobertura-lte/",
      "en/projects/lte-coverage/"
    ],
    "repository": "https://github.com/NicolasFontana-creator/cellular-network-coverage-analysis",
    "image": ""
  },
  {
    "name": [
      "Gateway LoRa satelital",
      "Satellite LoRa gateway"
    ],
    "area": [
      "Comunicaciones satelitales",
      "Satellite communications"
    ],
    "description": [
      "Diseño de una estación receptora de señales LoRa satelitales.",
      "Design of a ground station for receiving satellite LoRa signals."
    ],
    "status": [
      "En desarrollo",
      "In development"
    ],
    "technologies": [
      "LoRa",
      "RF",
      "ESP32"
    ],
    "page": [
      "",
      ""
    ],
    "repository": "",
    "image": "",
    "visible": false
  },
  {
    "name": [
      "Sistema de comunicaciones CanSat",
      "CanSat communications system"
    ],
    "area": [
      "Sistemas inalámbricos",
      "Wireless systems"
    ],
    "description": [
      "Diseño del enlace de telemetría entre CanSat y estación terrena.",
      "Design of the telemetry link between a CanSat and its ground station."
    ],
    "status": [
      "Diseño académico",
      "Academic design"
    ],
    "technologies": [
      "CanSat",
      "RF"
    ],
    "page": [
      "",
      ""
    ],
    "repository": "",
    "image": ""
  },
  {
    "name": [
      "Diseño de red empresarial multisede",
      "Multi-site enterprise network design"
    ],
    "area": [
      "Redes IP",
      "IP networking"
    ],
    "description": [
      "Segmentación y servicios de red para tres sedes de Andes S.A.",
      "Segmentation and network services for three simulated Andes S.A. sites."
    ],
    "status": [
      "Simulación académica",
      "Academic simulation"
    ],
    "technologies": [
      "Cisco Packet Tracer",
      "VLAN",
      "OSPFv2"
    ],
    "page": [
      "proyectos/red-empresarial/",
      "en/projects/enterprise-lan/"
    ],
    "repository": "https://github.com/NicolasFontana-creator/enterprise-lan-network-design",
    "image": "tdiii/topologia.webp"
  }
];
export const projects = catalog.filter(project => project.visible !== false);

export const coursework = [
  {
    "name": [
      "Filtros FIR/IIR para señales ECG",
      "FIR/IIR filtering for ECG signals"
    ],
    "area": [
      "Técnicas Digitales III",
      "Digital Techniques III"
    ],
    "description": [
      "Diseño y comparación de filtros digitales para atenuar ruido en señales electrocardiográficas.",
      "Design and comparison of digital filters for reducing noise in electrocardiographic signals."
    ],
    "status": [
      "Trabajo universitario",
      "Coursework"
    ],
    "technologies": [
      "MATLAB",
      "FIR",
      "IIR"
    ],
    "page": [
      "trabajos-universitarios/filtros-ecg/",
      "en/coursework/ecg-filtering/"
    ],
    "repository": "https://github.com/NicolasFontana-creator/electronic-engineering-coursework",
    "image": "tdiii/respuesta.webp"
  },
  {
    "name": [
      "Sistema Distribuido de Control mediante RS-485 y ESP32",
      "Distributed Control System Using RS-485 and ESP32"
    ],
    "area": [
      "Técnicas Digitales III",
      "Digital Techniques III"
    ],
    "description": [
      "Cuatro ESP32 coordinan el acceso, el ambiente y el consumo eléctrico por un bus RS-485. Técnicas Digitales III · UTN-FRP · 2026.",
      "Four ESP32 boards coordinate access, environmental control and energy management over RS-485. Digital Techniques III · UTN-FRP · 2026."
    ],
    "status": [
      "Prototipo implementado y validado experimentalmente",
      "Implemented and experimentally validated prototype"
    ],
    "technologies": [
      "ESP32",
      "MAX485",
      "RS-485",
      "UART",
      "P6",
      "CRC-8"
    ],
    "page": [
      "trabajos-universitarios/control-distribuido-rs485/",
      "en/coursework/rs485-distributed-control/"
    ],
    "repository": "https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/digital-techniques-iii/rs485-distributed-control-system",
    "image": "rs485/prototype.webp"
  }
];
export const profile = [
  [
    "Soy estudiante avanzado de Ingeniería Electrónica en la Universidad Tecnológica Nacional, Facultad Regional Paraná (UTN-FRP), con graduación estimada en 2027.",
    "Mi formación y mis intereses profesionales se orientan principalmente a dos áreas: las telecomunicaciones y los sistemas electrónicos embebidos. En telecomunicaciones, me interesa el diseño, la planificación y el análisis de sistemas de comunicación, incluyendo enlaces radioeléctricos, redes de acceso e infraestructura de transmisión. En electrónica, me enfoco en el diseño de circuitos, la programación de microcontroladores y el desarrollo de sistemas embebidos aplicados a las comunicaciones.",
    "Cuento con el anteproyecto de mi Proyecto Final de carrera aprobado y con la certificación institucional de la UTN que me habilita para realizar las Prácticas Profesionales Supervisadas (PPS)."
  ],
  [
    "I am an advanced Electronic Engineering student at the Universidad Tecnológica Nacional, Facultad Regional Paraná (UTN-FRP), and expect to graduate in 2027.",
    "My studies and professional interests focus on telecommunications and embedded electronic systems. In telecommunications, I am interested in the design, planning and analysis of communication systems, including RF links, access networks and transmission infrastructure. In electronics, I focus on circuit design, microcontroller programming and the development of embedded systems for communications.",
    "My final-year project proposal has been approved, and I hold the institutional certification from UTN that authorizes me to undertake Supervised Professional Internships (PPS)."
  ]
];
export const skills = [
  [
    "Telecomunicaciones",
    "Telecommunications",
    "FTTH/GPON · Fibra óptica · Microondas · Redes móviles e inalámbricas · Transporte",
    "FTTH/GPON · Optical fibre · Microwave · Mobile and wireless networks · Transport"
  ],
  [
    "Redes e infraestructura",
    "Networks and infrastructure",
    "TCP/IP · VLAN · Switching · Routing · OSPF · DHCP · RADIUS · Virtualización",
    "TCP/IP · VLAN · Switching · Routing · OSPF · DHCP · RADIUS · Virtualization"
  ],
  [
    "IoT y procesamiento de datos",
    "IoT and data processing",
    "LoRaWAN · TTN · MQTT · Node-RED · InfluxDB · SQLite · Grafana · FlowFuse",
    "LoRaWAN · TTN · MQTT · Node-RED · InfluxDB · SQLite · Grafana · FlowFuse"
  ],
  [
    "Electrónica y sistemas embebidos",
    "Electronics and embedded systems",
    "Microcontroladores · Interfaces · Sistemas digitales · Módulos RF",
    "Microcontrollers · Interfaces · Digital systems · RF modules"
  ],
  [
    "Procesamiento digital de señales",
    "Digital signal processing",
    "MATLAB · FIR/IIR · Análisis de señales · Simulación",
    "MATLAB · FIR/IIR · Signal analysis · Simulation"
  ],
  [
    "Software y herramientas de ingeniería",
    "Software and engineering tools",
    "C/C++ · JavaScript · Node.js · Git · GitHub · Astro · QGIS · RStudio · APIs",
    "C/C++ · JavaScript · Node.js · Git · GitHub · Astro · QGIS · RStudio · APIs"
  ]
];
export type Project = typeof projects[number];
