/* محطة 73 — زمن التمايل
   T = 2π·√(k²/(g·GM)) */
LAB.add({
  g: 'sub', id: 'roll-period',
  t: ['زمن التمايل', 'Roll period'],
  idea: ['الغواصة تتمايل بزمن يعتمد على GM: كلما قل الارتفاع المركزي طال التمايل وأصبح الثبات أسوأ.',
         'A submarine rolls with a period set by GM: the smaller the metacentric height, the longer and less stable the roll.'],
  plain: {
    "ar": [
      "الغواصة اللي بتتمايل ببطء مش مريحة، هي غواصة ثباتها ضعيف. زمن التمايل بيعتمد على الارتفاع المركزي: كل ما يقل، التمايل يطول، والرجوع للوضع الأصلي يبقى أبطأ. الزمن نفسه هو المؤشر اللي الطاقم بيحسه.",
      "زي بندول الساعة: الطويل بيتمايل ببطء، والقصير بسرعة. طول البندول هنا هو المسافة من مركز الثقل لمركز الطفو، والبندول اللي بيتمايل ببطء شديد بيفضل مايل فترة طويلة، وده مش راحة، ده ضعف.",
      "المعادلة: الزمن = 2π × الجذر التربيعي (نصف قطر الدوران² ÷ (الجاذبية × الارتفاع المركزي))، ونصف قطر الدوران ≈ 0.35 × العرض. بعرض 9 متر: 3.15 متر. بارتفاع مركزي 0.8 متر: الزمن = 2π × جذر(9.92 ÷ 7.85) = 7.06 ثانية، يعني 8.5 تمايلة في الدقيقة. الشاشة بتعرض التلاتة.",
      "الزمن ده مؤشر تشغيلي: الطاقم بيحس بالتمايل البطيء كراحة، لكنه علامة على ثبات ضعيف، وممكن يخلي الشغل على متن الغواصة صعب. عشان كده الغواصة بتظبط خزاناتها عشان تحافظ على ارتفاع مركزي معقول، مش عشان تريّح اللي واقف على السطح."
    ],
    "en": [
      "A submarine that rolls slowly is not a comfortable one, it is a boat with weak stability. The roll period depends on metacentric height: the smaller it is, the longer the roll and the slower the return. That period is the indicator the crew actually feels.",
      "Like a clock pendulum: the long one swings slowly and the short one quickly. The pendulum length here is the distance from the centre of gravity to the centre of buoyancy, and a pendulum that swings very slowly stays tilted for a long time, which is not comfort but weakness.",
      "The equation: period = 2π × the square root of (radius of gyration² ÷ (gravity × metacentric height)), with radius of gyration about 0.35 × breadth. At 9 metres wide that is 3.15 metres. At 0.8 metres metacentric height: period = 2π × the square root of (9.92 ÷ 7.85) = 7.06 seconds, which is 8.5 rolls per minute. The screen shows all three.",
      "The period is an operational signal: a slow roll feels restful to the crew but marks weak stability and can make work on board harder. That is why a submarine adjusts its tanks to keep a sensible metacentric height rather than to make the deck comfortable."
    ]
  },
  eq: 'T = 2π·√(k²/(g·GM))   ·   k = radius of gyration ≈ 0.35·B',
  simp: ['تمايل حر بلا تخميد ولا أمواج؛ لا نحسب أثر الدفات ولا الخزانات نصف الممتلئة.',
         'Free roll with no damping or waves; plane and slack-tank effects are not modelled.'],
  take: ['التمايل البطيء علامة خطر لا راحة: GM صغير يعني ثباتاً ضعيفاً.',
         'A slow roll is a warning, not comfort: small GM means weak stability.'],
  src: 'Burcher & Rydill (1995); Bhattacharyya, R. Dynamics of Marine Vehicles',
  ctrl: [['B', 'العرض', 'Beam', 5, 14, 0.5, 9, 'm'], ['gm', 'الارتفاع المركزي', 'GM', 0.1, 3, 0.05, 0.8, 'm']],
  calc(v) {
    const k = 0.35 * v.B, T = 2 * Math.PI * Math.sqrt(k * k / (LAB.K.g * v.gm));
    return {
      tiles: [['زمن التمايل', 'Roll period', T, 's', 2],
              ['نصف قطر العزم', 'Radius of gyration', k, 'm', 2],
              ['التمايلات في الدقيقة', 'Rolls per minute', 60 / T, '', 1]],
      plot: {
        xr: [0.1, 3], yr: [0, 40], xl: ['GM', 'GM'], xu: 'm', yl: ['زمن التمايل', 'Roll period'], yu: 's',
        curves: [{ pts: LAB.series(0.1, 3, 58, gm => 2 * Math.PI * Math.sqrt(k * k / (LAB.K.g * gm))), color: '#38e0c8' }],
        marks: [{ x: v.gm, y: T, label: ['غواصتك', 'your boat'], val: T.toFixed(1) + ' s' }]
      }
    };
  }
});
