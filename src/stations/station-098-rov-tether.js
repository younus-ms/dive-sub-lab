/* محطة 98 — كبل الروبوت الغاطس
   هبوط الجهد = 2·I·R·L */
LAB.add({
  g: 'ops', id: 'rov-tether',
  t: ['كبل الروبوت الغاطس', 'ROV tether'],
  idea: ['كل كيلومتر من الكبل يضيف مقاومة: ٣٠٠ فولت على ٢٠ أمبير في ٢ كم تفقد ٣٣٦ فولت في السلك، أكتر من الجهد كله.',
         'Every kilometre of tether adds resistance: 300 V at 20 A over 2 km loses 336 V in the wire, more than the whole supply.'],
  plain: {
    "ar": [
      "الروبوت الغاطس بياخد الكهرباء من السطح عن طريق كبل. الكبل له مقاومة، والمقاومة بتاكل جهد على طول الطريق، والفقد بيكبر مع الطول والتيار ومقاومة السلك. والمشكلة إن الكبل بيشتغل في الاتجاهين: رايح وجاي، فالفقد بيتحسب مرتين.",
      "زي ما تمد خرطوم مية طويل: الضغط عند الصنبور مش هو الضغط في الآخر، وكل متر بياخد جزء. الكبل كده، بس الخسارة جهد مش ضغط، والطول والتيار هما اللي بيحددوها.",
      "المعادلة: هبوط الجهد = 2 × التيار × مقاومة المتر × الطول. النحاس مقاومته 1.68 × 10^−8 أوم لكل متر مربع، فسلك 4 مليمتر مربع مقاومته 0.0042 أوم لكل متر. على 2 كيلومتر و20 أمبير: 2 × 20 × 0.0042 × 2,000 = 336 فولت. لو جهد السطح 300 فولت، الجهد عند الروبوت يبقى −36 فولت، يعني السلك خد كل الجهد. والقدرة المفقودة = 20² × 16.8 = 6.72 كيلووات. الشاشة بتعرض التلاتة.",
      "الفقد بيحصل في الكبل مش في الماء، وعشان كده الأنظمة بتستخدم جهد أعلى عشان نفس القدرة بتيار أقل، أو بتنقل البطارية للروبوت نفسه. والاختيار بين الاتنين هو اللي بيحدد طول الكبل الممكن، وبيحدد كمان حجم الروبوت اللي تقدر تشغله."
    ],
    "en": [
      "An ROV draws its power from the surface through a tether. The cable has resistance, resistance costs voltage along the way, and the loss grows with length, current and cable resistance. The cable also works in both directions, out and back, so the loss is counted twice.",
      "Like running a long garden hose: the pressure at the tap is not the pressure at the far end, and every metre takes a share. The cable is the same idea, except the loss is volts rather than pressure, and length and current set it.",
      "The equation: voltage drop = 2 × current × resistance per metre × length. Copper has a resistivity of 1.68 × 10^−8 ohm-metres, so a 4 square millimetre conductor is 0.0042 ohms per metre. Over 2 kilometres at 20 amps: 2 × 20 × 0.0042 × 2,000 = 336 volts. With 300 volts at the surface the ROV sees −36 volts, meaning the cable took the whole supply. Power lost = 20² × 16.8 = 6.72 kilowatts. The screen shows all three.",
      "The loss happens in the cable rather than in the water, which is why systems run a higher voltage so the same power needs less current, or move the battery onto the vehicle. That choice sets how long the tether can be, and how big a vehicle it can feed."
    ]
  },
  eq: 'ΔV = 2·I·R_per_m·L   ·   P_loss = I²·R',
  simp: ['مقاومة نحاسية عند ٢٠° وبلا فقد في الموصلات؛ لا نحسب الحث ولا فقد العزل ولا شدّ الكبل.',
         'Copper resistance at 20 °C with no connector loss; inductance, insulation loss and cable tension are not modelled.'],
  take: ['الطاقة تُفقد في الكبل لا في الماء؛ لهذا ترفع الجهد أو تنقل البطارية إلى الروبوت.',
         'Power is lost in the cable, not the water; that is why you raise the voltage or put batteries on the vehicle.'],
  src: 'IMO/IMCA ROV operations guidance (public); standard copper resistance tables',
  ctrl: [['L', 'طول الكبل', 'Tether length', 0.1, 5, 0.1, 2, 'km'], ['I', 'التيار', 'Current', 1, 60, 1, 20, 'A'],
         ['A', 'مقطع السلك', 'Wire gauge', 0.5, 16, 0.5, 4, 'mm²'], ['V', 'جهد السطح', 'Surface voltage', 100, 1000, 10, 300, 'V']],
  calc(v) {
    const Rpm = 1.68e-8 / (v.A * 1e-6);   // أوم لكل متر
    const Rtot = 2 * Rpm * v.L * 1000, dv = v.I * Rtot;
    return {
      tiles: [['هبوط الجهد', 'Voltage drop', dv, 'V', 1],
              ['الجهد عند الروبوت', 'At the ROV', v.V - dv, 'V', 0],
              ['القدرة المفقودة', 'Power lost', v.I * v.I * Rtot / 1000, 'kW', 2]],
      plot: {
        xr: [0.1, 5], yr: [0, 600], xl: ['طول الكبل', 'Tether length'], xu: 'km',
        yl: ['هبوط الجهد', 'Voltage drop'], yu: 'V',
        curves: [{ pts: LAB.series(0.1, 5, 50, L => v.I * 2 * Rpm * L * 1000), color: '#38e0c8' }],
        marks: [{ x: v.L, y: dv, label: ['كابلك', 'your tether'], val: dv.toFixed(0) + ' V' }]
      }
    };
  }
});
