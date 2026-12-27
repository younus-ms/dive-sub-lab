/* محطة 83 — معادلة السونار السلبي
   FOM = SL − (NL − DI) − DT */
LAB.add({
  g: 'sonar', id: 'passive-sonar',
  t: ['السونار السلبي', 'Passive sonar'],
  idea: ['السونار السلبي يسمع لا يصدر. ميزة الكشف = مستوى المصدر − الضجيج بعد عزل الاتجاه − حد الكشف.',
         'Passive sonar listens without transmitting. Figure of merit = source level minus noise after directional gain minus detection threshold.'],
  plain: {
    "ar": [
      "السونار السلبي بيسمع بس، مش بيصدر حاجة. ميزته إنه مش بيدّي موقعه، وعشان كده هو الأداة الأساسية للغواصة. الرقم اللي بيهم اسمه ميزة الكشف: الفرق بين مستوى صوت الهدف والضجيج اللي حواليك، بعد ما تعزل اتجاه الصوت وتحدد حد الكشف.",
      "زي ما تحاول تسمع همسة في مطبخ فيه أجهزة شغالة: مش مهم الهمسة عالية، المهم الفرق بينها وبين صوت التلاجة. لو قللت ضجيج التلاجة أو وجّهت ودنك ناحية الهمسة، بتسمعها من مسافة أطول بنفس الصوت.",
      "المعادلة: ميزة الكشف = مستوى المصدر − (الضجيج − مكسب الاتجاهية) − حد الكشف. بمستوى مصدر 160 ديسيبل وضجيج 70 ومكسب اتجاهية 20 وحد كشف 8: 160 − 50 − 8 = 102 ديسيبل. والمدى التقريبي = 10^(102 ÷ 20) = 125.9 كيلومتر، والهامش = 102 − 60 = 42 ديسيبل. الشاشة بتعرض التلاتة.",
      "كل 6 ديسيبل مكسب في المعالجة بتضاعف المدى تقريباً، وده أرخص بكتير من زيادة قوة الإرسال، لأن السلبي مش بيرسل من الأصل. عشان كده الاستثمار في الحوسبة والمعالجة، مش في الطاقة، وهو السبب إن السونار السلبي بيفضل الخيار الأول."
    ],
    "en": [
      "Passive sonar only listens, it transmits nothing. Its advantage is that it gives away no position, which is why it is a submarine's primary tool. The figure that matters is the figure of merit: the gap between the target's source level and the noise around you, after directional gain and the detection threshold.",
      "Like trying to hear a whisper in a kitchen full of running appliances: the whisper does not have to be loud, it has to stand out from the fridge. Quiet the fridge or point your ear at the whisper and you hear it from further away at the same volume.",
      "The equation: figure of merit = source level − (noise − directional gain) − detection threshold. With a source at 160 decibels, noise at 70, gain of 20 and a threshold of 8: 160 − 50 − 8 = 102 decibels. Approximate range = 10^(102 ÷ 20) = 125.9 kilometres, and the margin = 102 − 60 = 42 decibels. The screen shows all three.",
      "Every 6 decibels of processing gain roughly doubles range, and that is far cheaper than raising transmitted power, because passive sonar transmits nothing at all. That is why the investment goes into computing and processing rather than power, and why passive sonar stays the first choice."
    ]
  },
  eq: 'FOM = SL − (NL − DI) − DT',
  simp: ['قيم ثابتة لكل حد ولا نحسب معالجة الإشارة ولا الخسارة في المصفوفة؛ مستويات نموذجية لا قياسات.',
         'Fixed values for each term with no signal processing or array loss; typical levels, not measurements.'],
  take: ['كل ٦ ديسيبل مكسباً في المعالجة يضاعف المدى تقريباً؛ لهذا يُستثمر في الحوسبة لا في الطاقة.',
         'Every 6 dB of processing gain roughly doubles range; that is why money goes into computing, not power.'],
  src: 'Urick (1983), ch.2 and ch.10 (sonar equations); Etter, P.C. (2013) Underwater Acoustic Modeling',
  ctrl: [['sl', 'مستوى المصدر', 'Source level', 120, 190, 1, 160, 'dB'],
         ['nl', 'مستوى الضجيج', 'Noise level', 40, 100, 1, 70, 'dB'],
         ['di', 'مكسب الاتجاهية', 'Directivity index', 0, 30, 1, 20, 'dB'],
         ['dt', 'حد الكشف', 'Detection threshold', 0, 20, 1, 8, 'dB']],
  calc(v) {
    const fom = v.sl - (v.nl - v.di) - v.dt;
    return {
      tiles: [['ميزة الكشف', 'Figure of merit', fom, 'dB', 1],
              ['المدى التقريبي', 'Approximate range', Math.pow(10, fom / 20) / 1000, 'km', 1],
              ['الهامش', 'Margin', fom - 60, 'dB', 1]],
      plot: {
        xr: [40, 100], yr: [0, 120], xl: ['مستوى الضجيج', 'Noise level'], xu: 'dB',
        yl: ['ميزة الكشف', 'Figure of merit'], yu: 'dB',
        curves: [{ pts: LAB.series(40, 100, 60, nl => v.sl - (nl - v.di) - v.dt), color: '#38e0c8' }],
        marks: [{ x: v.nl, y: fom, label: ['حالتك', 'your case'], val: fom.toFixed(0) + ' dB' }]
      }
    };
  }
});
