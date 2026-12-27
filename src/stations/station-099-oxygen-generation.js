/* محطة 99 — توليد الأكسجين في الغواصة
   التحليل الكهربائي: ١ م³ أكسجين يحتاج نحو ٤.٥ كيلوواط ساعة */
LAB.add({
  g: 'ops', id: 'oxygen-generation',
  t: ['توليد الأكسجين', 'Making oxygen aboard'],
  idea: ['شخص واحد يستهلك ٠.٨٤ كجم أكسجين يومياً، أي ٠.٥٩ متر مكعب. تحليله كهربائياً يحتاج نحو ٢.٧ كيلوواط ساعة.',
         'One person uses 0.84 kg of oxygen a day, about 0.59 m³. Making it by electrolysis takes roughly 2.7 kWh.'],
  plain: {
    "ar": [
      "الغواصة بتصنع الأكسجين اللي بتتنفسه من الماء، بعملية اسمها التحليل الكهربائي: تيار كهربائي بيفصل المية لأكسجين وهيدروجين. الطاقة اللي بتتصرف هي الحد الحقيقي، مش الكيمياء، لأن العملية معروفة ومجربة.",
      "زي ما تحسب كهرباء السخان: كل لتر مية ساخنة بياخد كذا كيلوواط ساعة. هنا كل متر مكعب أكسجين بياخد 4.5 كيلوواط ساعة، والحساب بيبدأ من عدد الناس والمدة، مش من حجم الجهاز.",
      "المعادلة: الأكسجين المطلوب = عدد الطاقم × 0.84 كجم × عدد الأيام. والحجم = الكتلة ÷ 1.429 كجم لكل متر مكعب. والطاقة = الحجم × 4.5 كيلوواط ساعة. بـ90 شخص و30 يوم: 90 × 0.84 × 30 = 2,268 كجم، يعني 1,587 متر مكعب، والطاقة = 1,587 × 4.5 = 7,142 كيلوواط ساعة. والشاشة بتعرض التلاتة.",
      "الطاقة دي بتيجي من مفاعل أو بطاريات، وكل كيلوواط ساعة بيتحسب في ميزانية الغواصة. عشان كده الأكسجين في الغواصة مش سهل ولا رخيص، والحد الحقيقي هو الطاقة اللي عندها، مش وجود المية، والفرق بين الاتنين هو اللي بيحدد كم يوم تقدر الغواصة تقعد تحت السطح."
    ],
    "en": [
      "A submarine makes the oxygen its crew breathes from water, by electrolysis: an electric current splits water into oxygen and hydrogen. The energy it costs is the real limit rather than the chemistry, because the process is well known and proven.",
      "Like working out the electricity a heater needs: each litre of hot water takes a number of kilowatt-hours. Here each cubic metre of oxygen takes 4.5 kilowatt-hours, and the sum starts from the number of people and the days, not from the size of the machine.",
      "The equation: oxygen needed = crew × 0.84 kg × days. Volume = mass ÷ 1.429 kg per cubic metre. Energy = volume × 4.5 kilowatt-hours. With 90 people over 30 days: 90 × 0.84 × 30 = 2,268 kg, which is 1,587 cubic metres, and energy = 1,587 × 4.5 = 7,142 kilowatt-hours. The screen shows all three.",
      "That energy comes from a reactor or from batteries, and every kilowatt-hour is counted in the boat's budget. That is why oxygen on a submarine is neither easy nor cheap, and why the real limit is the power available rather than the water outside."
    ]
  },
  eq: 'V_O₂ = m/ρ   ·   ρ = 1.429 kg/m³   ·   E ≈ 4.5 kWh/m³',
  simp: ['كفاءة تحليل ٤.٥ كيلوواط ساعة للمتر المكعب (النظري نحو ٢.٩)، ولا نحسب الماء المنتج ولا استهلاك الأكسجين في الحرائق.',
         'Electrolysis at 4.5 kWh per cubic metre (theoretical about 2.9), with no water by-product or fire use counted.'],
  take: ['الغواصة تصنع هواءها من الماء؛ الطاقة هي الحد الحقيقي لا الكيمياء.',
         'A submarine makes its air from water; energy is the real limit, not chemistry.'],
  src: 'US Navy submarine atmosphere-control literature (public); IAPWS steam tables; Faraday electrolysis',
  ctrl: [['n', 'عدد الطاقم', 'Crew', 10, 200, 5, 90], ['days', 'المدة', 'Days', 1, 90, 1, 30],
         ['eff', 'الطاقة لكل م³', 'Energy per m³', 3, 6, 0.1, 4.5, 'kWh']],
  calc(v) {
    const per = 0.84, vol = per / 1.429;
    const total = v.n * v.days * per;
    return {
      tiles: [['الأكسجين المطلوب', 'Oxygen needed', total, 'kg', 0],
              ['حجمه', 'Volume', total / 1.429, 'm³', 0],
              ['الطاقة', 'Energy', v.n * v.days * vol * v.eff, 'kWh', 0]],
      plot: {
        xr: [10, 200], yr: [0, 1500], xl: ['عدد الطاقم', 'Crew'], yl: ['الطاقة اليومية', 'Energy per day'], yu: 'kWh',
        curves: [{ pts: LAB.series(10, 200, 60, n => n * per / 1.429 * v.eff), color: '#38e0c8' }],
        marks: [{ x: v.n, y: v.n * per / 1.429 * v.eff, label: ['طاقمك', 'your crew'], val: (v.n * per / 1.429 * v.eff).toFixed(0) + ' kWh' }]
      }
    };
  }
});
