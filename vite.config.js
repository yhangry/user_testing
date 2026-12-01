import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readdirSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, 'prototypes');

// Every folder in prototypes/ with an index.html becomes its own page. Folders starting with _ are skipped.
const input = { index: resolve(root, 'index.html') };
for (const name of readdirSync(root)) {
    const html = resolve(root, name, 'index.html');
    if (!name.startsWith('_') && existsSync(html)) input[name] = html;
}

export default defineConfig({
    root,
    plugins: [react()],
    resolve: { alias: { '@shared': resolve(import.meta.dirname, 'shared') } },
    build: { outDir: resolve(import.meta.dirname, 'dist'), emptyOutDir: true, rollupOptions: { input } },
});
