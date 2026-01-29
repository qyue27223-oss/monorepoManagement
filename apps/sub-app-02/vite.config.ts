import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3002, // 固定端口，方便基座寻找
    cors: true, // 必须开启，否则基座无法读取子应用资源
  },
  css: {
    preprocessorOptions: {
      less: {
        additionalData: `@import "@my-project/theme/variables.less";`,
        javascriptEnabled: true,
      },
    },
  },
})
