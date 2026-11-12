import type { Product } from '~/types/site'

const imageRange = (folder: string, files: string[], label: string) =>
  files.map((file, index) => ({
    src: `/images/productos/${folder}/${file}`,
    alt: `${label}, vista ${index + 1}`,
  }))

export const products: Product[] = [
  {
    id: 'maquinas-lavadoras',
    name: 'Máquinas lavadoras industriales',
    shortName: 'Lavadoras',
    summary: 'Equipos concebidos para limpiar componentes dentro de procesos industriales exigentes.',
    description: 'Diseñamos y fabricamos soluciones de lavado adaptadas a la pieza, el proceso y las condiciones de cada planta.',
    hero: '/images/productos/maquinas lavadoras/1.png',
    images: imageRange('maquinas lavadoras', ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png', '7.png', '8.png', '9.png', '10.png', '11.png'], 'Máquina lavadora industrial'),
    highlights: ['Diseño adaptado al proceso', 'Integración industrial', 'Construcción robusta'],
    capabilities: [
      {
        title: 'Control del proceso',
        items: ['Nivel y presión de solución', 'Temperatura por energía eléctrica, gas o intercambiador', 'Detección de bloqueo de filtros', 'Dosificación automática de químicos'],
      },
      {
        title: 'Arquitectura de lavado',
        items: ['Equipos autónomos o conectados a filtración central', 'Túnel horizontal o vertical', 'Configuración rotativa o tipo cabina', 'Secado y recuperación de vapores integrados'],
      },
      {
        title: 'Movimiento de piezas',
        items: ['Transporte palletizado, a granel o aéreo', 'Procesos continuos de una o más vías', 'Procesos intermitentes y posicionados', 'Soluciones para carcasas, tubos, engranajes y pallets especiales'],
      },
    ],
  },
  {
    id: 'protectores-telescopicos',
    name: 'Protectores telescópicos',
    shortName: 'Protectores',
    summary: 'Protección precisa para guías y componentes sensibles de máquinas herramienta.',
    description: 'Fabricamos y reparamos protecciones telescópicas para acompañar el movimiento, contener residuos y cuidar las zonas críticas del equipo.',
    hero: '/images/productos/protectores telescopicos/1.png',
    images: imageRange('protectores telescopicos', ['1.png', '2.png', '3.png', '4.png', '5.png', '6.png', '7.png', '8.png', '9.png', '10.png', '11.png', '12.png', '13.png', '14.png', '15.png', '17.png'], 'Protector telescópico'),
    highlights: ['Fabricación a medida', 'Reparación y adaptación', 'Protección de guías'],
    capabilities: [
      {
        title: 'Servicio completo',
        items: ['Diseño y fabricación', 'Reparación y reconstrucción', 'Instalación y puesta a punto', 'Adaptación a equipos existentes'],
      },
      {
        title: 'Construcción',
        items: ['Chapa con tratamientos superficiales', 'Alternativas en acero inoxidable', 'Geometría adaptada a cada recorrido', 'Protección de guías y mecanismos'],
      },
    ],
  },
  {
    id: 'extractores',
    name: 'Extractores de viruta y cintas transportadoras',
    shortName: 'Transportadores',
    summary: 'Sistemas para retirar, contener y trasladar viruta dentro de la línea productiva.',
    description: 'Desarrollamos equipos que ordenan el flujo de residuos y materiales con una implantación pensada para cada entorno de trabajo.',
    hero: '/images/productos/extractores de viruta y cintas transportadoras/1.png',
    images: imageRange('extractores de viruta y cintas transportadoras', ['1.png', '2.png', '3.png'], 'Extractor de viruta y cinta transportadora'),
    highlights: ['Configuración según planta', 'Flujo continuo', 'Mantenimiento simple'],
    capabilities: [
      {
        title: 'Aplicaciones',
        items: ['Máquinas especiales y tornos', 'Centros de mecanizado', 'Líneas transfer', 'Virutas de diferentes materiales y geometrías'],
      },
      {
        title: 'Tecnologías',
        items: ['Transportador de persiana', 'Sistema de arrastre o rasquetas', 'Extracción magnética', 'Lavado y trampas integrables'],
      },
    ],
  },
]
