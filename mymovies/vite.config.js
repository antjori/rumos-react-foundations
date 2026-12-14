import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 🆕 NOVO: o bloco server, até ao fim
  // Sessão 5: o React pede sempre /api/movies; o Vite reencaminha o pedido.
  server: {
    proxy: {
      // Na aula: o json-server (npm run api), em http://localhost:3000/movies
      '/api': {
        target: 'http://localhost:3000',
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
      // Com a API Spring Boot do módulo anterior (opcional): só muda o target, sem rewrite
      // '/api': { target: 'http://localhost:8081' },
    },
  },
})
