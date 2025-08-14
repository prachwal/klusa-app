import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
    root: './src',
    plugins: [react()],
    test: {
        root: resolve(__dirname, '.'),
        environment: 'jsdom',
        globals: true,
        setupFiles: ['./src/setupTests.ts'],
        coverage: {
            reporter: ['text', 'json', 'html'],
        },
    },
});
