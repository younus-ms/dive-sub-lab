/* محطة 86 — قوة الهدف
   الهدف يعكس أكثر من الجانب وأقل من المقدمة */
LAB.add({
  g: 'sonar', id: 'target-strength',
  t: ['قوة الهدف', 'Target strength'],
  idea: ['الغواصة تعكس ٢٥ ديسيبل من الجانب و١٠ من المقدمة. الفرق ١٥ ديسيبل يعني مدى كشف أقل بنحو خمس مرات في السونار السلبي.',
         'A submarine returns 25 dB from the beam and 10 dB from the bow. A 15 dB difference means roughly five times less detection range in passive sonar.'],
  plain: {
    "ar": [
      "قوة الهدف هي كمية الصوت اللي بيرجع من الجسم اللي انت بتبص عليه، وبتتقاس بالديسيبل. الغواصة مش بترجع نفس الصوت في كل الاتجاهات: من الجنب بترجع أكتر بكتير، ومن المقدمة أقل، لأن شكل الجسم وزواياه بيحددوا مساحة الانعكاس.",
      "زي ما تبص في مراية صغيرة من زاوية: لو المراية مايلة، مش هتشوف نفسك، ولو مستقبلة، بتشوف كل حاجة. الغواصة كده، والزاوية هي اللي بتحدد إذا كان الصدى راجع لك ولا رايح في اتجاه تاني.",
      "المعادلة: قوة الهدف عند زاوية = قوة الهدف من الجنب + 10 × لوغاريتم (جيب تمام الزاوية تربيع + 0.02). على 25 ديسيبل من الجنب وزاوية 30 درجة: جيب تمام 30 = 0.866، مربعه 0.75، + 0.02 = 0.77، ولوغاريتمها = −0.11، × 10 = −1.1. فالنتيجة 23.9 ديسيبل، يعني خسرت 1.1 ديسيبل. الشاشة بتعرض التلاتة.",
      "زاوية الهدف أهم من حجمه: الغواصة بتعرض مقدمة صغيرة بدل جنب كبير، والفرق في الصدى بيتحول لفرق في المدى. عشان كده المناورة بتتحسب على أساس الزاوية اللي هتعرضها للسونار، مش على أساس المسافة بس."
    ],
    "en": [
      "Target strength is how much sound comes back from the object you are looking at, measured in decibels. A submarine does not return the same sound in every direction: much more from the beam, much less from the bow, because shape and angle set the reflecting area.",
      "Like looking into a small mirror at an angle: tilted, you see nothing; facing you, you see everything. A submarine is that mirror, and the angle decides whether the echo comes back to you or goes somewhere else.",
      "The equation: target strength at an angle = beam target strength + 10 × logarithm of (cosine of the angle squared + 0.02). At 25 decibels from the beam and 30 degrees: cosine 30 = 0.866, squared 0.75, plus 0.02 = 0.77, whose logarithm is −0.11, times 10 = −1.1. The result is 23.9 decibels, a loss of 1.1. The screen shows all three.",
      "Angle matters more than size: a submarine presents a small bow rather than a large flank, and the echo difference becomes a range difference. That is why manoeuvring is planned around the angle presented to sonar rather than around distance alone."
    ]
  },
  eq: 'TS(θ) = TS_beam + 10·log₁₀(cos²θ + ε)   ·   ε = 0.02',
  simp: ['نموذج توضيحي بسيط لجسم إهليلجي؛ الأهداف الحقيقية تعتمد على التردد والزوايا والطلاء.',
         'An illustrative ellipsoid model; real targets depend on frequency, angle and coating.'],
  take: ['زاوية الهدف أهم من حجمه؛ الغواصة تعرف كيف تعرض مقدمة صغيرة لا جانباً كبيراً.',
         'Aspect matters more than size; a submarine shows its small bow, not its broad side.'],
  src: 'Urick (1983), ch.9 (target strength); Etter (2013)',
  ctrl: [['ts', 'قوة الهدف من الجانب', 'Beam target strength', 10, 40, 1, 25, 'dB'], ['th', 'الزاوية', 'Aspect angle', 0, 90, 1, 30, '°']],
  calc(v) {
    const eps = 0.02, ts = v.ts + 10 * Math.log10(Math.pow(Math.cos(v.th * Math.PI / 180), 2) + eps);
    return {
      tiles: [['قوة الهدف', 'Target strength', ts, 'dB', 1],
              ['من الجانب', 'At the beam', v.ts, 'dB', 0],
              ['الفقد', 'Loss', v.ts - ts, 'dB', 1]],
      plot: {
        xr: [0, 90], yr: [v.ts - 20, v.ts + 1], xl: ['الزاوية', 'Aspect angle'], xu: '°',
        yl: ['قوة الهدف', 'Target strength'], yu: 'dB',
        curves: [{ pts: LAB.series(0, 90, 90, a => v.ts + 10 * Math.log10(Math.pow(Math.cos(a * Math.PI / 180), 2) + eps)), color: '#38e0c8' }],
        marks: [{ x: v.th, y: ts, label: ['زاويتك', 'your aspect'], val: ts.toFixed(0) + ' dB' }]
      }
    };
  }
});
