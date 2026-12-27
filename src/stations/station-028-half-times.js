/* محطة 28 — نصف الزمن يغيّر كل شيء
   ثلاثة أنسجة: سريع ٥ دقائق، متوسط ٢٧، بطيء ٦٣ */
LAB.add({
  g: 'deco', id: 'half-times',
  t: ['نصف الزمن يغيّر كل شيء', 'Half-times change everything'],
  idea: ['بعد ٣٠ دقيقة عند ٣٠ متراً: النسيج السريع وصل ٩٩٪ من التشبع، والبطيء ٢٨٪ فقط. لهذا تحتاج عدة أنسجة معاً.',
         'After 30 min at 30 m the fast tissue is 99% saturated and the slow one only 28%. That is why you need several compartments at once.'],
  plain: {
    "ar": [
      "لو حطيت نفس الغوصة على تلات أنسجة بنصف زمن مختلف، هتلاقي تلات نتايج مختلفة تماماً. النسيج السريع بيقرب من التشبع في نص ساعة، والبطيء لسه في أول الطريق. عشان كده الجداول بتستخدم 16 نسيجاً مع بعض، مش نسيج واحد.",
      "زي تلات إسفنجات مختلفة الكثافة في نفس الطبق: الخفيفة بتشرب المية في ثواني، والمتوسطة في دقايق، والثقيلة في ساعات. نفس المية ونفس الوقت، والفرق في المادة. جسمك فيه التلات أنواع، وكل واحدة بتتكلم بلغة مختلفة.",
      "على 30 متر ولمدة 30 دقيقة: النسيج بنصف زمن 5 دقايق وصل 98% من التشبع، والنسيج بنصف زمن 27 وصل 54%، والنسيج بنصف زمن 63 وصل 28%. الشاشة بتعرض التلاتة مع بعض، والرسم بيرسم المنحنيات على نفس المحور عشان تشوف الأسرع بيقفل أول.",
      "ده اللي بيفسر إن الغوصة التانية بعد ساعة مش زي الأولى: النسيج البطيء لسه شايل نيتروجين من الغوصة اللي فاتت. النسيج السريع هو اللي بيحدد صعودك الآن، والبطيء هو اللي بيحدد غوصتك الجاية، والاتنين لازم يتحسبوا."
    ],
    "en": [
      "Put the same dive into three tissues with different half-times and you get three completely different answers. Fast tissue is close to saturated in half an hour while slow tissue has barely started. That is why tables use sixteen compartments together rather than one.",
      "Like three sponges of different density in the same dish: the light one drinks in seconds, the medium one in minutes, the heavy one in hours. Same water, same time, different material. Your body holds all three, and each speaks a different language.",
      "At 30 metres for 30 minutes: the tissue with a 5 minute half-time reaches 98% of saturation, the 27 minute tissue reaches 54%, and the 63 minute tissue reaches 28%. The screen shows all three side by side, and the drawing plots the curves on one axis so you can see the fastest close first.",
      "This explains why the second dive an hour later is not the first dive again: the slow tissue is still carrying nitrogen from the earlier one. Fast tissue decides your ascent now, slow tissue decides your next dive, and both have to be counted."
    ]
  },
  eq: 'P_i(t) = P_alv + (P₀ − P_alv)·e^(−t·ln2/t½_i)',
  simp: ['نفس ضغط الحويصلة لكل الأنسجة، ولا تدفق دم متغير؛ الجداول الحقيقية تعطي كل نسيج معاملات M خاصة.',
         'All tissues share one alveolar pressure with no variable blood flow; real tables give each compartment its own M-values.'],
  take: ['النسيج البطيء هو من يحدد غوصتك التالية، والنسيج السريع هو من يحدد صعودك الآن.',
         'The slow tissue limits your next dive; the fast tissue limits your ascent now.'],
  src: 'Buhlmann, Tauchmedizin (ZH-L16 coefficients); US Navy Diving Manual Vol.1, ch.9',
  ctrl: [['d', 'العمق', 'Depth', 10, 45, 1, 30, 'm'], ['t', 'زمن الغوصة', 'Dive time', 5, 120, 1, 30, 'min']],
  calc(v) {
    const H = LAB.HAL, P0 = H.palv(0, 0.79), Pa = H.palv(v.d, 0.79);
    const p5 = H.load(P0, Pa, 5, v.t), p27 = H.load(P0, Pa, 27, v.t), p63 = H.load(P0, Pa, 63, v.t);
    const sat = p => 100 * (p - P0) / (Pa - P0);
    return {
      tiles: [['٥ دقائق', '5 min tissue', sat(p5), '%', 0],
              ['٢٧ دقيقة', '27 min tissue', sat(p27), '%', 0],
              ['٦٣ دقيقة', '63 min tissue', sat(p63), '%', 0]],
      plot: {
        xr: [0, 120], yr: [0, Pa * 1.1], xl: ['الزمن', 'Time'], xu: 'min', yl: ['الضغط', 'Pressure'], yu: 'bar', legend: true,
        curves: [
          { pts: LAB.series(0, 120, 120, t => H.load(P0, Pa, 5, t)), color: '#38e0c8', name: ['5 min', '5 min'] },
          { pts: LAB.series(0, 120, 120, t => H.load(P0, Pa, 27, t)), color: '#f59e0b', name: ['27 min', '27 min'] },
          { pts: LAB.series(0, 120, 120, t => H.load(P0, Pa, 63, t)), color: '#a78bfa', name: ['63 min', '63 min'] }
        ],
        marks: [{ x: v.t, y: p5, color: '#38e0c8' }, { x: v.t, y: p27, color: '#f59e0b' }, { x: v.t, y: p63, color: '#a78bfa' }]
      }
    };
  }
});
