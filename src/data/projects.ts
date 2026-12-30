export interface Project {
  name: string[];
  area: string[];
  description: string[];
  status: string[];
  technologies: (string | string[])[];
  page: string[];
  repository: string;
  image: string;
  visible?: boolean;
  year?: string;
  art?: 'fiber' | 'microwave' | 'cansat' | 'lan' | 'cellular';
  overview?: boolean;
}

const catalog: Project[] = [
  {
    "name": [
      "Diseño de red FTTH/GPON",
      "FTTH/GPON access network design"
    ],
    "area": [
      "Telecomunicaciones · Fibra óptica",
      "Telecommunications · Optical fibre"
    ],
    "description": [
      "Planificación y dimensionamiento de una infraestructura de fibra óptica subterránea para brindar cobertura a 246 unidades potenciales distribuidas en ocho manzanas de la ciudad de Paraná.",
      "Planning and sizing an underground fibre network for 246 potential premises across eight city blocks in Paraná."
    ],
    "status": [
      "Diseño académico",
      "Academic design"
    ],
    "technologies": [
      "FTTH", "GPON", "ODN", ["Fibra óptica", "Optical fibre"], ["Presupuesto óptico", "Optical power budget"]
    ],
    "page": [
      "proyectos/ftth-gpon/",
      "en/projects/ftth-gpon/"
    ],
    "repository": "https://github.com/NicolasFontana-creator/ftth-gpon-network-design",
    "year": "2026",
    "overview": true,
    "art": "fiber",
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
    "year": "2026",
    "overview": true,
    "art": "microwave",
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
    "overview": true,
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
    "year": "LTE · 2026",
    "art": "cellular",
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
      "Diseño de Estación Terrena y Sistema de Comunicaciones para CanSat",
      "CanSat Ground Station and Communications System Design"
    ],
    "area": [
      "Sistemas inalámbricos",
      "Wireless systems"
    ],
    "description": [
      "Diseño preliminar del enlace Zigbee de 2,4 GHz y de la estación terrena. Comparación de antenas y emplazamientos bajo deriva, telemetría y confirmación de telecomandos.",
      "Preliminary design of a 2.4 GHz Zigbee link and ground station. Antennas and station locations are compared under wind drift, alongside telemetry and command verification."
    ],
    "status": [
      "Diseño preliminar (PDR)",
      "Preliminary design (PDR)"
    ],
    "technologies": [
      "RF",
      "Zigbee",
      "XBee-PRO S2B",
      "MATLAB"
    ],
    "page": [
      "proyectos/estacion-terrena-cansat/",
      "en/projects/cansat-ground-station/"
    ],
    "repository": "https://github.com/NicolasFontana-creator/cansat-ground-station-design",
    "year": "2026–2027",
    "art": "cansat",
    "image": "cansat/margin.webp"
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
    "year": "2026",
    "art": "lan",
    "image": "tdiii/topologia.webp"
  }
];
export const projects = catalog.filter(project => project.visible !== false);

