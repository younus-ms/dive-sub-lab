/* محطة 78 — التحمل تحت الماء
   الزمن = طاقة البطارية ÷ الحمل، والمدى = الزمن × السرعة */
LAB.add({
  g: 'sub', id: 'endurance',
  t: ['التحمل تحت الماء', 'Submerged endurance'],
  idea: ['٥٠٠ كيلوواط/ساعة من البطاريات مع حمل ١٠٠ كيلوواط تعطي ٥ ساعات. بسرعة ٥ عقد تعني نحو ٤٦ كيلومتراً.',
         '500 kWh of battery with a 100 kW hotel load gives five hours. At 5 knots that is about 46 kilometres.'],
  plain: {
    "ar": [
      "زمن التحت الماء = الطاقة المتاحة ÷ الحمل. والمدى = السرعة × الزمن. المعادلتين بسيطتين، لكنهم بيحددوا كل حاجة في الغواصة التقليدية: كل ساعة تحت الماء بتتحسب بالكيلوواط، وكل جهاز شغال بياخد من العمر ده.",
      "زي ما تحسب مدة تشغيل لمبة على بطارية: السعة ÷ السحب. لو البطارية 500 وات ساعة واللمبة 100 وات، تديك 5 ساعات. الغواصة كده، واللمبة هي كل الأنظمة اللي شغالة في نفس الوقت.",
      "المعادلة: الزمن = الطاقة ÷ الحمل. بـ500 كيلوواط ساعة وحمل 100 كيلوواط: 5 ساعات. والمدى = 5 عقد × 5 ساعات = 25 ميل بحري، يعني حوالي 46 كيلومتر. الشاشة بتعرض التلاتة، والرسم بيوضح الزمن مع الحمل. ولو الحمل زاد لـ200 كيلوواط، الزمن ينزل لـ2.5 ساعة والمدى لـ23 كيلومتر.",
      "الغواصة التقليدية بتُحدّد بالطاقة مش بالوقود، فكل جهاز شغال بياخد من وقتها. عشان كده الطاقم بيطفّي حاجات كتير في الغوصة الطويلة، والقرار مش رفاهية، هو إدارة للطاقة اللي هي عمر الغواصة تحت الماء، وأي حساب غلط بيظهر في نص الغوصة."
    ],
    "en": [
      "Time under water = available energy ÷ load, and range = speed × time. Two simple relations, and together they set everything for a conventional submarine: every hour under water is paid for in kilowatts, and every running system takes from that budget.",
      "Like working out how long a lamp runs on a battery: capacity ÷ draw. A 500 watt-hour battery with a 100 watt lamp gives five hours. A submarine is that lamp, and the lamp is every system running at once.",
      "The equation: time = energy ÷ load. With 500 kilowatt-hours and a 100 kilowatt load: five hours. Range = 5 knots × 5 hours = 25 nautical miles, about 46 kilometres. The screen shows all three, and the curve follows time with load. Raise the load to 200 kilowatts and time falls to 2.5 hours with a range of about 23 kilometres.",
      "A conventional submarine is limited by energy rather than fuel, so every running system spends its endurance. That is why the crew shuts systems down on a long dive, and why the decision is not comfort but management of the thing that is the boat's life under water, with any miscalculation surfacing halfway through the dive."
    ]
  },
  eq: 't = E/P   ·   range = v·t   ·   E in kWh, P in kW',
  simp: ['حمل ثابت ولا يفقد مع السرعة، والبطارية تُفرّغ كاملاً؛ الواقع يقلل السعة مع العمر والبرد.',
         'Constant load independent of speed and a full discharge; real capacity falls with age and cold.'],
  take: ['الغواصة التقليدية تُحدّد بالطاقة لا بالوقود؛ كل ساعة تحت الماء تُحسب بالكيلوواط.',
         'A conventional submarine is limited by energy, not fuel; every hour under water is counted in kilowatts.'],
  src: 'Burcher & Rydill (1995), ch.6 (propulsion and endurance); Friedman, Submarine Design and Development',
  ctrl: [['E', 'طاقة البطارية', 'Battery energy', 100, 5000, 50, 500, 'kWh'],
         ['P', 'الحمل', 'Load', 20, 500, 10, 100, 'kW'], ['v', 'السرعة', 'Speed', 1, 10, 0.5, 5, 'kn']],
  calc(v) {
    const t = v.E / v.P, range = v.v * 1.852 * t;
    return {
      tiles: [['الزمن', 'Time', t, 'h', 1],
              ['المدى', 'Range', range, 'km', 0],
              ['الطاقة', 'Energy', v.E, 'kWh', 0]],
      plot: {
        xr: [20, 500], yr: [0, 250], xl: ['الحمل', 'Load'], xu: 'kW', yl: ['الزمن', 'Time'], yu: 'h',
        curves: [{ pts: LAB.series(20, 500, 50, P => v.E / P), color: '#38e0c8' }],
        marks: [{ x: v.P, y: t, label: ['حملك', 'your load'], val: t.toFixed(1) + ' h' }]
      }
    };
  }
});
