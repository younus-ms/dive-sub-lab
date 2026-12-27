/* ============================================================
   توليد المستندات من بيانات المحطات نفسها
   README.md و SOURCES.md و docs/stations.md
   التشغيل: node tools/docs.mjs
   ============================================================ */
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const root = dirname(new URL(import.meta.url).pathname).replace(/\/tools$/, '');

// بيئة وهمية صغيرة حتى تعمل ملفات المحطات خارج المتصفح
const stub = `
var localStorage={getItem(){return null},setItem(){}};
var location={search:'',hash:''};
var document={documentElement:{},createElement(){return {style:{},classList:{toggle(){}}}},getElementById(){return null},body:{appendChild(){},removeChild(){}}};
var window={addEventListener(){}};
`;
const core = readFileSync(join(root, 'src/core.js'), 'utf8');
const lib = readFileSync(join(root, 'src/lib.js'), 'utf8');
const files = readdirSync(join(root, 'src/stations')).filter(f => /^station-\d{3}-.*\.js$/.test(f)).sort();
const stationsSrc = files.map(f => readFileSync(join(root, 'src/stations', f), 'utf8')).join('\n');

const mod = await import('node:module');
const sandbox = { module: {}, exports: {} };
const fn = new Function('LAB', 'L', 'module', 'exports', stub + '\n' + core + '\n' + lib + '\n' + stationsSrc + '\nreturn LAB;');
const LAB = fn(null, null, sandbox.module, sandbox.exports);

const S = LAB.stations;
const G = LAB.GROUPS;

/* ---------- README ---------- */
const groups = Object.keys(G).map(k => {
  const items = S.filter(s => s.g === k);
  const rows = items.map(s => `| ${s.n} | ${s.t[1]} | ${s.t[0]} |`).join('\n');
  return `### ${G[k].en} · ${G[k].ar}\n\n| # | Station | المحطة |\n|---|---|---|\n${rows}`;
}).join('\n\n');

