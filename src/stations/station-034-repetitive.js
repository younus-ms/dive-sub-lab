/* محطة 34 — الغوصة المتكررة
   النيتروجين المتبقي يتحلل أُسّياً على السطح */
LAB.add({
  g: 'deco', id: 'repetitive',
  t: ['النيتروجين المتبقي', 'Residual nitrogen'],
  idea: ['بعد الغوصة الأولى لا يعود النسيج إلى حاله؛ بعد ساعة على السطح يبقى ٢٥–٥٠٪ من الزيادة حسب سرعة النسيج.',
         'After the first dive the tissue does not reset; an hour on the surface leaves 25–50% of the load, depending on the tissue.'],
  plain: {
    "ar": [
      "بعد الغوصة الأولى، نسيجك مش بيرجع لحاله فوراً. النيتروجين الزايد بيفضل بيتفرغ بالتدريج في الفاصل السطحي، وبعد ساعة مثلاً ممكن يكون فاضل حوالي 21% من الزيادة. الفاصل السطحي جزء من الغوصة، مش راحة بين غوصتين.",
      "زي مية في إسفنجة: بتعصرها فيطلع جزء كبير بسرعة، لكن جزء بيفضل جواها وبيطلع بالتدريج. لو عصرتها تاني بسرعة هتلاقي فيها مية لسه. النسيج كده، والفاصل السطحي هو الوقت اللي بتسيبه بين العصرتين.",
      "المعادلة: الزيادة المتبقية = 100 × e مرفوعة لـ(− الزمن × ln2 ÷ نصف الزمن). بنسيج نصف زمنه 27 دقيقة وفاصل 60 دقيقة: e^(−0.693 × 60 ÷ 27) = 0.215، يعني 21%. وضغط النسيج = 0.75 + (2.03 − 0.75) × 0.215 = 1.03 بار. الشاشة بتعرض كمان الرقم بعد 6 ساعات: صفر تقريباً، لأن 360 دقيقة أكتر من 13 نصف زمن.",
      "عشان كده الغوصة التانية مش صفحة بيضا: انت بتبدأ من رقم مش صفر. واللي بيتجاهل الفاصل السطحي بيخطط كأنه في غوصة أولى، وده بالظبط اللي بيخلي الغوصات المتكررة أخطر من الغوصات المفردة بنفس العمق."
    ],
    "en": [
      "After the first dive the tissue does not reset. The extra nitrogen keeps leaving gradually during the surface interval, and an hour later about 21% of the load may still be there. The surface interval is part of the dive, not a rest between two dives.",
      "Like water in a sponge: squeeze it and a lot comes out fast, but some stays inside and leaves slowly. Squeeze again soon and there is still water in it. Tissue behaves the same way, and the surface interval is the time you leave between squeezes.",
      "The equation: residual load = 100 × e to the power of (−time × ln2 ÷ half-time). With a 27 minute tissue and a 60 minute interval: e^(−0.693 × 60 ÷ 27) = 0.215, so 21%. Tissue pressure = 0.75 + (2.03 − 0.75) × 0.215 = 1.03 bar. The screen also shows the value after six hours: essentially zero, because 360 minutes is more than thirteen half-times.",
      "That is why a second dive is not a blank page: you start from a number that is not zero. A diver who ignores the surface interval plans as if it were a first dive, which is exactly what makes repetitive dives more dangerous than single dives to the same depth."
    ]
  },
  eq: 'P(t) = P_surf + (P_end − P_surf)·e^(−t·ln2/t½)',
  simp: ['النسيج يعود إلى ضغط الهواء عند السطح فقط، والغوصة الثانية لم تبدأ بعد؛ لا نحسب جدولاً متكرراً كاملاً.',
         'The tissue decays toward surface air pressure only and the second dive has not started; a full repetitive table is not computed.'],
  take: ['الفاصل السطحي هو جزء من الغوصة؛ نصف ساعة لا تكفي لنسيان غوصة عميقة.',
         'The surface interval is part of the dive; half an hour does not erase a deep dive.'],
  src: 'PADI Recreational Dive Planner (repetitive dives); US Navy Diving Manual Vol.1, ch.9',
  ctrl: [['d', 'عمق الغوصة الأولى', 'First dive depth', 10, 40, 1, 30, 'm'],
         ['t', 'زمن القاع', 'Bottom time', 10, 60, 1, 30, 'min'],
         ['si', 'الفاصل السطحي', 'Surface interval', 10, 240, 5, 60, 'min'],
         ['ht', 'نصف الزمن', 'Half-time', 5, 120, 1, 27, 'min']],
  calc(v) {
    const H = LAB.HAL, P0 = H.palv(0, 0.79), Pa = H.palv(v.d, 0.79);
    const Pend = H.load(P0, Pa, v.ht, v.t);
    const Psi = H.load(Pend, P0, v.ht, v.si);
    const resid = 100 * (Psi - P0) / (Pend - P0);
    return {
      tiles: [['المتبقي', 'Residual', resid, '%', 0],
              ['ضغط النسيج', 'Tissue pressure', Psi, 'bar', 2],
              ['بعد ٦ ساعات', 'After 6 hours', 100 * Math.exp(-Math.LN2 * 360 / v.ht), '%', 0]],
      plot: {
        xr: [0, 240], yr: [0, 100], xl: ['الفاصل السطحي', 'Surface interval'], xu: 'min',
        yl: ['المتبقي من الزيادة', 'Residual of the load'], yu: '%',
        curves: [{ pts: LAB.series(0, 240, 96, s => 100 * Math.exp(-Math.LN2 * s / v.ht)), color: '#38e0c8' }],
        marks: [{ x: v.si, y: resid, label: ['فاصلك', 'your interval'], val: resid.toFixed(0) + '%' }]
      }
    };
  }
});
