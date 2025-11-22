import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue(),
  ],
  server: {
    port: 5173,
  },
  base: './',
  build: {
    // 增加 chunk 大小警告限制
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      output: {
        // 手动分块以减少单个文件大小
        manualChunks: {
          'vue-vendor': ['vue'],
        }
      }
    }
  },
  // 优化依赖预构建
  optimizeDeps: {
    include: ['vue']
  }
})
