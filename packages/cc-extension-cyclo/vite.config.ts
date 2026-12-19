import { defineConfig } from 'vite';
import { builtinModules } from 'node:module';
import { join } from 'node:path';
import { contributionModules } from '@cyclonium/cc-extension-utils/vite-plugins/contribution-modules';

export default defineConfig({
  build: {
    outDir: './dist',
    emptyOutDir: true,
    minify: false,
    sourcemap: true,
    lib: {
      entry: {
        main: './src/main.ts',
        hooks: './src/hooks.ts',
      },
      formats: ['cjs'],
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
  plugins: [
    contributionModules({
      sourceRoot: join(import.meta.dirname, 'src'),
    }),
  ],
});
