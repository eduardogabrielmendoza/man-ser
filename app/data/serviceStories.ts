export interface ServiceStoryStep {
  label: string
  title: string
  description: string
  specification: string
}

export interface ServiceStory {
  id: string
  serviceId: string
  name: string
  shortName: string
  summary: string
  poster: string
  sequence: string
  frameCount: number
  steps: ServiceStoryStep[]
}

export const serviceStories: ServiceStory[] = [
  {
    id: 'plasma', serviceId: 'corte-plasma', name: 'Corte plasma HD', shortName: 'Corte de alta definición',
    summary: 'Geometrías complejas, repetibilidad y aprovechamiento del material dentro de una misma operación.',
    poster: '/service-sequences/plasma/poster.webp', sequence: '/service-sequences/plasma', frameCount: 142,
    steps: [
      { label: 'Definición', title: 'La precisión comienza en el contorno.', description: 'Procesamos piezas y conjuntos a partir de requerimientos técnicos, conservando estabilidad dimensional incluso en geometrías exigentes.', specification: 'Geometría · Repetibilidad · Trazabilidad' },
      { label: 'Capacidad', title: 'Formato para piezas de escala industrial.', description: 'La mesa útil de 2500 × 6000 mm permite trabajar acero al carbono hasta 38 mm, inoxidable y aluminio hasta 25 mm.', specification: '2500 × 6000 mm · Hasta 38 mm' },
      { label: 'Resultado', title: 'Menos escoria. Menos retrabajo.', description: 'El corte de alta definición entrega terminaciones limpias y reduce operaciones posteriores en espesores de hasta 16 mm.', specification: 'Calidad de borde · Aprovechamiento · Flujo' },
    ],
  },
  {
    id: 'forming', serviceId: 'punzonado-plegado', name: 'Punzonado CNC y plegado', shortName: 'Conformado de chapa',
    summary: 'Una secuencia coordinada para transformar chapa plana en componentes listos para integrarse.',
    poster: '/service-sequences/forming/poster.webp', sequence: '/service-sequences/forming', frameCount: 192,
    steps: [
      { label: 'Preparación', title: 'Cada desarrollo anticipa su forma final.', description: 'Interpretamos la especificación y preparamos el material para que perforaciones, cortes y referencias mantengan su relación durante el conformado.', specification: 'Desarrollo · Referencias · Repetibilidad' },
      { label: 'Proceso', title: 'Punzonar y plegar como una sola decisión.', description: 'Integramos punzonado CNC e hidráulico con plegado controlado para fabricar componentes, gabinetes y subconjuntos.', specification: 'Hasta 1500 × 3000 mm · CNC · Hidráulico' },
      { label: 'Integración', title: 'La pieza sale lista para continuar.', description: 'Controlamos geometría y secuencia para reducir ajustes al pasar hacia armado, soldadura o montaje final.', specification: 'Acero · Inoxidable · Siguiente etapa' },
    ],
  },
  {
    id: 'welding', serviceId: 'soldadura', name: 'Armado y soldadura', shortName: 'Unión y estructura',
    summary: 'Conjuntos metálicos construidos con control sobre cada unión, su resistencia y su terminación.',
    poster: '/service-sequences/welding/poster.webp', sequence: '/service-sequences/welding', frameCount: 120,
    steps: [
      { label: 'Preparación', title: 'La unión se define antes del arco.', description: 'Dispositivos, secuencia y preparación de bordes mantienen alineación y geometría durante el armado del conjunto.', specification: 'Armado · Posicionamiento · Control' },
      { label: 'Tecnología', title: 'Un proceso para cada material.', description: 'Trabajamos TIG, MIG, microplasma y proyección sobre aluminio, acero inoxidable y acero común.', specification: 'TIG · MIG · Microplasma · Proyección' },
      { label: 'Desempeño', title: 'Resistencia o hermeticidad, según la función.', description: 'La terminación se controla de acuerdo con el comportamiento mecánico y operativo requerido por cada pieza.', specification: 'Resistencia · Hermeticidad · Terminación' },
    ],
  },
  {
    id: 'machining', serviceId: 'mecanizado', name: 'Mecanizado', shortName: 'Precisión dimensional',
    summary: 'Fabricación y recuperación de componentes con lectura técnica y control dimensional en cada operación.',
    poster: '/service-sequences/machining/poster.webp', sequence: '/service-sequences/machining', frameCount: 144,
    steps: [
      { label: 'Interpretación', title: 'La medida nace en la función.', description: 'Analizamos plano, tolerancias y condición de trabajo para definir una ruta de fabricación coherente con el uso real.', specification: 'Plano · Tolerancia · Función' },
      { label: 'Fabricación', title: 'CNC y oficio en el mismo taller.', description: 'Combinamos tornos, fresadoras y recursos CNC o convencionales para resolver piezas nuevas y componentes especiales.', specification: 'Torneado · Fresado · CNC · Convencional' },
      { label: 'Recuperación', title: 'También devolvemos precisión.', description: 'Relevamos y recuperamos componentes existentes para extender su vida útil y restituir el comportamiento del equipo.', specification: 'Relevamiento · Recuperación · Entrega' },
    ],
  },
  {
    id: 'design', serviceId: 'diseno', name: 'Diseño y adaptaciones', shortName: 'Ingeniería aplicada',
    summary: 'Necesidades de planta convertidas en soluciones verificables, fabricables e integrables.',
    poster: '/service-sequences/design/poster.webp', sequence: '/service-sequences/design', frameCount: 192,
    steps: [
      { label: 'Relevamiento', title: 'Primero entendemos el entorno.', description: 'Registramos interfaces, movimientos, restricciones y objetivos para que la solución responda a la planta y no sólo al plano.', specification: 'Campo · Interfaces · Condiciones reales' },
      { label: 'Desarrollo', title: 'La idea se vuelve verificable.', description: 'Modelado 3D, CAD/CAM, análisis técnico y prototipado permiten evaluar el concepto antes de fabricar.', specification: 'CAD/CAM · 3D · Análisis · Prototipo' },
      { label: 'Adaptación', title: 'Diseñado para convivir con lo existente.', description: 'Documentamos, personalizamos y adaptamos equipos o componentes para integrarlos con claridad al proceso actual.', specification: 'Documentación · Personalización · Integración' },
    ],
  },
]
