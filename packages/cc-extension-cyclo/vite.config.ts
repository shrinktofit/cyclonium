import { defineConfig } from 'vite';
import { builtinModules } from 'node:module';

export default defineConfig({
  build: {
    outDir: './dist',
    emptyOutDir: true,
    minify: false,
    sourcemap: true,
    lib: {
      entry: {
        'main': './src/main.ts',
        'hooks': './src/hooks.ts',
        'contributions/asset-db/register': './src/contributions/asset-db/register.ts',
        'contributions/scene/contribution': './src/contributions/scene/contribution.ts',
      },
      formats: ['es'],
    },
    rollupOptions: {
      external: [
        ...builtinModules,
        /^node:.*/,
        'cc',
        /^@volixworks\/editor-sdk\//,
        'fs-extra',
        'winston',
        'yaml',
      ],
    },
  },
});
