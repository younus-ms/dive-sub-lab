/* ============================================================
   فحص آلي: يشغّل الاختبار الذاتي داخل المتصفح، ويأخذ لقطات شاشة
   التشغيل:
     node tools/check.mjs            فحص كل المحطات باللغتين
     node tools/check.mjs shots      لقطات شاشة لمجموعة محطات
   ============================================================ */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const root = dirname(new URL(import.meta.url).pathname).replace(/\/tools$/, '');
const app = 'file://' + join(root, 'dist', 'Dive-Sub-Lab.html');
const CHROME = process.env.CHROME || 'google-chrome';
const profile = '/tmp/chrome-divelab';
mkdirSync(join(root, 'reports'), { recursive: true });
mkdirSync(join(root, 'shots'), { recursive: true });

function chrome(args, budget = 3000) {
  return execFileSync(CHROME, [
    '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
    '--disable-dev-shm-usage', '--user-data-dir=' + profile,
    '--virtual-time-budget=' + budget, ...args
  ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 64 * 1024 * 1024 });
}

function selftest() {
  const dom = chrome(['--dump-dom', app + '?selftest=1'], 30000);
  const m = /<pre id="selftest"[^>]*>([\s\S]*?)<\/pre>/.exec(dom);
  if (!m) { console.error('لم أجد نتيجة الاختبار الذاتي في الصفحة'); process.exit(2); }
  const json = m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  const res = JSON.parse(json);
  writeFileSync(join(root, 'reports', 'selftest.json'), JSON.stringify(res, null, 2));
  console.log('محطات مسجّلة: ' + res.stations + ' · أخطاء console: ' + (res.console_errors || []).length);
  for (const lg of ['ar', 'en']) {
    const s = res.langs[lg];
    console.log(`[${lg}] فُحصت ${s.checked} · فارغة ${s.blank} · شرائح ناقصة ${s.emptyTiles} · قيم غير صالحة ${s.nan} · أخطاء ${s.errors} · تسريب لغة ${s.langLeak}`);
  }
  if (res.problems.length) {
    console.log('مشاكل (' + res.problems.length + '):');
    res.problems.slice(0, 60).forEach(p => console.log('  - ' + p));
    process.exitCode = 1;
  } else console.log('لا مشاكل.');
}

const SHOTS = [
  ['index-ar', ''],
  ['index-en', '?lang=en'],
  ['s04-ar', '#s4'],
  ['s18-ar', '#s18'],
  ['s30-ar', '#s30'],
  ['s44-en', '?lang=en#s44'],
  ['s54-ar', '#s54'],
  ['s63-ar', '#s63'],
  ['s66-en', '?lang=en#s66'],
  ['s72-ar', '#s72'],
  ['s75-ar', '#s75'],
  ['s83-en', '?lang=en#s83'],
  ['s96-ar', '#s96'],
  ['s100-ar', '#s100']
];

function shots() {
  for (const [name, suffix] of SHOTS) {
    const out = join(root, 'shots', name + '.png');
    chrome(['--window-size=1280,1000', '--screenshot=' + out, app + suffix], 4000);
    console.log('لقطة: ' + out);
  }
}

if (process.argv[2] === 'shots') shots(); else selftest();
