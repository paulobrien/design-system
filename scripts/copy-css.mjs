import { copyFile } from 'node:fs/promises'

for (const file of ['tokens.css', 'tailwind.css']) {
  await copyFile(`src/styles/${file}`, `dist/${file}`)
}
