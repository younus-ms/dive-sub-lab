/* محطة 49 — عزل البدلة
   كل ١ مم نيوبرين يعطي نحو ٠.١٥ clo، وفقد الحرارة يتناسب عكسياً مع العزل */
LAB.add({
  g: 'equip', id: 'wetsuit-insulation',
  t: ['عزل البدلة', 'Wetsuit insulation'],
  idea: ['البدلة تعمل بحبس طبقة ماء رقيقة تسخنها، لا بمنع الماء. كل ملّيمتر يضيف عزلاً ويقلل الفقد بنسبة.',
         'A wetsuit works by trapping a thin layer of water you warm, not by keeping water out. Each millimetre adds insulation and cuts loss.'],
  plain: {
    "ar": [
      "البدلة مش بتدفّي، هي بتأخّر فقد الحرارة. بتعمل ده بحبس طبقة مية رقيقة بين جسمك والنيوبرين، وجسمك بيسخّن الطبقة دي، والنيوبرين بيمنع الحرارة إنها تهرب بسرعة. عشان كده البدلة الفضفاضة أسوأ من الملائمة: المية بتتغير والطبقة السخنة بتضيع.",
      "زي ما تلف نفسك ببطانية خفيفة: البطانية مش بتولّد حرارة، هي بتمنع الحرارة اللي جسمك بيعملها إنها تهرب. البدلة نفس الفكرة، بس بطبقة مية بدل الهوا المحبوس.",
      "المعادلة: الفقد = المساحة × فرق الحرارة ÷ (0.155 × العزل). والعزل بالـclo = 0.15 × السماكة بالمليمتر. بدلة 5 مم: 0.75 clo، وفرق حرارة 15 درجة (جسمك 33 والماء 18): الفقد = 1.8 × 15 ÷ (0.155 × 0.75) = 232 وات. وبدلة 0.4 clo، حوالي 2.7 مم، بتفقد 435 وات، يعني بدلتك بتوفر 53% من الفقد. الشاشة بتعرض العزل والفقد والنسبة.",
      "السماكة بتشتري وقت، لكن العزل الحقيقي بيتأثر بالانضغاط في العمق وبالمية اللي بتتحرك جوه البدلة. عشان كده بدلة ملائمة أنشف وأدفى من بدلة أسمك فضفاضة، وده اللي بيتقاس في المية مش على الورق."
    ],
    "en": [
      "A wetsuit does not heat you, it slows the loss. It does that by trapping a thin layer of water between you and the neoprene, your body warms that layer, and the neoprene stops the heat escaping quickly. That is why a loose suit is worse than a fitting one: the water turns over and the warm layer is lost.",
      "Like wrapping yourself in a light blanket: the blanket does not make heat, it stops the heat your body makes from leaving. The suit is the same idea, with a layer of trapped water instead of trapped air.",
      "The equation: loss = area × temperature difference ÷ (0.155 × insulation). Insulation in clo = 0.15 × thickness in millimetres. A 5 mm suit: 0.75 clo, with a 15 degree gap (body 33, water 18): loss = 1.8 × 15 ÷ (0.155 × 0.75) = 232 watts. A 0.4 clo suit, about 2.7 mm, loses 435 watts, so your suit saves 53% of the loss. The screen shows insulation, loss and the percentage.",
      "Thickness buys time, but real insulation is affected by compression at depth and by water moving inside the suit. That is why a fitting suit is drier and warmer than a thicker loose one, and that is measured in the water rather than on paper."
    ]
  },
  eq: 'q = A·ΔT/(0.155·clo)   ·   clo ≈ 0.15·thickness_mm',
  simp: ['عزل خطي مع السماكة، ولا انضغاط للبدلة مع العمق ولا ماء متجدد؛ يقل العزل فعلياً في العمق.',
         'Insulation is linear with thickness with no compression at depth and no water exchange; in reality insulation drops with depth.'],
  take: ['بدلة سميكة فضفاضة أسوأ من رقيقة ملائمة؛ الماء المتجدد يهدم العزل كله.',
         'A thick loose suit is worse than a thin fitting one; flushing water destroys the insulation.'],
  src: 'ISO 11092 (thermal resistance, clo); NOAA Diving Manual ch.2 (exposure suits)',
  ctrl: [['th', 'سماكة البدلة', 'Suit thickness', 1, 9, 0.5, 5, 'mm'], ['T', 'حرارة الماء', 'Water temperature', 4, 30, 1, 18, '°C']],
  calc(v) {
    const clo = 0.15 * v.th, q = 1.8 * (33 - v.T) / (0.155 * clo);
    return {
      tiles: [['العزل', 'Insulation', clo, 'clo', 2],
              ['فقد الحرارة', 'Heat loss', q, 'W', 0],
              ['مقارنة ببدلة ٠.٤ clo', 'Against a 0.4 clo suit', 100 * q / (1.8 * (33 - v.T) / (0.155 * 0.4)), '%', 0]],
      plot: {
        xr: [1, 9], yr: [0, 1200], xl: ['سماكة البدلة', 'Suit thickness'], xu: 'mm',
        yl: ['فقد الحرارة', 'Heat loss'], yu: 'W',
        curves: [{ pts: LAB.series(1, 9, 32, th => 1.8 * (33 - v.T) / (0.155 * 0.15 * th)), color: '#38e0c8' }],
        marks: [{ x: v.th, y: q, label: ['بدلتك', 'your suit'], val: q.toFixed(0) + ' W' }]
      }
    };
  }
});
