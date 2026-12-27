/* محطة 17 — دالتون والأكسجين
   الضغط الجزئي = النسبة × الضغط المطلق */
LAB.add({
  g: 'gas', id: 'dalton-o2',
  t: ['دالتون: ضغط الأكسجين', 'Dalton: oxygen partial pressure'],
  idea: ['٢١٪ أكسجين في الهواء تعني ٠.٢١ بار عند السطح، لكن ١.٠٥ بار عند ٤٠ متراً — وهذا قرب حد السمية الحاد.',
         '21% oxygen in air means 0.21 bar at the surface, but 1.05 bar at 40 m — close to the acute toxicity limit.'],
  plain: {
    "ar": [
      "كل غاز في الخليط بيدوس بضغطه الخاص، والضغط الكلي هو مجموع الضغوط الجزئية. الأكسجين في الهوا 21%، فلو الضغط الكلي 1 بار، الضغط الجزئي للأكسجين 0.21 بار. الجسم بيتفاعل مع الضغط الجزئي ده، مش مع النسبة، وده الفرق اللي بيغير كل حاجة في العمق.",
      "تخيل كوباية شاي وانت بتزود سكر: النسبة هي هي، بس الكوباية الكبيرة فيها سكر أكتر من الصغيرة. عند العمق الكوباية بتكبر، فالضغط الكلي بيزيد، والأكسجين اللي خلاياك بتشوفه بيزيد حتى لو النسبة ما اتغيرتش ولا مليمتر.",
      "على 30 متر: الضغط المطلق = 1.013 + 0.1006 × 30 = 4.03 بار. الضغط الجزئي للأكسجين = 0.21 × 4.03 = 0.85 بار، وده 60% من حد 1.4 بار اللي الغواصين بيستخدموه كسقف. الشاشة بتعرض التلاتة، والرسم بيوضح إن نفس النسبة بتديك ضغط جزئي مختلف على كل عمق، والعلامة بتتحرك مع العمق اللي بتختاره.",
      "اللي بيحدد غوصتك مش العمق ولا نسبة الأسطوانة، لكن الضغط الجزئي. نفس الهوا آمن على 20 متر وخطر على 60، والفرق كله في رقم واحد بيتحسب في ثانية قبل ما تنزل."
    ],
    "en": [
      "Each gas in a mix presses with its own share, and the total pressure is the sum of those partial pressures. Oxygen is 21% of air, so at a total pressure of 1 bar the partial pressure of oxygen is 0.21 bar. Your body responds to that partial pressure, not to the percentage, and that difference changes everything at depth.",
      "Think of a glass of tea and how much sugar goes in: the ratio is the same, but a big glass holds more sugar than a small one. At depth the glass grows, the total pressure rises, and the oxygen your cells see increases even though the percentage has not moved a hair.",
      "At 30 metres: absolute pressure = 1.013 + 0.1006 × 30 = 4.03 bar. Oxygen partial pressure = 0.21 × 4.03 = 0.85 bar, which is 60% of the 1.4 bar ceiling divers commonly use. The screen shows all three, and the drawing shows the same percentage producing a different partial pressure at every depth, with the marker moving as you change depth.",
      "What limits a dive is not depth and not the tank percentage, but partial pressure. The same air is safe at 20 metres and dangerous at 60, and the whole difference sits in one number you work out in a second before entry."
    ]
  },
  eq: 'pO₂ = F_O₂·p_abs   ·   air: F_O₂ = 0.21',
  simp: ['الخليط ثابت النسبة ولا يستهلكه الجسم في هذه الحسبة؛ تجاهلنا بخار الماء في الرئة.',
         'The mix fraction is fixed and not consumed in this sum; water vapour in the lungs is ignored.'],
  take: ['ما يحدّ الغوص ليس العمق بل الضغط الجزئي؛ نفس الغاز آمن عند ٢٠ متراً وخطر عند ٦٠.',
         'What limits a dive is not depth but partial pressure; the same gas is safe at 20 m and dangerous at 60.'],
  src: 'Dalton, J. (1801); NOAA Diving Manual, 4th ed., ch.4 (oxygen limits)',
  ctrl: [['d', 'العمق', 'Depth', 0, 60, 1, 30, 'm'], ['f', 'نسبة الأكسجين', 'Oxygen fraction', 0.21, 0.40, 0.01, 0.21, '']],
  calc(v) {
    const P = LAB.K.p0 + LAB.K.rho * LAB.K.g * v.d / 1e5, pO2 = v.f * P;
    return {
      tiles: [['الضغط الجزئي', 'Partial pressure', pO2, 'bar', 2],
              ['الضغط المطلق', 'Absolute pressure', P, 'bar', 2],
              ['نسبة إلى ١.٤', 'Against 1.4 limit', 100 * pO2 / 1.4, '%', 0]],
      plot: {
        xr: [0, 60], yr: [0, 1.6], xl: ['العمق', 'Depth'], xu: 'm', yl: ['ضغط الأكسجين', 'Oxygen pressure'], yu: 'bar',
        hlines: [{ y: 1.4, color: '#f87171', label: ['حد الغوص 1.4', 'dive limit 1.4'] },
                 { y: 1.6, color: '#ef4444', label: ['حد الطوارئ 1.6', 'emergency 1.6'] }],
        curves: [{ pts: LAB.series(0, 60, 60, d => v.f * (LAB.K.p0 + LAB.K.rho * LAB.K.g * d / 1e5)), color: '#38e0c8' }],
        marks: [{ x: v.d, y: pO2, label: ['هنا', 'here'], val: pO2.toFixed(2) + ' bar' }]
      }
    };
  }
});
