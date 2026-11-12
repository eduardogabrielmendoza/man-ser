export interface ProductStoryStep {
  label: string
  title: string
  description: string
  specification: string
}

export interface ProductStory {
  id: string
  productId: string
  name: string
  shortName: string
  summary: string
  poster: string
  sequence: string
  frameCount: number
  steps: ProductStoryStep[]
}

export const productStories: ProductStory[] = [
  {
    id: 'washer',
    productId: 'maquinas-lavadoras',
    name: 'Máquinas lavadoras industriales',
    shortName: 'Lavado industrial',
    summary: 'Una arquitectura de limpieza configurada alrededor de la pieza, el ritmo productivo y las condiciones reales de planta.',
    poster: '/product-sequences/washer/poster.webp',
    sequence: '/product-sequences/washer',
    frameCount: 180,
    steps: [
      { label: 'Arquitectura', title: 'Cada ciclo comienza en la pieza.', description: 'Diseñamos configuraciones tipo túnel, cabina o sistema rotativo para que el lavado responda a la geometría y al nivel de limpieza requerido.', specification: 'Túnel · Cabina · Rotativo' },
      { label: 'Control de proceso', title: 'Variables críticas bajo control.', description: 'Nivel, presión, temperatura, filtración y dosificación química se integran en una operación estable, medible y repetible.', specification: 'Presión · Temperatura · Dosificación' },
      { label: 'Integración', title: 'El movimiento también forma parte del sistema.', description: 'La solución acompaña procesos continuos o intermitentes, con transporte palletizado, a granel o aéreo y secado integrado.', specification: 'Continuo · Intermitente · Posicionado' },
    ],
  },
  {
    id: 'extractor',
    productId: 'extractores',
    name: 'Extractores de viruta y cintas transportadoras',
    shortName: 'Gestión de viruta',
    summary: 'Sistemas concebidos para retirar residuos, ordenar el flujo productivo y mantener despejada cada zona de trabajo.',
    poster: '/product-sequences/extractor/poster.webp',
    sequence: '/product-sequences/extractor',
    frameCount: 192,
    steps: [
      { label: 'Flujo continuo', title: 'La viruta sale sin detener el proceso.', description: 'El sistema retira y transporta residuos de manera sostenida para reducir intervenciones y mantener disponible el equipo principal.', specification: 'Extracción · Contención · Traslado' },
      { label: 'Tecnología', title: 'Una mecánica para cada material.', description: 'Configuramos persianas, sistemas de arrastre, rasquetas o extracción magnética según la geometría y el comportamiento de la viruta.', specification: 'Persiana · Rasquetas · Magnético' },
      { label: 'Implantación', title: 'Diseñado alrededor de la planta.', description: 'La geometría, la descarga y los accesos de mantenimiento se adaptan a tornos, centros de mecanizado y líneas transfer existentes.', specification: 'A medida · Accesible · Integrable' },
    ],
  },
  {
    id: 'protector',
    productId: 'protectores-telescopicos',
    name: 'Protectores telescópicos',
    shortName: 'Protección de guías',
    summary: 'Protección precisa para acompañar el movimiento de la máquina y aislar sus componentes sensibles del entorno productivo.',
    poster: '/product-sequences/protector/poster.webp',
    sequence: '/product-sequences/protector',
    frameCount: 192,
    steps: [
      { label: 'Geometría', title: 'Fabricado para un recorrido real.', description: 'Cada cuerpo telescópico se dimensiona según el espacio disponible, la carrera y la cinemática específica del equipo.', specification: 'Diseño · Medición · Fabricación' },
      { label: 'Protección', title: 'Movimiento sin exponer lo esencial.', description: 'La envolvente acompaña el desplazamiento mientras contiene viruta y protege guías, mecanismos y superficies críticas.', specification: 'Guías · Mecanismos · Superficies' },
      { label: 'Ciclo de vida', title: 'También reconstruimos precisión.', description: 'Reparamos, adaptamos e instalamos protecciones existentes para recuperar su funcionamiento y extender la vida útil del equipo.', specification: 'Reparación · Adaptación · Puesta a punto' },
    ],
  },
]
