import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { readdirSync, statSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

function webpPhotos() {
  return {
    name: 'portfolio-webp',
    apply: 'build',
    enforce: 'pre',
    async load(id) {
      if (!/\/src\/assets\/.*\.(jpe?g|png)$/i.test(id)) return null

      const source = await sharp(id)
        .autoOrient()
        .resize({ width: 2560, withoutEnlargement: true })
        .webp({ quality: 90 })
        .toBuffer()

      const ref = this.emitFile({
        type: 'asset',
        name: parse(id).name + '.webp',
        source,
      })
      return `export default import.meta.ROLLUP_FILE_URL_${ref}`
    },
  }
}

function checkPagesSize() {
  return {
    name: 'check-pages-size',
    apply: 'build',
    writeBundle({ dir }) {
      const mb = 1_000_000
      const limit = 1000 * mb
      let bytes = 0
      for (const file of readdirSync(dir, { recursive: true })) {
        const entry = statSync(join(dir, file))
        if (entry.isFile()) bytes += entry.size
      }

      const used = Math.min(20, Math.floor(bytes / limit * 20))
      const bar = '█'.repeat(used) + '░'.repeat(20 - used)
      console.log(`Website size: ${(bytes / mb).toFixed(2)} MB / 1000 MB [${bar}] ${(bytes / limit * 100).toFixed(1)}%`)

      if (bytes > limit) {
        this.error('Deployment blocked. The site exceeds 1000 MB. Reduce the photo sizes and rebuild.')
      } else if (bytes >= 950 * mb) {
        this.warn('Very close to the GitHub Pages limit. At most 50 MB remaining.')
      } else if (bytes >= 800 * mb) {
        this.warn('Space is running low. At least 80% of the GitHub Pages limit is used.')
      } else {
        console.log('Website size is within the GitHub Pages limit.')
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/angie-li-portfolio/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    webpPhotos(),
    checkPagesSize(),
    react(),
    tailwindcss()
  ],
})
