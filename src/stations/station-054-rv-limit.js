/* محطة 54 — عمق الحجم المتبقي
   العمق الذي تصبح عنده الرئة عند الحجم المتبقي */
LAB.add({
  g: 'free', id: 'rv-limit',
  t: ['عمق الحجم المتبقي', 'The residual-volume depth'],
  idea: ['من ٦ لترات إلى ١.٥ لتر يحدث عند ٣٠.٤ متراً. من ٧ لترات إلى ١.٥ يحدث عند ٣٧ متراً — سعة أكبر تعني عمقاً أكبر.',
         'Going from 6 litres to 1.5 happens at 30.4 m. From 7 litres it happens at 37 m — a bigger lung buys depth.'],
  plain: {
    "ar": [
      "لو عايز تعرف أقصى عمق نظري للغطس الحر، المعادلة بسيطة: العمق اللي حجم رئتك فيه يوصل الحجم المتبقي. من 6 لترات لـ1.5 النسبة 4، والعمق بيطلع من النسبة دي مباشرة.",
      "زي ما تحسب امتى تانك مية يفضى: لو عندك 4 أضعاف الكمية اللي مش هتقدر تسحبها، الحساب بيقول لك امتى توصل للحد. الرئة نفس الحساب، بس الكمية هنا حجم، والنسبة هي اللي بتحدد العمق.",
      "المعادلة: العمق = ((السعة الكلية ÷ الحجم المتبقي) − 1) × (1.013 ÷ 0.1006). بسعة 6.5 لتر وحجم متبقي 1.5: النسبة 4.33، والعمق = 3.33 × 10.07 = 33.6 متر. و80% من الرقم ده = 26.9 متر، وده أقرب للحد العملي. الشاشة بتعرض التلاتة.",
      "الرقم النظري أعلى من الحد العملي، والفرق هو هامش الأمان. الغواص الحر اللي بياخد الرقم النظري كهدف بيلعب بالنفس اللي فاضل، واللي بياخد 80% بيسيب لنفسه مساحة للخطأ، وده الفرق بين تدريب ومقامرة. وفي التدريب، العمق بيتبني بالتدريج على مدى شهور، لأن الجسم بيتكيف مع الضغط السالب بالتدريب مش بالإرادة."
    ],
    "en": [
      "To find the theoretical depth limit of a freedive there is a simple relation: the depth at which your lung reaches residual volume. From 6 litres down to 1.5 is a ratio of 4, and the depth follows directly from that ratio.",
      "Like working out when a water tank empties: if you have four times the amount you cannot draw, the arithmetic tells you when you hit the limit. The lung is the same sum, except the quantity is volume and the ratio sets the depth.",
      "The equation: depth = ((total lung capacity ÷ residual volume) − 1) × (1.013 ÷ 0.1006). With 6.5 litres and 1.5 residual: the ratio is 4.33, so depth = 3.33 × 10.07 = 33.6 metres. Eighty percent of that is 26.9 metres, which is closer to the practical limit. The screen shows all three.",
      "The theoretical number is higher than the practical limit, and the gap is the safety margin. A freediver who treats the theoretical number as a target is gambling with the air that is left; one who takes 80% leaves room for error, and that is the difference between training and a gamble."
    ]
  },
  eq: 'd_limit = (V_TLC/V_RV − 1)·p₀/0.1006',
  simp: ['الحجم المتبقي ثابت ١.٥ لتر ولا يوجد انتقال دم؛ الرقم النظري أعلى من الحد العملي.',
         'Residual volume is fixed at 1.5 L with no blood shift; the theoretical number is higher than the practical limit.'],
  take: ['لا تغطس إلى هذا الرقم؛ الحد العملي أقل منه، والفرق هو هامش الأمان.',
         'Do not dive to this number; the practical limit is below it, and the gap is your margin.'],
  src: 'Lindholm & Lundgren (2009); AIDA International education standards',
  ctrl: [['tlc', 'السعة الكلية', 'Total lung capacity', 4, 9, 0.1, 6.5, 'L'], ['rv', 'الحجم المتبقي', 'Residual volume', 0.8, 2.5, 0.1, 1.5, 'L']],
  calc(v) {
    const d = (v.tlc / v.rv - 1) * LAB.K.p0 / 0.1006;
    return {
      tiles: [['العمق النظري', 'Theoretical depth', d, 'm', 1],
              ['نسبة السعة', 'TLC/RV', v.tlc / v.rv, '×', 2],
              ['بهامش ٨٠٪', 'At 80% of it', d * 0.8, 'm', 1]],
      plot: {
        xr: [0.8, 2.5], yr: [0, 80], xl: ['الحجم المتبقي', 'Residual volume'], xu: 'L',
        yl: ['عمق الحد', 'Limit depth'], yu: 'm',
        curves: [{ pts: LAB.series(0.8, 2.5, 50, rv => (v.tlc / rv - 1) * LAB.K.p0 / 0.1006), color: '#38e0c8' }],
        marks: [{ x: v.rv, y: d, label: ['حالتك', 'your case'], val: d.toFixed(1) + ' m' }]
      }
    };
  }
});
