/* محطة 77 — مقاومة البدن والقدرة
   R = ½·ρ·v²·S·C_d ، P = R·v/η */
LAB.add({
  g: 'sub', id: 'hull-power',
  t: ['مقاومة البدن والقدرة', 'Hull resistance and power'],
  idea: ['المقاومة تتناسب مع مربع السرعة، والقدرة مع مكعبها: مضاعفة السرعة تحتاج ثمانية أضعاف القدرة.',
         'Resistance scales with speed squared and power with its cube: doubling speed needs eight times the power.'],
  plain: {
    "ar": [
      "المقاومة في الماء بتزيد مع مربع السرعة، والقدرة اللي محتاجها بتزيد مع مكعبها. يعني مضاعفة السرعة بتطلب 8 أضعاف القدرة. عشان كده السرعة في الماء غالية جداً، والغواصة بتشتغل بسرعات منخفضة معظم الوقت.",
      "زي ما تجري في مية: المشي سهل، والجري بيبقى مقاومة كبيرة، والجري بسرعة الضعف بيطلب مجهود أكبر بكتير من الضعف. الماء مش بيسامح في السرعة، وكل عقدة زيادة بتتحسب بمكعب.",
      "المعادلة: المقاومة = نصف × الكثافة × السرعة² × المساحة المبللة × معامل المقاومة. على 8 متر في الثانية، يعني 15.6 عقدة، بمساحة 700 متر مربع ومعامل 0.06: المقاومة = 0.5 × 1025 × 64 × 700 × 0.06 = 1,377,600 نيوتن، يعني 1,377 كيلونيوتن. والقدرة = المقاومة × السرعة ÷ الكفاءة = 1,377,600 × 8 ÷ 0.7 = 15,744 كيلووات. الشاشة بتعرض التلاتة.",
      "الرقم ده هو سبب إن الغواصات بطيئة: القدرة المطلوبة بتبقى ضخمة بسرعة بسيطة، والطاقة اللي معاها محدودة. والكفاءة بتفرق كتير: تحسين 10% في الكفاءة بيوفر 10% من القدرة، وده بيترجم لساعات إضافية تحت الماء."
    ],
    "en": [
      "Resistance in water rises with the square of speed, and the power you need rises with the cube. Doubling speed asks for eight times the power. That is why speed under water is expensive, and why submarines spend most of their time at low speed.",
      "Like running in water: walking is easy, running meets heavy resistance, and running twice as fast costs far more than twice the effort. Water does not forgive speed, and every extra knot is paid for in a cube.",
      "The equation: resistance = half × density × speed² × wetted area × drag coefficient. At 8 metres per second, which is 15.6 knots, with 700 square metres and a coefficient of 0.06: resistance = 0.5 × 1025 × 64 × 700 × 0.06 = 1,377,600 newtons, or 1,377 kilonewtons. Power = resistance × speed ÷ efficiency = 1,377,600 × 8 ÷ 0.7 = 15,744 kilowatts. The screen shows all three.",
      "That figure is why submarines are slow: the power needed becomes enormous at modest speed, and the energy on board is limited. Efficiency matters too: a 10% improvement in efficiency saves 10% of the power, which translates into extra hours under water."
    ]
  },
  eq: 'R = ½·ρ·v²·S·C_d   ·   P = R·v/η',
  simp: ['مقاومة شكلية واحدة ومعامل ثابت؛ لا نحسب مقاومة الأمواج ولا الدفات ولا التدفق حول البرج.',
         'One form drag coefficient held constant; wave resistance, planes and sail flow are not modelled.'],
  take: ['السرعة غالية جداً في الماء؛ الغواصات تعمل بسرعات منخفضة لأن كل عقدة إضافية تكلف مكعباً من القدرة.',
         'Speed is very expensive in water; submarines run slow because each extra knot costs a cube of power.'],
  src: 'Carlton (2019); ITTC resistance and propulsion practice; Burcher & Rydill (1995)',
  ctrl: [['v', 'السرعة', 'Speed', 1, 20, 0.5, 8, 'm/s'], ['S', 'المساحة المبللة', 'Wetted area', 200, 1500, 50, 700, 'm²'],
         ['cd', 'معامل المقاومة', 'Drag coefficient', 0.02, 0.15, 0.005, 0.06], ['eta', 'الكفاءة', 'Efficiency', 0.4, 0.85, 0.05, 0.7]],
  calc(v) {
    const R = 0.5 * LAB.K.rho * v.v * v.v * v.S * v.cd, P = R * v.v / v.eta;
    return {
      tiles: [['المقاومة', 'Resistance', R / 1000, 'kN', 1],
              ['القدرة', 'Power', P / 1000, 'kW', 0],
              ['السرعة', 'Speed', v.v * 1.944, 'kn', 1]],
      plot: {
        xr: [1, 20], yr: [0, 60000], xl: ['السرعة', 'Speed'], xu: 'm/s', yl: ['القدرة', 'Power'], yu: 'kW',
        curves: [{ pts: LAB.series(1, 20, 60, s => 0.5 * LAB.K.rho * s * s * v.S * v.cd * s / v.eta / 1000), color: '#38e0c8' }],
        marks: [{ x: v.v, y: P / 1000, label: ['سرعتك', 'your speed'], val: (P / 1000).toFixed(0) + ' kW' }]
      }
    };
  }
});
