import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const roots = [
  path.resolve(here, '../src/assets'),
  path.resolve(here, '../public'),
];

function collectSvgFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return collectSvgFiles(fullPath);
    return entry.name.endsWith('.svg') ? [fullPath] : [];
  });
}

const svgFiles = roots.flatMap(collectSvgFiles);

for (const file of svgFiles) {
  const content = fs.readFileSync(file, 'utf8');
  const root = content.match(/^<svg\b([^>]*)>/);
  assert.ok(root, `${file} must start with an <svg> root element on its first line.`);

  const viewBox = root[1].match(/viewBox="0 0 (\d+) (\d+)"/);
  assert.ok(viewBox, `${file} must declare a numeric viewBox.`);

  const width = root[1].match(/\bwidth="(\d+)"/);
  const height = root[1].match(/\bheight="(\d+)"/);
  assert.ok(width, `${file} must declare an intrinsic width.`);
  assert.ok(height, `${file} must declare an intrinsic height.`);
  assert.equal(width[1], viewBox[1], `${file} width must match its viewBox width.`);
  assert.equal(height[1], viewBox[2], `${file} height must match its viewBox height.`);
}

console.log(`Verified intrinsic dimensions on ${svgFiles.length} SVG files.`);
