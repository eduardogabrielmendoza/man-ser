import { mkdir, readdir, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import sharp from 'sharp'

const outputRoot = resolve('public/service-sequences')
const sequences = [
  { id: 'plasma', source: resolve('assets/corteplasmahd'), poster: resolve('assets/corteplasmahd.jpg'), pattern: /^corteplasmahd_\d{5}\.jpg$/i, expected: 142 },
  { id: 'machining', source: resolve('assets/mecanizado'), poster: resolve('assets/mecanizado.jpg'), pattern: /^mecanizado_\d{5}\.jpg$/i, expected: 144 },
  { id: 'forming', source: resolve('assets/plegado'), poster: resolve('assets/plegado.jpg'), pattern: /^plegado_\d{5}\.jpg$/i, expected: 192 },
  { id: 'welding', source: resolve('assets/soldadura'), poster: resolve('assets/soldadura.jpg'), pattern: /^soldadura_\d{5}\.jpg$/i, expected: 120 },
  { id: 'design', source: resolve('assets/diseñoadaptacion'), poster: resolve('assets/diseñoadaptaciones.jpg'), pattern: /^diseñoadaptaciones_\d{5}\.jpg$/i, expected: 192 },
]

await rm(outputRoot, { recursive: true, force: true })
await mkdir(outputRoot, { recursive: true })

for (const sequence of sequences) {
  const desktopDir = resolve(outputRoot, sequence.id, 'desktop')
  const mobileDir = resolve(outputRoot, sequence.id, 'mobile')
  await Promise.all([mkdir(desktopDir, { recursive: true }), mkdir(mobileDir, { recursive: true })])

  const frames = (await readdir(sequence.source)).filter(file => sequence.pattern.test(file)).sort()
  if (frames.length !== sequence.expected) throw new Error(`${sequence.id}: se esperaban ${sequence.expected} cuadros y se encontraron ${frames.length}.`)

  await sharp(sequence.poster).resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 78, effort: 4, smartSubsample: true }).toFile(resolve(outputRoot, sequence.id, 'poster.webp'))

  for (let start = 0; start < frames.length; start += 6) {
    const batch = frames.slice(start, start + 6)
    await Promise.all(batch.flatMap((file, offset) => {
      const index = start + offset
      const name = `frame-${String(index).padStart(3, '0')}.webp`
      const input = resolve(sequence.source, file)
      return [
        sharp(input).resize({ width: 1280, withoutEnlargement: true }).webp({ quality: 71, effort: 3, smartSubsample: true }).toFile(resolve(desktopDir, name)),
        sharp(input).resize({ width: 720, withoutEnlargement: true }).webp({ quality: 64, effort: 3, smartSubsample: true }).toFile(resolve(mobileDir, name)),
      ]
    }))
  }
  console.log(`${sequence.id}: ${frames.length} cuadros optimizados.`)
}
