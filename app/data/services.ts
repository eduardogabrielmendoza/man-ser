import type { Service } from '~/types/site'

const gallery = (folder: string, files: string[], label: string) => files.map((file, index) => ({
  src: `/images/servicios/${folder}/${file}`,
  alt: `${label}, imagen ${index + 1}`,
}))

export const services: Service[] = [
  {
    id: 'corte-plasma', index: '01', name: 'Corte plasma HD',
    summary: 'Corte de alta definición para resolver geometrías complejas con precisión.',
    description: 'Procesamos piezas y conjuntos de chapa a partir de requerimientos técnicos, con foco en repetibilidad y aprovechamiento del material.',
    hero: '/images/servicios/corte plasma hd o de alta definicion/1.png',
    images: gallery('corte plasma hd o de alta definicion', ['1.png', '2.png'], 'Corte plasma HD'),
    specs: ['Mesa útil de 2500 × 6000 mm', 'Acero al carbono hasta 38 mm', 'Acero inoxidable hasta 25 mm', 'Aluminio hasta 25 mm', 'Cortes libres de escoria hasta 16 mm'],
  },
  {
    id: 'punzonado-plegado', index: '02', name: 'Punzonado CNC y plegado',
    summary: 'Transformación de chapa para componentes, gabinetes y subconjuntos.',
    description: 'Integramos corte, punzonado y plegado para convertir una especificación en piezas listas para la siguiente etapa productiva.',
    hero: '/images/servicios/corte punzado cnc y plegado de chapa/1.png',
    images: gallery('corte punzado cnc y plegado de chapa', ['1.png'], 'Punzonado CNC y plegado'),
    specs: ['Chapas de hasta 1500 × 3000 mm', 'Acero común CNC hasta 1/4″', 'Punzonado hidráulico hasta 1″', 'Acero inoxidable hasta 2,5 mm'],
  },
  {
    id: 'soldadura', index: '03', name: 'Armado y soldadura',
    summary: 'Conjuntos metálicos construidos con control sobre cada unión y terminación.',
    description: 'Armamos estructuras y componentes industriales combinando oficio, dispositivos adecuados y seguimiento del proceso.',
    hero: '/images/servicios/armado y soldadura/1.png',
    images: gallery('armado y soldadura', ['1.png', '2.jpg', '3.png', '4.png'], 'Armado y soldadura'),
    specs: ['TIG y MIG con alambre sólido', 'MIG con alambre tubular', 'Microplasma y soldadura por proyección', 'Aluminio, inoxidable y acero común', 'Uniones con resistencia mecánica o hermeticidad'],
  },
  {
    id: 'mecanizado', index: '04', name: 'Mecanizado',
    summary: 'Fabricación y recuperación de componentes con atención al detalle dimensional.',
    description: 'Mecanizamos piezas para proyectos propios y requerimientos de terceros, acompañando desde la interpretación técnica hasta la entrega.',
    hero: '/images/servicios/mecanizado/1.png',
    images: gallery('mecanizado', ['1.png', '2.png'], 'Mecanizado industrial'),
    specs: ['Área propia CNC y convencional', 'Tornos y fresadoras', 'Piezas para proyectos integrales', 'Fabricación y recuperación de componentes'],
  },
  {
    id: 'diseno', index: '05', name: 'Diseño y adaptaciones',
    summary: 'Ingeniería aplicada para convertir necesidades de planta en soluciones fabricables.',
    description: 'Relevamos, proyectamos y adaptamos equipos o componentes para que la solución dialogue con el proceso existente.',
    hero: '/images/servicios/diseño y adapataciones para fabricacion/1.png',
    images: gallery('diseño y adapataciones para fabricacion', ['1.png'], 'Diseño y adaptaciones para fabricación'),
    specs: ['Diseño CAD/CAM y modelado 3D', 'Análisis técnico', 'Prototipado', 'Documentación de fabricación', 'Personalización y adaptación de productos'],
  },
]
