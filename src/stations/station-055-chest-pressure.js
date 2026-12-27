/* محطة 55 — الضغط السلبي على الصدر
   في الغطس الحر يعمل الصدر كمضخة شفط، والقوة = Δp × المساحة */
LAB.add({
  g: 'free', id: 'chest-pressure',
  t: ['الضغط على الصدر', 'Pressure on the chest'],
  idea: ['عندما تنضغط الرئة إلى الحجم المتبقي، يبدأ الصدر في مقاومة الماء. فرق بار واحد على نصف متر مربع = ٥٠ كيلونيوتن.',
         'Once the lung reaches residual volume the chest resists the water. One bar over half a square metre is 50 kN.'],
  plain: {
    "ar": [
      "لما الرئة توصل للحجم المتبقي، مش بتبقى فيه هوا زيادة تتصرف، والصدر يبدأ يقاوم الماء. الفرق بين ضغط الماء على صدرك وضغط الهوا جوه رئتك بيتحول لقوة على القفص الصدري، والقوة دي هي اللي بتحدد إحساس الضغط في الغطس الحر.",
      "زي ما تنزل في مية وتحاول تاخد نفس: صدرك بيدخل في مقاومة مع الماء، والحساب بسيط: كل بار فرق بيدوس على مساحة صدرك. القوة مش وهم، هي نفس حساب الفتحة في الغواصة، بس على جسمك.",
      "المعادلة: الفرق = ضغط الماء − ضغط الرئة، والقوة = الفرق × المساحة. على 40 متر: ضغط الماء 5.04 بار، وضغط الرئة عند الحجم المتبقي حوالي 4.06 بار، فالفرق 0.98 بار. على مساحة 0.06 متر مربع: القوة = 0.98 × 100000 × 0.06 = 5,880 نيوتن، يعني 5.9 كيلونيوتن. الشاشة بتعرض الفرق والقوة والضغط المحيط.",
      "الضغط السلبي على الصدر هو اللي بيخلي الغطس الحر العميق ممكن، وهو نفسه اللي بيحدده. عشان كده الغواصين الأحرار بيتدربوا على مرونة القفص الصدري، والحد مش رقم في كتاب، هو نتيجة تدريب طويل وقياس شخصي."
    ],
    "en": [
      "Once the lung reaches residual volume there is no spare air left to give, and the chest starts to resist the water. The gap between the water pressure on your chest and the air pressure inside the lung becomes a force on the rib cage, and that force is what deep freediving feels like.",
      "Like going down in water and trying to take a breath: your chest comes into conflict with the water, and the sum is simple: every bar of difference presses on the area of your chest. The force is not imaginary, it is the same calculation as a submarine hatch, applied to your body.",
      "The equation: difference = water pressure − lung pressure, and force = difference × area. At 40 metres: water pressure 5.04 bar, and lung pressure at residual volume around 4.06 bar, so the difference is 0.98 bar. Over 0.06 square metres: force = 0.98 × 100,000 × 0.06 = 5,880 newtons, or 5.9 kilonewtons. The screen shows the difference, the force and the ambient pressure.",
      "Negative pressure on the chest is what makes deep freediving possible and what limits it at the same time. That is why freedivers train rib-cage flexibility, and why the limit is not a number in a book but the result of long training and personal measurement."
    ]
  },
  eq: 'Δp = p(d) − p_lung   ·   F = Δp·A   ·   A_chest ≈ 0.06 m² (front)',
  simp: ['القوة على مساحة أمامية مسطحة، وضغط الرئة عند الحجم المتبقي؛ لا نحسب مرونة القفص الصدري ولا انتقال الدم.',
         'Force over a flat frontal area with lung pressure at residual volume; rib-cage elasticity and blood shift are not modelled.'],
  take: ['الضغط السلبي هو ما يجعل الغطس الحر العميق ممكناً ومحدوداً في الوقت نفسه.',
         'Negative pressure is what makes deep breath-hold diving possible and what limits it at the same time.'],
  src: 'Lindholm & Lundgren (2009); Craig, A.B. (1968) depth limits of breath-hold diving',
  ctrl: [['d', 'العمق', 'Depth', 10, 80, 1, 40, 'm'], ['A', 'مساحة الصدر', 'Chest area', 0.03, 0.12, 0.005, 0.06, 'm²']],
  calc(v) {
    const P = LAB.K.p0 + 0.1006 * v.d;
    // الضغط الذي تصل عنده الرئة إلى الحجم المتبقي: p0 × (السعة/المتبقي)
    const pRV = LAB.K.p0 * 6 / 1.5;
    const dp = Math.max(0, P - pRV), F = dp * 1e5 * v.A;
    return {
      tiles: [['فرق الضغط', 'Pressure difference', dp, 'bar', 2],
              ['القوة', 'Force', F / 1000, 'kN', 1],
              ['الضغط', 'Ambient', P, 'bar', 2]],
      plot: {
        xr: [10, 80], yr: [0, 3], xl: ['العمق', 'Depth'], xu: 'm', yl: ['فرق الضغط', 'Pressure difference'], yu: 'bar',
        curves: [{ pts: LAB.series(10, 80, 70, d => Math.max(0, LAB.K.p0 + 0.1006 * d - LAB.K.p0 * 6 / 1.5)), color: '#38e0c8' }],
        marks: [{ x: v.d, y: dp, label: ['هنا', 'here'], val: dp.toFixed(2) + ' bar' }]
      }
    };
  }
});
