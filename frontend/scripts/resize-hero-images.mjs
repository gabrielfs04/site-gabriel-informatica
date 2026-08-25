import { readdir, stat, readFile, writeFile } from 'node:fs/promises'
import { join, extname } from 'node:path'
import sharp from 'sharp'

const DIR = 'C:\\Utils\\Projetos\\site-gabriel-informatica\\frontend\\src\\assets\\hero-background'

const files = (await readdir(DIR)).filter((f) => extname(f).toLowerCase() === '.jpg')

for (const file of files) {
  const path = join(DIR, file)
  const before = (await stat(path)).size
  const inputBuffer = await readFile(path)
  const outputBuffer = await sharp(inputBuffer)
    .rotate()
    .resize({ width: 1920, height: 1080, fit: 'cover', position: 'attention' })
    .jpeg({ quality: 74, mozjpeg: true })
    .toBuffer()
  await writeFile(path, outputBuffer)
  const after = (await stat(path)).size
  console.log(`${file}: ${(before / 1024).toFixed(0)} KB -> ${(after / 1024).toFixed(0)} KB`)
}
