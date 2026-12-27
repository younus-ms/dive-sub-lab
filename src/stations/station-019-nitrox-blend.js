/* محطة 19 — خلط النيتروكس بالضغط الجزئي
   نضيف أكسجيناً ثم نكمل بالهواء: FO2 = (pO2 + 0.21(p_fill − pO2))/p_fill */
LAB.add({
  g: 'gas', id: 'nitrox-blend',
  t: ['خلط النيتروكس', 'Blending nitrox'],
  idea: ['لصنع EAN32 في أسطوانة ٢٠٠ بار: أضف ٢٨ بار أكسجين ثم أكمل بالهواء إلى ٢٠٠. الحساب كله نسب ضغوط.',
         'To make EAN32 in a 200 bar cylinder: add 28 bar of oxygen, then top up with air to 200. The whole sum is pressure ratios.'],
  plain: {
    "ar": [
      "عشان تعمل خليط 32% أكسجين في أسطوانة 200 بار، مش بتحط 32% من الأسطوانة أكسجين. الأكسجين بيضاف الأول بالضغط، وبعدين تكمل بالهوا، والهوا نفسه فيه 21% أكسجين بيدخل في الحساب. عشان كده رقم الأكسجين بيطلع أقل بكتير من اللي الناس بتتوقعه أول مرة.",
      "زي تعمل عصير مخفف: لو حطيت عصير مركز الأول وبعدين كمّلت بمية، المية نفسها فيها نسبة من الطعم، فالكوباية مش هتبقى نسبة العصير اللي حسبتها ببساطة. الأسطوانة كده، والهوا اللي بيتمم هو «المية» اللي جاية ومعاها أكسجين جاهز.",
      "المعادلة: ضغط الأكسجين = ضغط الملء × (النسبة المطلوبة − 0.21) ÷ (1 − 0.21). بـ200 بار و32%: 200 × 0.11 ÷ 0.79 = 27.9 بار، والشاشة بتعرضها 28 بار. الهوا اللي بيتمم = 200 − 28 = 172 بار. والشاشة بتتحقق من الناتج: (28 + 0.21 × 172) ÷ 200 = 32.0%، يعني الخلط رجع النسبة الصح.",
      "الخلط بالضغط الجزئي مش حساب ورق: أي خطأ في النسبة بيتضاعف مع العمق، والأكسجين النقي بيتفاعل مع الشحوم والزيت. عشان كده الخلط بيتعمل بمعدات مخصصة وتحليل للخليط قبل الاستخدام، مش بمقياس وتقدير."
    ],
    "en": [
      "To make a 32% oxygen mix in a 200 bar cylinder you do not put 32% of the cylinder in as oxygen. Oxygen goes in first by pressure, then you top up with air, and the air itself is 21% oxygen and counts toward the total. That is why the oxygen figure comes out far lower than most people expect the first time.",
      "Like diluting squash: pour the concentrate first and top up with water, and the water carries some of the taste already, so the glass is not the simple ratio you had in mind. The cylinder works the same way, and the top-up air is the water arriving with oxygen already in it.",
      "The equation: oxygen pressure = fill pressure × (target fraction − 0.21) ÷ (1 − 0.21). At 200 bar and 32%: 200 × 0.11 ÷ 0.79 = 27.9 bar, shown as 28 bar. The air top-up is 200 − 28 = 172 bar. The screen then checks the result: (28 + 0.21 × 172) ÷ 200 = 32.0%, so the blend comes back to the fraction you asked for.",
      "Partial-pressure blending is not paperwork: a fraction error is multiplied with depth, and pure oxygen reacts with grease and oil. That is why blending is done with dedicated equipment and the mix is analysed before use, not judged by a gauge and a guess."
    ]
  },
  eq: 'F_O₂ = (p_O₂ + 0.21·(p_fill − p_O₂))/p_fill   ·   p_O₂ = p_fill·(F_O₂ − 0.21)/(1 − 0.21)',
  simp: ['الخلط مثالي بلا فقد حراري؛ لا نحسب أثر الرطوبة ولا دقة المقياس ولا تحليل الخليط النهائي.',
         'Mixing is ideal with no heat loss; humidity, gauge accuracy and final analysis are not modelled.'],
  take: ['الخلط بالضغط الجزئي يتطلب أكسجيناً نظيفاً ومعدات مخصصة؛ أي خطأ نسبة يُضاعف عند العمق.',
         'Partial-pressure blending needs clean oxygen and dedicated gear; a small fraction error is multiplied at depth.'],
  src: 'NOAA Diving Manual, 4th ed., ch.4 (gas blending); PADI Enriched Air Diver Manual',
  ctrl: [['target', 'النسبة المطلوبة', 'Target fraction', 0.22, 0.40, 0.01, 0.32], ['pf', 'ضغط الملء', 'Fill pressure', 150, 230, 5, 200, 'bar']],
  calc(v) {
    const pO2 = v.pf * (v.target - 0.21) / (1 - 0.21);
    const check = (pO2 + 0.21 * (v.pf - pO2)) / v.pf;
    return {
      tiles: [['أكسجين يُضاف', 'Oxygen to add', pO2, 'bar', 0],
              ['هواء للتكميل', 'Air to top up', v.pf - pO2, 'bar', 0],
              ['تحقق النسبة', 'Resulting fraction', 100 * check, '%', 1]],
      plot: {
        xr: [0.22, 0.40], yr: [0, 200], xl: ['النسبة المطلوبة', 'Target fraction'], yl: ['ضغط الأكسجين', 'Oxygen pressure'], yu: 'bar',
        curves: [{ pts: LAB.series(0.22, 0.40, 36, f => v.pf * (f - 0.21) / 0.79), color: '#38e0c8' }],
        marks: [{ x: v.target, y: pO2, label: ['هدفك', 'your target'], val: pO2.toFixed(0) + ' bar' }]
      }
    };
  }
});
