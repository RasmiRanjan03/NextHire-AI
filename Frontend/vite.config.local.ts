// Custom Vite config to set the dev server port
// This file will be loaded by Vite automatically

/**
 * @type {import('vite').UserConfig}
 */
const config = {
  server: {
    port: 5173,
    strictPort: true,
    cors: {
      origin: 'http://localhost:3000',
      credentials: true,
    },
  },
};

export default config;
