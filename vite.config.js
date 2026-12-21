import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiTarget = env.API_PROXY_TARGET || 'http://localhost:4100';
  return {
    plugins: [react()],
    server: { proxy: { '/api': apiTarget, '/uploads': apiTarget } },
  };
});
