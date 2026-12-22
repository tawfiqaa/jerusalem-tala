import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'cache-public-images',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url && req.url.startsWith('/images/')) {
            res.setHeader('Cache-Control', 'public, max-age=86400');
          }
          next();
        });
      },
    },
  ],
  server: {
    host: true,
    port: 5173,
  },
});
