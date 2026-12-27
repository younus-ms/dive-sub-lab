/* محطة 8 — نسبة الغمر للجسم الطافي
   نسبة الحجم المغمور = كثافة الجسم / كثافة الماء */
LAB.add({
  g: 'press', id: 'floating-fraction',
  t: ['كم يغمر الجسم؟', 'How much floats below?'],
  idea: ['جسم طافٍ يغمر من حجمه بنسبة كثافته إلى كثافة الماء. خشب ٧٠٠ يغمر ٦٨٪ في البحر و٧٠٪ في العذب.',
         'A floating body sinks in by the ratio of its density to the water. Wood at 700 kg/m³ sits 68% under in seawater.'],
  plain: {
    "ar": [
      "الجسم اللي بيطفو مش بيقف فوق الماء: بينزل فيه لحد ما وزن الماء اللي زحه يساوي وزنه بالظبط. عند النقطة دي، نسبة الجزء الغاطس من الحجم بتساوي نسبة كثافة الجسم لكثافة الماء. والكثافة هنا معناها كتلة المتر المكعب الواحد: الحديد حوالي 7850 كجم، الخشب حوالي 700، ماء البحر 1025.",
      "خدها زي مكعب خشب في حوض: خشب كثافته 700 كجم للمتر المكعب في ماء 1000، هيفضل غاطس 70% من حجمه وطالع 30% بس. مش عشان الخشب خفيف بالمعنى العام، لكن لأن نسبة الكثافتين هي اللي بتحدد النسبة اللي تحت السطح.",
      "بالكثافة الافتراضية 700: في البحر 700 ÷ 1025 = 0.683، يعني 68.3% غاطس و31.7% فوق الماء. في الماء العذب 700 ÷ 1000 = 70.0% غاطس. الشاشة بتعرض التلاتة جنب بعض عشان تشوف إن نفس الجسم بيغرق أكتر شوية في البحيرة وبيفضل أعلى شوية في البحر.",
      "الفكرة دي بتفسر ليه السفينة الحديد بتطفو: البدن كله مليان هوا، فمتوسط كثافته أقل من الماء حتى لو الحديد نفسه تقيل. وبتفسر كمان ليه الجزء الأكبر من الجبل الجليدي تحت السطح، وده اللي بيخلي الاصطدام بيه مفاجأة."
    ],
    "en": [
      "A floating body does not sit on top of the water: it settles into it until the weight of the water displaced equals its own weight. At that point the submerged fraction of its volume equals the ratio of the body density to the water density. Density here is simply the mass of one cubic metre: steel near 7850 kg, wood near 700, seawater 1025.",
      "Like a wooden block in a tank: wood at 700 kg per cubic metre in water at 1000 sits 70% under and shows 30% above. Not because wood is light in some vague sense, but because the ratio of the two densities fixes how much stays below the surface.",
      "With the default density of 700: in seawater 700 ÷ 1025 = 0.683, so 68.3% is submerged and 31.7% stays dry. In fresh water 700 ÷ 1000 = 70.0% submerged. The screen puts all three side by side so you can see that the same body sits a little deeper in a lake and a little higher in the sea.",
      "This explains why a steel ship floats: the hull is full of air, so its average density is below water even though steel itself is heavy. It also explains why most of an iceberg sits under the surface, which is what makes hitting one a surprise."
    ]
  },
  eq: 'V_sub/V = ρ_body/ρ_water   ·   freeboard = 1 − V_sub/V',
  simp: ['الجسم متجانس الكثافة وثابت الشكل؛ لا نحسب التوتر السطحي ولا ميل الجسم.',
         'The body has uniform density and fixed shape; surface tension and tilt are ignored.'],
  take: ['كل ١٠ كجم/م³ كثافة زائدة تعني نحو ١٪ غمراً إضافياً في ماء البحر.',
         'Every extra 10 kg/m³ of density means about 1% more of the body sits under seawater.'],
  src: 'OpenStax College Physics, §11.5; Archimedes, On Floating Bodies, prop.5',
  ctrl: [['r', 'كثافة الجسم', 'Body density', 500, 1050, 5, 700, 'kg/m³']],
  calc(v) {
    const f = v.r / LAB.K.rho, ff = v.r / LAB.K.rhoF;
    return {
      tiles: [['غمر في البحر', 'Submerged at sea', 100 * f, '%', 1],
              ['غمر في العذب', 'Submerged in fresh', 100 * ff, '%', 1],
              ['فوق السطح', 'Above water', 100 * (1 - f), '%', 1]],
      plot: {
        xr: [500, 1050], yr: [0, 1.05], xl: ['كثافة الجسم', 'Body density'], xu: 'kg/m³',
        yl: ['نسبة الغمر', 'Submerged fraction'], yu: '×', legend: true,
        curves: [
          { pts: LAB.series(500, 1050, 60, x => x / LAB.K.rho), color: '#38e0c8', name: ['بحر', 'sea'] },
          { pts: LAB.series(500, 1050, 60, x => x / LAB.K.rhoF), color: '#60a5fa', dash: [6, 4], name: ['عذب', 'fresh'] }
        ],
        marks: [{ x: v.r, y: f, label: ['جسمك', 'your body'], val: (100 * f).toFixed(0) + '%' }]
      }
    };
  }
});
