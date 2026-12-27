/* محطة 14 — فتحة الغواصة
   قوة الماء على فتحة بمساحة معروفة؛ ولهذا تُفتح الفتحات من الداخل أولاً */
LAB.add({
  g: 'press', id: 'hatch-force',
  t: ['فتحة الغواصة', 'A submarine hatch'],
  idea: ['فتحة نصف متر مربع على عمق ١٠٠ متر تحمل عليها قوة ٥٠٣ كيلونيوتن — حوالي ١٠ كجم على كل سنتيمتر مربع. تُفتح من الداخل فقط.',
         'A half-square-metre hatch at 100 m carries 503 kN — about ten kilograms on every square centimetre. It only opens from inside.'],
  plain: {
    "ar": [
      "فتحة الغواصة حتة حديد مسطحة، والماء بيدوس عليها من برة بضغط العمق كله. القوة = الضغط × المساحة، والمساحة كبيرة، فالنتيجة رقم ضخم. ولو الفتحة متصممة تفتح للخارج، مفيش قوة بشرية تقدر تفتحها وهي مغمورة.",
      "زي باب عربية قديمة محشور: كل ما تزق فيه أكتر، يقفل أكتر. فتحة الغواصة كده، بس اللي بيزق هو عمود الماء اللي فوقيها، مش حد. وعشان كده بتتصمم تفتح للداخل: الضغط بيساعد على قفلها، والفتح بيبقى ممكن بس لما تكون فوق السطح.",
      "على 100 متر: الضغط المانومتري = 1025 × 9.81 × 100 = 1,005,525 باسكال = 10.06 بار. على مساحة 0.5 متر مربع: القوة = 10.06 × 100000 × 0.5 = 503,000 نيوتن، يعني 503 كيلونيوتن. الشاشة بتحولها لكتلة مكافئة: 503,000 ÷ 9.81 = 51,300 كجم، حوالي 51 طن. ولو قسمنا على مساحة الفتحة بالسنتيمتر، الضغط يطلع حوالي 10 كجم على كل سنتيمتر مربع.",
      "الحساب ده هو اللي بيحدد شكل أبواب الغواصة وسمك بدنها، وهو نفسه اللي بيخلي فتح الباب في العمق مستحيل حتى لو الباب صغير. أي حاجة بتفتح تحت الماء بتتصمم على أساس الرقم ده، مش على أساس الإحساس."
    ],
    "en": [
      "A submarine hatch is a flat plate of steel with the sea pressing on it from outside at the full pressure of its depth. Force equals pressure times area, the area is large, and the result is a very large number. If the hatch were built to open outward, no human force could move it while submerged.",
      "Like a jammed car door: the harder you push, the tighter it sticks. A hatch behaves the same way, except the push comes from the column of water above it rather than a person. That is why hatches are built to open inward, so pressure helps hold them shut and opening is possible once the boat is on the surface.",
      "At 100 metres: gauge pressure = 1025 × 9.81 × 100 = 1,005,525 pascals = 10.06 bar. Over 0.5 square metres: force = 10.06 × 100,000 × 0.5 = 503,000 newtons, or 503 kilonewtons. The screen turns that into an equivalent mass: 503,000 ÷ 9.81 = 51,300 kg, about 51 tonnes. Per square centimetre the load is far smaller but still serious, roughly 10 kg on every square centimetre.",
      "This sum sets the shape of submarine doors and the thickness of the hull, and it is the same reason a hatch cannot be opened at depth no matter how small it is. Anything that opens under water is designed around that number, not around how it feels."
    ]
  },
  eq: 'F = p_gauge·A   ·   p_gauge = ρ·g·h',
  simp: ['الفتحة مستوية وأفقية والضغط منتظم عليها؛ لا نحسب انحناء البدن ولا ضغط الماء داخل الغواصة.',
         'The hatch is flat and horizontal with uniform pressure; hull curvature and internal air pressure are not modelled.'],
  take: ['أي فتحة تحت الماء تُفتح نحو الضغط الأقل؛ لهذا تُصمّم الأبواب لتفتح للداخل.',
         'Any opening under water opens toward the lower pressure; that is why these doors are built to swing inward.'],
  src: 'US Navy Diving Manual Vol.1, §2-1; submarine pressure-hull practice (see station 66)',
  ctrl: [['h', 'العمق', 'Depth', 0, 300, 5, 100, 'm'], ['A', 'مساحة الفتحة', 'Hatch area', 0.2, 1.5, 0.05, 0.5, 'm²']],
  calc(v) {
    const p = LAB.K.rho * LAB.K.g * v.h, F = p * v.A;
    return {
      tiles: [['القوة', 'Force', F / 1000, 'kN', 0],
              ['ما يعادلها', 'Equivalent mass', F / LAB.K.g / 1000, 'tonne', 0],
              ['الضغط', 'Pressure', p / 1e5, 'bar', 1]],
      plot: {
        xr: [0, 300], yr: [0, 3200], xl: ['العمق', 'Depth'], xu: 'm', yl: ['القوة على الفتحة', 'Force on the hatch'], yu: 'kN',
        curves: [{ pts: LAB.series(0, 300, 60, h => LAB.K.rho * LAB.K.g * h * v.A / 1000), color: '#38e0c8' }],
        marks: [{ x: v.h, y: F / 1000, label: ['هنا', 'here'], val: (F / 1000).toFixed(0) + ' kN' }]
      }
    };
  }
});
