import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    host: '0.0.0.0', // Permette l'accesso da altri dispositivi sulla rete
    port: 3000
  }
})