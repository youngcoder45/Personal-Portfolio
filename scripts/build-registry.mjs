import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const catalog = JSON.parse(await readFile('registry.json', 'utf8'));
const check = process.argv.includes('--check');
const schema = 'https://ui.shadcn.com/schema/registry-item.json';
const outputs = new Map([['registry', catalog]]);
assert.equal(catalog.$schema, 'https://ui.shadcn.com/schema/registry.json');
assert.ok(catalog.name && new URL(catalog.homepage) && catalog.items.length);

for (const item of catalog.items) {
  assert.match(item.name, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.ok(!outputs.has(item.name), `Duplicate registry name: ${item.name}`);
  assert.ok(item.title && item.description && item.files.length && item.type === 'registry:component');
  const files = await Promise.all(item.files.map(async (file) => {
    assert.equal(file.path, `registry/youngcoder45/${item.name}/${item.name}.tsx`);
    assert.equal(file.type, item.type);
    const content = await readFile(file.path, 'utf8');
    assert.ok(content.trim(), `Empty registry source: ${file.path}`);
    return { ...file, content };
  }));
  outputs.set(item.name, { $schema: schema, ...item, files });
}

if (!check) await mkdir('public/r', { recursive: true });
for (const [name, value] of outputs) {
  const path = `public/r/${name}.json`;
  const content = JSON.stringify(value, null, 2) + '\n';
  if (check) assert.equal(await readFile(path, 'utf8'), content, `${path} is stale. Run npm run registry:build.`);
  else await writeFile(path, content);
}
console.log(`Registry ${check ? 'verified' : 'built'}: ${catalog.items.length} components`);
