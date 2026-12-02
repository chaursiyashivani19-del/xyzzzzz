import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'three-core': ['three', '@react-three/fiber', '@react-three/drei'],
          'motion-core': ['framer-motion', 'gsap', 'lenis'],
          'router-core': ['react-router-dom', 'lucide-react'],
        },
      },
    },
    chunkSizeWarningLimit: 900,
  },
});
