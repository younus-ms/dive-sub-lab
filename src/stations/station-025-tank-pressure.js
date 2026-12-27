/* محطة 25 — ضغط الأسطوانة مع الوقت
   انخفاض خطي في الغاز الحر، وليس في الضغط عند عمق متغير */
LAB.add({
  g: 'gas', id: 'tank-pressure',
  t: ['ضغط الأسطوانة مع الوقت', 'Tank pressure over a dive'],
  idea: ['الضغط ينخفض بمعدل ثابت عند عمق ثابت، ويتسارع إذا نزلت أعمق. النهاية عند الاحتياطي لا عند الصفر.',
         'Pressure falls at a steady rate at constant depth and faster if you go deeper. It ends at the reserve, not at zero.'],
  plain: {
    "ar": [
      "عدّاد الضغط بيراقب الأسطوانة، لكنه مش بيقول لك فاضل لك كام دقيقة: الضغط بينزل بمعدل بيعتمد على عمقك واستهلاكك. عند عمق ثابت المعدل ثابت، ولو نزلت أعمق المعدل يتسارع لأن كل نفس بياخد غاز أكتر.",
      "زي عدّاد الكهرباء في البيت: الرقم بينزل، لكنه مش بيقول لك التكييف هيشتغل لحد امتى. لو عرفت إن التكييف بيسحب كام كيلوواط، تقدر تحسب. هنا الضغط هو العدّاد، والسحب هو استهلاكك في العمق.",
      "معدل النزول = (SAC × الضغط المطلق) ÷ حجم الأسطوانة. بـ12 لتر و20 لتر في الدقيقة على 25 متر (ضغط 3.53 بار): (20 × 3.53) ÷ 12 = 5.88 بار في الدقيقة. الوقت لحد 50 بار = (200 − 50) ÷ 5.88 = 25.5 دقيقة، والشاشة بتعرضها 26. والوقت لحد الصفر = 200 ÷ 5.88 = 34 دقيقة، وده رقم مش من حقك تصرفه.",
      "عشان كده الغواصين بيتكلموا بالبار مع الشريك: البار رقم فوري ومقروء، لكنه محتاج تحويل للوقت عند عمقك. التحويل ده هو اللي بيخلي «فاضل لي 70 بار» تتحول لقرار، ولو التحويل ده مش في دماغك، الرقم بيبقى مجرد رقم."
    ],
    "en": [
      "The pressure gauge watches the tank, but it does not tell you how many minutes are left: pressure falls at a rate that depends on your depth and your consumption. At a steady depth the rate is steady, and going deeper speeds it up because each breath takes more gas.",
      "Like the electricity meter at home: the number falls but does not say how long the air conditioning will last. If you know how many kilowatts it draws, you can work it out. Here pressure is the meter and your consumption at depth is the draw.",
      "The rate = (SAC × absolute pressure) ÷ tank volume. With 12 litres and 20 litres per minute at 25 metres (3.53 bar): (20 × 3.53) ÷ 12 = 5.88 bar per minute. Time to 50 bar = (200 − 50) ÷ 5.88 = 25.5 minutes, shown as 26. Time to zero = 200 ÷ 5.88 = 34 minutes, which is not yours to spend.",
      "That is why divers talk to their buddy in bar: bar is an immediate, readable number, but it has to be converted into time at your depth. That conversion is what turns seventy bar left into a decision, and without it the number is just a number."
    ]
  },
  eq: 'p(t) = p₀ − (SAC·p_abs/V_tank)·t',
  simp: ['الاستهلاك ثابت، والحرارة ثابتة (الأسطوانة تبرد فعلاً فينخفض الضغط دون فقد غاز).',
         'Consumption is constant and temperature fixed (a real tank cools, dropping pressure without losing gas).'],
  take: ['عدّاد الضغط يخبرك عن الغاز المتبقي لا عن الوقت؛ احسب الوقت من الاستهلاك عند عمقك.',
         'The gauge tells you gas left, not time; work out time from consumption at your depth.'],
  src: 'US Navy Diving Manual Vol.1, §3-4; PADI Open Water Diver Manual',
  ctrl: [['V', 'حجم الأسطوانة', 'Tank volume', 8, 24, 0.5, 12, 'L'],
         ['p0', 'الضغط الابتدائي', 'Start pressure', 100, 230, 5, 200, 'bar'],
         ['sac', 'الاستهلاك', 'SAC', 8, 30, 1, 20, 'L/min'],
         ['d', 'العمق', 'Depth', 5, 45, 1, 25, 'm']],
  calc(v) {
    const P = LAB.K.p0 + 0.1006 * v.d, rate = v.sac * P / v.V;   // بار لكل دقيقة
    const tEmpty = v.p0 / rate;
    return {
      tiles: [['هبوط الضغط', 'Pressure fall rate', rate, 'bar/min', 2],
              ['الزمن حتى ٥٠ بار', 'Time to 50 bar', (v.p0 - 50) / rate, 'min', 0],
              ['الزمن حتى الصفر', 'Time to empty', tEmpty, 'min', 0]],
      plot: {
        xr: [0, 60], yr: [0, 230], xl: ['الزمن', 'Time'], xu: 'min', yl: ['ضغط الأسطوانة', 'Tank pressure'], yu: 'bar',
        hlines: [{ y: 50, color: '#f87171', label: ['احتياطي 50', 'reserve 50'] }],
        curves: [{ pts: LAB.series(0, 60, 60, t => Math.max(0, v.p0 - rate * t)), color: '#38e0c8' }],
        marks: [{ x: Math.min(60, (v.p0 - 50) / rate), y: 50, color: '#f97316', label: ['نهاية الوقت', 'time up'], val: '' }]
      }
    };
  }
});
