/* محطة 90 — دقة المدى
   Δr = c·τ/2 */
LAB.add({
  g: 'sonar', id: 'range-resolution',
  t: ['دقة المدى', 'Range resolution'],
  idea: ['الدقة = سرعة الصوت × طول النبضة ÷ ٢. نبضة ١ مللي ثانية تعطي ٠.٧٥ متراً، و١٠ مللي ثانية ٧.٥ متراً.',
         'Resolution is sound speed times pulse length over two. A 1 ms pulse gives 0.75 m; a 10 ms pulse gives 7.5 m.'],
  plain: {
    "ar": [
      "دقة المدى معناها أقرب مسافتين ممكن تفرق بينهم. النبضة بتمشي في الماء بطول معين، ولو جسمين أقرب من نص الطول ده، ردودهم بتتداخل ومش بتتقري منفصلين. الطول في الماء هو اللي بيحدد الدقة، مش حدة الشاشة.",
      "زي ما تكتب بخط عريض: الحروف بتلزق في بعض لو الخط أعرض من المسافة بينهم. النبضة العريضة زي الخط العريض: بتشيل أكتر لكن بتخلط التفاصيل، والخط الرفيع بيدي تفاصيل أكتر.",
      "المعادلة: دقة المدى = سرعة الصوت × طول النبضة ÷ 2. بنبضة 2 مللي ثانية وسرعة 1500: 1500 × 0.002 ÷ 2 = 1.5 متر. وطول النبضة في الماء = 1500 × 0.002 = 3 متر. وعرض النطاق المطلوب = 1 ÷ 0.002 = 500 هرتز. الشاشة بتعرض التلاتة، والرسم بيوضح الدقة مع طول النبضة.",
      "الدقة والمدى على طرفي نقيض: نبضة طويلة بتدي مدى أطول ودقة أقل، والعكس. والضغط النبضي هو الحل اللي بيدي الاتنين، وده اللي بيفسر ليه السونار الحديث بيشتغل بمعالجة إشارة معقدة مش بنبضة بسيطة."
    ],
    "en": [
      "Range resolution is the closest two distances you can tell apart. A pulse travels through water with a certain length, and if two objects are closer than half that length their returns overlap and are not read separately. The length in water sets the resolution, not the sharpness of the display.",
      "Like writing in a thick pen: letters run together when the stroke is wider than the gap between them. A long pulse is the thick pen: it carries more but blurs the detail, while a thin one shows more detail.",
      "The equation: range resolution = sound speed × pulse length ÷ 2. With a 2 millisecond pulse at 1500: 1500 × 0.002 ÷ 2 = 1.5 metres. The pulse length in water = 1500 × 0.002 = 3 metres. The bandwidth needed = 1 ÷ 0.002 = 500 hertz. The screen shows all three, and the curve follows resolution with pulse length.",
      "Resolution and range pull in opposite directions: a long pulse gives more range and less detail, and the reverse. Pulse compression is what delivers both, and that is why modern sonar runs on signal processing rather than on a plain pulse."
    ]
  },
  eq: 'Δr = c·τ/2   ·   c = 1500 m/s',
  simp: ['نبضة مستطيلة ومستقبل مثالي؛ لا نحسب ضغط النبضة ولا تشكيلها ولا الضجيج.',
         'A rectangular pulse and ideal receiver; pulse compression, shaping and noise are not modelled.'],
  take: ['الدقة والمدى يعيشان على طرفي نقيض؛ الضغط النبضي هو ما يسمح بالحصول على الاثنين.',
         'Resolution and range pull against each other; pulse compression is what lets you have both.'],
  src: 'Urick (1983), ch.2 (resolution); Nielsen (1991) Sonar Signal Processing',
  ctrl: [['tau', 'طول النبضة', 'Pulse length', 0.1, 50, 0.1, 2, 'ms'], ['c', 'سرعة الصوت', 'Sound speed', 1450, 1550, 5, 1500, 'm/s']],
  calc(v) {
    const dr = v.c * v.tau / 1000 / 2;
    return {
      tiles: [['دقة المدى', 'Range resolution', dr, 'm', 2],
              ['طول النبضة في الماء', 'Pulse length in water', v.c * v.tau / 1000, 'm', 2],
              ['عرض النطاق المطلوب', 'Bandwidth needed', 1 / (v.tau / 1000), 'Hz', 0]],
      plot: {
        xr: [0.1, 50], yr: [0, 40], xl: ['طول النبضة', 'Pulse length'], xu: 'ms',
        yl: ['دقة المدى', 'Range resolution'], yu: 'm',
        curves: [{ pts: LAB.series(0.1, 50, 60, t => v.c * t / 1000 / 2), color: '#38e0c8' }],
        marks: [{ x: v.tau, y: dr, label: ['نبضتك', 'your pulse'], val: dr.toFixed(2) + ' m' }]
      }
    };
  }
});
