import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type BuildOptions } from 'vite'

const library: BuildOptions = {
  lib: {
    entry: 'src/library.ts',
    formats: ['es'],
    fileName: () => 'index.js',
    cssFileName: 'styles',
  },
  rollupOptions: {
    external: [
      /^react(-dom)?(\/|$)/,
      /^@radix-ui\//,
      'lucide-react',
      'clsx',
      'tailwind-merge',
      'class-variance-authority',
    ],
  },
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss()],
  build: mode === 'library' ? library : undefined,
}))
