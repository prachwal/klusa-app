import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
const dirname = typeof __dirname !== 'undefined' ? __dirname : path.dirname(fileURLToPath(import.meta.url));

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
    root: './src',
    plugins: [react()],
    test: {
        root: resolve(__dirname, '.'),
        environment: 'jsdom',
        globals: true,
        setupFiles: ['./src/setupTests.ts'],
        coverage: {
            reporter: [
                ['text'],
                ['json', { outDir: 'public/coverage' }],
                ['html', { outDir: 'public/coverage' }]
            ],
            // Pokrycie testami: ignoruj pliki index.ts, style, dokumentację
            exclude: [
                '**/index.ts',
                '**/*.css',
                '**/*.md',
                '**/vite-env.d.ts',
                '**/setupTests.ts',
                '**/stories/**',
            ],
        },
        projects: [{
            extends: true,
            plugins: [
                // The plugin will run tests for the stories defined in your Storybook config
                // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
                storybookTest({
                    configDir: path.join(dirname, '.storybook')
                })],
            test: {
                name: 'storybook',
                browser: {
                    enabled: true,
                    headless: true,
                    provider: 'playwright',
                    instances: [{
                        browser: 'chromium'
                    }]
                },
                setupFiles: ['.storybook/vitest.setup.ts']
            }
        }]
    }
});