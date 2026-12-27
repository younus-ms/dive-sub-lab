/* محطة 37 — الغوص على ارتفاع
   الضغط الجوي يقل، فيصبح كل متر «أعمق» نسبياً */
LAB.add({
  g: 'deco', id: 'altitude',
  t: ['الغوص على ارتفاع', 'Diving at altitude'],
  idea: ['في بحيرة على ٢٠٠٠ متر يبدأ الضغط عند ٠.٧٩٥ بار. عشرة أمتار هناك تعادل ١٢.٧ متراً عند سطح البحر من حيث النسبة.',
         'A lake at 2,000 m starts at 0.795 bar. Ten metres there equals about 12.7 m at sea level in relative terms.'],
  plain: {
    "ar": [
      "على ارتفاع، الهوا اللي فوقيك أقل، فضغط سطح البحيرة أقل من ضغط سطح البحر. لما تنزل 10 متر هناك، نسبة الضغط اللي بتزيد أكبر من نسبة الـ10 متر على سطح البحر، لأنك بتبدأ من رقم أصغر. يعني نفس العمق بيبقى أشد على الجسم.",
      "زي ما تشتري بنفس الفلوس في بلد غالي وبلد رخيص: العشرة جنيه هي هي، لكن قيمتها النسبية مختلفة. الـ10 متر هي هي، لكن نسبتها لضغط البداية مختلفة، والجسم بيتعامل مع النسبة مش مع الرقم.",
      "الضغط على 2000 متر = 1.01325 × (1 − 2.25577e−5 × 2000)^5.25588 = 0.795 بار. العمق المكافئ = العمق × (1.013 ÷ 0.795) = 20 × 1.274 = 25.5 متر، يعني 20 متر هناك بيشتغلوا زي 25.5 متر على سطح البحر، والفرق 5.5 متر. الشاشة بتعرض الضغط المحلي والعمق المكافئ والفرق، والرسم بيوضح الضغط وهو بينزل مع الارتفاع.",
      "الفرق ده مش تفصيل: كل 1000 متر ارتفاع بيضيف حوالي 3 متر لعمقك المكافئ، وده بيغيّر حد بلا توقف والوقت المسموح. عشان كده الحاسوب أو الجدول بيتظبط على الارتفاع قبل الغوصة، مش بعد ما تنزل."
    ],
    "en": [
      "At altitude there is less air above you, so the pressure at the lake surface is lower than at sea level. Descending ten metres there changes pressure by a larger fraction than ten metres at sea level, because you start from a smaller number. The same depth is more demanding on the body.",
      "Like spending the same money in an expensive country and a cheap one: the ten pounds are identical, their relative value is not. The ten metres are identical, their share of the starting pressure is not, and the body responds to the share rather than the number.",
      "Pressure at 2,000 metres = 1.01325 × (1 − 2.25577e−5 × 2000)^5.25588 = 0.795 bar. Equivalent depth = depth × (1.013 ÷ 0.795) = 20 × 1.274 = 25.5 metres, so 20 metres there behaves like 25.5 metres at sea level, a difference of 5.5 metres. The screen shows local pressure, equivalent depth and the difference, and the curve follows pressure down with altitude.",
      "That difference is not a detail: every 1,000 metres of altitude adds about 3 metres to your equivalent depth, which moves the no-stop limit and the time available. That is why the computer or table is set for altitude before the dive, not after you are in the water."
    ]
  },
  eq: 'p(h) = 1.01325·(1 − 2.25577e−5·h)^5.25588   ·   d_eq = d·(p_sea/p_local)',
  simp: ['جو قياسي جاف، ولا نحسب أثر البحيرة نفسها على ضغطها؛ معادلة الغلاف الجوي القياسي (ISA).',
         'Standard dry atmosphere with no local weather effect; this is the International Standard Atmosphere.'],
  take: ['كل ١٠٠٠ متر ارتفاع تضيف نحو ٣ أمتار إلى عمقك المكافئ — يجب تعديل الحاسوب أو الجدول.',
         'Every 1,000 m of altitude adds about 3 m to your equivalent depth; the computer or table must be adjusted.'],
  src: 'ICAO International Standard Atmosphere; US Navy Diving Manual Vol.1, §9-14 (altitude)',
  ctrl: [['h', 'الارتفاع', 'Altitude', 0, 4000, 50, 2000, 'm'], ['d', 'عمق الغوص', 'Dive depth', 5, 40, 1, 20, 'm']],
  calc(v) {
    const p = 1.01325 * Math.pow(1 - 2.25577e-5 * v.h, 5.25588);
    const deq = v.d * (1.01325 / p);
    return {
      tiles: [['الضغط المحلي', 'Local pressure', p, 'bar', 3],
              ['العمق المكافئ', 'Equivalent depth', deq, 'm', 1],
              ['الفرق', 'Difference', deq - v.d, 'm', 1]],
      plot: {
        xr: [0, 4000], yr: [0.6, 1.05], xl: ['الارتفاع', 'Altitude'], xu: 'm', yl: ['الضغط الجوي', 'Atmospheric pressure'], yu: 'bar',
        curves: [{ pts: LAB.series(0, 4000, 80, h => 1.01325 * Math.pow(1 - 2.25577e-5 * h, 5.25588)), color: '#38e0c8' }],
        marks: [{ x: v.h, y: p, label: ['موقعك', 'your site'], val: p.toFixed(3) + ' bar' }]
      }
    };
  }
});
