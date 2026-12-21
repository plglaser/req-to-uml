import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';
export const config = (createRequestHandler, directory, port) =>
  defineConfig({
    publicDir: false,
    esbuild: { jsx: 'automatic' },
    build: {
      rollupOptions: {
        onwarn(warning, warn) {
          if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('use client')) return;
          warn(warning);
        },
      },
    },

    plugins: [
      tailwindcss(),
      {
        name: 'workbench-api',
        configureServer(server) {
          const handle = createRequestHandler();
          server.middlewares.use((request, response, next) => {
            if (request.url?.startsWith('/api/')) return handle(request, response);
            next();
          });
        },
      },
    ],
    server: {
      host: '127.0.0.1',
      port,
      strictPort: true,
      fs: {
        allow: [
          resolve(directory, 'src'),
          resolve(directory, 'index.html'),
          resolve(directory, '../ui-shared'),
          resolve(directory, '../node_modules'),
        ],
      },
    },
  });
