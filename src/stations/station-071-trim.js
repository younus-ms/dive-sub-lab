/* محطة 71 — التريم (ميزان الغواصة)
   عزم = وزن × مسافة، والزاوية تتناسب مع العزم */
LAB.add({
  g: 'sub', id: 'trim',
  t: ['تريم الغواصة', 'Submarine trim'],
  idea: ['نقل طن من المقدمة إلى المؤخرة يخلق عزماً يرفع المقدمة. الزاوية تعتمد على العزم ومقاومة البدن للميل.',
         'Moving a tonne from bow to stern creates a moment that lifts the bow. The angle depends on the moment and the hull\'s resistance to trim.'],
  plain: {
    "ar": [
      "تريم الغواصة معناه ميلها للأمام أو للخلف. الميل بيتعمل بنقل وزن من مكان لمكان: لو نقلت طن من المقدمة للمؤخرة، المقدمة تطلع والمؤخرة تنزل. الرقم المهم هنا مش الوزن لوحده، لكن الوزن مضروب في المسافة، واسمه العزم.",
      "زي ما تحمل شنطة في إيد واحدة: نفس الوزن، لكن لو بعدت الشنطة عن جسمك، الميل بيزيد. العزم مش الوزن لوحده، هو الوزن × المسافة من نقطة الارتكاز، وعشان كده سنتيمتر في الطرف بيفرق أكتر من متر في النص.",
      "المعادلة: العزم = الوزن × المسافة، والزاوية = العزم ÷ (الإزاحة × طول المقاومة). بنقل 2 طن مسافة 30 متر: العزم = 60 طن·متر. على إزاحة 7,000 طن وطول مقاومة 90 متر: الزاوية = 60 ÷ (7,000 × 90) = 0.0000954 راديان، يعني 0.0055 درجة، والشاشة بتعرضها 0.01. الرسم بيوضح الزاوية مع الوزن المنقول.",
      "الرقم صغير لأن الغواصة ضخمة، لكنه مش مهمل: توزيع الأحمال اليومي بيغيّر الميل بدرجات كاملة، عشان كده الغواصة بتوزن بالعزم مش بالكتل. وده اللي بيخلي توزيع الوزن على متن الغواصة شغل يومي مش حساب مرة واحدة."
    ],
    "en": [
      "Trim is the bow-up or bow-down tilt of a submarine. The tilt comes from moving weight: shift a tonne from bow to stern and the bow rises while the stern settles. The figure that matters is not the weight alone but weight times distance, which is called the moment.",
      "Like carrying a bag in one hand: the same weight, but hold it further from your body and the lean grows. A moment is weight times distance from the pivot, which is why a centimetre at the end counts for more than a metre in the middle.",
      "The equation: moment = weight × distance, and angle = moment ÷ (displacement × the resisting length). Moving 2 tonnes over 30 metres gives a moment of 60 tonne-metres. At 7,000 tonnes displacement and a 90 metre resisting length: angle = 60 ÷ (7,000 × 90) = 0.0000954 radians, or 0.0055 degrees, shown as 0.01. The curve follows the angle with the weight moved.",
      "The number is small because the boat is enormous, but it is not trivial: day-to-day load movement changes trim by whole degrees, which is why a submarine is trimmed by moments rather than by masses. That is what makes weight distribution on board a daily job rather than a one-off calculation."
    ]
  },
  eq: 'M = m·d   ·   θ ≈ M/(Δ·GM_L)   ·   in degrees',
  simp: ['زوايا صغيرة (أقل من ١٠ درجات) وخط مائي مستطيل؛ لا نحسب توزيع الكتل ولا أثر الدفات.',
         'Small angles (under 10°) and a rectangular waterplane; mass distribution and plane effects are not modelled.'],
  take: ['الغواصة تُوزن بالعزم لا بالكتل؛ سنتيمتر إزاحة في الطرف يغيّر الميل أكثر من طن في الوسط.',
         'A submarine is trimmed by moments, not masses; a centimetre at the end changes the angle more than a tonne amidships.'],
  src: 'Burcher & Rydill (1995), ch.4 (trim and stability); US Naval Institute naval architecture',
  ctrl: [['m', 'الوزن المنقول', 'Weight moved', 0.1, 20, 0.1, 2, 't'], ['d', 'المسافة', 'Distance', 5, 80, 1, 30, 'm'],
         ['disp', 'الإزاحة', 'Displacement', 1000, 18000, 100, 7000, 't'], ['gml', 'طول المقاومة', 'Trim resistance', 30, 150, 5, 90, 'm']],
  calc(v) {
    const M = v.m * v.d, th = M / (v.disp * v.gml) * 180 / Math.PI;
    return {
      tiles: [['العزم', 'Moment', M, 't·m', 1],
              ['زاوية الميل', 'Trim angle', th, '°', 2],
              ['ما يعادلها', 'Equivalent', th * 60, 'arcmin', 0]],
      plot: {
        xr: [0.1, 20], yr: [0, 5], xl: ['الوزن المنقول', 'Weight moved'], xu: 't',
        yl: ['زاوية الميل', 'Trim angle'], yu: '°',
        curves: [{ pts: LAB.series(0.1, 20, 50, m => m * v.d / (v.disp * v.gml) * 180 / Math.PI), color: '#38e0c8' }],
        marks: [{ x: v.m, y: th, label: ['حالتك', 'your case'], val: th.toFixed(2) + '°' }]
      }
    };
  }
});
