/* محطة 27 — تحميل النسيج بالنيتروجين (هالدين)
   P(t) = P_alv + (P0 − P_alv)·e^(−k·t) ، k = ln2 / نصف الزمن */
LAB.add({
  g: 'deco', id: 'haldane-loading',
  t: ['تحميل النسيج بالنيتروجين', 'Tissue loading (Haldane)'],
  idea: ['كل نسيج يمتص النيتروجين أُسّياً نحو ضغط الحويصلة، ولا يصل إليه أبداً. نصف الزمن يحدد السرعة.',
         'Every tissue takes up nitrogen exponentially toward alveolar pressure and never quite arrives. The half-time sets the speed.'],
  plain: {
    "ar": [
      "النسيج بيتشبع بالنيتروجين بالتدريج، مش بياخد الضغط كله مرة واحدة. السرعة بتعتمد على حاجة اسمها نصف الزمن: الوقت اللي النسيج بيوصل فيه لنص الفرق بين اللي جواه واللي حواليه. النسيج السريع نص زمنه دقايق، والبطيء ساعات.",
      "زي مية بتتسرب في قماش: لو حطيت طرف القماشة في مية، البلل بيمشي جواها بالتدريج، وأول حتة بتتبل بسرعة والطرف البعيد بياخد وقت طويل. النسيج كده بالظبط، ونصف الزمن هو سرعة انتشار البلل في القماشة دي.",
      "المعادلة: ضغط النسيج = ضغط الحويصلة + (الضغط الابتدائي − ضغط الحويصلة) × e مرفوعة لـ(− الزمن × ln2 ÷ نصف الزمن). على 30 متر: ضغط الحويصلة = (4.03 − 0.0627) × 0.79 = 3.13 بار، والنسيج بدأ من 0.75 بار. بعد 30 دقيقة بنصف زمن 27: الضغط = 3.13 − 2.38 × 0.463 = 2.03 بار، يعني 54% من المسافة للتوازن. والفرق عن الماء = 2.03 − 4.03 = −2.00 بار، يعني لسه في النطاق الآمن.",
      "الفهم ده هو أساس كل جدول تخفيف: الخطر مش إنك وصلت للتشبع، لأنك عمرك ما هتوصل له بالكامل. الخطر إن الفرق بين نسيجك والمحيط بقى أكبر من اللي النسيج بيستحمله، والفرق ده هو اللي بيتحكم فيه بالوقت والعمق."
    ],
    "en": [
      "Tissue takes up nitrogen gradually, not all at once. The speed is set by a number called the half-time: the time it takes the tissue to close half the gap between what is inside it and what surrounds it. Fast tissue has a half-time of minutes, slow tissue of hours.",
      "Like water soaking into cloth: put the corner of a cloth in water and the wet line creeps along, the near part quickly and the far corner slowly. Tissue behaves the same way, and the half-time is how fast the wet line travels in that cloth.",
      "The equation: tissue pressure = alveolar pressure + (starting pressure − alveolar pressure) × e to the power of (−time × ln2 ÷ half-time). At 30 metres: alveolar pressure = (4.03 − 0.0627) × 0.79 = 3.13 bar, and the tissue started at 0.75 bar. After 30 minutes with a 27 minute half-time: pressure = 3.13 − 2.38 × 0.463 = 2.03 bar, which is 54% of the way to equilibrium. The gap to the water is 2.03 − 4.03 = −2.00 bar, still inside the safe side.",
      "This is the base of every decompression table: the danger is not reaching saturation, which you never quite do. The danger is the gap between tissue and surroundings growing past what the tissue can carry, and that gap is what time and depth control."
    ]
  },
  eq: 'P(t) = P_alv + (P₀ − P_alv)·e^(−t·ln2 / t½)   ·   P_alv = (p_abs − 0.0627)·0.79',
  simp: ['نسيج واحد فقط، وضغط الحويصلة ثابت، ولا يستهلك الجسم النيتروجين. الجداول الحقيقية تستخدم ١٦ نسيجاً.',
         'One tissue only, alveolar pressure fixed, and the body does not consume nitrogen. Real tables use 16 compartments.'],
  take: ['لا يوجد نسيج «مشبع» تماماً؛ الخطر يبدأ عندما يتجاوز فرق الضغط ما يحتمله النسيج.',
         'No tissue is ever fully saturated; risk starts when the pressure gap exceeds what the tissue tolerates.'],
  src: 'Haldane, J.S. (1908), J. Hyg. 8:342; Buhlmann, Tauchmedizin (ZH-L16)',
  ctrl: [['d', 'العمق', 'Depth', 10, 45, 1, 30, 'm'],
         ['ht', 'نصف الزمن', 'Half-time', 5, 120, 1, 27, 'min'],
         ['t', 'زمن الغوصة', 'Dive time', 5, 90, 1, 30, 'min']],
  calc(v) {
    const H = LAB.HAL, P0 = H.palv(0, 0.79), Pa = H.palv(v.d, 0.79);
    const P = H.load(P0, Pa, v.ht, v.t);
    return {
      tiles: [['ضغط النسيج', 'Tissue pressure', P, 'bar', 2],
              ['من التشبع', 'Of equilibrium', 100 * (P - P0) / (Pa - P0), '%', 0],
              ['فرق الضغط', 'Gradient', P - H.pAt(v.d), 'bar', 2]],
      plot: {
        xr: [0, 90], yr: [0, Math.max(3.6, Pa * 1.15)], xl: ['الزمن', 'Time'], xu: 'min',
        yl: ['ضغط النيتروجين', 'Nitrogen pressure'], yu: 'bar', legend: true,
        hlines: [{ y: Pa, color: '#64748b', label: ['الحويصلة', 'alveolar'], val: Pa.toFixed(2) }],
        curves: [{ pts: LAB.series(0, 90, 90, t => H.load(P0, Pa, v.ht, t)), color: '#38e0c8', name: ['النسيج', 'tissue'] }],
        marks: [{ x: v.t, y: P, label: ['الآن', 'now'], val: P.toFixed(2) + ' bar' }]
      }
    };
  }
});
