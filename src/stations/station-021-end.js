/* محطة 21 — العمق المكافئ المخدّر END
   الهيليوم غير مخدّر، فنحسب ما تبقّى من النيتروجين والأكسجين */
LAB.add({
  g: 'gas', id: 'end',
  t: ['العمق المكافئ المخدّر', 'Equivalent narcotic depth'],
  idea: ['الهيليوم لا يخدّر، فالتريمكس يخفض العمق المكافئ: ٢١٪ هيليوم عند ٦٠ متراً تنزل بالإحساس إلى نحو ٤٥ متراً.',
         'Helium does not narc, so trimix lowers the equivalent depth: 21% helium at 60 m feels like about 45 m.'],
  plain: {
    "ar": [
      "التخدير بالنيتروجين إحساس بالسكر والاسترخاء الزايد في العمق، وبيقلل قدرتك على القرار. الهيليوم غاز مش بيخدّر، فلو حطيت جزء منه في الخليط، الإحساس بالعمق بيبقى أقل من العمق الحقيقي، والمخ بيفضل صاحي أكتر.",
      "تخيل مؤشر قياس على لوحة: المؤشر ده بيقيس الجزء المخدّر من الخليط بس. الهيليوم بيصفّي الجزء ده، فالمؤشر ينزل. بس ده مش معناه إن كل حاجة بقت آمنة: الأكسجين، وكثافة الغاز، والوقت تحت الماء، كلهم لسه موجودين ومش بيتقاسوا بالمؤشر ده.",
      "المعادلة: العمق المكافئ = (العمق + 10) × (1 − نسبة الهيليوم) − 10. الـ +10 بتحول العمق لضغط مطلق، والـ(1 − نسبة الهيليوم) هي نسبة الغازات المخدّرة الباقية. على 60 متر بـ21% هيليوم: 70 × 0.79 − 10 = 45.3 متر، يعني الإحساس قريب من 45 متر. الشاشة بتعرض كمان التوفير: 60 − 45.3 = 14.7 متر.",
      "ده اللي بيخلي التريمكس خيار الغواصين المحترفين في الأعماق الكبيرة، لكن الهيليوم مش بيحل كل حاجة: بيغيّر جدول الصعود، وبيغلي الغوصة، وبيحتاج تدريب. الرقم اللي على الشاشة بيقول لك إيه اللي اتحسّن، مش إن كل حاجة بقت آمنة."
    ],
    "en": [
      "Nitrogen narcosis feels like being tipsy: relaxed, slow, and worse at decisions. Helium does not narc, so putting some of it in the mix makes the dive feel shallower than it really is, and your head stays clearer.",
      "Think of a gauge on a panel that measures only the narcotic part of the mix. Helium washes that part out, so the needle drops. That does not make everything safe: oxygen, gas density and time under water are all still there, and none of them is measured by that needle.",
      "The equation: equivalent narcotic depth = (depth + 10) × (1 − helium fraction) − 10. The +10 turns depth into absolute pressure, and (1 − helium fraction) is the share of narcotic gas left. At 60 metres with 21% helium: 70 × 0.79 − 10 = 45.3 metres, so the dive feels like about 45 metres. The screen also shows the saving: 60 − 45.3 = 14.7 metres.",
      "That is why trimix is the professional choice at serious depth, but helium does not solve everything: it changes the ascent schedule, it makes the dive expensive, and it needs training. The number on screen tells you what improved, not that everything became safe."
    ]
  },
  eq: 'END = (d + 10)·(1 − F_He) − 10   ·   treating O₂ as narcotic',
  simp: ['نعتبر الأكسجين مخدّراً مثل النيتروجين (رأي متحفظ شائع)، ولا نحسب أثر كثافة الغاز ولا الحد الأقصى للعمق.',
         'Oxygen is counted as narcotic like nitrogen (a common conservative choice); gas density effects and the depth limit are not included.'],
  take: ['الهيليوم لا يزيل الخطر، يزيل التخدير فقط؛ يبقى ضغط الأكسجين والنيتروجين في الحساب.',
         'Helium removes the narcosis, not the risk; oxygen and nitrogen pressure still count.'],
  src: 'IANTD Trimix standards; NOAA Diving Manual, 4th ed., ch.4 (mixed gas)',
  ctrl: [['d', 'العمق', 'Depth', 20, 120, 1, 60, 'm'], ['he', 'نسبة الهيليوم', 'Helium fraction', 0, 0.80, 0.01, 0.21]],
  calc(v) {
    const end = (v.d + 10) * (1 - v.he) - 10;
    return {
      tiles: [['العمق المكافئ', 'Equivalent narcotic depth', end, 'm', 1],
              ['الفرق', 'Saving', v.d - end, 'm', 1],
              ['نسبة الهيليوم', 'Helium', 100 * v.he, '%', 0]],
      plot: {
        xr: [0, 0.8], yr: [0, 120], xl: ['نسبة الهيليوم', 'Helium fraction'], yl: ['العمق المكافئ', 'Equivalent narcotic depth'], yu: 'm', legend: true,
        curves: [{ pts: LAB.series(0, 0.8, 40, h => (v.d + 10) * (1 - h) - 10), color: '#38e0c8', name: ['END', 'END'] },
                 { pts: LAB.series(0, 0.8, 40, () => v.d), color: '#64748b', dash: [5, 4], name: ['العمق نفسه', 'actual depth'] }],
        marks: [{ x: v.he, y: end, label: ['خليطك', 'your mix'], val: end.toFixed(0) + ' m' }]
      }
    };
  }
});
