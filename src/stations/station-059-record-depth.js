/* محطة 59 — الضغط في أعماق قياسية
   ما يعنيه ١٠٠ أو ٢٠٠ متر من ناحية الضغط والحجم */
LAB.add({
  g: 'free', id: 'record-depth',
  t: ['الضغط في الأعماق القياسية', 'Pressure at record depths'],
  idea: ['عند ١٠٠ متر الضغط ١١ بار، ورئتك تصبح سُدس حجمها؛ عند ٢٠٠ متر ٢١ بار. الغطس الحر إلى هناك يعني ضغطاً لا يُحتمل.',
         'At 100 m the pressure is 11 bar and your lungs shrink to a sixth; at 200 m it is 21 bar. Freediving there means compression the body cannot take.'],
  plain: {
    "ar": [
      "كل 10 متر بتضيف بار تقريباً، فالعمق القياسي مش رقم كبير في الفيزياء: 100 متر = 11 بار، 200 متر = 21 بار. المشكلة مش الضغط في حد ذاته، لكن حجم الرئة اللي بيقل بنفس النسبة، والقوة على كل سنتيمتر مربع من جسمك.",
      "زي ما تضغط إسفنجة: بتصغر مع الضغط، ولو الضغط كبير مفيش مساحة تفضل. الرئة نفس الفكرة، بس الفرق إن الإسفنجة بتترجع والنسيج مش دايماً، وده اللي بيفرق بين غطسة وتانية.",
      "المعادلة: الضغط = 1.013 + 0.1006 × العمق، ونسبة الحجم = ضغط السطح ÷ الضغط. على 100 متر: الضغط = 11.07 بار، ونسبة الحجم = 1.013 ÷ 11.07 = 0.092، يعني رئتك سُدس حجمها. والقوة على كل سنتيمتر مربع = 11.07 بار، يعني حوالي 11.3 كجم. الشاشة بتعرض التلاتة، والرسم بيوضح الضغط مع العمق.",
      "الأرقام دي بتفسر ليه الأعماق القياسية محتاجة تدريب مختلف وانتقال دم وتقنية: مش لأن الغواص شجاع، لكن لأن الجسم بيتعامل مع ضغط بيقلل حجمه لرقم مش ممكن تعيش عليه من غير تكيّف طويل."
    ],
    "en": [
      "Every ten metres adds about one bar, so the record depths are not exotic numbers in physics: 100 metres is 11 bar, 200 metres is 21. The problem is not the pressure by itself but the lung volume falling by the same ratio, and the force on every square centimetre of the body.",
      "Like squeezing a sponge: it shrinks under pressure, and at enough pressure there is no space left. The lung is the same idea, except a sponge springs back and tissue does not always, which is what separates one dive from the next.",
      "The equation: pressure = 1.013 + 0.1006 × depth, and volume ratio = surface pressure ÷ pressure. At 100 metres: pressure = 11.07 bar and the volume ratio = 1.013 ÷ 11.07 = 0.092, so the lung is a sixth of its size. The force per square centimetre is 11.07 bar, about 11.3 kg. The screen shows all three, and the curve follows pressure with depth.",
      "These numbers explain why record depths need a different kind of training, a blood shift and specific technique: not because the diver is brave, but because the body is meeting a pressure that squeezes it to a size it cannot live at without long adaptation."
    ]
  },
  eq: 'p = p₀ + 0.1006·d   ·   V/V₀ = p₀/p',
  simp: ['الكثافة ثابتة، والرئة كيس غاز؛ لا نحسب انتقال الدم ولا انضغاط الأنسجة السائلة.',
         'Constant density and the lung as a gas bag; blood shift and tissue compression are not modelled.'],
  take: ['كل ١٠ أمتار تضيف باراً؛ عند ١٠٠ متر تحمل على كل سنتيمتر مربع ١١ كيلوجراماً.',
         'Every 10 m adds a bar; at 100 m each square centimetre carries 11 kilograms.'],
  src: 'US Navy Diving Manual Vol.1, §2-1; AIDA records and depth regulations',
  ctrl: [['d', 'العمق', 'Depth', 0, 300, 1, 100, 'm']],
  calc(v) {
    const P = LAB.K.p0 + 0.1006 * v.d, ratio = LAB.K.p0 / P;
    return {
      tiles: [['الضغط', 'Pressure', P, 'bar', 1],
              ['نسبة الحجم', 'Volume ratio', ratio, '×', 3],
              ['القوة على سم²', 'Force per cm²', P * 1.02, 'kg', 1]],
      plot: {
        xr: [0, 300], yr: [0, 32], xl: ['العمق', 'Depth'], xu: 'm', yl: ['الضغط', 'Pressure'], yu: 'bar',
        curves: [{ pts: LAB.series(0, 300, 60, d => LAB.K.p0 + 0.1006 * d), color: '#38e0c8' }],
        marks: [{ x: v.d, y: P, label: ['هنا', 'here'], val: P.toFixed(1) + ' bar' }]
      }
    };
  }
});
