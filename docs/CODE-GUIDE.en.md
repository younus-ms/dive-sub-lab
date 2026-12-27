# Code guide — Diving & Submarine Lab

How the lab is built, how to add a station, and how to check that everything still works.

## Layout

```
dive-lab/
  build.mjs                 builds the single HTML file
  src/
    core.js                 engine: language, routing, index, station page, self-test
    lib.js                  drawing library: axes, curves, bidi-safe text, shapes
    styles.css              styling
    template.html           the shell the build fills in
    stations/
      station-001-...js     one file per station (100 files)
      ...
  tools/
    check.mjs               headless-browser check + screenshots
    docs.mjs                regenerates README, SOURCES and docs/stations.md from station data
  dist/
    Dive-Sub-Lab.html       the deliverable: one file, works offline
```

## Build and check

```bash
node build.mjs              # core + lib + 100 stations + CSS -> dist/Dive-Sub-Lab.html
node tools/check.mjs        # renders all 100 stations in both languages and checks them
node tools/check.mjs shots  # screenshots of a chosen set of pages
node tools/docs.mjs         # regenerates README, SOURCES and docs/stations.md from station data
```

The build refuses to produce a file unless there are exactly 100 station files.

## Station shape

Each station file calls `LAB.add({...})` once:

| Field | Meaning |
|---|---|
| `g` | group: `press`, `gas`, `deco`, `equip`, `free`, `sub`, `sonar`, `ops` |
| `id` | short text id |
| `t` | title `[Arabic, English]` |
| `idea` | the idea, one or two sentences in both languages |
| `plain` | plain-language explanation `{ ar: [paragraphs], en: [paragraphs] }`, rendered as a collapsed «شرح مبسط» / "Plain explanation" section right under the idea |
| `eq` | the equation as Latin text (shown in a `dir="ltr"` block) |
| `simp` | what the model simplifies, in both languages |
| `take` | the takeaway, in both languages |
| `src` | the published reference |
| `ctrl` | controls: `[key, Arabic, English, min, max, step, default, unit]` |
| `calc(v)` | computes everything from the control values |

`calc` returns:

- `tiles`: `[Arabic, English, value, unit, decimals]` rows
- `plot`: plot spec (optional)
- `draw(ctx, W, H, lang)`: free drawing (optional)

### Short example

```js
LAB.add({
  g: 'press', id: 'example',
  t: ['العنوان', 'Title'],
  idea: ['...', '...'],
  plain: { ar: ['...', '...', '...'], en: ['...', '...', '...'] },
  eq: 'p = ρ·g·h',
  simp: ['...', '...'],
  take: ['...', '...'],
  src: 'OpenStax College Physics, §11.4',
  ctrl: [['d', 'العمق', 'Depth', 0, 60, 1, 20, 'm']],
  calc(v) {
    const p = LAB.K.rho * LAB.K.g * v.d;
    return {
      tiles: [['الضغط', 'Pressure', p / 1e5, 'bar', 2]],
      plot: {
        xr: [0, 60], yr: [0, 6], xl: ['العمق', 'Depth'], xu: 'm',
        yl: ['الضغط', 'Pressure'], yu: 'bar',
        curves: [{ pts: LAB.series(0, 60, 60, d => LAB.K.rho * LAB.K.g * d / 1e5), color: '#38e0c8' }],
        marks: [{ x: v.d, y: p / 1e5, label: ['هنا', 'here'], val: (p / 1e5).toFixed(2) + ' bar' }]
      }
    };
  }
});
```

## Plot spec

| Key | Meaning |
|---|---|
| `xr`, `yr` | axis ranges `[min, max]`; expanded automatically if a curve or mark would leave the frame |
| `xl`, `yl` | axis names in both languages |
| `xu`, `yu` | units |
| `curves` | `[{pts:[[x,y],...], color, dash, w, name:[ar,en]}]` |
| `marks` | `[{x, y, label:[ar,en], val, color}]` |
| `hlines`, `vlines` | helper lines with a label |
| `legend` | curve key |

`LAB.series(a, b, n, f)` builds the points.

## Text and direction

This is the part that matters most here. A number or a Latin formula inside an Arabic sentence gets reordered if it is drawn as one string. So:

1. **Canvas:** use `L.mix(ctx, x, y, [pieces], {...})`. Each piece is either pure Arabic or pure Latin/number, and the helper lays them out in the right visual order. Never put a number inside an Arabic string in a single `fillText`.
2. **Page:** the document is `dir="rtl"` or `dir="ltr"` per language, and numeric values are wrapped in `<bdi dir="ltr">` so they cannot flip.
3. **Self-test:** asserts English strings contain no Arabic characters and every Arabic string contains Arabic characters.

## Self-test

`?selftest=1` renders every station in both languages into an off-screen canvas and checks:

- `calc` threw nothing
- every tile value is present and finite
- the canvas is not blank (counts pixels differing from the background)
- no language leak between the two sides

The result is written into `<pre id="selftest">` and read by `tools/check.mjs`.

## Adding a station

1. Add `src/stations/station-101-name.js` with the shape above (the number in the filename sets the order).
2. `node build.mjs`, then `node tools/check.mjs`.
3. `node tools/docs.mjs` to refresh the docs.

## Shared constants

`LAB.K` holds `g`, `p0`, `rho` (seawater 1025), `rhoF` (fresh 1000), `R`, `T`, `M_air`, `cw`.

`LAB.HAL` holds the single-tissue model used by the saturation stations: `palv`, `load`, `ceiling`, `ndl`, `canSurf`, `surfPress`. It is a declared simplification, and every station that uses it says so.
