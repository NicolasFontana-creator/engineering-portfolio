import { projects, digitalLabs, type Project } from './projects';
import { powerLabs } from './powerElectronics';
import hardware from '../assets/power/dc-dc-buck-converter/pcb-revision.webp';
import network from '../assets/telecom-architecture.webp';

// Keep the course records as the source of the detail pages and project metadata.
function assignment(slug: string, area: string[]): Project {
  const work = [...digitalLabs, ...powerLabs].find(p => p.page[0].endsWith('/' + slug + '/'));
  if (!work) throw new Error('Missing assignment ' + slug);
  return { ...work, area };
}

const power = ['Electrónica de potencia', 'Power electronics'];
const rs485 = assignment('control-distribuido-rs485', ['Sistemas embebidos · Firmware', 'Embedded systems · Firmware']);
const telemetry = projects.filter(p => p.page[0].includes('lorawan'));
export const areas = [
  {
    id: 'embedded',
    title: ['Diseño electrónico y sistemas embebidos', 'Electronic Design & Embedded Systems'],
    kicker: ['Hardware · Firmware · Sistemas digitales', 'Hardware · Firmware · Digital systems'],
    description: [
      'Diseño y desarrollo de circuitos electrónicos, sistemas basados en microcontroladores, firmware e interfaces de comunicación, integrando herramientas de simulación, programación y validación experimental.',
      'Design and development of electronic circuits, microcontroller systems, firmware and communication interfaces using simulation, programming and experimental validation.'
    ],
    skills: ['ESP32 · C/C++ · PCB · KiCad · UART · RS-485 · FPGA · Verilog · Procesamiento digital de señales', 'ESP32 · C/C++ · PCB · KiCad · UART · RS-485 · FPGA · Verilog · Digital signal processing'],
    image: hardware,
    alt: ['Modelo de la placa del convertidor Buck', 'Buck converter board model'],
    action: ['Explorar sistemas embebidos', 'Explore embedded systems'],
    works: [
      rs485,
      assignment('mig-mag-wire-feed-controller', power),
      assignment('filtros-ecg', ['Procesamiento digital de señales', 'Digital signal processing']),
      assignment('dc-dc-buck-converter', power),
    ],
  },
  {
    id: 'telecom',
    title: ['Telecomunicaciones e infraestructura de redes', 'Telecommunications & Network Infrastructure'],
    kicker: ['Redes · Radiofrecuencia · Comunicaciones', 'Networks · Radio frequency · Communications'],
    description: [
      'Diseño, planificación, dimensionamiento y análisis de sistemas de telecomunicaciones, redes ópticas, radioenlaces, redes IP y tecnologías de comunicación inalámbrica.',
      'Design, planning, sizing and analysis of telecommunications systems, optical networks, radio links, IP networks and wireless communication technologies.'
    ],
    skills: ['FTTH/GPON · Fibra óptica · Microondas · Redes móviles y satelitales · TCP/IP · Cisco · MikroTik · VLAN · OSPF', 'FTTH/GPON · Optical fibre · Microwaves · Mobile and satellite networks · TCP/IP · Cisco · MikroTik · VLAN · OSPF'],
    image: network,
    alt: ['Estación terrena, satélite, torre celular y servidores interconectados', 'Interconnected ground station, satellite, cellular tower and servers'],
    action: ['Explorar telecomunicaciones', 'Explore telecommunications'],
    works: projects.filter(p => !telemetry.includes(p)),
  },
];
export const groups = [...areas, {
  id: 'iot',
  title: ['IoT, telemetría y comunicaciones inalámbricas', 'IoT, Telemetry & Wireless Communications'],
  works: [...telemetry, rs485],
}];
