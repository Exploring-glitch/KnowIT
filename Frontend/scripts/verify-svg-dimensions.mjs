import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(here, '../src');
const publicDir = path.resolve(here, '../public');

const failures = new Set();
const skips = [];

function fail(message) {
  failures.add(message);
}

function relative(file) {
  return path.relative(path.resolve(here, '..'), file).split(path.sep).join('/');
}

function collect(dir, extensions) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return collect(full, extensions);
    return extensions.includes(path.extname(entry.name)) ? [full] : [];
  });
}

function lineOf(content, index) {
  return content.slice(0, index).split('\n').length;
}

// --- 1. Every SVG must declare width/height that match its viewBox ----------
const svgSizes = new Map();

for (const file of [...collect(srcDir, ['.svg']), ...collect(publicDir, ['.svg'])]) {
  const content = fs.readFileSync(file, 'utf8');
  const root = content.match(/^<svg\b([^>]*)>/m);
  if (!root) {
    fail(`${relative(file)}: must start with a single-line <svg> root element.`);
    continue;
  }

  const viewBox = root[1].match(/viewBox="0 0 (\d+) (\d+)"/);
  const width = root[1].match(/\bwidth="(\d+)"/);
  const height = root[1].match(/\bheight="(\d+)"/);

  if (!viewBox) fail(`${relative(file)}: must declare a numeric viewBox.`);
  if (!width) fail(`${relative(file)}: must declare an intrinsic width.`);
  if (!height) fail(`${relative(file)}: must declare an intrinsic height.`);
  if (!viewBox || !width || !height) continue;

  if (width[1] !== viewBox[1]) fail(`${relative(file)}: width ${width[1]} does not match viewBox width ${viewBox[1]}.`);
  if (height[1] !== viewBox[2]) fail(`${relative(file)}: height ${height[1]} does not match viewBox height ${viewBox[2]}.`);

  svgSizes.set(path.resolve(file), { width: Number(viewBox[1]), height: Number(viewBox[2]) });
}

// --- 2. Shared size constants, so data-driven images stay in step -----------
const sources = [...collect(srcDir, ['.jsx']), ...collect(srcDir, ['.js'])];

const constants = new Map();
for (const file of sources) {
  const content = fs.readFileSync(file, 'utf8');
  const re = /(?:export\s+)?const\s+(\w+)\s*=\s*\{\s*width:\s*(\d+)\s*,\s*height:\s*(\d+)\s*,?\s*\}/g;
  let match;
  while ((match = re.exec(content))) {
    constants.set(match[1], { file, width: Number(match[2]), height: Number(match[3]) });
  }
}

function resolveModule(fromFile, specifier) {
  const base = path.resolve(path.dirname(fromFile), specifier);
  for (const candidate of [base, `${base}.js`, `${base}.jsx`, path.join(base, 'index.js')]) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return path.resolve(candidate);
  }
  return null;
}

function scanImports(file) {
  const content = fs.readFileSync(file, 'utf8');
  const svgs = new Map();
  const modules = new Map();

  let match;
  const svgRe = /import\s+(\w+)\s+from\s+'([^']+\.svg)'/g;
  while ((match = svgRe.exec(content))) {
    const asset = path.resolve(path.dirname(file), match[2]);
    svgs.set(match[1], asset);
  }

  const namedRe = /import\s*\{([^}]+)\}\s*from\s*'([^']+)'/g;
  while ((match = namedRe.exec(content))) {
    const resolved = resolveModule(file, match[2]);
    for (const part of match[1].split(',')) {
      const name = part.trim().split(/\s+as\s+/).pop().trim();
      if (name) modules.set(name, resolved);
    }
  }

  return { svgs, modules };
}

function readConstant(name, file, modules) {
  const constant = constants.get(name);
  if (!constant) return null;
  const expectedFile = modules.get(name) ?? path.resolve(file);
  if (path.resolve(constant.file) !== path.resolve(expectedFile)) {
    fail(`${relative(file)}: ${name} is used but declared in ${relative(constant.file)}.`);
    return null;
  }
  return constant;
}

// --- 3. Every rendered illustration must reserve the artwork's own size -----
const images = sources.filter((file) => {
  const content = fs.readFileSync(file, 'utf8');
  return content.includes('component="img"');
});

let checked = 0;

for (const file of images) {
  const content = fs.readFileSync(file, 'utf8');
  const { svgs, modules } = scanImports(file);
  const tagRe = /component="img"/g;

  let tag;
  while ((tag = tagRe.exec(content))) {
    const start = tag.index;
    const end = content.indexOf('/>', start);
    const block = content.slice(start, end === -1 ? content.length : end);
    const where = `${relative(file)}:${lineOf(content, start)}`;

    const src = block.match(/\bsrc=\{([\w.]+)\}/);
    if (!src) {
      skips.push(`${where} (src expression is not a simple identifier)`);
      continue;
    }

    const declared = {};
    for (const side of ['width', 'height']) {
      const literal = block.match(new RegExp(`\\b${side}=\\{(\\d+)\\}`));
      const member = block.match(new RegExp(`\\b${side}=\\{\\s*(\\w+)\\.${side}\\s*\\}`));
      if (literal) declared[side] = Number(literal[1]);
      else if (member) declared[side] = member[1];
    }

    const artwork = svgs.get(src[1]);
    let expected = null;

    if (artwork) {
      expected = svgSizes.get(artwork) ?? null;
      if (!expected) {
        fail(`${where}: ${src[1]} does not resolve to a known SVG.`);
        continue;
      }
    } else {
      // Data-driven image (e.g. article.image): the size must come from a constant.
      const constantNames = [declared.width, declared.height].filter((value) => typeof value === 'string');
      if (constantNames.length === 0) {
        skips.push(`${where} (src ${src[1]} is data-driven; add a shared size constant to check it)`);
        continue;
      }

      expected = readConstant(constantNames[0], file, modules);
      if (!expected) {
        skips.push(`${where} (no size constant named ${constantNames[0]})`);
        continue;
      }

      for (const other of constantNames.slice(1)) {
        if (other === constantNames[0]) continue;
        const alt = readConstant(other, file, modules);
        if (!alt || alt.width !== expected.width || alt.height !== expected.height) {
          fail(`${where}: ${constantNames[0]} and ${other} disagree on the illustration size.`);
        }
      }

      // Every artwork that can flow into this slot has to match the constant.
      const pool = scanImports(expected.file).svgs;
      for (const [name, asset] of pool) {
        const size = svgSizes.get(asset);
        if (!size) continue;
        if (size.width !== expected.width || size.height !== expected.height) {
          fail(
            `${relative(expected.file)}: ${name} is ${size.width}x${size.height} but ${constantNames[0]} says ${expected.width}x${expected.height}.`,
          );
        }
      }
    }

    for (const side of ['width', 'height']) {
      const value = typeof declared[side] === 'string' ? constants.get(declared[side])?.[side] : declared[side];
      if (value === undefined) {
        fail(`${where}: <img> needs a numeric ${side} so the browser can reserve space.`);
      } else if (value !== expected[side]) {
        fail(`${where}: ${side} ${value} does not match the artwork (${expected.width}x${expected.height}).`);
      }
    }

    checked += 1;
  }
}

// --- Report -----------------------------------------------------------------
for (const skip of skips) console.log(`Skipped ${skip}.`);

if (failures.size > 0) {
  console.error(`\n${failures.size} illustration problem(s) found:\n`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}

assert.ok(svgSizes.size > 0, 'No SVG files were checked.');
console.log(
  `Verified ${svgSizes.size} SVG files and ${checked} <img> element(s) against their artwork.`,
);
