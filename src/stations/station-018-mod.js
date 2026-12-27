/* محطة 18 — أقصى عمق تشغيل MOD
   MOD = (pO2max/FO2 − 1) × 10 m */
LAB.add({
  g: 'gas', id: 'mod',
  t: ['أقصى عمق تشغيل', 'Maximum operating depth'],
  idea: ['العمق الأقصى يُحسب من حد الأكسجين لا من الأسطوانة: خليط ٣٢٪ عند ١.٤ بار يعطي ٣٣ متراً فقط.',
         'Maximum depth comes from the oxygen limit, not the tank: a 32% mix at 1.4 bar gives only 33 m.'],
  plain: {
    "ar": [
      "أقصى عمق تشغيل مش معناه أعمق حاجة الأسطوانة تقدر عليها، معناه أعمق حاجة الأكسجين يسمح بيها. كل ما تنزل، الضغط الكلي يزيد، وضغط الأكسجين الجزئي يزيد معاه، وفوق حد معين الأكسجين بيبقى سام للجهاز العصبي.",
      "زي حد السرعة على طريق: العربية تقدر تجري أكتر من كده، لكن القانون بيمنعك بعد رقم معين. الخليط هو العربية، وحد الأكسجين هو القانون، والعمق هو السرعة. مفيش فايدة إنك تقول العربية قوية، الحد لسه واقف.",
      "المعادلة: العمق الأقصى = ((حد الضغط الجزئي ÷ نسبة الأكسجين) − 1) × 10 متر، لأن كل 10 متر بتضيف بار واحد تقريباً. بخليط 32% وحد 1.4 بار: (1.4 ÷ 0.32 − 1) × 10 = (4.375 − 1) × 10 = 33.8 متر. الشاشة بتعرض كمان الضغط الجزئي عند السطح 0.32 بار، والعمق لو استخدمت حد 1.6 بار: 40 متر بالظبط.",
      "كل واحد بيبدأ النيتروكس بيفتكر إنه بياخد عمق أكتر. العكس هو الصح: كل زيادة في نسبة الأكسجين بتقلل العمق المتاح. الرقم ده بيتكتب على الأسطوانة قبل ما تنزل، مش بيتحسب في دماغك تحت الماء، لأن تحت الماء الدماغ مش أفضل حكم."
    ],
    "en": [
      "Maximum operating depth does not mean the deepest point a tank can survive; it means the deepest point the oxygen allows. As you descend, total pressure rises and the partial pressure of oxygen rises with it, and beyond a limit oxygen becomes toxic to the nervous system.",
      "Like a speed limit on a road: the car can go faster, but the law stops you past a certain number. The mix is the car, the oxygen limit is the law, and depth is the speed. Saying the car is powerful does not move the limit.",
      "The equation: max depth = ((partial pressure limit ÷ oxygen fraction) − 1) × 10 metres, because every 10 metres adds about one bar. With a 32% mix and a 1.4 bar limit: (1.4 ÷ 0.32 − 1) × 10 = (4.375 − 1) × 10 = 33.8 metres. The screen also shows the surface partial pressure of 0.32 bar, and the depth you would get at a 1.6 bar limit: exactly 40 metres.",
      "Divers new to nitrox assume it buys them depth. The opposite is true: every increase in oxygen fraction reduces the depth available. That number is written on the cylinder before you enter the water, not worked out in your head at depth, where your head is the worst judge you have."
    ]
  },
  eq: 'MOD = (pO₂max/F_O₂ − 1)·10 m   ·   using 1 bar per 10 m',
  simp: ['نستخدم قاعدة ١٠ أمتار لكل بار (في الحقيقة ١٠.٠٦ م في ماء البحر)؛ لا نحسب ضغط البخار.',
         'The 10 m per bar rule is used (it is really 10.06 m in seawater); vapour pressure is ignored.'],
  take: ['الخليط الغني بالأكسجين يقلّل العمق المتاح لا يزيده؛ هذا أول ما يُخطئ فيه المتعلم.',
         'An oxygen-rich mix cuts the depth you can reach; it does not extend it. This is the first thing learners get wrong.'],
  src: 'NOAA Diving Manual, 4th ed., ch.4; IANTD Trimix/Advanced Nitrox standards',
  ctrl: [['f', 'نسبة الأكسجين', 'Oxygen fraction', 0.21, 0.50, 0.01, 0.32], ['pmax', 'حد الضغط الجزئي', 'pO₂ limit', 1.2, 1.6, 0.1, 1.4, 'bar']],
  calc(v) {
    const mod = (v.pmax / v.f - 1) * 10;
    return {
      tiles: [['أقصى عمق', 'Max depth', mod, 'm', 1],
              ['عند السطح', 'pO₂ at surface', v.f * LAB.K.p0, 'bar', 2],
              ['العمق بحد ١.٦', 'At 1.6 limit', (1.6 / v.f - 1) * 10, 'm', 1]],
      plot: {
        xr: [0.21, 0.50], yr: [0, 80], xl: ['نسبة الأكسجين', 'Oxygen fraction'], yl: ['أقصى عمق', 'Max depth'], yu: 'm',
        hlines: [{ y: 40, color: '#64748b', label: ['حد الهواة 40', 'recreational 40'] }],
        curves: [{ pts: LAB.series(0.21, 0.50, 58, f => (v.pmax / f - 1) * 10), color: '#38e0c8' }],
        marks: [{ x: v.f, y: mod, label: ['خليطك', 'your mix'], val: mod.toFixed(1) + ' m' }]
      }
    };
  }
});
