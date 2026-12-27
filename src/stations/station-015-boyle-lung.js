/* محطة 15 — رئة كاملة عند العمق
   بويل: p1V1 = p2V2 */
LAB.add({
  g: 'gas', id: 'boyle-lung',
  t: ['رئة كاملة عند العمق', 'A full lung at depth'],
  idea: ['٢ لتر من الهواء عند السطح تصبح ١ لتر عند ١٠ أمتار و٠.٥ لتر عند ٣٠ متراً — ولهذا لا تملأ رئتك ثم تصعد.',
         'Two litres of air at the surface become one litre at 10 m and half a litre at 30 m — the reason you never hold a full breath and ascend.'],
  plain: {
    "ar": [
      "الرئة حجرة هوا مرنة، والهوا اللي جواها بيتعرض لضغط الماء. عند 10 متر الضغط ضعف السطح، فالهوا بيتقلص للنص؛ وعند 30 متر بيتقلص للربع. ولو حبست نفسك وأنت طالع، الهوا بيتمدد بنفس النسبة، ولو مش لاقي مخرج بيخرج من مكان مش المفروض يخرج منه.",
      "زي بالون مقفول أخدته معاك لقاع حمام سباحة عميق: على السطح منفوخ، وتحت بيصغر عشان الضغط. لو طلعت بيه مقفول من غير ما تسيب الهوا يخرج، هيرجع لحجمه الأصلي في ثانية. الرئة أضعف من البالون بكتير، والنسبة اللي بتخلي البالون ينفجر هي اللي بتمزق النسيج.",
      "بالحجم الافتراضي 2 لتر والعمق 20 متر: الضغط = 1.013 + 0.1006 × 20 = 3.02 بار. الحجم = 2 × (1.013 ÷ 3.02) = 0.67 لتر. يعني 34% من الحجم الأصلي، والضغط الزايد فوق السطح 2.01 بار. الرسم بيوضح الحجم وهو بيقل مع العمق، والعلامة بتقف عند العمق اللي انت عليه.",
      "الرقم ده هو سبب قاعدة «متطلعش وأنت حابس نفسك»: نسبة 2:1 كفاية لتمزق في الرئة، وده مش محتاج عمق كبير. نفس المعادلة اللي بتحسب فقاعة صغيرة هي اللي بتحسب رئتك، والفرق إن الفقاعة بتتصلح والرئة لأ."
    ],
    "en": [
      "The lung is a flexible air space, and the air inside it is exposed to water pressure. At 10 metres the pressure is twice the surface, so the air squeezes to half its volume; at 30 metres it squeezes to a quarter. Hold your breath on the way up and the air expands by the same ratio, and if it has no way out it leaves through something that was not built to be a door.",
      "Like a sealed balloon taken to the bottom of a deep pool: inflated at the surface, smaller below because of the pressure. Bring it up sealed and it returns to its original size in a second. The lung is far weaker than the balloon, and the ratio that bursts the balloon is the ratio that tears tissue.",
      "With the default 2 litres at 20 metres: pressure = 1.013 + 0.1006 × 20 = 3.02 bar. Volume = 2 × (1.013 ÷ 3.02) = 0.67 litres, which is 34% of the original, and the added pressure above the surface is 2.01 bar. The drawing follows the volume down with depth, with the marker at the depth you set.",
      "That number is the reason for the rule about never holding your breath while ascending: a 2:1 ratio is enough to tear a lung, and it does not need a great depth. The same equation that sizes a small bubble sizes your lung, except a bubble can be replaced."
    ]
  },
  eq: 'p₁·V₁ = p₂·V₂   ·   V₂ = V₁·p₀/p(d)',
  simp: ['الحرارة ثابتة والغاز مثالي؛ لا نحسب ذوبان الغاز في الدم أثناء الصعود.',
         'Temperature is constant and the gas is ideal; gas dissolving into blood during the ascent is not modelled.'],
  take: ['خطر الصعود مع حبس النفس يبدأ من ١٠ أمتار؛ النسبة ٢:١ تكفي لتمزق رئوي.',
         'The danger of an ascent on a held breath starts at 10 m; a 2:1 ratio is enough to tear a lung.'],
  src: 'Boyle, R. (1662); US Navy Diving Manual Vol.1, §2-2; PADI Open Water Diver Manual',
  ctrl: [['V', 'حجم الرئة', 'Lung volume', 1, 6, 0.1, 2, 'L'], ['d', 'العمق', 'Depth', 0, 40, 1, 20, 'm']],
  calc(v) {
    const P = LAB.K.p0 + LAB.K.rho * LAB.K.g * v.d / 1e5, V2 = v.V * LAB.K.p0 / P;
    return {
      tiles: [['الحجم عند العمق', 'Volume at depth', V2, 'L', 2],
              ['نسبة الانضغاط', 'Compression', V2 / v.V, '×', 2],
              ['فرق الضغط', 'Pressure added', P - LAB.K.p0, 'bar', 2]],
      plot: {
        xr: [0, 40], yr: [0, 6.5], xl: ['العمق', 'Depth'], xu: 'm', yl: ['حجم الرئة', 'Lung volume'], yu: 'L',
        curves: [{ pts: LAB.series(0, 40, 80, d => v.V * LAB.K.p0 / (LAB.K.p0 + LAB.K.rho * LAB.K.g * d / 1e5)), color: '#38e0c8' }],
        marks: [{ x: v.d, y: V2, label: ['هنا', 'here'], val: V2.toFixed(2) + ' L' }]
      }
    };
  }
});
