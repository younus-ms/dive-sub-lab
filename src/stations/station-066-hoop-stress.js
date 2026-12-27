/* محطة 66 — إجهاد البدن
   σ = p·r/t للأسطوانة تحت ضغط خارجي */
LAB.add({
  g: 'sub', id: 'hoop-stress',
  t: ['إجهاد البدن', 'Hull stress'],
  idea: ['الإجهاد في جدار الأسطوانة = الضغط × نصف القطر ÷ السماكة. نصف قطر ٤ أمتار وسماكة ٥ سم عند ٣٠ بار تعطي ٢٤٠ ميجاباسكال.',
         'Stress in a cylinder wall is pressure times radius over thickness. A 4 m radius and 5 cm wall at 30 bar gives 240 MPa.'],
  plain: {
    "ar": [
      "جدار البدن بيتحمل ضغط الماء، والإجهاد في الجدار بيعتمد على الضغط ونصف القطر وسماكة الجدار. العلاقة اسمها إجهاد الحلقة: الإجهاد = الضغط × نصف القطر ÷ السماكة، والنتيجة بوحدة اسمها ميجاباسكال، وهي وحدة ضغط في المعدن.",
      "زي ما تلف شريط لاصق حوالين علبة: لو العلبة كبيرة والضغط عالي، الشريط بيتشد أكتر، ولو حطيت طبقات أكتر، كل طبقة بتشيل جزء أقل. السماكة هي عدد الطبقات، ونصف القطر هو حجم العلبة، والضغط هو اللي جوه.",
      "المعادلة: الإجهاد = الضغط × نصف القطر ÷ السماكة. على 30 بار، يعني 3 ميجاباسكال، ونصف قطر 4 متر وسماكة 5 سنتيمتر: 3,000,000 × 4 ÷ 0.05 = 240 ميجاباسكال. ومقاومة الصلب 550 ميجاباسكال، يعني الإجهاد 44% من الحد. الشاشة بتعرض التلاتة، والرسم بيوضح الإجهاد مع السماكة.",
      "السماكة هي كل حاجة: مضاعفة السماكة بتنصّف الإجهاد، ولهذا الغواصة بتعمق أكتر بجودة الصلب مش بحجمها. والفتحات والأبواب هي اللي بتخلي الحساب أعقد في الواقع، لأن الإجهاد بيتجمع عند الحواف، وده اللي بيتعامل معاه المهندس بحلقات تقوية."
    ],
    "en": [
      "The hull wall carries the water pressure, and the stress in that wall depends on the pressure, the radius and the wall thickness. The relation is called hoop stress: stress = pressure × radius ÷ thickness, and the result comes in megapascals, a pressure unit used for metals.",
      "Like wrapping tape around a can: a bigger can under more pressure stretches the tape more, and more layers mean each layer carries less. Thickness is the number of layers, radius is the size of the can, and pressure is what is inside pushing out.",
      "The equation: stress = pressure × radius ÷ thickness. At 30 bar, which is 3 megapascals, with a 4 metre radius and a 5 centimetre wall: 3,000,000 × 4 ÷ 0.05 = 240 megapascals. Steel yields at 550 megapascals, so the stress is 44% of the limit. The screen shows all three, and the curve follows stress with thickness.",
      "Thickness is everything: double it and the stress halves, which is why submarines go deeper on better steel rather than on size. Hatches and openings are what make the real calculation harder, because stress concentrates at edges, and that is what stiffening rings are for."
    ]
  },
  eq: 'σ = p·r/t   ·   p in Pa, r and t in m',
  simp: ['أسطوانة رقيقة الجدار بلا تقوية حلقية ولا فتحات؛ البدن الحقيقي به حلقات وأبواب وتوزيع إجهاد معقد.',
         'A thin-walled cylinder with no ring stiffeners or openings; a real hull has frames, hatches and complex stress paths.'],
  take: ['السماكة هي كل شيء: مضاعفة السماكة تنصّف الإجهاد، ولهذا يزداد عمق الغواصة بجودة الصلب لا بحجمها.',
         'Thickness is everything: doubling it halves the stress, which is why depth comes from steel quality, not size.'],
  src: 'Young, Budynas & Nisbett, Roark\'s Formulas for Stress and Strain (thin cylinder); Burcher & Rydill (1995)',
  ctrl: [['p', 'الضغط الخارجي', 'External pressure', 5, 80, 1, 30, 'bar'], ['r', 'نصف القطر', 'Radius', 2, 7, 0.25, 4, 'm'],
         ['t', 'السماكة', 'Wall thickness', 10, 120, 5, 50, 'mm']],
  calc(v) {
    const s = v.p * 1e5 * v.r / (v.t / 1000);
    return {
      tiles: [['الإجهاد', 'Stress', s / 1e6, 'MPa', 0],
              ['من مقاومة الصلب', 'Of yield (550 MPa)', 100 * s / 550e6, '%', 0],
              ['الضغط', 'Pressure', v.p, 'bar', 0]],
      plot: {
        xr: [10, 120], yr: [0, 1200], xl: ['السماكة', 'Wall thickness'], xu: 'mm',
        yl: ['الإجهاد', 'Stress'], yu: 'MPa',
        hlines: [{ y: 550, color: '#f87171', label: ['حد الصلب 550', 'steel yield 550'] }],
        curves: [{ pts: LAB.series(10, 120, 55, t => v.p * 1e5 * v.r / (t / 1000) / 1e6), color: '#38e0c8' }],
        marks: [{ x: v.t, y: s / 1e6, label: ['بدنك', 'your hull'], val: (s / 1e6).toFixed(0) + ' MPa' }]
      }
    };
  }
});
