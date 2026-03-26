import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import fs from 'node:fs';
import dts from 'vite-plugin-dts';

export default defineConfig(({ mode }) => {
  const isLib = mode === 'lib';

  return {
    plugins: [
      react(),
      // Generate a style.d.ts so consumers can `import '…/styles'` without TS errors
      isLib && {
        name: 'generate-style-dts',
        writeBundle() {
          fs.writeFileSync(
            path.resolve(__dirname, 'dist/style.d.ts'),
            '// CSS side-effect import declaration\ndeclare const styles: never;\nexport default styles;\n',
          );
        },
      },
      // Only generate .d.ts files when building the library
      isLib &&
        dts({
          include: ['src'],
          exclude: [
            'src/main.tsx',
            'src/App.tsx',
            'src/App.css',
            'src/demos/**',
          ],
          rollupTypes: true,
          insertTypesEntry: true,
          // CSS imports and Vite-specific APIs are not part of type output
          skipDiagnostics: true,
        }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    build: isLib
      ? {
          lib: {
            entry: path.resolve(__dirname, 'src/index.ts'),
            name: 'ScReactFluxLibdesignsystem',
            formats: ['es', 'cjs'],
            fileName: (format) =>
              format === 'es' ? 'index.js' : 'index.cjs',
          },
          rollupOptions: {
            // React must NOT be bundled – consumers provide it
            external: ['react', 'react-dom', 'react/jsx-runtime'],
            output: {
              globals: {
                react: 'React',
                'react-dom': 'ReactDOM',
                'react/jsx-runtime': 'React',
              },
              // Produce a predictable style.css name
              assetFileNames: 'style.css',
            },
          },
          // Keep public/ assets out of the library bundle
          copyPublicDir: false,
        }
      : {},
  };
});
