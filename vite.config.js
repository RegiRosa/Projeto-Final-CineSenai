import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://api-agata-dotnet-hcf5accrbxd2eye0.chilecentral-01.azurewebsites.net/swagger/index.html', // mock-server; na integração, troque pela URL do back-end
        changeOrigin: true,
        secure: false
      }
    }
  }
})