/* محطة 35 — الفاصل السطحي المطلوب
   كم أنتظر حتى ينزل المتبقي إلى نسبة معيّنة؟ */
LAB.add({
  g: 'deco', id: 'surface-interval',
  t: ['كم أنتظر بين الغوصتين؟', 'How long between dives?'],
  idea: ['لإنزال المتبقي إلى ٣٠٪ بنسيج نصف زمنه ٢٧ دقيقة تنتظر ٤٧ دقيقة. النسيج البطيء يحتاج ساعات.',
         'To bring a 27-minute tissue down to 30% residual you wait 47 minutes. A slow tissue needs hours.'],
  plain: {
    "ar": [
      "لو عايز تنزل المتبقي لنسبة معينة، فيه معادلة بسيطة: كل نصف زمن بيقلل الزيادة للنص. من 100% لـ50% نصف زمن، ولـ25% نصف زمن تاني، وهكذا. عشان كده الحساب بيستخدم لوغاريتم أساسه 2، لأنه بيعد النصّفات.",
      "زي ما تقسم مبلغ مع صاحبك: كل مرة بتنصّف، بعد مرة معاك نص، بعد مرتين ربع، بعد تلاتة تمن. الوصول لـ30% محتاج عدد نصّفات معين، والزمن هو عدد النصّفات × نصف الزمن.",
      "المعادلة: الزمن = نصف الزمن × لوغاريتم أساس 2 لـ(النسبة الابتدائية ÷ النسبة الهدف). من 100% لـ30%: لوغاريتم 2 لـ3.33 = 1.74، × 27 = 47 دقيقة، وده 0.8 ساعة. ولـ10%: لوغاريتم 2 لـ10 = 3.32، × 27 = 90 دقيقة. الشاشة بتعرض الرقمين، والرسم بيوضح النسبة وهي بتنزل مع الفاصل السطحي.",
      "مفيش فاصل «آمن» مطلق: كل ما تنتظر أكتر، الحمل يقل، لكنه مش بيختفي. والنسيج البطيء بياخد ساعات، فغوصة الصبح وغوصة بعد الظهر مش زي غوصتين ورا بعض، حتى لو نفس العمق بالظبط."
    ],
    "en": [
      "To bring the residual down to a chosen fraction there is a simple relation: every half-time halves the load. From 100% to 50% is one half-time, to 25% is another, and so on. That is why the sum uses a logarithm base two, because it counts the halvings.",
      "Like splitting money with a friend: halve it once and you have half, twice and you have a quarter, three times an eighth. Getting to 30% needs a certain number of halvings, and the time is that number times the half-time.",
      "The equation: time = half-time × log base 2 of (starting fraction ÷ target fraction). From 100% to 30%: log2 of 3.33 = 1.74, times 27 = 47 minutes, which is 0.8 hours. To 10%: log2 of 10 = 3.32, times 27 = 90 minutes. The screen shows both, and the curve follows the fraction down through the surface interval.",
      "There is no absolute safe interval: the longer you wait the smaller the load, but it does not vanish. Slow tissue takes hours, so a morning dive and an afternoon dive are not the same as two dives back to back, even at exactly the same depth."
    ]
  },
  eq: 't = t½·log₂(R₀/R_target)',
  simp: ['نسيج واحد ونسبة هدف محددة؛ الجداول تستخدم النسبة الأسوأ بين كل الأنسجة.',
         'One tissue and a chosen target ratio; tables use the worst ratio across all compartments.'],
  take: ['لا يوجد فاصل «آمن» مطلق؛ كل ما تنتظره يقلل الحمل ولا يلغيه.',
         'There is no absolute safe interval; every minute you wait lowers the load but never clears it.'],
  src: 'US Navy Diving Manual Vol.1, ch.9 (repetitive dive procedure)',
  ctrl: [['ht', 'نصف الزمن', 'Half-time', 5, 120, 1, 27, 'min'], ['target', 'النسبة الهدف', 'Target residual', 10, 80, 5, 30, '%']],
  calc(v) {
    const t = v.ht * Math.log2(100 / v.target);
    return {
      tiles: [['الفاصل المطلوب', 'Interval needed', t, 'min', 0],
              ['بالساعات', 'In hours', t / 60, 'h', 1],
              ['لنسبة ١٠٪', 'For 10%', v.ht * Math.log2(10), 'min', 0]],
      plot: {
        xr: [0, 240], yr: [0, 240], xl: ['الفاصل', 'Interval'], xu: 'min', yl: ['المتبقي', 'Residual'], yu: '%',
        curves: [{ pts: LAB.series(0, 240, 96, s => 100 * Math.exp(-Math.LN2 * s / v.ht)), color: '#38e0c8' }],
        hlines: [{ y: v.target, color: '#f59e0b', label: ['هدفك', 'your target'], val: v.target + '%' }],
        marks: [{ x: t, y: v.target, label: ['هنا', 'here'], val: t.toFixed(0) + ' min' }]
      }
    };
  }
});
