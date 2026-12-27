/* محطة 20 — العمق المكافئ للهواء EAD
   EAD = (FN2/0.79)(d+10) − 10 */
LAB.add({
  g: 'gas', id: 'ead',
  t: ['العمق المكافئ للهواء', 'Equivalent air depth'],
  idea: ['EAN32 عند ٣٠ متراً يكافئ الهواء عند ٢٤ متراً تقريباً من ناحية النيتروجين — هذا هو الربح الحقيقي للنيتروكس.',
         'EAN32 at 30 m behaves like air at about 24 m as far as nitrogen goes — that is the real gain from nitrox.'],
  plain: {
    "ar": [
      "النيتروكس مش بيخليك تنزل أعمق، هو بيقلل النيتروجين في الخليط. وعشان تعرف جسمك هيحس بإيه، بنحوّل غوصتك للعمق اللي بيعمل نفس تأثير النيتروجين لو كنت بالهوا العادي، والرقم ده اسمه العمق المكافئ للهوا.",
      "زي تحويل عملة: مش مهم معاك جنيه ولا دولار، المهم الشغل الحقيقي اللي بتشتريه. العمق المكافئ هو «سعر» غوصتك بعملة الهوا العادي، عشان تقدر تقارنها بالجداول اللي اتعلمتها وتقرر على أساس سليم.",
      "المعادلة: العمق المكافئ = (نسبة النيتروجين ÷ 0.79) × (العمق + 10) − 10، لأن 0.79 هي نسبة النيتروجين في الهوا العادي، و+10 بتحول العمق لضغط. بخليط 32% على 30 متر: النيتروجين = 68%، يبقى (0.68 ÷ 0.79) × 40 − 10 = 24.4 متر. التوفير = 30 − 24.4 = 5.6 متر، والشاشة بتعرض نسبة النيتروجين 68% جنب الرقمين.",
      "الفرق 5.6 متر مش رفاهية: هو اللي بيحوّل غوصة قريبة من الحد لغوصة مريحة، وهو اللي بيخلي الجدول يديك وقت أطول. بس الربح ده مقابله حد عمق أقل بسبب الأكسجين، والاتنين لازم يتحسبوا مع بعض وإلا هتبدل مشكلة بمشكلة."
    ],
    "en": [
      "Nitrox does not let you go deeper; it lowers the nitrogen in the mix. To know what your body actually experiences, the dive is converted to the depth that would produce the same nitrogen effect on ordinary air, and that number is the equivalent air depth.",
      "Like converting currency: it does not matter whether you hold pounds or dollars, what matters is what the money buys. The equivalent air depth is the price of your dive in air currency, so you can compare it against the tables you already know and decide on solid ground.",
      "The equation: equivalent air depth = (nitrogen fraction ÷ 0.79) × (depth + 10) − 10, because 0.79 is the nitrogen fraction of ordinary air and the +10 converts depth into pressure. With a 32% mix at 30 metres: nitrogen = 68%, so (0.68 ÷ 0.79) × 40 − 10 = 24.4 metres. The saving is 30 − 24.4 = 5.6 metres, and the screen shows the 68% nitrogen fraction beside both numbers.",
      "Those 5.6 metres are not a luxury: they turn a dive close to the limit into a comfortable one, and they let the table give you more time. The gain comes with a lower depth ceiling because of the oxygen, and the two have to be worked out together or you trade one problem for another."
    ]
  },
  eq: 'EAD = (F_N₂/0.79)·(d + 10) − 10   ·   F_N₂ = 1 − F_O₂',
  simp: ['قاعدة ١٠ أمتار لكل بار، والجدول المستخدم جدول هواء قياسي؛ لا نحسب فروق نصف الزمن الفردية.',
         'The 10 m per bar rule and a standard air table are used; individual half-time differences are not modelled.'],
  take: ['النيتروكس يشتري وقتاً لا عمقاً: يقلل النيتروجين ويعطي غوصة أطول عند نفس العمق.',
         'Nitrox buys time, not depth: it lowers nitrogen and gives a longer dive at the same depth.'],
  src: 'NOAA Diving Manual, 4th ed., ch.4; PADI Enriched Air Diver Manual (EAD table)',
  ctrl: [['d', 'العمق', 'Depth', 10, 40, 1, 30, 'm'], ['f', 'نسبة الأكسجين', 'Oxygen fraction', 0.21, 0.40, 0.01, 0.32]],
  calc(v) {
    const fn2 = 1 - v.f, ead = (fn2 / 0.79) * (v.d + 10) - 10;
    return {
      tiles: [['العمق المكافئ', 'Equivalent air depth', ead, 'm', 1],
              ['الفرق', 'Saving', v.d - ead, 'm', 1],
              ['النيتروجين', 'Nitrogen fraction', 100 * fn2, '%', 0]],
      plot: {
        xr: [10, 40], yr: [0, 45], xl: ['العمق الفعلي', 'Actual depth'], xu: 'm',
        yl: ['العمق المكافئ', 'Equivalent air depth'], yu: 'm', legend: true,
        curves: [{ pts: LAB.series(10, 40, 30, d => ((1 - v.f) / 0.79) * (d + 10) - 10), color: '#38e0c8', name: ['EAD', 'EAD'] },
                 { pts: LAB.series(10, 40, 30, d => d), color: '#64748b', dash: [5, 4], name: ['العمق نفسه', 'depth itself'] }],
        marks: [{ x: v.d, y: ead, label: ['هنا', 'here'], val: ead.toFixed(1) + ' m' }]
      }
    };
  }
});
