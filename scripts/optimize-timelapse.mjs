import { mkdir, readdir, rm } from 'node:fs/promises'
import { resolve } from 'node:path'
import sharp from 'sharp'

const sourceDir = resolve('assets/asset3')
const desktopDir = resolve('public/timelapse/desktop')
const mobileDir = resolve('public/timelapse/mobile')

await Promise.all([
  mkdir(desktopDir, { recursive: true }),
  mkdir(mobileDir, { recursive: true }),
])

const clearGeneratedFrames = async (directory) => {
  const files = await readdir(directory)
  await Promise.all(files
    .filter(file => /^frame-\d{3}\.webp$/i.test(file))
    .map(file => rm(resolve(directory, file))))
}

await Promise.all([clearGeneratedFrames(desktopDir), clearGeneratedFrames(mobileDir)])

const frames = (await readdir(sourceDir))
  .filter(file => /^asset3_\d{5}\.jpg$/i.test(file))
  .sort()

if (frames.length !== 123) {
  throw new Error(`Se esperaban 123 cuadros y se encontraron ${frames.length}.`)
}

const batches = []
for (let start = 0; start < frames.length; start += 8) {
  batches.push(frames.slice(start, start + 8).map((file, offset) => ({ file, index: start + offset })))
}

for (const batch of batches) {
  await Promise.all(batch.flatMap(({ file, index }) => {
    const name = `frame-${String(index).padStart(3, '0')}.webp`
    const input = resolve(sourceDir, file)
    return [
      sharp(input)
        .resize({ width: 1280, withoutEnlargement: true })
        .webp({ quality: 70, effort: 4, smartSubsample: true })
        .toFile(resolve(desktopDir, name)),
      sharp(input)
        .resize({ width: 720, withoutEnlargement: true })
        .webp({ quality: 64, effort: 4, smartSubsample: true })
        .toFile(resolve(mobileDir, name)),
    ]
  }))
}

console.log(`Timelapse optimizado: ${frames.length} cuadros en versiones desktop y mobile.`)
