/* محطة 52 — تجمّد المنظّم
   أثر جول-طومسون: ΔT = μ·(p1 − p2) ، μ ≈ 0.25 K/bar للهواء عند 200 بار */
LAB.add({
  g: 'equip', id: 'regulator-freeze',
  t: ['تجمّد المنظّم', 'Regulator freeze'],
  idea: ['الهواء يبرد عند تمدده من ٢٠٠ بار إلى ١٠: انخفاض ١٩٠ باراً يبرد الغاز نحو ٤٧ درجة، فيتجمد الماء حول الصمام.',
         'Air cools as it expands from 200 bar to 10: a 190 bar drop cools the gas by about 47 degrees, freezing the water around the valve.'],
  plain: {
    "ar": [
      "لما الغاز يتمدد، بيبرد. في المنظّم، الهوا بينزل من 200 بار إلى ضغط أقل بكتير، والانخفاض ده بيسحب حرارة من الغاز نفسه. لو الماء بارد، الرطوبة بتتجمد على الصمام، والصمام ممكن يعلق مفتوح أو مقفول، والاتنين خطر.",
      "زي بخاخة مزيل عرق: لو رشيت على إيدك بسرعة، الحتة اللي بترش عليها بتبقى باردة، لأن الغاز بياخد حرارة عشان يتمدد. المنظّم بخاخة كبيرة جداً، والفرق إنه بيشتغل جوه ماء بارد ومعاه رطوبة.",
      "المعادلة: الحرارة بعد التمدد = الحرارة قبل − معامل جول-طومسون × فرق الضغط. بمعامل 0.25 درجة لكل بار، ومن 200 لـ10 بار: 0.25 × 190 = 47.5 درجة. لو الهوا بدأ على 20 درجة، ينتهي عند −27.5 درجة. والشاشة بتعرض الانخفاض 48 درجة ونسبة الضغط 20 مرة. الرسم بيوضح الحرارة النهائية مع الضغط الابتدائي.",
      "التجمّد بيبدأ في المرحلة الأولى لأنها أكبر انخفاض، وبيحصل أكتر في الماء البارد. عشان كده المنظّمات المقاومة للتجميد بتستخدم تصميماً مختلف، والغواص في الماء البارد بيتجنب التنفس السريع والغزير اللي بيزود التدفق وبالتالي التبريد."
    ],
    "en": [
      "When a gas expands it cools. Inside a regulator the air drops from 200 bar to a much lower pressure, and that drop pulls heat out of the gas itself. In cold water the moisture freezes on the valve, and the valve can stick open or shut, both of them dangerous.",
      "Like a deodorant spray: spray it quickly on your hand and the spot goes cold, because the gas takes heat to expand. A regulator is a very large spray can, except it works inside cold water and carries moisture with it.",
      "The equation: temperature after expansion = temperature before − Joule-Thomson coefficient × pressure drop. At 0.25 degrees per bar, from 200 down to 10 bar: 0.25 × 190 = 47.5 degrees. Start at 20 degrees and you end at −27.5. The screen shows the 48 degree drop and the 20 times pressure ratio, and the curve follows the final temperature against starting pressure.",
      "Freezing starts at the first stage because that is the biggest drop, and it happens most in cold water. That is why anti-freeze regulators use a different design, and why a diver in cold water avoids fast, deep breathing that raises flow and therefore cooling."
    ]
  },
  eq: 'T₂ = T₁ − μ_JT·(p₁ − p₂)   ·   μ_JT ≈ 0.25 K/bar for air at high pressure',
  simp: ['معامل جول-طومسون واحد ثابت؛ في الواقع يتغير بالضغط والحرارة، والمعدن يمتص جزءاً من البرودة فتتكون الثلجة على السطح الخارجي لا في الغاز.',
         'One fixed Joule-Thomson coefficient; in reality it varies with pressure and temperature, and the metal absorbs part of the cooling, so the ice forms on the outside, not in the gas.'],
  take: ['التجمّد يحدث في الماء البارد أكثر، ويبدأ بالمرحلة الأولى؛ المنظّمات المقاومة للتجميد تعالج هذا.',
         'Freezing happens most in cold water and starts at the first stage; cold-water regulators are built for this.'],
  src: 'PADI Equipment Manual; Harlow, V. Scuba Regulator Maintenance; Joule & Thomson (1852), Phil. Trans.',
  ctrl: [['p1', 'الضغط الابتدائي', 'Start pressure', 50, 230, 5, 200, 'bar'], ['p2', 'الضغط النهائي', 'End pressure', 5, 20, 0.5, 10, 'bar'],
         ['T', 'حرارة الهواء', 'Air temperature', 0, 35, 1, 20, '°C']],
  calc(v) {
    const T2 = v.T - 0.25 * (v.p1 - v.p2);
    return {
      tiles: [['حرارة الغاز', 'Gas temperature', T2, '°C', 1],
              ['الانخفاض', 'Drop', v.T - T2, '°C', 0],
              ['نسبة الضغط', 'Pressure ratio', v.p1 / v.p2, '×', 1]],
      plot: {
        xr: [50, 230], yr: [-40, 30], xl: ['الضغط الابتدائي', 'Start pressure'], xu: 'bar',
        yl: ['حرارة الغاز بعد التمدد', 'Gas temperature after'], yu: '°C',
        hlines: [{ y: 0, color: '#60a5fa', label: ['التجمد 0', 'freezing 0'] }],
        curves: [{ pts: LAB.series(50, 230, 60, p1 => v.T - 0.25 * (p1 - v.p2)), color: '#38e0c8' }],
        marks: [{ x: v.p1, y: T2, label: ['أسطوانتك', 'your tank'], val: T2.toFixed(0) + ' °C' }]
      }
    };
  }
});
