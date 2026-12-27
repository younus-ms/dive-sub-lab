/* محطة 56 — كتم النفس
   زمن الكتم = مخزون الأكسجين / معدل الاستهلاك */
LAB.add({
  g: 'free', id: 'static-apnea',
  t: ['كتم النفس', 'Static apnea'],
  idea: ['مخزون الجسم نحو ٢.٥ لتر أكسجين، والاستهلاك الساكن ٠.٢٥ لتر/دقيقة. الناتج ١٠ دقائق نظرية، والواقع أقل بكثير.',
         'The body holds about 2.5 litres of oxygen and uses 0.25 L/min at rest. That gives a theoretical 10 minutes; reality is far less.'],
  plain: {
    "ar": [
      "كتم النفس بيتحسب كنسبة: مخزون الأكسجين في جسمك ÷ معدل استهلاكه. المخزون موزع بين الرئة والدم والأنسجة، والاستهلاك في الراحة ثابت تقريباً. الناتج رقم نظري، مش رقمك الحقيقي، لكنه بيوريك من إيه الرقم بيتكون.",
      "زي ما تحسب مدة بطارية: السعة ÷ السحب. بطارية 2500 مللي أمبير بسحب 250 بتديك 10 ساعات نظرياً، والواقع أقل لأن السحب مش ثابت والجهد بينزل. الجسم كده، والفرق إن الإنذار بييجي من ثاني أكسيد الكربون مش من نفاد الشحن.",
      "المعادلة: الزمن = المخزون ÷ الاستهلاك. بمخزون 2.5 لتر واستهلاك 0.25 لتر في الدقيقة: 10 دقايق. و60% من الرقم ده = 6 دقايق، وده أقرب للواقع. الشاشة بتعرض الزمن النظري و60% والاستهلاك، والرسم بيوضح الزمن مع المخزون.",
      "الرقم النظري مش هدف: الكتم الحقيقي بينتهي بإشارة ثاني أكسيد الكربون قبل نفاد الأكسجين بوقت. اللي بيتدرب على تجاوز الإشارة بيقرب من فقدان الوعي، واللي بيفهم الأرقام بيعرف إن الفرق بين 10 دقايق نظرية و5 دقايق حقيقية هو الجسم، مش الإرادة."
    ],
    "en": [
      "A breath hold works as a ratio: the oxygen stored in your body divided by the rate you use it. The store sits in the lungs, the blood and the tissues, and the resting rate is roughly fixed. The answer is a theoretical number rather than your own, but it shows what the number is built from.",
      "Like working out battery life: capacity divided by draw. A 2500 milliamp-hour battery at 250 milliamps gives ten hours on paper, and less in reality because the draw is not constant and the voltage sags. The body works the same way, except the warning comes from carbon dioxide rather than a flat battery.",
      "The equation: time = store ÷ consumption. With 2.5 litres and 0.25 litres per minute: 10 minutes. Sixty percent of that is 6 minutes, closer to reality. The screen shows the theoretical time, the 60% figure and the consumption, and the curve follows time against store.",
      "The theoretical number is not a target: a real hold ends on the carbon dioxide signal well before the oxygen runs out. A diver who trains past that signal is walking toward a blackout; one who reads the numbers knows that the gap between ten theoretical minutes and five real ones is the body, not willpower."
    ]
  },
  eq: 't = O₂_store / VO₂   ·   store ≈ lung + blood + tissue',
  simp: ['استهلاك ثابت ولا يقل مع التدريب ولا يتغير بالبرد؛ الواقع يتوقف عند CO2 لا عند نفاد الأكسجين.',
         'Constant consumption with no training effect and no cold; in reality the hold ends on CO₂, not on empty oxygen.'],
  take: ['الكتم ينتهي بإشارة CO2 قبل نفاد الأكسجين؛ تجاوز الإشارة هو ما يسبب فقدان الوعي.',
         'A hold ends on a CO₂ signal before oxygen runs out; pushing past the signal is what causes blackout.'],
  src: 'Lindholm & Lundgren (2009); Ferretti, G. (2001) extreme human breath-hold diving',
  ctrl: [['store', 'مخزون الأكسجين', 'Oxygen store', 1.5, 5, 0.1, 2.5, 'L'], ['vo2', 'معدل الاستهلاك', 'Consumption', 0.15, 0.5, 0.01, 0.25, 'L/min']],
  calc(v) {
    const t = v.store / v.vo2;
    return {
      tiles: [['الزمن النظري', 'Theoretical time', t, 'min', 1],
              ['عند ٦٠٪ منه', 'At 60% of it', t * 0.6, 'min', 1],
              ['الاستهلاك', 'Consumption', v.vo2, 'L/min', 2]],
      plot: {
        xr: [0.15, 0.5], yr: [0, 30], xl: ['الاستهلاك', 'Consumption'], xu: 'L/min',
        yl: ['زمن الكتم', 'Hold time'], yu: 'min',
        curves: [{ pts: LAB.series(0.15, 0.5, 35, q => v.store / q), color: '#38e0c8' }],
        marks: [{ x: v.vo2, y: t, label: ['حالتك', 'your case'], val: t.toFixed(1) + ' min' }]
      }
    };
  }
});
