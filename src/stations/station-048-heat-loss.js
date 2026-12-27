/* محطة 48 — فقد الحرارة في الماء
   الماء يسحب الحرارة نحو ٢٥ ضعف الهواء لنفس الفرق الحراري */
LAB.add({
  g: 'equip', id: 'heat-loss',
  t: ['فقد الحرارة في الماء', 'Heat loss in water'],
  idea: ['الماء يوصل الحرارة ٢٥ ضعف الهواء. جسمك يفقد في ماء ٢٠° ما يفقد في هواء ٢٠° أسرع بأكثر من عشرين مرة.',
         'Water conducts heat about 25 times better than air. You lose heat in 20 °C water more than twenty times faster than in 20 °C air.'],
  plain: {
    "ar": [
      "الماء بيسحب الحرارة من جسمك أسرع بكتير من الهوا، لأنه أكثف وأقدر على نقل الحرارة. الفرق مش بسيط: الماء بيسحب حوالي 25 ضعف الهوا لنفس فرق الحرارة. عشان كده 20 درجة في الماء بتحس إنها برد، و20 درجة في الهوا بتبقى لطيفة، والرقم واحد.",
      "زي ما تحط إيد في مية سخنة وإيد في هوا سخن بنفس الدرجة: المية بتحرق أكتر، مش لأنها أسخن، لكن لأنها بتنقل الحرارة أسرع. الجسم في الماء بيفقد بنفس المنطق، والحرارة اللي بيخسرها هي الطاقة اللي بتشغله.",
      "المعادلة: الفقد = معامل الحمل الحراري × المساحة × فرق الحرارة. على 20 درجة ماء: الفقد 585 وات، وفي الهوا بنفس الفرق 23 وات، والفرق 25 مرة. على 45 دقيقة: الطاقة = 585 × 2700 ثانية = 1,580 كيلوجول. الشاشة بتعرض الفقد في الماء والهوا والطاقة الكلية.",
      "الرقم ده هو سبب إن الغواص بيبرد في ماء 20 درجة، وإن غوصة طويلة في ماء دافئ نسبياً بتنهي طاقة الجسم. والبرد مش رفاهية: بيزود استهلاك الغاز، وبيقلل القدرة على القرار، وبيخلي الأعراض تيجي أسرع."
    ],
    "en": [
      "Water pulls heat out of your body far faster than air does, because it is denser and better at carrying heat. The difference is not small: water removes about 25 times as much for the same temperature gap. That is why 20 degrees in water feels cold and 20 degrees in air feels mild, at the same number.",
      "Like putting one hand in hot water and the other in hot air at the same temperature: the water burns more, not because it is hotter but because it moves heat faster. Your body in water loses heat on the same logic, and the heat it loses is the energy that runs it.",
      "The equation: loss = convective coefficient × area × temperature difference. At 20 degrees in water: 585 watts, against 23 watts in air at the same gap, a factor of 25. Over 45 minutes: energy = 585 × 2700 seconds = 1,580 kilojoules. The screen shows the loss in water, the loss in air and the total energy.",
      "That number is why a diver gets cold in 20 degree water, and why a long dive in relatively warm water drains the body's energy. Cold is not a comfort issue: it raises gas consumption, dulls decisions and brings symptoms on faster."
    ]
  },
  eq: 'q = h·A·(T_skin − T_water)   ·   h_water/h_air ≈ 25',
  simp: ['معامل حمل حراري ثابت، وبدون بدلة؛ لا نحسب الحركة ولا التنفس ولا تبريد الرأس.',
         'A fixed convective coefficient and no suit; movement, breathing and head cooling are not modelled.'],
  take: ['البدلة لا تدفّئ، بل تبطئ فقد الحرارة؛ البرد يبدأ في الماء الدافئ نسبياً.',
         'A wetsuit does not heat you, it slows heat loss; cold starts even in fairly warm water.'],
  src: 'OpenStax College Physics, §14.6; NOAA Diving Manual ch.2 (thermal balance)',
  ctrl: [['T', 'حرارة الماء', 'Water temperature', 4, 30, 1, 20, '°C'], ['t', 'الزمن', 'Time', 5, 120, 5, 45, 'min']],
  calc(v) {
    const dT = 33 - v.T, q = 25 * 1.8 * dT;   // واط تقريبي لمساحة 1.8 م²
    return {
      tiles: [['فقد الحرارة', 'Heat loss', q, 'W', 0],
              ['في الهواء', 'In air', q / 25, 'W', 0],
              ['الطاقة في الزمن', 'Energy over the time', q * v.t * 60 / 1000, 'kJ', 0]],
      plot: {
        xr: [4, 30], yr: [0, 1500], xl: ['حرارة الماء', 'Water temperature'], xu: '°C',
        yl: ['فقد الحرارة', 'Heat loss'], yu: 'W', legend: true,
        curves: [
          { pts: LAB.series(4, 30, 52, T => 25 * 1.8 * (33 - T)), color: '#38e0c8', name: ['ماء', 'water'] },
          { pts: LAB.series(4, 30, 52, T => 1.8 * (33 - T)), color: '#60a5fa', dash: [6, 4], name: ['هواء', 'air'] }
        ],
        marks: [{ x: v.T, y: q, label: ['ماؤك', 'your water'], val: q.toFixed(0) + ' W' }]
      }
    };
  }
});
