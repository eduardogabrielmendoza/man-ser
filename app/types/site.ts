export interface NavItem {
  label: string
  to: string
}

export interface GalleryImage {
  src: string
  alt: string
}

export interface Product {
  id: string
  name: string
  shortName: string
  summary: string
  description: string
  hero: string
  images: GalleryImage[]
  highlights: string[]
  capabilities: Array<{
    title: string
    items: string[]
  }>
}

export interface Service {
  id: string
  index: string
  name: string
  summary: string
  description: string
  hero: string
  images: GalleryImage[]
  specs: string[]
}

export interface ContactPayload {
  nombre: string
  empresa?: string
  email: string
  telefono?: string
  asunto: string
  mensaje: string
  website?: string
  formStartedAt: number
}
