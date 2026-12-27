/* محطة 45 — عمق اختفاء كل لون
   z = ln(1/threshold)/k */
LAB.add({
  g: 'equip', id: 'colour-depth',
  t: ['عمق اختفاء الألوان', 'Where colours go'],
  idea: ['بحد ١٠٪ من الضوء: الأحمر يختفي عند ٧.٧ متراً، الأخضر عند ٣٨، الأزرق عند ١١٥. عينك ترى الرمادي أولاً.',
         'At a 10% threshold red is gone by 7.7 m, green by 38 m, blue by 115 m. Your eye sees grey long before that.'],
  plain: {
    "ar": [
      "بدل ما نسأل «إمتى اللون يختفي؟»، بنسأل «إمتى الضوء يبقى أقل من حد معين؟». بحد 10% من الضوء الأصلي: الأحمر يختفي عند 7.7 متر، الأخضر عند 38 متر، والأزرق عند 115 متر. وعينك بتحس بالرمادي قبل الأرقام دي بكتير.",
      "زي ما تحدد امتى تسمع صوت: مش امتى الصوت يختفي تماماً، لكن امتى ينزل تحت حد السمع. كل لون له نفس الحد، والفرق بينهم في سرعة النزول، مش في نقطة النهاية.",
      "المعادلة: العمق = لوغاريتم (100 ÷ الحد) ÷ معامل الامتصاص. بحد 10%: لوغاريتم 10 = 2.3. الأحمر: 2.3 ÷ 0.3 = 7.7 متر. الأخضر: 2.3 ÷ 0.06 = 38 متر. الأزرق: 2.3 ÷ 0.02 = 115 متر. الشاشة بتعرض التلاتة، والرسم بيوضح العمق وهو بيتحرك مع الحد اللي بتختاره.",
      "الفرق بين 7.7 متر و115 متر مش تفصيل: هو الفرق بين إنك تشوف حاجة حمرا على 5 متر أو لأ. وكل ما الحد اللي بتحدده يقل، العمق يزيد، عشان كده «اللون اختفى» جملة ناقصة من غير الرقم اللي بتحسب عليه."
    ],
    "en": [
      "Instead of asking when a colour disappears, ask when the light falls below a chosen threshold. At 10% of the original light: red is gone by 7.7 metres, green by 38, blue by 115. Your eye sees grey well before those numbers.",
      "Like deciding when you can still hear a sound: not when it vanishes completely, but when it drops below the threshold of hearing. Every colour shares the same threshold, and what separates them is how fast they fall, not where they end.",
      "The equation: depth = logarithm of (100 ÷ threshold) ÷ absorption coefficient. At 10%: log of 10 is 2.3. Red: 2.3 ÷ 0.3 = 7.7 metres. Green: 2.3 ÷ 0.06 = 38 metres. Blue: 2.3 ÷ 0.02 = 115 metres. The screen shows all three, and the depth values move as you change the threshold.",
      "The gap between 7.7 metres and 115 metres is not a detail: it is the difference between seeing something red at five metres or not seeing it at all. And the lower the threshold you set, the deeper the number goes, which is why the sentence about a colour disappearing is incomplete without the number it was measured against."
    ]
  },
  eq: 'z = ln(100/threshold)/k',
  simp: ['الحد ثابت لكل الألوان، والضوء من السطح فقط؛ لا نحسب المصباح ولا الضوء المتاح في الماء العكر.',
         'One fixed threshold for all colours and surface light only; a torch and turbid water are not modelled.'],
  take: ['صور الغوص تُلتقط بفلاش لأن الفلاش يقصّر مسار الضوء؛ ما تراه بعينك في العمق ليس ما في الصورة.',
         'Dive photos use a flash because it shortens the light path; what you see at depth is not what the photo shows.'],
  src: 'Jerlov, N.G. (1976), Marine Optics; PADI Open Water Diver Manual (colour loss)',
  ctrl: [['thr', 'حد الرؤية', 'Visible threshold', 1, 50, 1, 10, '%']],
  calc(v) {
    const d = k => Math.log(100 / v.thr) / k;
    return {
      tiles: [['الأحمر', 'Red', d(0.30), 'm', 1],
              ['الأخضر', 'Green', d(0.06), 'm', 0],
              ['الأزرق', 'Blue', d(0.02), 'm', 0]],
      plot: {
        xr: [1, 50], yr: [0, 250], xl: ['حد الرؤية', 'Threshold'], xu: '%', yl: ['عمق الاختفاء', 'Depth of loss'], yu: 'm', legend: true,
        curves: [
          { pts: LAB.series(1, 50, 50, t => Math.log(100 / t) / 0.30), color: '#f87171', name: ['أحمر', 'red'] },
          { pts: LAB.series(1, 50, 50, t => Math.log(100 / t) / 0.06), color: '#4ade80', name: ['أخضر', 'green'] },
          { pts: LAB.series(1, 50, 50, t => Math.log(100 / t) / 0.02), color: '#60a5fa', name: ['أزرق', 'blue'] }
        ],
        marks: [{ x: v.thr, y: d(0.30), color: '#f87171', label: ['حدك', 'your threshold'], val: d(0.30).toFixed(1) + ' m' }]
      }
    };
  }
});
