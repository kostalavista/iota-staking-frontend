import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { ViteEjsPlugin } from 'vite-plugin-ejs';
import svgr from 'vite-plugin-svgr';
import tsconfigPaths from 'vite-tsconfig-paths';

import packageJson from './package.json';

// Create a build timestamp that will be consistent throughout the build
const BUILD_TIMESTAMP = new Date().getTime();

export default defineConfig(() => ({
  base: packageJson.homepage,
  define: {
    'import.meta.env.VITE_NAME': JSON.stringify(packageJson.name),
    'import.meta.env.VITE_VERSION': JSON.stringify(packageJson.version),
    'import.meta.env.VITE_HOMEPAGE': JSON.stringify(
      process.env.HOMEPAGE ?? packageJson.homepage,
    ),
    'import.meta.env.VITE_BUILD_TIMESTAMP': BUILD_TIMESTAMP,
    'import.meta.env.VITE_ENABLE_NETWORK_ACCESS': JSON.stringify(
      process.env.ENABLE_NETWORK_ACCESS === 'true',
    ),
  },
  plugins: [
    svgr(),
    tsconfigPaths(),
    react(),
    ViteEjsPlugin(viteConfig => ({
      // viteConfig is the current Vite resolved config
      env: viteConfig.env,
    })),
  ],
  build: {
    outDir: packageJson.buildFolderName,
    sourcemap: true,
  },
  server: {
    open: true,
  },
}));
