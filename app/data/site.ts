import type { NavItem } from '~/types/site'

export const navigation: NavItem[] = [
  { label: 'Inicio', to: '/' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Productos', to: '/productos' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Contacto', to: '/contacto' },
]

export const contact = {
  address: '2 de Septiembre 4724',
  city: 'X5017 Córdoba, Argentina',
  phones: ['0351 4932077', '0351 4949079'],
  email: 'man-ser@man-ser.com.ar',
  hours: 'Lunes a viernes, 8:00 a 17:00',
  instagram: 'https://www.instagram.com/manser.arg/',
}

export const clientLogos = [
  { src: '/images/clientes/volkswagen.png', alt: 'Volkswagen' },
  { src: '/images/clientes/scania.png', alt: 'Scania' },
  { src: '/images/clientes/pertrak.png', alt: 'Pertrak' },
  { src: '/images/clientes/cimcc.png', alt: 'CIMCC' },
  { src: '/images/clientes/ait.png', alt: 'AIT' },
  { src: '/images/clientes/santander.png', alt: 'Santander' },
]
