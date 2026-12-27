/* محطة 44 — امتصاص الضوء
   قانون بير-لامبرت: I = I0·e^(−k·z) */
LAB.add({
  g: 'equip', id: 'light-absorption',
  t: ['امتصاص الضوء مع العمق', 'Light absorption'],
  idea: ['الأحمر يُمتص أولاً: عند ١٥ متراً يبقى ١٪ منه، بينما يبقى من الأزرق ٧٤٪. لهذا يبدو الدم أخضر في العمق.',
         'Red goes first: at 15 m only 1% is left, while blue keeps 74%. That is why blood looks green at depth.'],
  plain: {
    "ar": [
      "الماء بيمتص الضوء، وكل لون بيتأثر بمعدل مختلف. الأحمر بيتمتص أسرع بكتير فبيختفي الأول، والأزرق بيكمل أعمق. عشان كده الدم اللي بيبان أحمر على السطح بيبان أخضر أو رمادي في العمق، مش لأن الدم اتغير، لكن لأن الضوء اللي بيرجع منه اتغير.",
      "زي ما تحط ورق شفاف ملوّن فوق لمبة: كل طبقة بتاكل جزء من الضوء، ولو الورق بيمتص الأحمر أكتر، الأحمر يختفي الأول. الماء طبقات من نفس النوع، بس شفافة لدرجة إنك مش شايفها.",
      "المعادلة: شدة الضوء = الشدة الأصلية × e مرفوعة لـ(− معامل الامتصاص × العمق). على 15 متر بمعامل 0.3 للأحمر: e^(−4.5) = 1.1%، يعني فاضل 1% بس. الأخضر بمعامل 0.06: e^(−0.9) = 40.7%. الأزرق بمعامل 0.02: e^(−0.3) = 74.1%. الشاشة بتعرض التلاتة، والرسم بيوضح المنحنيات على نفس المحور.",
      "ده اللي بيفسر ليه صور الغوص بتبان رمادية أو زرقا من غير فلاش: الضوء الطبيعي مش واصل بألوانه. والفهم ده هو اللي بيخلي المصور يستخدم فلاش قريب من الهدف، لأن الفلاش بيقطع مسافة أقصر قبل ما يرجع."
    ],
    "en": [
      "Water absorbs light, and each colour is absorbed at a different rate. Red is absorbed fastest and disappears first, blue carries on deepest. That is why blood that looks red at the surface looks green or grey at depth, not because the blood changed but because the light coming back from it changed.",
      "Like laying tinted transparent sheets over a lamp: each sheet eats part of the light, and if the sheets absorb red most, red is the first to go. Water is the same thing in layers, transparent enough that you never see the sheets.",
      "The equation: light intensity = original intensity × e to the power of (−absorption coefficient × depth). At 15 metres with 0.3 for red: e^(−4.5) = 1.1%, so about 1% is left. Green at 0.06: e^(−0.9) = 40.7%. Blue at 0.02: e^(−0.3) = 74.1%. The screen shows all three, and the curves are plotted on one axis.",
      "This is why dive photographs look grey or blue without a flash: natural light does not arrive with its colours intact. It is also why photographers use a flash close to the subject, because the flash travels a much shorter distance before it comes back."
    ]
  },
  eq: 'I(z) = I₀·e^(−k·z)   ·   k: red 0.30, green 0.06, blue 0.02 per metre',
  simp: ['مياه صافية معامل امتصاصها ثابت؛ لا نحسب العكارة ولا تشتت الجزيئات ولا حساسية العين.',
         'Clear water with constant absorption coefficients; turbidity, scattering and eye sensitivity are not modelled.'],
  take: ['الألوان لا تختفي دفعة واحدة؛ كل لون له عمق وزوال، والمصباح يعيدها لأن الضوء يقطع مسافة أقصر.',
         'Colours do not vanish at once; each has its own depth, and a torch brings them back by shortening the path.'],
  src: 'Jerlov, N.G. (1976), Marine Optics; NOAA Diving Manual, ch.2 (underwater light)',
  ctrl: [['z', 'العمق', 'Depth', 0, 60, 1, 15, 'm'], ['k', 'معامل الامتصاص', 'Absorption (red)', 0.05, 0.45, 0.01, 0.30, '1/m']],
  calc(v) {
    const R = Math.exp(-v.k * v.z), G = Math.exp(-0.06 * v.z), B = Math.exp(-0.02 * v.z);
    return {
      tiles: [['الأحمر', 'Red', 100 * R, '%', 1],
              ['الأخضر', 'Green', 100 * G, '%', 1],
              ['الأزرق', 'Blue', 100 * B, '%', 1]],
      plot: {
        xr: [0, 60], yr: [0, 105], xl: ['العمق', 'Depth'], xu: 'm', yl: ['الضوء المتبقي', 'Light remaining'], yu: '%', legend: true,
        curves: [
          { pts: LAB.series(0, 60, 60, z => 100 * Math.exp(-v.k * z)), color: '#f87171', name: ['أحمر', 'red'] },
          { pts: LAB.series(0, 60, 60, z => 100 * Math.exp(-0.06 * z)), color: '#4ade80', name: ['أخضر', 'green'] },
          { pts: LAB.series(0, 60, 60, z => 100 * Math.exp(-0.02 * z)), color: '#60a5fa', name: ['أزرق', 'blue'] }
        ],
        marks: [{ x: v.z, y: 100 * R, color: '#f87171', label: ['الأحمر هنا', 'red here'], val: (100 * R).toFixed(0) + '%' }]
      }
    };
  }
});