const readme = `# Diving & Submarine Lab — مختبر الغطس والغواصات

**100 interactive stations on the physics of diving and submarines.** One offline HTML file, Arabic by default with an English toggle, every number computed from its equation at render time.

**١٠٠ محطة تفاعلية في فيزياء الغطس والغواصات.** ملف واحد يعمل بدون إنترنت، عربي افتراضياً مع تبديل إنجليزي، وكل رقم على الشاشة محسوب من معادلته لحظة العرض.

![home](screenshot-home.png)

## Open it · التشغيل

Double-click \`Dive-Sub-Lab.html\`. No server, no internet, no install.

افتح \`Dive-Sub-Lab.html\` بالنقر المزدوج. لا سيرفر، لا إنترنت، لا تثبيت.

- Arabic is the default. The language button switches to English and the choice is saved on the device.
- \`?lang=en\` or \`?lang=ar\` overrides the saved choice for one link.
- Every station has a direct link: \`Dive-Sub-Lab.html#s37\`.
- Arrow keys move between stations; the search box and the group chips filter the index.

- العربية هي الافتراضية، وزر اللغة يحفظ اختيارك على الجهاز.
- \`?lang=en\` أو \`?lang=ar\` يتجاوز المحفوظ لرابط واحد.
- كل محطة لها رابط مباشر: \`Dive-Sub-Lab.html#s37\`.
- الأسهم تتنقل بين المحطات، ومربع البحث وشرائح المجموعات يفلترون الفهرس.

## What each station has · ماذا تحتوي كل محطة

Controls that change the numbers, a drawing built from the same numbers, the idea, a **plain explanation**, the equation written out, a line saying what is simplified, the takeaway, and the source. Nothing is a picture of a result: the curves are computed from the equations when the page renders.

The plain explanation («شرح مبسط» / "Plain explanation") sits right under the idea and is collapsed by default, so the drawing stays the focus. Open it and you get three to four paragraphs for someone outside the field: every technical term explained where it first appears, one everyday analogy specific to that station, a paragraph tracing where the numbers on screen come from through that station's own equation, and a closing line on why it matters outside the classroom. The English version is a full explanation of the same content, not a summary.

مقابض تغيّر الأرقام، ورسم مبني من نفس الأرقام، والفكرة، ثم **شرح مبسط**، والمعادلة مكتوبة، وسطر يوضح ما تم تبسيطه، والخلاصة، والمصدر. لا شيء هنا صورة جاهزة: المنحنيات تُحسب من المعادلات وقت العرض.

قسم الشرح المبسط يقع تحت الفكرة مباشرة، ومطوي افتراضياً حتى يبقى الرسم هو محور الصفحة. افتحه لتجد ثلاثة أو أربعة فقرات مكتوبة لشخص من خارج المجال: كل مصطلح فني مشروح في أول ظهور له، وتشبيه يومي واحد خاص بالمحطة، وفقرة تتبّع من أين جاءت الأرقام على الشاشة عبر معادلة المحطة نفسها، وسطر أخير عن أهمية الفكرة خارج الفصل. النسخة الإنجليزية شرح كامل لنفس المحتوى، لا ملخص.

## Stations · المحطات

${groups}

## Sources · المصادر

Per-station references and the exact simplification of each model are in [SOURCES.md](SOURCES.md). Main references used across the lab: OpenStax College Physics; US Navy Diving Manual Vol.1; NOAA Diving Manual 4th ed.; Buhlmann *Tauchmedizin*; PADI manuals and the Recreational Dive Planner; Mackenzie (1981) for sound speed; Thorp (1967) and Urick (1983) for acoustics; Burcher & Rydill (1995) and Ross (2006) for submarine structures; Cole (1948) and Keil (1961) for underwater explosions.

مراجع كل محطة وما تم تبسيطه بالتفصيل في [SOURCES.md](SOURCES.md). أهم المراجع العامة: OpenStax College Physics؛ دليل البحرية الأمريكية للغطس؛ دليل NOAA؛ بوهمان في الطب الغوصي؛ أدلة PADI؛ ماكنزي (1981) لسرعة الصوت؛ ثورب (1967) وأوريك (1983) للصوتيات؛ بيرشر وريديل (1995) لهندسة الغواصات؛ كول (1948) وكيل (1961) للانفجارات تحت الماء.

## Source code · الكود المصدري

The app is built from a real source tree, not a bundled blob:

- \`src/core.js\` — engine: language, routing, index, station page, self-test
- \`src/lib.js\` — drawing library: plots, axes, bidi-safe text, shapes
- \`src/stations/station-NNN-*.js\` — one file per station, Arabic comments
- \`src/styles.css\`, \`src/template.html\`, \`build.mjs\`
- \`tools/check.mjs\` — renders all 100 stations in both languages in headless Chrome and fails on a blank canvas, a missing tile, a bad number, a missing or short plain explanation, or text leaking between languages
- \`tools/docs.mjs\` — regenerates this README, SOURCES.md and docs/stations.md from the station data

\`node build.mjs\` produces \`dist/Dive-Sub-Lab.html\`. See [docs/CODE-GUIDE.en.md](docs/CODE-GUIDE.en.md) and [docs/CODE-GUIDE.ar.md](docs/CODE-GUIDE.ar.md).

## Checks that were run · الفحوص التي أُجريت

- All 100 stations rendered in Arabic and English in headless Chrome: no console errors, no blank canvas, no empty tile, no non-finite number, no Arabic text in the English side and no Latin-only text on the Arabic side.
- The plain explanation checked on all 100 stations in both languages: present, at least three paragraphs, at least 150 Arabic words and 180 English words, closed on load, and opening on click.
- Screenshots of the index and of stations across every group, inspected by eye for bidi problems (numbers and Latin formulas inside Arabic labels) and for text leaking between languages.

- كل المئة محطة رُسمت بالعربية والإنجليزية في متصفح بلا واجهة: لا أخطاء، لا لوحة فارغة، لا شريحة ناقصة، لا رقم غير صالح، ولا نص عربي في الجانب الإنجليزي ولا نص بلا حرف عربي في الجانب العربي.
- قسم الشرح المبسط فُحص في كل المئة محطة باللغتين: موجود، ثلاث فقرات على الأقل، 150 كلمة عربية على الأقل و180 كلمة إنجليزية على الأقل، مطوي عند التحميل ويفتح بالنقر.
- لقطات شاشة للفهرس ولمحطات من كل مجموعة، فُحصت بالعين لالتقاط مشاكل الاتجاه وتسريب اللغة.
`;

writeFileSync(join(root, 'README.md'), readme, 'utf8');

/* ---------- SOURCES ---------- */
const rows = S.map(s =>
  `## ${s.n}. ${s.t[1]} · ${s.t[0]}\n\n**Equation:** \`${s.eq}\`\n\n**Reference:** ${s.src}\n\n**Simplified:** ${s.simp[1]}\n\n**مبسَّط:** ${s.simp[0]}\n`
).join('\n');

const sources = `# SOURCES — per-station reference and simplification

Every station names where its physics comes from and exactly what was reduced. Where a model is a teaching simplification rather than a published formula, the station and this file both say so. Numbers on screen are computed from the equation at render time; no value is stored.

# SOURCES — مرجع كل محطة وما تم تبسيطه

كل محطة تذكر مصدر فيزيائها وما تم تبسيطه بالضبط. وحيث يكون النموذج تبسيطاً تعليمياً لا معادلة منشورة، تذكر المحطة وهذا الملف ذلك صراحة. الأرقام على الشاشة تُحسب من المعادلة وقت العرض ولا تُخزَّن.

${rows}
`;
writeFileSync(join(root, 'SOURCES.md'), sources, 'utf8');

/* ---------- docs/stations.md ---------- */
const list = S.map(s => `${s.n}. **${s.t[1]}** · ${s.t[0]} — \`${s.eq}\``).join('\n');
writeFileSync(join(root, 'docs/stations.md'), `# Stations · المحطات\n\n${list}\n`, 'utf8');

console.log(`تم توليد README.md و SOURCES.md و docs/stations.md — ${S.length} محطة`);
