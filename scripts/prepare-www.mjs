import { cp, mkdir, rm, readdir } from 'node:fs/promises';

const SKIP = new Set([
  'node_modules', 'www', 'android', '.git', '.github', 'scripts',
  'package.json', 'package-lock.json', 'capacitor.config.json',
  '.gitignore', 'README-说明.md'
]);

await rm('www', { recursive: true, force: true });
await mkdir('www', { recursive: true });

let n = 0;
for (const e of await readdir('.', { withFileTypes: true })) {
  if (SKIP.has(e.name)) continue;
  await cp(e.name, 'www/' + e.name, { recursive: true });
  n++;
}
console.log('www 准备完成，复制了 ' + n + ' 个条目');
