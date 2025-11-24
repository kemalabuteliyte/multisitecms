import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    target: 'esnext',
    outDir: 'dist',
    lib: {
      entry: 'src/worker.ts',
      formats: ['es'],
      fileName: () => 'worker.js',
    },
    rollupOptions: {
      external: ['node:async_hooks'],
    },
  },
  ssr: {
    target: 'webworker',
    noExternal: true,
  },
  resolve: {
    conditions: ['workerd', 'worker', 'browser'],
  },
});
