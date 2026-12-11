'use server'

import { INTERESTS, whatsappLink } from '@/lib/site'

export type QuoteState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<'nombre' | 'telefono' | 'localidad' | 'interes' | 'mensaje' | 'consentimiento', string>>
  whatsappUrl?: string
  values?: Record<string, string>
}

const clean = (v: FormDataEntryValue | null) => (typeof v === 'string' ? v.trim() : '')

export async function submitQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  // Honeypot anti-spam: los humanos no ven este campo.
  if (clean(formData.get('empresa_web'))) {
    return { status: 'success', message: 'Recibimos tu consulta.' }
  }

  const nombre = clean(formData.get('nombre'))
  const telefono = clean(formData.get('telefono'))
  const localidad = clean(formData.get('localidad'))
  const interes = clean(formData.get('interes'))
  const mensaje = clean(formData.get('mensaje'))
  const consentimiento = formData.get('consentimiento') === 'on'

  const values = { nombre, telefono, localidad, interes, mensaje }
  const errors: QuoteState['errors'] = {}

  if (nombre.length < 2 || nombre.length > 80) errors.nombre = 'Ingresá tu nombre.'
  const digits = telefono.replace(/\D/g, '')
  if (digits.length < 8 || digits.length > 15) errors.telefono = 'Ingresá un teléfono o WhatsApp válido.'
  if (localidad.length < 2 || localidad.length > 100) errors.localidad = 'Contanos de qué localidad y provincia sos.'
  if (!(INTERESTS as readonly string[]).includes(interes)) errors.interes = 'Elegí qué te interesa.'
  if (mensaje.length > 1000) errors.mensaje = 'El mensaje puede tener hasta 1000 caracteres.'
  if (!consentimiento) errors.consentimiento = 'Necesitamos tu consentimiento para responderte.'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', message: 'Revisá los campos marcados.', errors, values }
  }

  const text = [
    `Hola Peyfa! Soy ${nombre}, de ${localidad}.`,
    `Quiero cotizar: ${interes}.`,
    mensaje ? `Detalle: ${mensaje}` : '',
    '(Consulta desde la web)',
  ]
    .filter(Boolean)
    .join('\n')

  return {
    status: 'success',
    message: `¡Gracias, ${nombre.split(' ')[0]}! Recibimos tu consulta y te vamos a contactar a la brevedad.`,
    whatsappUrl: whatsappLink(text),
  }
}
