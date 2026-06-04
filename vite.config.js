import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: process.env.NODE_ENV === 'production' ? '/News-portal-performance-audit/' : '/',
  plugins: [react()],
  build: {
    target: 'esnext',
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'router': ['react-router-dom'],
        }
      }
    },
    sourcemap: false,
    cssCodeSplit: true,
    reportCompressedSize: false,
  },
  server: {
    port: 3000,
    strictPort: false,
  }
})
