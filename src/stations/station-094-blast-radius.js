/* محطة 94 — نصف قطر الضرر
   عكس معادلة التحجيم: R = W^(1/3)·(K/P)^(1/1.13) */
LAB.add({
  g: 'ops', id: 'blast-radius',
  t: ['نصف قطر الضرر', 'Blast damage radius'],
  idea: ['لكسر بدن تحتاج نحو ٢٠ ميجاباسكال. ١٠٠ كجم تكسر على ١٠.٩ متر، و١٠٠٠ كجم على نحو ٢٣.٥ متر.',
         'Breaking a hull needs about 20 MPa. A 100 kg charge does it at 10.9 m, a 1,000 kg charge at about 23.5 m.'],
  plain: {
    "ar": [
      "عشان تعرف على أي مسافة الانفجار بيكسر بدن، بتحسب المسافة اللي عندها الضغط بيوصل لحد الضرر. الحد هنا 20 ميجاباسكال، والمسافة بتطلع من نفس معادلة الضغط بعد ما نحلها للمسافة بدل ما نحلها للضغط.",
      "زي ما تحسب امتى الصوت ينزل تحت حد السمع: نفس المعادلة بس معكوسة، وبدل ما تسأل عن الضغط عند مسافة معينة، بتسأل عن المسافة عند ضغط معين. الحساب واحد، والسؤال اتقلب.",
      "المعادلة: المسافة = وزن الشحنة^(1/3) × (52.4 ÷ حد الضرر)^(1 ÷ 1.13). بـ100 كجم وحد 20 ميجاباسكال: 4.64 × (2.62)^0.885 = 4.64 × 2.345 = 10.9 متر. ولو الشحنة 1,000 كجم: الجذر التكعيبي 10، فالمسافة = 10 × 2.345 = 23.5 متر. والشاشة بتعرض الضغط عند 100 متر كمان: 1.6 ميجاباسكال.",
      "نصف القطر بينمو بجذر تكعيبي للوزن: تمانية أضعاف الشحنة معناها ضعف المسافة بس. عشان كده زيادة الشحنة بتزيد مساحة الخطر ببطء، واللي بيحمي فعلاً هو المسافة والعمق، مش الصلابة وحدها. وفي الحساب الحقيقي بيتضاف الانعكاس من السطح والقاع، وده بيغيّر الرقم في الاتجاهين."
    ],
    "en": [
      "To find the distance at which a blast breaks a hull, work out where the pressure reaches the damage threshold. The threshold here is 20 megapascals, and the distance comes from the same pressure equation solved for distance instead of pressure.",
      "Like working out when a sound drops below the threshold of hearing: the same relation turned around, asking for the distance at a given pressure rather than the pressure at a given distance. One calculation, the question reversed.",
      "The equation: distance = charge weight^(1/3) × (52.4 ÷ threshold)^(1 ÷ 1.13). At 100 kg and a 20 megapascal threshold: 4.64 × (2.62)^0.885 = 4.64 × 2.345 = 10.9 metres. At 1,000 kg the cube root is 10, so distance = 10 × 2.345 = 23.5 metres. The screen also shows the pressure at 100 metres: 1.6 megapascals.",
      "The radius grows with the cube root of weight: eight times the charge buys only twice the distance. That is why adding explosive grows the danger area slowly, and why what actually protects you is distance and depth rather than hardness alone. A real calculation also adds reflection from the surface and the seabed, which moves the number in both directions."
    ]
  },
  eq: 'R = W^(1/3)·(K/P_threshold)^(1/1.13)',
  simp: ['عتبة ضرر واحدة لكل الأبدان، ولا نحسب العمق ولا نوع الهدف؛ التحجيم يعطي رتبة مقدار فقط.',
         'One damage threshold for all hulls, with no depth or target type; the scaling gives order of magnitude only.'],
  take: ['نصف القطر ينمو بجذر تكعيبي للوزن: ثمانية أضعاف الشحنة تعني ضعف المسافة فقط.',
         'Radius grows with the cube root of weight: eight times the charge means only twice the distance.'],
  src: 'Keil (1961); Cole (1948); US Navy damage-assessment literature (public)',
  ctrl: [['W', 'وزن الشحنة', 'Charge weight', 1, 5000, 1, 100, 'kg TNT'],
         ['P', 'عتبة الضرر', 'Damage threshold', 5, 40, 1, 20, 'MPa']],
  calc(v) {
    const R = Math.pow(v.W, 1 / 3) * Math.pow(52.4 / v.P, 1 / 1.13);
    return {
      tiles: [['نصف القطر', 'Radius', R, 'm', 1],
              ['الشحنة', 'Charge', v.W, 'kg', 0],
              ['الضغط عند ١٠٠ م', 'At 100 m', 52.4 * Math.pow(Math.pow(v.W, 1 / 3) / 100, 1.13), 'MPa', 1]],
      plot: {
        xr: [1, 5000], yr: [0, 400], xl: ['وزن الشحنة', 'Charge weight'], xu: 'kg',
        yl: ['نصف القطر', 'Radius'], yu: 'm',
        curves: [{ pts: LAB.series(1, 5000, 80, W => Math.pow(W, 1 / 3) * Math.pow(52.4 / v.P, 1 / 1.13)), color: '#38e0c8' }],
        marks: [{ x: v.W, y: R, label: ['شحنتك', 'your charge'], val: R.toFixed(0) + ' m' }]
      }
    };
  }
});