export const digitalLabs = [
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
      "Diseño e implementación de un sistema distribuido compuesto por cuatro microcontroladores ESP32 interconectados mediante un bus RS-485 para la supervisión y control de variables de acceso, ambiente y consumo eléctrico.",
      "Design and implementation of a distributed system with four ESP32 microcontrollers on an RS-485 bus to monitor and control access, environmental conditions and power consumption."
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
      "CRC-8", "Firmware"
    ],
    "page": [
      "trabajos-universitarios/control-distribuido-rs485/",
      "en/coursework/rs485-distributed-control/"
    ],
    "repository": "https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/digital-techniques-iii/rs485-distributed-control-system",
    "image": "rs485/prototype.webp"
  },
];
export const coursework = [
  {
    name: digitalLabs[0].area,
    area: ['Asignatura · 2026','Course · 2026'],
    description: ['Filtros FIR/IIR para señales ECG y control distribuido mediante RS-485 y ESP32.', 'FIR/IIR filtering for ECG signals and distributed control using RS-485 and ESP32.'],
    status: ['Trabajos prácticos','Coursework'],
    technologies: ['MATLAB', 'ESP32', 'RS-485'],
    page: ['trabajos-universitarios/tecnicas-digitales-iii/', 'en/coursework/digital-techniques-iii/'],
    repository: 'https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/digital-techniques-iii',
    image: 'rs485/prototype.webp'
  },
  {
    "name": [
      "Electrónica de Potencia",
      "Power Electronics"
    ],
    "area": [
      "Asignatura · 2024",
      "Course · 2024"
    ],
    "description": [
      "Cuatro trabajos de 2024 recorren el control por tiristores, la regulación conmutada y la conversión DC–AC. El grupo dimensionó componentes, comparó topologías y contrastó los modelos con formas de onda de laboratorio.",
      "Four assignments from 2024 cover thyristor control, switching regulation and DC–AC conversion. The team sized components, compared topologies and examined how circuit models compare with laboratory waveforms."
    ],
    "status": [
      "Cuatro trabajos prácticos",
      "Four lab projects"
    ],
    "technologies": [
      "SCR",
      "TRIAC",
      "Buck",
      "SPWM"
    ],
    "page": [
      "trabajos-universitarios/electronica-de-potencia/",
      "en/coursework/power-electronics/"
    ],
    "repository": "https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/power-electronics",
    "image": "power/dc-dc-buck-converter/lc-filter.webp"
  },
  {
    "name": [
      "Sistemas de Televisión",
      "Television Systems"
    ],
    "area": [
      "Asignatura · 2026",
      "Course · 2026"
    ],
    "description": [
      "¿Cómo llega un programa desde la cabecera o el transmisor hasta la pantalla? El trabajo compara tres medios de distribución y relaciona los diagramas de red con fotografías de la planta externa de Paraná.",
      "How does a programme reach the screen from a headend or transmitter? This study compares three distribution media and relates network diagrams to photographs of outside plant in Paraná."
    ],
    "status": [
      "Trabajo Final Integrador",
      "Final integrative project"
    ],
    "technologies": [
      "HFC",
      "DVB-S2",
      "ISDB-Tb"
    ],
    "page": [
      "trabajos-universitarios/sistemas-de-television/",
      "en/coursework/television-systems/"
    ],
    "repository": "https://github.com/NicolasFontana-creator/electronic-engineering-coursework/tree/main/television-systems",
    "image": "television/taps.webp"
  }
];
export const profile = [
  [
    "Soy estudiante avanzado de Ingeniería Electrónica en la Universidad Tecnológica Nacional, Facultad Regional Paraná (UTN-FRP), con graduación estimada en 2027.",
    "Mi formación se orienta al diseño y desarrollo de soluciones de ingeniería en telecomunicaciones y electrónica. Me interesa especialmente la planificación, el dimensionamiento y el análisis de sistemas de comunicación, así como el diseño de circuitos electrónicos y el desarrollo de hardware y firmware para sistemas embebidos, combinando herramientas de simulación, programación y validación experimental.",
    "Cuento con el anteproyecto de mi Proyecto Final de carrera aprobado y con la certificación institucional de la UTN que me habilita para realizar las Prácticas Profesionales Supervisadas (PPS)."
  ],
  [
    "I am an advanced Electronic Engineering student at the Universidad Tecnológica Nacional, Facultad Regional Paraná (UTN-FRP), and expect to graduate in 2027.",
    "My academic background focuses on the design and development of engineering solutions in telecommunications and electronics. I am particularly interested in the planning, dimensioning, and analysis of communication systems, as well as electronic circuit design and hardware and firmware development for embedded systems, integrating simulation, programming, and experimental validation tools.",
    "My final-year project proposal has been approved, and I hold the institutional certification from UTN that authorizes me to undertake Supervised Professional Internships (PPS)."
  ]
];
export const skills = [
  [
    "Sistemas embebidos y firmware",
    "Embedded systems & firmware",
    "ESP32 · C/C++ · UART · RS-485 · Integración de hardware y software · Protocolos de comunicación",
    "ESP32 · C/C++ · UART · RS-485 · Hardware and software integration · Communication protocols"
  ],
  [
    "Diseño electrónico",
    "Electronic design",
    "Circuitos analógicos y digitales · PCB · KiCad · Simulación · Electrónica de potencia · Acondicionamiento de señales",
    "Analogue and digital circuits · PCB · KiCad · Simulation · Power electronics · Signal conditioning"
  ],
  [
    "Diseño digital · Formación académica",
    "Digital design · Academic training",
    "Verilog · HDL · Fundamentos de FPGA y ASIC · Arquitecturas digitales · Síntesis lógica · Pipelining",
    "Verilog · HDL · FPGA and ASIC fundamentals · Digital architectures · Logic synthesis · Pipelining"
  ],
  [
    "Telecomunicaciones",
    "Telecommunications",
    "FTTH/GPON · Redes ópticas · Presupuesto óptico · Radioenlaces · Microondas · Redes móviles · Comunicaciones satelitales · Transporte",
    "FTTH/GPON · Optical networks · Optical power budgets · Radio links · Microwaves · Mobile networks · Satellite communications · Transport"
  ],
  [
    "Redes IP y conectividad",
    "IP networking & connectivity",
    "TCP/IP · Ethernet · VLAN · Switching · Routing · OSPF · DHCP · RADIUS · Cisco · MikroTik · Packet Tracer · Virtualización",
    "TCP/IP · Ethernet · VLAN · Switching · Routing · OSPF · DHCP · RADIUS · Cisco · MikroTik · Packet Tracer · Virtualisation"
  ],
  [
    "IoT y telemetría",
    "IoT & telemetry",
    "LoRaWAN · TTN · The Things Stack · MQTT · Node-RED · InfluxDB · SQLite · Grafana · FlowFuse Dashboard",
    "LoRaWAN · TTN · The Things Stack · MQTT · Node-RED · InfluxDB · SQLite · Grafana · FlowFuse Dashboard"
  ],
  [
    "Procesamiento digital de señales",
    "Digital signal processing",
    "MATLAB · FIR/IIR · Análisis temporal y frecuencial · Simulación",
    "MATLAB · FIR/IIR · Time and frequency domain analysis · Simulation"
  ],
  [
    "Programación y herramientas",
    "Programming & tools",
    "C/C++ · Python · JavaScript · Node.js · Git · GitHub · Linux · Astro · QGIS · RStudio · APIs",
    "C/C++ · Python · JavaScript · Node.js · Git · GitHub · Linux · Astro · QGIS · RStudio · APIs"
  ],
  [
    "Instrumentación y validación experimental",
    "Instrumentation & experimental validation",
    "Instrumentación electrónica · Mediciones eléctricas · Diagnóstico · Ensayos · Interpretación de resultados · Documentación técnica",
    "Electronic instrumentation · Electrical measurements · Troubleshooting · Testing · Interpretation of results · Technical documentation"
  ]
];
