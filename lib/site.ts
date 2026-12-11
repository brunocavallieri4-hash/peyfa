// Datos pendientes de confirmar con Peyfa (ver PRD: Open Questions).
export const SITE = {
  name: 'Peyfa Maquinarias',
  url: 'https://peyfa.com.ar',
  whatsapp: '5493574000000',
  phoneDisplay: '+54 9 3574 00-0000',
  email: 'ventas@peyfa.com.ar',
  instagram: 'https://www.instagram.com/peyfa_/',
  hours: 'Lunes a viernes y sábados de 9 a 18 hs',
}

export const INTERESTS = [
  'Maquinaria agrícola',
  'Neumáticos',
  'Carros y tolvas',
  'Cabezales',
  'Repuestos y otros productos',
  'Servicio técnico',
  'Financiación',
  'Otro',
] as const

export type Interest = (typeof INTERESTS)[number]

export const CATEGORIES: { title: Interest; description: string }[] = [
  {
    title: 'Maquinaria agrícola',
    description: 'Tractores, sembradoras, palas cargadoras e implementos para cada etapa de la campaña.',
  },
  {
    title: 'Neumáticos',
    description: 'Cubiertas agrícolas y viales para tractores, cosechadoras y acoplados.',
  },
  {
    title: 'Carros y tolvas',
    description: 'Carros tolva, autodescargables y acoplados para mover tu cosecha.',
  },
  {
    title: 'Cabezales',
    description: 'Cabezales maiceros, girasoleros y draper para tu cosechadora.',
  },
  {
    title: 'Repuestos y otros productos',
    description: 'Repuestos, accesorios y productos relacionados para que no pares nunca.',
  },
]

export const BRANDS = [
  'Apache',
  'Caimán',
  'Pirelli',
  'Geronzi',
  'Lonking',
  'Rossmet',
  'Comofra',
  'Tatu Marchesan',
  'Distrimaq',
  'Syra',
  'Vencetudo',
]

export const BRANCHES = [
  {
    name: 'Monte Cristo',
    label: 'Casa central',
    address: 'Monte Cristo, Córdoba',
    mapQuery: 'Monte Cristo, Córdoba, Argentina',
  },
  {
    name: 'Arroyito',
    label: 'Sucursal',
    address: 'Arroyito, Córdoba',
    mapQuery: 'Arroyito, Córdoba, Argentina',
  },
]

export const DELIVERIES = [
  { src: '/images/entrega-1.jpg', caption: 'Nueva entrega · Sembradora Apache 5400 Max', place: 'Monte Cristo' },
  { src: '/images/entrega-2.jpg', caption: 'Gracias por confiar · Pala cargadora Lonking', place: 'Arroyito' },
  { src: '/images/entrega-3.jpg', caption: 'Nueva entrega · Autoelevador Lonking', place: 'Río Primero' },
  { src: '/images/entrega-4.jpg', caption: 'Nueva entrega · Rastra de discos Distrimaq', place: 'Santa Rosa de Río Primero' },
]

export function whatsappLink(message: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
}
