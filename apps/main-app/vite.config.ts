import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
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
