/* محطة 91 — زمن جريان الطوربيد
   t = d/v ، والمدى = v·t */
LAB.add({
  g: 'ops', id: 'torpedo-run',
  t: ['زمن جريان الطوربيد', 'Torpedo run time'],
  idea: ['طوربيد بسرعة ٥٠ عقدة يقطع ١٠ كيلومترات في ٦.٥ دقيقة. الهدف المتحرك يقطع في نفس الوقت ٢ كيلومتر.',
         'A torpedo at 50 knots covers 10 km in 6.5 minutes. A moving target covers 2 km in the same time.'],
  plain: {
    "ar": [
      "زمن جريان الطوربيد = المسافة ÷ سرعته. الرقم ده مش تفصيل تقني: هو اللي بيحدد إذا كان الهدف عنده وقت يهرب ولا لأ. والهدف المتحرك بيقطع مسافة في نفس الزمن، فاللقاء بيحصل في نقطة قدام الهدف، مش في مكانه الحالي.",
      "زي ما تحسب امتى تلحق الأتوبيس: مش مهم سرعتك بس، مهم كام وقت هتحتاجه للطريق. ولو الأتوبيس بيمشي، انت محتاج تحسب هو فين لما توصل، مش هو فين دلوقتي.",
      "المعادلة: الزمن = المسافة ÷ السرعة. على 10 كيلومتر وسرعة 50 عقدة: 50 عقدة = 25.7 متر في الثانية، فالزمن = 10,000 ÷ 25.7 = 389 ثانية، يعني 6.5 دقيقة. والهدف بسرعة 12 عقدة، يعني 6.2 متر في الثانية، بيقطع في نفس الوقت 6.2 × 389 = 2,400 متر. الشاشة بتعرض التلاتة، والرسم بيوضح الزمن مع المسافة.",
      "كل دقيقة في الماء فرصة للهدف إنه يبعد أو يناور، وكل ثانية بتقرب من نهاية الجريان بتقلل خيارات الهدف. عشان كده الطوربيدات بتشتغل بسرعات عالية ومسافات محسوبة، والزمن هو المشكلة الحقيقية، والتوجيه بيتحسب قبل الرمي مش بعده."
    ],
    "en": [
      "Torpedo run time is distance divided by speed. That number is not a technical detail: it decides whether the target has time to get away. A moving target covers its own distance in the same time, so the meeting happens ahead of the target rather than where it is now.",
      "Like working out whether you will catch a bus: your own speed is not the whole story, the time the trip takes is. And if the bus is moving, you need to know where it will be when you arrive, not where it is now.",
      "The equation: time = distance ÷ speed. At 10 kilometres and 50 knots: 50 knots is 25.7 metres per second, so time = 10,000 ÷ 25.7 = 389 seconds, which is 6.5 minutes. A target at 12 knots, or 6.2 metres per second, covers 6.2 × 389 = 2,400 metres in the same time. The screen shows all three, and the curve follows time with distance.",
      "Every minute in the water is a chance for the target to open range or turn, and every second near the end cuts the target's options. That is why torpedoes run fast over calculated distances, and why time is the real problem, with the aim worked out before the shot rather than after it."
    ]
  },
  eq: 't = d/v   ·   1 kn = 0.5144 m/s',
  simp: ['سرعة ثابتة بلا تسارع ولا مناورة من الهدف؛ لا نحسب مسار الطوربيد ولا التوجيه.',
         'Constant speed with no acceleration or target manoeuvre; torpedo path and guidance are not modelled.'],
  take: ['الزمن هو المشكلة الحقيقية: كل دقيقة في الماء فرصة للهدف أن يبتعد أو يهرب.',
         'Time is the real problem: every minute in the water is a chance for the target to move or run.'],
  src: 'US Navy torpedo employment doctrine (public summaries); Friedman, Submarine Design and Development',
  ctrl: [['d', 'المسافة', 'Distance', 1, 30, 0.5, 10, 'km'], ['v', 'سرعة الطوربيد', 'Torpedo speed', 30, 70, 1, 50, 'kn'],
         ['vt', 'سرعة الهدف', 'Target speed', 0, 30, 1, 12, 'kn']],
  calc(v) {
    const vs = v.v * 0.5144, t = v.d * 1000 / vs;
    return {
      tiles: [['الزمن', 'Time', t / 60, 'min', 1],
              ['بالمتر في الثانية', 'In m/s', vs, 'm/s', 1],
              ['ما يقطعه الهدف', 'Target travel', v.vt * 0.5144 * t, 'm', 0]],
      plot: {
        xr: [1, 30], yr: [0, 20], xl: ['المسافة', 'Distance'], xu: 'km', yl: ['الزمن', 'Time'], yu: 'min',
        curves: [{ pts: LAB.series(1, 30, 58, d => d * 1000 / vs / 60), color: '#38e0c8' }],
        marks: [{ x: v.d, y: t / 60, label: ['رميتك', 'your shot'], val: (t / 60).toFixed(1) + ' min' }]
      }
    };
  }
});
