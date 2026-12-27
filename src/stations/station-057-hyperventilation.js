/* محطة 57 — فرط التهوية
   خفض CO2 يؤخر إشارة الرغبة في التنفس ولا يزيد الأكسجين */
LAB.add({
  g: 'free', id: 'hyperventilation',
  t: ['فرط التهوية', 'Hyperventilation'],
  idea: ['خمس نفسات عميقة تنزل CO2 من ٥.٥٪ إلى ٣٪، فتؤخر إشارة التنفس نحو ٦٣ ثانية — لكن الأكسجين لم يزد.',
         'Five deep breaths drop CO₂ from 5.5% to 3%, delaying the urge to breathe by about 63 seconds — but oxygen did not increase.'],
  plain: {
    "ar": [
      "فرط التهوية معناه نفسات عميقة وسريعة قبل الغطسة. ده بينزل ثاني أكسيد الكربون في الدم، وإشارة التنفس بتتأخر، فبتفتكر إنك كسبت وقت. لكن الأكسجين مش بيزيد، وانت بس خبيت التحذير اللي بيقولك ارجع.",
      "زي ما تفصل لمبة التحذير في العربية: العربية مش بقت أحسن، لكن لمبة الزيت بقت مطفيّة. لو مشيت على الأساس ده، المحرك هيتلف وانت مش حاسس. فرط التهوية بيعمل كده مع إشارة التنفس.",
      "المعادلة: الوقت الزيادة = (ثاني أكسيد الكربون قبل − بعده) ÷ معدل الإنتاج. من 5.5% لـ3% بمعدل 0.04% في الثانية: (5.5 − 3) ÷ 0.04 = 62.5 ثانية، يعني 63. والشاشة بتعرض الوقت المكتسب والانخفاض، والأكسجين المكتسب 0%. الرسم بيوضح الوقت المكتسب مع فرق ثاني أكسيد الكربون.",
      "الوقت الزيادة ده مش هدية: هو الوقت اللي بتقضيه قبل ما تحس بالتحذير، وفيه الأكسجين بينزل من غير ما حد ينبهك. عشان كده فرط التهوية قبل الغطسة هو السبب الأول لفقدان الوعي في الغطس الحر، واللي بيعملها فاكر إنه بيكسب ثواني، وهو فعلاً بيشتري خطر."
    ],
    "en": [
      "Hyperventilation means deep, fast breaths before a dive. That lowers carbon dioxide in the blood, the urge to breathe is delayed, and it feels like gained time. But oxygen has not increased, you have only hidden the warning that tells you to turn back.",
      "Like disconnecting the warning light in a car: the car is not better, the oil light is just off. Drive on that basis and the engine seizes while you feel nothing. Hyperventilation does that to the breathing signal.",
      "The equation: extra time = (carbon dioxide before − after) ÷ production rate. From 5.5% to 3% at 0.04% per second: (5.5 − 3) ÷ 0.04 = 62.5 seconds, so 63. The screen shows the time gained, the drop, and oxygen gained at 0%. The curve follows the time gained against the carbon dioxide drop.",
      "That extra time is not a gift: it is time spent before you feel the warning, while oxygen falls with nothing to announce it. That is why hyperventilation before a dive is the leading cause of blackout in freediving, and why a diver who does it believing they are buying seconds is in fact buying risk."
    ]
  },
  eq: 't_extra = (CO₂_start − CO₂_target)/production_rate   ·   O₂ unchanged',
  simp: ['CO2 يخفض خطياً، ولا نحسب أثر قلوية الدم ولا انقباض الأوعية الدماغية.',
         'CO₂ falls linearly; blood alkalinity and cerebral vasoconstriction are not modelled.'],
  take: ['فرط التهوية لا يمنح أكسجيناً، بل يخفي التحذير؛ لهذا يسبق فقدان الوعي في الغطس الحر.',
         'Hyperventilation gives no oxygen, it hides the warning; that is why blackout comes before the urge.'],
  src: 'Craig (1968); Lindholm & Lundgren (2009); AIDA education standards (hyperventilation warning)',
  ctrl: [['c0', 'CO2 قبل', 'CO₂ before', 4.5, 6.5, 0.1, 5.5, '%'], ['c1', 'CO2 بعد', 'CO₂ after', 2.0, 5.0, 0.1, 3.0, '%'],
         ['rate', 'معدل الإنتاج', 'Production', 0.02, 0.08, 0.005, 0.04, '%/s']],
  calc(v) {
    const extra = (v.c0 - v.c1) / v.rate;
    return {
      tiles: [['الوقت المكتسب', 'Time gained', extra, 's', 0],
              ['الانخفاض', 'Drop', v.c0 - v.c1, '%', 1],
              ['الأكسجين', 'Oxygen gained', 0, '%', 0]],
      plot: {
        xr: [2, 6.5], yr: [0, 150], xl: ['CO2 بعد التهوية', 'CO₂ after'], xu: '%',
        yl: ['الوقت المكتسب', 'Time gained'], yu: 's',
        curves: [{ pts: LAB.series(2, 6.5, 45, c => (v.c0 - c) / v.rate), color: '#38e0c8' }],
        marks: [{ x: v.c1, y: extra, label: ['حالتك', 'your case'], val: extra.toFixed(0) + ' s' }]
      }
    };
  }
});
