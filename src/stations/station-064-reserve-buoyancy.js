/* محطة 64 — الطفو الاحتياطي
   نسبة حجم الخزانات إلى الإزاحة الكلية */
LAB.add({
  g: 'sub', id: 'reserve-buoyancy',
  t: ['الطفو الاحتياطي', 'Reserve buoyancy'],
  idea: ['الطفو الاحتياطي هو حجم الخزانات التي تملؤها للغوص، وعادة ١٠–١٥٪ من الإزاحة. هو ما يرفع الغواصة للسطح عند نفخها.',
         'Reserve buoyancy is the tank volume you flood to dive, usually 10–15% of displacement. It is what lifts the boat when blown.'],
  plain: {
    "ar": [
      "الطفو الاحتياطي هو حجم الخزانات اللي بتتفتح للغوص، وعادة بين 10 و15% من إزاحة الغواصة. هو اللي بيرفعها للسطح لما تنفخه، وهو اللي بيخليها تطفو بأمان وهي على السطح، يعني هو الفرق بين السفينة والغواصة.",
      "زي عوامة النجاة في القارب: مش بتستخدمها في كل رحلة، لكن حجمها هو اللي بيحدد إذا كان القارب هيطفو لو دخلت مية. الطفو الاحتياطي هو العوامة دي، بس جزء من التصميم مش حاجة منفصلة بتتعلق على الجنب.",
      "المعادلة: نسبة الطفو الاحتياطي = حجم الخزانات ÷ الإزاحة × 100. بإزاحة 7,000 متر مكعب ونسبة 12%: الخزانات = 840 متر مكعب. والكتلة المكافئة = 840 × 1.025 = 861 طن، يعني كل متر مكعب خزان بيشيل 1.025 طن. الشاشة بتعرض التلاتة، والرسم بيوضح حجم الخزانات مع النسبة.",
      "كل طفو احتياطي هو وزن مية بتحمله الغواصة معاها: زيادة النسبة بتخلي الغوص أسرع والطفو أأمن، لكنها بتاخد من الحجم الكلي وبتقلل الحمولة. التصميم هو موازنة بين الاتنين، مش اختيار واحد على حساب التاني."
    ],
    "en": [
      "Reserve buoyancy is the tank volume you flood to dive, usually between 10 and 15% of displacement. It is what lifts the boat when blown, and what keeps it safely afloat on the surface, which is the difference between a ship and a submarine.",
      "Like the life ring on a boat: you do not use it every trip, but its size decides whether the boat still floats once water gets in. Reserve buoyancy is that ring, except it is built into the design rather than hanging on the rail.",
      "The equation: reserve percentage = tank volume ÷ displacement × 100. At 7,000 cubic metres of displacement and 12%: tanks = 840 cubic metres. The equivalent mass = 840 × 1.025 = 861 tonnes, so every cubic metre of tank carries 1.025 tonnes. The screen shows all three, and the curve follows tank volume with the percentage.",
      "Every bit of reserve buoyancy is water weight the boat carries with it: a larger share dives faster and floats more safely, but it takes from the total volume and cuts payload. The design balances the two rather than choosing one over the other."
    ]
  },
  eq: 'RB% = V_MBT/V_displacement × 100',
  simp: ['الخزانات هي كل الطفو الاحتياطي، ولا نحسب خزانات الضبط ولا البدن الخارجي النفاذ.',
         'Main ballast tanks are the whole reserve and trim tanks and free-flood spaces are not counted.'],
  take: ['كل طفو احتياطي هو وزن ماء تحمله؛ التصميم يوازن بين الغوص السريع والطفو الآمن.',
         'Every bit of reserve buoyancy is water you carry; design trades fast diving against safe floating.'],
  src: 'Burcher & Rydill (1995), Concepts in Submarine Design; US Naval Institute naval architecture',
  ctrl: [['V', 'الإزاحة', 'Displacement', 1000, 18000, 100, 7000, 'm³'], ['rb', 'نسبة الطفو الاحتياطي', 'Reserve share', 5, 25, 0.5, 12, '%']],
  calc(v) {
    const mbt = v.V * v.rb / 100;
    return {
      tiles: [['حجم الخزانات', 'Tank volume', mbt, 'm³', 0],
              ['ما يعادله', 'Equivalent mass', mbt * LAB.K.rho / 1000, 't', 0],
              ['نسبة الطفو', 'Reserve share', v.rb, '%', 1]],
      plot: {
        xr: [5, 25], yr: [0, 5000], xl: ['نسبة الطفو الاحتياطي', 'Reserve share'], xu: '%',
        yl: ['حجم الخزانات', 'Tank volume'], yu: 'm³',
        curves: [{ pts: LAB.series(5, 25, 40, r => v.V * r / 100), color: '#38e0c8' }],
        marks: [{ x: v.rb, y: mbt, label: ['غواصتك', 'your boat'], val: mbt.toFixed(0) + ' m³' }]
      }
    };
  }
});
