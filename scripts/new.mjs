import { cpSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const name = process.argv[2];
if (!name || !/^[a-z0-9-]+$/.test(name)) {
    console.error('Usage: pnpm new <name>   (lowercase letters, numbers and dashes only)');
    process.exit(1);
}

const dest = resolve(import.meta.dirname, '..', 'prototypes', name);
if (existsSync(dest)) {
    console.error(`prototypes/${name} already exists`);
    process.exit(1);
}

cpSync(resolve(import.meta.dirname, '..', 'prototypes', '_template'), dest, { recursive: true });
console.log(`Created prototypes/${name}\nLocal:  http://localhost:5173/${name}/\nLive:   https://<vercel-domain>/${name}/ after you push`);
