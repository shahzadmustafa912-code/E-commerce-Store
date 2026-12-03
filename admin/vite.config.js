import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { readFileSync } from 'fs';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
// Load environment variables manually
const env = {};
try {
  const envFile = readFileSync(resolve(__dirname, '.env'), 'utf-8');
  envFile.split('\n').forEach(line => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
      env[match[1]] = match[2];
    }
  });
} catch (e) {
  console.warn('No .env file found or error reading it');
}

export default defineConfig({
  plugins: [react()],
  define: {
    'process.env': {
      VITE_API_BASE_URL: JSON.stringify(env.VITE_API_BASE_URL || 'http://localhost:5000/api')
    },
    'import.meta.env': {
      VITE_API_BASE_URL: JSON.stringify(env.VITE_API_BASE_URL || 'http://localhost:5000/api')
    }
  },
  server: {
    port: 3000,
    open: true,
    proxy: {
      '^/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }
});
