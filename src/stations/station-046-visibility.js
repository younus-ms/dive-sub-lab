/* محطة 46 — الرؤية والتباين
   التباين يقل أُسّياً، والحد ٢٪ يعطي عمق سيكي */
LAB.add({
  g: 'equip', id: 'visibility',
  t: ['الرؤية والتباين', 'Visibility and contrast'],
  idea: ['جسم أبيض على خلفية داكنة يفقد تباينه أُسّياً. عندما يصل التباين إلى ٢٪ يختفي — وهذا عمق سيكي تقريباً.',
         'A white object on a dark background loses contrast exponentially. When contrast reaches 2% it vanishes, which is roughly Secchi depth.'],
  plain: {
    "ar": [
      "الرؤية في الماء مش مسافة النظر، لكن مسافة بقاء التباين. الجسم الأبيض على خلفية داكنة بيفقد تباينه بالتدريج، ولما التباين ينزل لحد صغير حوالي 2%، بيختفي من عينك حتى لو الضوء لسه واصل. الحاجة اللي بتختفي هي الفرق، مش الضوء.",
      "زي ما تقرا خط في نور ضعيف: الحروف موجودة ومطبوعة، لكن التباين بين الحبر والورق قل، فبتسيب القراية. الجسم في الماء كده، والمسافة هي اللي بتاكل التباين شوية شوية.",
      "المعادلة: التباين عند مسافة = التباين الأصلي × e مرفوعة لـ(− معامل الإعاقة × المسافة). بمعامل 0.2 ومسافة 20 متر: e^(−4) = 1.8%، يعني تحت الحد. وعمق سيكي، اللي عنده التباين يوصل 2%: لوغاريتم (1 ÷ 0.02) ÷ 0.2 = 19.6 متر. الشاشة بتعرض التباين وعمق سيكي والمسافة اللي عندها يختفي جسمك.",
      "عشان كده الأجسام في الماء بتبان أكبر وأقرب مما هي: المخ بيعوّض نقص التباين بتقديرات غلط. والرؤية اللي بتتحسن في الماء الصافي مش لأن الضوء أكتر بالضرورة، لكن لأن معامل الإعاقة أقل، والتباين بيفضل معاك لمسافة أطول."
    ],
    "en": [
      "Visibility in water is not how far you can see but how far contrast survives. A white object on a dark background loses contrast gradually, and when contrast falls to a small threshold near 2% it disappears from your eye even though light still arrives. What vanishes is the difference, not the light.",
      "Like reading print in dim light: the letters are still there on the page, but the contrast between ink and paper has fallen, so you stop reading. An object in water behaves the same way, and distance is what eats the contrast a bit at a time.",
      "The equation: contrast at a distance = original contrast × e to the power of (−attenuation coefficient × distance). At 0.2 and 20 metres: e^(−4) = 1.8%, below the threshold. Secchi depth, where contrast reaches 2%: log of (1 ÷ 0.02) ÷ 0.2 = 19.6 metres. The screen shows the contrast, the Secchi depth and the distance at which your object vanishes.",
      "That is why objects under water look bigger and closer than they are: the brain compensates for lost contrast with bad estimates. And the better visibility of clear water is not always more light, it is a lower attenuation coefficient, so contrast stays with you over a longer distance."
    ]
  },
  eq: 'C(z) = C₀·e^(−k·z)   ·   z_secchi ≈ ln(C₀/0.02)/k',
  simp: ['معامل واحد للامتصاص والتشتت معاً، وضوء نهاري عمودي؛ لا نحسب نوع الماء ولا حساسية العين.',
         'One combined attenuation coefficient and vertical daylight; water type and eye sensitivity are not modelled.'],
  take: ['الرؤية في الماء ليست مدى النظر بل مسافة بقاء التباين؛ لهذا تبدو الأجسام أكبر وأقرب في الماء.',
         'Underwater visibility is the distance contrast survives, not the distance you can see; that is why objects look bigger and closer.'],
  src: 'Jerlov (1976); NOAA Diving Manual ch.2; Preisendorfer (1986) Secchi theory',
  ctrl: [['k', 'معامل الإعاقة', 'Attenuation', 0.05, 0.6, 0.01, 0.20, '1/m'], ['z', 'المسافة', 'Distance', 0, 60, 1, 20, 'm']],
  calc(v) {
    const C = 100 * Math.exp(-v.k * v.z), sec = Math.log(100 / 2) / v.k;
    return {
      tiles: [['التباين', 'Contrast', C, '%', 1],
              ['عمق سيكي', 'Secchi depth', sec, 'm', 1],
              ['مسافة اختفائك', 'Your vanishing distance', sec, 'm', 1]],
      plot: {
        xr: [0, 60], yr: [0, 105], xl: ['المسافة', 'Distance'], xu: 'm', yl: ['التباين', 'Contrast'], yu: '%',
        hlines: [{ y: 2, color: '#f87171', label: ['حد العين 2', 'eye limit 2'] }],
        curves: [{ pts: LAB.series(0, 60, 60, z => 100 * Math.exp(-v.k * z)), color: '#38e0c8' }],
        marks: [{ x: v.z, y: C, label: ['هنا', 'here'], val: C.toFixed(1) + '%' }]
      }
    };
  }
});
