/* محطة 67 — عمق السحق
   p_cr = σ_yield·(t/r)/SF ثم نحوّلها إلى عمق */
LAB.add({
  g: 'sub', id: 'crush-depth',
  t: ['عمق السحق', 'Crush depth'],
  idea: ['بسماكة ٥ سم ونصف قطر ٤ أمتار ومعامل أمان ١.٥، ينهار البدن عند نحو ٤٤٠ متراً — وهو قريب من أعماق الغواصات الحقيقية.',
         'With a 5 cm wall, 4 m radius and a safety factor of 1.5, the hull fails near 440 m — close to real submarine limits.'],
  plain: {
    "ar": [
      "عمق السحق هو العمق اللي البدن بينهار فيه. بيتحسب من مقاومة الصلب ومن نسبة السماكة لنصف القطر، ومقسوم على معامل أمان، لأن المهندس مش بيشتغل على الحد نفسه، بيشتغل على مسافة آمنة منه.",
      "زي ما تحسب وزن عربية على كوبري: المهندس مش بيحسب على وزن العربية بالظبط، لكن على وزن أعلى بكتير، عشان الكوبري ما ينهارش لو زاد الحمل. معامل الأمان هو الفرق ده، وهو مش ترف في التصميم.",
      "المعادلة: ضغط الانهيار = مقاومة الصلب × (السماكة ÷ نصف القطر) ÷ معامل الأمان. بسماكة 5 سنتيمتر ونصف قطر 4 متر ومقاومة 550 ميجاباسكال ومعامل 1.5: 550 × (0.05 ÷ 4) ÷ 1.5 = 4.58 ميجاباسكال، يعني 46 بار. والعمق = (46 − 1.013) ÷ 0.1006 = 446 متر. الشاشة بتعرض كمان نسبة السماكة للقطر 0.0063.",
      "معامل الأمان مش ترف: كل 10% زيادة في العمق بتاخد 10% من الهامش. والانهيار في الواقع بيبدأ بالانبعاج مش بالخضوع، وده اللي بتشرحه المحطة اللي بعدها، وده سبب إن البدن الحقيقي بيتبني بحلقات مش بجدار سادة."
    ],
    "en": [
      "Crush depth is the depth at which the hull collapses. It comes from the yield strength of the steel and the ratio of wall thickness to radius, divided by a safety factor, because an engineer does not design to the limit but to a distance from it.",
      "Like calculating a car's weight on a bridge: the engineer does not design for the exact car but for a much heavier one, so the bridge does not come down when the load rises. The safety factor is that margin, and it is not decoration.",
      "The equation: collapse pressure = yield strength × (thickness ÷ radius) ÷ safety factor. With a 5 centimetre wall, a 4 metre radius, 550 megapascals and a factor of 1.5: 550 × (0.05 ÷ 4) ÷ 1.5 = 4.58 megapascals, which is 46 bar. Depth = (46 − 1.013) ÷ 0.1006 = 446 metres. The screen also shows the thickness-to-diameter ratio of 0.0063.",
      "The safety factor is not decoration: every 10% deeper takes 10% of the margin. Real collapse usually begins with buckling rather than yielding, which is what the next station covers, and it is why real hulls are built with frames rather than as a plain wall."
    ]
  },
  eq: 'p_cr = σ_y·(t/r)/SF   ·   d_cr = (p_cr − p₀)/0.1006',
  simp: ['انهيار بالخضوع لا بالانبعاج، وبلا حلقات تقوية؛ الواقع يحكمه الانبعاج أولاً في البدن الطويل.',
         'Yielding failure rather than buckling, with no ring frames; in reality buckling governs a long hull first.'],
  take: ['معامل الأمان ليس ترفاً: كل ١٠٪ زيادة في العمق تستهلك ١٠٪ من الهامش.',
         'The safety factor is not decoration: every 10% more depth uses 10% of the margin.'],
  src: 'Burcher & Rydill (1995); Ross, C.T.F. (2006) Pressure Vessels: external pressure technology',
  ctrl: [['t', 'السماكة', 'Wall thickness', 20, 120, 5, 50, 'mm'], ['r', 'نصف القطر', 'Radius', 2, 7, 0.25, 4, 'm'],
         ['sf', 'معامل الأمان', 'Safety factor', 1, 3, 0.1, 1.5], ['sy', 'مقاومة الصلب', 'Steel yield', 355, 900, 5, 550, 'MPa']],
  calc(v) {
    const pcr = v.sy * 1e6 * (v.t / 1000) / v.r / v.sf;   // باسكال
    const d = (pcr / 1e5 - LAB.K.p0) / 0.1006;
    return {
      tiles: [['ضغط الانهيار', 'Collapse pressure', pcr / 1e5, 'bar', 0],
              ['عمق السحق', 'Crush depth', d, 'm', 0],
              ['نسبة السماكة/القطر', 't/D', v.t / 1000 / (2 * v.r), '—', 4]],
      plot: {
        xr: [20, 120], yr: [0, 1200], xl: ['السماكة', 'Wall thickness'], xu: 'mm',
        yl: ['عمق السحق', 'Crush depth'], yu: 'm',
        curves: [{ pts: LAB.series(20, 120, 50, t => (v.sy * 1e6 * (t / 1000) / v.r / v.sf / 1e5 - LAB.K.p0) / 0.1006), color: '#38e0c8' }],
        marks: [{ x: v.t, y: d, label: ['بدنك', 'your hull'], val: d.toFixed(0) + ' m' }]
      }
    };
  }
});
