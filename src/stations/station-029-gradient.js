/* محطة 29 — الفرق الذي يسمح به النسيج
   الفرق = ضغط النسيج − الضغط المحيط، والحد المسموح 0.99 بار */
LAB.add({
  g: 'deco', id: 'gradient',
  t: ['الفرق المسموح', 'The gradient you can carry'],
  idea: ['الخطر ليس الضغط الكلي بل الفرق بين النسيج والمحيط. عند السطح يُسمح بنحو ٠.٩٩ بار؛ ما فوقه فقاعات.',
         'The danger is not total pressure but the gap between tissue and ambient. At the surface about 0.99 bar is allowed; above that, bubbles.'],
  plain: {
    "ar": [
      "المشكلة مش الضغط الكلي في نسيجك، لكن الفرق بين ضغط النسيج وضغط الماء حواليه. الفرق ده هو اللي بيحدد إذا كان النيتروجين هيفضل مذاب في الدم ولا هيبقى فقاعات. النموذج هنا بيفترض حد مسموح ثابت 0.99 بار، وده افتراض تعليمي.",
      "زي كوباية شاي سخنة في أوضة باردة: مش درجة الشاي لوحدها هي اللي بتكسّر الكوباية، لكن الفرق بين جوه وبرة. لو الفرق كبير، الكوباية تتشقق. النسيج كده: الفرق هو اللي بيقرر، مش الرقم المطلق.",
      "على 30 متر بعد 30 دقيقة: ضغط النسيج 2.03 بار، وضغط الماء 4.03 بار، فالفرق −2.00 بار، يعني النسيج أقل من المحيط وده الوضع الآمن. لو صعدت للسطح فجأة، ضغط الماء يبقى 1.013، والفرق يبقى 2.03 − 1.013 = 1.02 بار، وده فوق الحد المسموح 0.99. الشاشة بتعرض نسبة الحد المستهلكة: 0% وانت في القاع، وبتقرب من 100% مع الصعود.",
      "القاعدة العملية اللي بتطلع من الرقم ده: الصعود التدريجي بيخلي الفرق يزيد شوية شوية، والنسيج بيفضل يفرّغ النيتروجين في الوقت. الصعود السريع بيفتح الفرق كله مرة واحدة، والفقاعات بتتكون في اللحظة دي، مش بعدها."
    ],
    "en": [
      "The problem is not the total pressure in your tissue but the gap between tissue pressure and the water around it. That gap decides whether nitrogen stays dissolved or becomes bubbles. This model assumes a fixed allowance of 0.99 bar, which is a teaching simplification.",
      "Like a hot glass of tea in a cold room: it is not the tea's temperature that cracks the glass but the difference between inside and outside. A large gap and the glass splits. Tissue works the same way: the difference decides, not the absolute number.",
      "At 30 metres after 30 minutes: tissue pressure 2.03 bar against water pressure 4.03 bar, so the gap is −2.00 bar, meaning the tissue is below its surroundings and safe. Surface suddenly and the water pressure becomes 1.013, so the gap becomes 2.03 − 1.013 = 1.02 bar, above the 0.99 allowance. The screen shows how much of the allowance you have used: 0% on the bottom, approaching 100% as you rise.",
      "The working rule that comes out of this: a gradual ascent lets the gap grow a little at a time, and the tissue keeps unloading nitrogen as it goes. A fast ascent opens the whole gap at once, and that is the moment bubbles form, not later."
    ]
  },
  eq: 'G = P_tissue − p_amb   ·   allowed G ≈ 0.99 bar (model assumption)',
  simp: ['حد ثابت لكل الأنسجة؛ في الواقع يتغير الحد مع نصف الزمن (معاملات M). الرقم هنا للتوضيح لا للتخطيط.',
         'One fixed limit for all tissues; in reality the limit changes with half-time (M-values). This number is for illustration, not planning.'],
  take: ['الصعود التدريجي يقلل الفرق؛ الصعود السريع يفتح الفرق دفعة واحدة.',
         'A slow ascent keeps the gap small; a fast one opens it in one step.'],
  src: 'Workman, R.D. (1965), permissible supersaturation; Buhlmann, Tauchmedizin',
  ctrl: [['d', 'العمق', 'Depth', 10, 45, 1, 30, 'm'], ['ht', 'نصف الزمن', 'Half-time', 5, 120, 1, 27, 'min'],
         ['t', 'زمن الغوصة', 'Dive time', 5, 90, 1, 30, 'min']],
  calc(v) {
    const H = LAB.HAL, P0 = H.palv(0, 0.79), Pa = H.palv(v.d, 0.79);
    const P = H.load(P0, Pa, v.ht, v.t), G = P - H.pAt(v.d);
    return {
      tiles: [['نسبة الحد', 'Of the limit', Math.max(0, 100 * G / H.G_MAX), '%', 0],
              ['الفرق الآن', 'Gradient now', G, 'bar', 2],
              ['الحد المسموح', 'Allowed', H.G_MAX, 'bar', 2]],
      plot: {
        xr: [0, 90], yr: [-0.2, 1.4], xl: ['الزمن', 'Time'], xu: 'min', yl: ['الفرق', 'Gradient'], yu: 'bar',
        hlines: [{ y: H.G_MAX, color: '#f87171', label: ['الحد', 'limit'], val: H.G_MAX }],
        curves: [{ pts: LAB.series(0, 90, 90, t => H.load(P0, Pa, v.ht, t) - H.pAt(v.d)), color: '#38e0c8' }],
        marks: [{ x: v.t, y: G, label: ['الآن', 'now'], val: G.toFixed(2) + ' bar' }]
      }
    };
  }
});
