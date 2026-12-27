/* ============================================================
   بناء الملف الواحد: يجمع المحرك والمكتبة و100 محطة في HTML واحد
   التشغيل: node build.mjs
   ============================================================ */
import { readFileSync, writeFileSync, readdirSync, statSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const root = dirname(new URL(import.meta.url).pathname);
const src = join(root, 'src');
const outDir = join(root, 'dist');
mkdirSync(outDir, { recursive: true });

const core = readFileSync(join(src, 'core.js'), 'utf8');
const lib = readFileSync(join(src, 'lib.js'), 'utf8');
const css = readFileSync(join(src, 'styles.css'), 'utf8');
const tpl = readFileSync(join(src, 'template.html'), 'utf8');

const files = readdirSync(join(src, 'stations'))
  .filter(f => /^station-\d{3}-.*\.js$/.test(f))
  .sort();

if (files.length !== 100) console.warn(`تنبيه: عدد المحطات ${files.length} (المطلوب 100)`);

const stations = files.map(f => {
  const body = readFileSync(join(src, 'stations', f), 'utf8');
  return `/* ==== ${f} ==== */\n${body}`;
}).join('\n');

const html = tpl
  .replace('/*__CSS__*/', () => css)
  .replace('/*__CORE__*/', () => core)
  .replace('/*__LIB__*/', () => lib)
  .replace('/*__STATIONS__*/', () => stations);

const out = join(outDir, 'Dive-Sub-Lab.html');
writeFileSync(out, html, 'utf8');
const kb = (statSync(out).size / 1024).toFixed(1);
console.log(`تم البناء: ${out} (${kb} ك.ب، ${files.length} محطة)`);
