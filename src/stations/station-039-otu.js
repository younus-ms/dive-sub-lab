/* محطة 39 — وحدات سمية الأكسجين OTU
   OTU = t·((pO2 − 0.5)/0.5)^(5/6) */
LAB.add({
  g: 'deco', id: 'otu',
  t: ['وحدات سمية الأكسجين', 'Oxygen toxicity units'],
  idea: ['OTU تقيس الحمل التراكمي على الرئة لا على الجهاز العصبي. ساعة عند ١.٤ بار تعطي ٩٨ وحدة من أصل ٨٥٠ يومياً.',
         'OTU tracks the cumulative load on the lungs, not the nervous system. An hour at 1.4 bar gives 98 units of the 850 daily allowance.'],
  plain: {
    "ar": [
      "OTU وحدة بتقيس الحمل التراكمي على الرئة من الأكسجين، مش على الجهاز العصبي. الفرق مهم: الساعة المركزية بتحمي المخ من النوبة، والـOTU بيحمي الرئة من الالتهاب، والاتنين بيتحسبوا من نفس الغوصة.",
      "زي ما تحسب ساعات سواقة في الأسبوع: مش المرة الواحدة اللي بتضر، لكن المجموع على مدار اليوم والأسبوع. الرئة بتتحمل حمل تراكمي، والـOTU هو العدّاد اللي بيجمع الساعات دي.",
      "المعادلة: OTU = الزمن × ((الضغط الجزئي − 0.5) ÷ 0.5) مرفوعة لـ5/6. ساعة عند 1.4 بار: (1.4 − 0.5) ÷ 0.5 = 1.8، و1.8^(5/6) = 1.63، فيبقى 60 × 1.63 = 98 وحدة. والحد اليومي الشائع 850 وحدة، فالساعة دي 12% منه، وكل دقيقة بتضيف 1.63 وحدة. الشاشة بتعرض التلاتة.",
      "السمية الرئوية بتبدأ بأعراض بسيطة: كحة، وسخونة في الصدر، وضيق نفس مع المجهود، والناس بتفتكرها برد. مراقبة المجموع اليومي هي اللي بتمنع التراكم ده، مش الإحساس، لأن الإحساس بييجي بعد ما الرقم يكون عدى. وفي الغوص التقني بيتسجل الرقم بعد كل غوصة، لأن المجموع اليومي هو اللي بيقرر إذا كان ينفع تنزل تاني ولا لأ."
    ],
    "en": [
      "OTU is a unit for the cumulative oxygen load on the lungs, not on the nervous system. The distinction matters: the CNS clock protects the brain from a seizure, OTU protects the lungs from inflammation, and both are counted from the same dive.",
      "Like counting driving hours in a week: it is not one trip that hurts, it is the total across the day and the week. The lung carries a cumulative load, and OTU is the counter that adds up those hours.",
      "The equation: OTU = time × ((partial pressure − 0.5) ÷ 0.5) raised to 5/6. One hour at 1.4 bar: (1.4 − 0.5) ÷ 0.5 = 1.8, and 1.8^(5/6) = 1.63, so 60 × 1.63 = 98 units. The common daily allowance is 850, so that hour is 12% of it, and each minute adds 1.63 units. The screen shows all three.",
      "Lung toxicity starts with ordinary symptoms: a cough, a burning chest, breathlessness on effort, and people put it down to a cold. Watching the daily total is what prevents the build-up, not the feeling, because the feeling arrives after the number has already gone past."
    ]
  },
  eq: 'OTU = t·((pO₂ − 0.5)/0.5)^(5/6)',
  simp: ['صيغة REPEX المعتمدة في NOAA؛ لا نحسب أثر الجهد ولا التعافي بين الغوصات.',
         'The REPEX formula as adopted by NOAA; effort and recovery between dives are not modelled.'],
  take: ['السمية الرئوية تتراكم بصمت؛ راقب المجموع اليومي لا الغوصة الواحدة.',
         'Pulmonary toxicity accumulates silently; watch the daily total, not a single dive.'],
  src: 'NOAA Diving Manual, 4th ed., §4-3 (OTU, REPEX method)',
  ctrl: [['p', 'الضغط الجزئي', 'Partial pressure', 0.6, 1.6, 0.05, 1.4, 'bar'], ['t', 'الزمن', 'Time', 10, 240, 5, 60, 'min']],
  calc(v) {
    const otu = v.t * Math.pow((v.p - 0.5) / 0.5, 5 / 6);
    return {
      tiles: [['الوحدات', 'OTU', otu, 'OTU', 0],
              ['من الحد اليومي', 'Of daily limit', 100 * otu / 850, '%', 0],
              ['لكل دقيقة', 'Per minute', otu / v.t, 'OTU/min', 2]],
      plot: {
        xr: [0.6, 1.6], yr: [0, 4], xl: ['الضغط الجزئي', 'Partial pressure'], xu: 'bar',
        yl: ['الوحدات في الدقيقة', 'Units per minute'], yu: 'OTU/min',
        curves: [{ pts: LAB.series(0.6, 1.6, 50, p => Math.pow((p - 0.5) / 0.5, 5 / 6)), color: '#38e0c8' }],
        marks: [{ x: v.p, y: otu / v.t, label: ['حالتك', 'your case'], val: (otu / v.t).toFixed(2) }]
      }
    };
  }
});
