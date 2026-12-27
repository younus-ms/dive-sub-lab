/* محطة 93 — ضغط الانفجار تحت الماء
   P = K·(W^(1/3)/R)^1.13 (تحجيم كيل) */
LAB.add({
  g: 'ops', id: 'undex-pressure',
  t: ['ضغط الانفجار تحت الماء', 'Underwater blast pressure'],
  idea: ['الانفجار تحت الماء ينتج نبضة ضغط تضعف بقوة ١.١٣ مع المسافة. ١٠٠ كجم عند ٥٠ متراً تعطي نحو ٣.٦ ميجاباسكال.',
         'An underwater blast makes a pressure pulse that falls with the 1.13 power of distance. 100 kg at 50 m gives about 3.6 MPa.'],
  plain: {
    "ar": [
      "الانفجار تحت الماء بيعمل نبضة ضغط بتنتشر في الماء، والماء شبه مش قابل للانضغاط، فالصدمة بتوصل قوية وبسرعة. الضغط بيقل مع المسافة بقوة أكبر من المربع، لأن الطاقة بتتوزع على مساحة أكبر، والفقاعة بتتمدد وتنهار وتضيف نبضة تانية.",
      "زي ما تدق في حلة مية: الحس بيمشي في المية أقوى من الهوا، لأن المية بتنقل الحركة أكتر من الهوا. الانفجار كده، لكن بأرقام كبيرة جداً، والضرر بييجي من الموجة مش من الحرارة.",
      "المعادلة: الضغط = 52.4 ميجاباسكال × (وزن الشحنة^(1/3) ÷ المسافة)^1.13. بـ100 كجم على 50 متر: 100^(1/3) = 4.64، والنسبة 4.64 ÷ 50 = 0.093، مرفوعة لـ1.13 = 0.068، فالضغط = 52.4 × 0.068 = 3.6 ميجاباسكال، يعني 36 ضغط جوي. الشاشة بتعرض الضغط والضغط الجوي والمسافة.",
      "الرقم ده هو اللي بيحدد مسافة الأمان للأفراد والمعدات، وهو اللي بيخلي الانفجار تحت الماء أخطر من نفسه في الهوا. والماء بينقل الصدمة لمسافة أكبر، فالحماية بتتحسب بالمسافة والعمق، مش بالحرارة ولا بالصلابة وحدها."
    ],
    "en": [
      "An underwater explosion makes a pressure pulse that spreads through the water, and water barely compresses, so the shock arrives hard and fast. Pressure falls with distance by a power steeper than the square, because the energy is spread over a growing area and the gas bubble expands and collapses to send a second pulse.",
      "Like banging a pot of water: the shock travels better in water than in air, because water carries motion further. An explosion is that on a huge scale, and the damage comes from the wave rather than from heat.",
      "The equation: pressure = 52.4 megapascals × (charge weight^(1/3) ÷ distance)^1.13. At 100 kg and 50 metres: 100^(1/3) = 4.64, the ratio 4.64 ÷ 50 = 0.093, raised to 1.13 = 0.068, so pressure = 52.4 × 0.068 = 3.6 megapascals, which is 36 atmospheres. The screen shows the pressure, the atmospheres and the distance.",
      "That figure sets the safety distance for people and equipment, and it is why an underwater blast is more dangerous than the same blast in air. Water carries the shock further, so protection is a matter of distance and depth rather than of heat or hardness alone."
    ]
  },
  eq: 'P = K·(W^(1/3)/R)^1.13   ·   K = 52.4 MPa (TNT), W in kg, R in m',
  simp: ['تحجيم كيل لت انفجار كروي في ماء مفتوح؛ لا نحسب الانعكاس من السطح أو القاع ولا الفقاعة النابضة.',
         'Keil-type scaling for a spherical charge in open water; surface and bottom reflection and bubble pulsation are not modelled.'],
  take: ['الماء ينقل الصدمة بلا انضغاط تقريباً؛ الضرر يأتي من النبضة لا من الحرارة.',
         'Water carries shock almost without compression; the damage comes from the pulse, not the heat.'],
  src: 'Keil, A.H. (1961), The Response of Ships to Underwater Explosions; Cole, R.H. (1948) Underwater Explosions',
  ctrl: [['W', 'وزن الشحنة', 'Charge weight', 1, 1000, 1, 100, 'kg TNT'], ['R', 'المسافة', 'Distance', 10, 500, 5, 50, 'm']],
  calc(v) {
    const P = 52.4 * Math.pow(Math.pow(v.W, 1 / 3) / v.R, 1.13);   // ميجاباسكال
    return {
      tiles: [['الضغط الأقصى', 'Peak pressure', P, 'MPa', 1],
              ['ما يعادله', 'In atmospheres', P * 10, 'atm', 0],
              ['المسافة', 'Distance', v.R, 'm', 0]],
      plot: {
        xr: [10, 500], yr: [0, 120], xl: ['المسافة', 'Distance'], xu: 'm',
        yl: ['الضغط الأقصى', 'Peak pressure'], yu: 'MPa',
        hlines: [{ y: 20, color: '#f87171', label: ['ضرر بدن 20', 'hull damage 20'] }],
        curves: [{ pts: LAB.series(10, 500, 80, R => 52.4 * Math.pow(Math.pow(v.W, 1 / 3) / R, 1.13)), color: '#38e0c8' }],
        marks: [{ x: v.R, y: P, label: ['هنا', 'here'], val: P.toFixed(1) + ' MPa' }]
      }
    };
  }
});
