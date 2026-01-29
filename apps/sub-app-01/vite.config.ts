// apps/sub-app-01/vite.config.ts (main-app 同理)
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001, // 子应用设为 3001，基座默认 5173
    cors: true
  },
  css: {
    preprocessorOptions: {
      less: {
        // 指向你在 packages/theme 下创建的那个 .less 文件
        additionalData: `@import "@my-project/theme/variables.less";`,
        javascriptEnabled: true,
      },
    },
  },
})