import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises'
import { join, extname, basename } from 'node:path'
import convert from 'heic-convert'

const SRC = 'C:\\Utils\\Projetos\\site-gabriel-informatica\\imagens\\hero-background'
const DEST = 'C:\\Utils\\Projetos\\site-gabriel-informatica\\frontend\\src\\assets\\hero-background'

await mkdir(DEST, { recursive: true })

const files = (await readdir(SRC)).filter((f) => extname(f).toLowerCase() === '.heic')

for (const file of files) {
  const inputBuffer = await readFile(join(SRC, file))
  const outputBuffer = await convert({ buffer: inputBuffer, format: 'JPEG', quality: 0.82 })
  const outName = basename(file, extname(file)).toLowerCase() + '.jpg'
  await writeFile(join(DEST, outName), outputBuffer)
  console.log(`Converted ${file} -> ${outName} (${(outputBuffer.length / 1024).toFixed(0)} KB)`)
}
