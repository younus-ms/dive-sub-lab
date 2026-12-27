/* محطة 23 — استهلاك الغاز SAC
   الغاز الحر = SAC × الضغط المطلق × الزمن */
LAB.add({
  g: 'gas', id: 'sac',
  t: ['استهلاك الغاز SAC', 'Gas consumption (SAC)'],
  idea: ['٢٠ لتراً في الدقيقة عند السطح تصبح ٦٠ لتراً عند ٢٠ متراً، لأنك تتنفس هواءً ثلاثة أضعاف كثافته.',
         'Twenty litres a minute at the surface becomes sixty at 20 m, because you breathe air three times denser.'],
  plain: {
    "ar": [
      "SAC معناه كمية الغاز اللي بتستهلكها في الدقيقة عند السطح، باللتر. الرقم ده مش ثابت في العمق: الهوا اللي بتتنفسه مضغوط، فكل نفس بياخد كمية أكبر من الأسطوانة، حتى لو جسمك محتاج نفس كمية الجزيئات.",
      "زي صرف البنزين في العربية: على الطريق السريع بتبقى 10 لتر كل 100 كم، وفي الزحمة والطلوع بيزيد. نفس العربية ونفس السواق، الظرف هو اللي بيغيّر الصرف. SAC بتاعك هو استهلاكك في الظروف العادية، والعمق هو الزحمة.",
      "المعادلة: الغاز الحر = SAC × الضغط المطلق × الزمن. على 20 متر الضغط المطلق = 1.013 + 0.1006 × 20 = 3.02 بار، فالاستهلاك = 20 × 3.02 = 60.5 لتر في الدقيقة. في 20 دقيقة: 60.5 × 20 = 1210 لتر. ولو الأسطوانة 12 لتر، ده يعني 1210 ÷ 12 = 101 بار من الأسطوانة. الشاشة بتعرض التلاتة مع بعض.",
      "SAC رقمك انت، مش رقم كتاب: بيتقاس في ماء مشابه لماء غوصك، وبيتغير مع البرد والتيار والتوتر. الغواص اللي يعرف رقمه بيخطط على أساس، واللي مش يعرفه بيخطط بالحدس، والحدس تحت الماء بيغلط في اتجاه واحد."
    ],
    "en": [
      "SAC is the amount of gas you consume per minute at the surface, in litres. That figure is not fixed with depth: the air you breathe is compressed, so each breath takes more out of the tank even though your body needs the same number of molecules.",
      "Like fuel use in a car: ten litres per hundred kilometres on the open road, more in traffic and on hills. Same car, same driver, the conditions change the figure. Your SAC is your consumption in ordinary conditions, and depth is the traffic.",
      "The equation: free gas = SAC × absolute pressure × time. At 20 metres the absolute pressure is 1.013 + 0.1006 × 20 = 3.02 bar, so the rate is 20 × 3.02 = 60.5 litres per minute. Over 20 minutes: 60.5 × 20 = 1210 litres. In a 12 litre tank that is 1210 ÷ 12 = 101 bar of cylinder pressure. The screen shows all three together.",
      "Your SAC is yours, not the book's: it is measured in water like the water you dive, and it moves with cold, current and stress. A diver who knows the number plans on solid ground; one who does not plans on instinct, and instinct under water errs in one direction only."
    ]
  },
  eq: 'V_free = SAC·p_abs·t   ·   p_abs = p₀ + 0.1006·d',
  simp: ['الاستهلاك ثابت مع العمق والجهد؛ في الحقيقة يزيد مع البرد والتيار والشد العصبي.',
         'Consumption is constant with depth and effort; in reality cold, current and stress raise it.'],
  take: ['SAC رقمك الشخصي لا رقم كتاب؛ قِسه مرة كل سنة وفي ماء مشابه لماء غوصك.',
         'SAC is your own number, not a book number; measure it yearly in water like your dive water.'],
  src: 'PADI Open Water Diver Manual (SAC/RMV); US Navy Diving Manual Vol.1, §3-4',
  ctrl: [['sac', 'الاستهلاك عند السطح', 'SAC at surface', 8, 30, 1, 20, 'L/min'],
         ['d', 'العمق', 'Depth', 0, 50, 1, 20, 'm'],
         ['t', 'الزمن', 'Time', 1, 60, 1, 20, 'min']],
  calc(v) {
    const P = LAB.K.p0 + 0.1006 * v.d, rate = v.sac * P, free = rate * v.t;
    return {
      tiles: [['الغاز الحر', 'Free gas', free, 'L', 0],
              ['الاستهلاك عند العمق', 'Rate at depth', rate, 'L/min', 1],
              ['ضغط مكافئ في 12 لتر', 'Bar from a 12 L tank', free / 12, 'bar', 0]],
      plot: {
        xr: [0, 50], yr: [0, 160], xl: ['العمق', 'Depth'], xu: 'm', yl: ['الاستهلاك', 'Consumption'], yu: 'L/min',
        curves: [{ pts: LAB.series(0, 50, 50, d => v.sac * (LAB.K.p0 + 0.1006 * d)), color: '#38e0c8' }],
        marks: [{ x: v.d, y: rate, label: ['هنا', 'here'], val: rate.toFixed(0) + ' L/min' }]
      }
    };
  }
});
