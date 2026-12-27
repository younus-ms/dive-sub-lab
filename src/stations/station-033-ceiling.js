/* محطة 33 — سقف التخفيف
   العمق الذي عنده يصبح فرق الضغط عند الحد المسموح */
LAB.add({
  g: 'deco', id: 'ceiling',
  t: ['سقف التخفيف', 'The decompression ceiling'],
  idea: ['إذا حمل النسيج غازاً أكثر مما يحتمل عند السطح، يصبح هناك عمق لا يجوز الصعود فوقه قبل أن يخرج الغاز.',
         'If a tissue carries more gas than the surface allows, there is a depth you may not ascend above until it off-gasses.'],
  plain: {
    "ar": [
      "سقف التخفيف معناه أقصى عمق مسموح تصعد فوقه. لو نسيجك شايل غاز أكتر من اللي بيستحمله عند السطح، يبقى فيه عمق معين لو عدّيته لفوق هتتكون فقاعات. الرقم ده هو السقف، وبيتحسب من فرق الضغط المسموح.",
      "زي ما تشيل شنطة: عندك حد أقصى للوزن، ولو زودت كيلو الشنطة مش هتتحرك معاك. السقف هو الحد ده بس معكوس: بدل الوزن، الفرق بين ضغط نسيجك وضغط الماء، ولو عديت الحد، الجسم هو اللي بيدفع التمن.",
      "المعادلة: السقف = (ضغط النسيج − 0.99 − 1.013) ÷ 0.1006. على 40 متر بعد 30 دقيقة: ضغط الحويصلة = (5.04 − 0.0627) × 0.79 = 3.93 بار، وضغط النسيج = 3.93 + (0.75 − 3.93) × 0.463 = 2.46 بار. السقف = (2.46 − 2.003) ÷ 0.1006 = 4.5 متر. والهامش للسطح = 0.99 − (2.46 − 1.013) = −0.46 بار، يعني سالب: ممنوع تطلع للسطح مباشرة. الشاشة بتعرض التلاتة.",
      "السقف مش عقوبة من حاسوب، هو حساب. كل دقيقة زيادة في القاع بترفعه، وكل دقيقة عند التوقف بتخفضه. اللي بيفهم الرقم ده بيتعامل معاه كخطة، مش كإزعاج بيمنعه من الغوصة."
    ],
    "en": [
      "The decompression ceiling is the shallowest depth you are allowed to ascend to. If your tissue carries more gas than the surface allows, there is a depth above which bubbles will form. That depth is the ceiling, and it is worked out from the allowed pressure difference.",
      "Like lifting a bag: there is a maximum weight you can carry, and one kilogram over means the bag does not move with you. The ceiling is that limit in reverse: instead of weight it is the gap between tissue pressure and water pressure, and going past it means your body pays.",
      "The equation: ceiling = (tissue pressure − 0.99 − 1.013) ÷ 0.1006. At 40 metres after 30 minutes: alveolar pressure = (5.04 − 0.0627) × 0.79 = 3.93 bar, and tissue pressure = 3.93 + (0.75 − 3.93) × 0.463 = 2.46 bar. Ceiling = (2.46 − 2.003) ÷ 0.1006 = 4.5 metres. The margin to the surface = 0.99 − (2.46 − 1.013) = −0.46 bar, negative, so a direct ascent is not allowed. The screen shows all three.",
      "The ceiling is not a computer punishing you, it is arithmetic. Every extra minute on the bottom raises it and every minute at a stop lowers it. A diver who reads the number treats it as a plan rather than an annoyance standing between them and the surface."
    ]
  },
  eq: 'ceiling = (P_tissue − G_max − p₀)/0.1006',
  simp: ['فرق مسموح ثابت ٠.٩٩ بار ونسيج واحد؛ الجداول الحقيقية تستخدم معاملات M لكل نسيج وتوقفاً متعدداً.',
         'A fixed 0.99 bar allowance and a single tissue; real tables use per-compartment M-values and multiple stops.'],
  take: ['السقف ليس عقوبة بل حساب: كل دقيقة إضافية في القاع ترفعه، وكل دقيقة عند التوقف تخفضه.',
         'A ceiling is arithmetic, not punishment: every extra minute at the bottom raises it, every minute at a stop lowers it.'],
  src: 'US Navy Diving Manual Vol.1, ch.9; Buhlmann, Tauchmedizin (ceiling concept)',
  ctrl: [['d', 'العمق', 'Depth', 20, 60, 1, 40, 'm'], ['t', 'زمن القاع', 'Bottom time', 5, 60, 1, 30, 'min'],
         ['ht', 'نصف الزمن', 'Half-time', 5, 120, 1, 27, 'min']],
  calc(v) {
    const H = LAB.HAL, P0 = H.palv(0, 0.79), Pa = H.palv(v.d, 0.79);
    const P = H.load(P0, Pa, v.ht, v.t), ceil = H.ceiling(P);
    return {
      tiles: [['ضغط النسيج', 'Tissue pressure', P, 'bar', 2],
              ['السقف', 'Ceiling', ceil, 'm', 1],
              ['الهامش قبل السطح', 'Margin to surface', H.G_MAX - (P - H.pAt(0)), 'bar', 2]],
      plot: {
        xr: [0, 60], yr: [0, 45], xl: ['زمن القاع', 'Bottom time'], xu: 'min', yl: ['السقف', 'Ceiling'], yu: 'm',
        curves: [{ pts: LAB.series(0, 60, 60, t => H.ceiling(H.load(P0, Pa, v.ht, t))), color: '#f87171' }],
        marks: [{ x: v.t, y: ceil, label: ['غوصتك', 'your dive'], val: ceil.toFixed(1) + ' m' }]
      }
    };
  }
});
