import nodemailer from 'nodemailer'
import { z } from 'zod'

const contactSchema = z.object({
  nombre: z.string().trim().min(2).max(100),
  empresa: z.string().trim().max(120).optional().default(''),
  email: z.email().max(180),
  telefono: z.string().trim().max(50).optional().default(''),
  asunto: z.enum(['Consulta por productos', 'Consulta por servicios', 'Proyecto a medida', 'Otra consulta']),
  mensaje: z.string().trim().min(10).max(5000),
  website: z.string().max(0).optional().default(''),
  formStartedAt: z.number().int().positive(),
})

const requests = new Map<string, number[]>()
const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 5

export default defineEventHandler(async (event) => {
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'local'
  const now = Date.now()
  const recent = (requests.get(ip) || []).filter(timestamp => now - timestamp < WINDOW_MS)
  if (recent.length >= MAX_REQUESTS) {
    throw createError({ statusCode: 429, statusMessage: 'Demasiadas consultas. Espere unos minutos y vuelva a intentar.' })
  }
  recent.push(now)
  requests.set(ip, recent)

  const parsed = contactSchema.safeParse(await readBody(event))
  if (!parsed.success) {
    throw createError({ statusCode: 400, statusMessage: 'Revise los datos de la consulta.' })
  }
  if (now - parsed.data.formStartedAt < 1500) {
    throw createError({ statusCode: 400, statusMessage: 'No pudimos validar el formulario.' })
  }

  if (import.meta.dev) {
    return { ok: true, mode: 'local', messageId: `local-${now}` }
  }

  const config = useRuntimeConfig(event)
  if (!config.smtpHost || !config.smtpUser || !config.smtpPass) {
    throw createError({ statusCode: 503, statusMessage: 'El canal de email no está configurado. Escríbanos directamente a man-ser@man-ser.com.ar.' })
  }

  const transporter = nodemailer.createTransport({
    host: String(config.smtpHost),
    port: Number(config.smtpPort),
    secure: Number(config.smtpPort) === 465,
    auth: { user: String(config.smtpUser), pass: String(config.smtpPass) },
  })

  const data = parsed.data
  const info = await transporter.sendMail({
    from: `Sitio MAN-SER <${config.smtpUser}>`,
    to: String(config.mailTo),
    replyTo: data.email,
    subject: `[Web] ${data.asunto} - ${data.nombre}`,
    text: [
      `Nombre: ${data.nombre}`,
      `Empresa: ${data.empresa || '-'}`,
      `Email: ${data.email}`,
      `Teléfono: ${data.telefono || '-'}`,
      `Asunto: ${data.asunto}`,
      '',
      data.mensaje,
    ].join('\n'),
  })

  return { ok: true, messageId: info.messageId }
})
