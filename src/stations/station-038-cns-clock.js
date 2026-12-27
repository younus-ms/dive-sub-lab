/* محطة 38 — ساعة الأكسجين المركزية
   حدود NOAA للضغط الجزئي: 1.6 بار = 45 دقيقة، 1.4 = 150، 1.0 = 300 */
LAB.add({
  g: 'deco', id: 'cns-clock',
  t: ['ساعة الأكسجين المركزية', 'CNS oxygen clock'],
  idea: ['حدود NOAA تُقرأ بالضغط الجزئي: ١.٦ بار يعطي ٤٥ دقيقة قبل ١٠٠٪ من الجرعة، و١.٠ بار يعطي ٣٠٠.',
         'NOAA limits are read by partial pressure: 1.6 bar gives 45 minutes before 100% of the dose, 1.0 bar gives 300.'],
  plain: {
    "ar": [
      "الأكسجين بضغط عالي بيأثر على الجهاز العصبي، والخطر بيتراكم بالوقت. ساعة الأكسجين المركزية بتجمع الوقت اللي قضيته عند كل ضغط جزئي كنسبة من الحد المسموح، والحدود جاية من جدول NOAA اللي اتحسب من حالات حقيقية.",
      "زي ما تجمع دقايق على باقة الموبايل: كل مكالمة بتاكل من الرصيد بمعدل مختلف حسب الشبكة. ساعة الأكسجين كده: الرصيد 100%، وكل دقيقة بتاكل منه بنسبة بتعتمد على الضغط الجزئي اللي انت عليه.",
      "المعادلة: النسبة = 100 × الزمن ÷ الحد عند الضغط. على 1.4 بار الحد 150 دقيقة، فساعة واحدة = 60 ÷ 150 = 40%، وفاضل 90 دقيقة. والرسم بيوضح الحد وهو بينزل مع زيادة الضغط الجزئي: عند 1.6 بار الحد 45 دقيقة بس، وعند 1.0 بار 300 دقيقة. الشاشة بتعرض الحد والجرعة والوقت الفاضل.",
      "الحد 1.4 بار سقف مش هدف: الوقت بيتراكم عبر الغوصات في نفس اليوم، والجهد والبرد بيزودوا الحساسية. اللي بيحسب الساعة بيعرف إمتى يخرج، واللي بيحسب بالعمق بس بيخرج متأخر وهو فاكر إنه في الأمان."
    ],
    "en": [
      "Oxygen at high pressure affects the nervous system, and the risk accumulates with time. The central nervous system clock adds up the time spent at each partial pressure as a fraction of the allowed limit, and those limits come from the NOAA table built from real cases.",
      "Like minutes on a phone plan: each call spends the balance at a different rate depending on the network. The oxygen clock works the same way: the balance is 100%, and every minute spends part of it at a rate set by the partial pressure you are on.",
      "The equation: percentage = 100 × time ÷ the limit at that pressure. At 1.4 bar the limit is 150 minutes, so one hour = 60 ÷ 150 = 40%, with 90 minutes left. The curve shows the limit falling as partial pressure rises: at 1.6 bar the limit is only 45 minutes, at 1.0 bar it is 300. The screen shows the limit, the dose and the time left.",
      "The 1.4 bar limit is a ceiling, not a target: time accumulates across dives on the same day, and effort and cold raise sensitivity. A diver who counts the clock knows when to come up; one who counts only depth comes up late while believing they were safe."
    ]
  },
  eq: 'CNS% = 100·t / t_limit(pO₂)   ·   limit interpolated from the NOAA table',
  simp: ['الحدود جدولية وتُداخَل خطياً؛ لا نحسب الجهد والبرد والحرارة ولا الحساسية الفردية.',
         'Limits come from the table with linear interpolation; effort, cold, heat and individual sensitivity are not modelled.'],
  take: ['الحد الأقصى ١.٤ بار ليس هدفاً بل سقفاً؛ الوقت يتراكم عبر الغوصات في نفس اليوم.',
         'The 1.4 bar limit is a ceiling, not a target; the dose accumulates across dives in the same day.'],
  src: 'NOAA Diving Manual, 4th ed., Table 4-2 (single exposure limits)',
  ctrl: [['p', 'الضغط الجزئي', 'Partial pressure', 0.6, 1.6, 0.05, 1.4, 'bar'], ['t', 'الزمن', 'Time', 5, 240, 5, 60, 'min']],
  calc(v) {
    const T = [[0.6, 720], [0.7, 570], [0.8, 450], [0.9, 360], [1.0, 300], [1.1, 240], [1.2, 210], [1.3, 180], [1.4, 150], [1.5, 120], [1.6, 45]];
    const lim = p => {
      for (let i = 0; i < T.length - 1; i++) if (p >= T[i][0] && p <= T[i + 1][0]) {
        const f = (p - T[i][0]) / (T[i + 1][0] - T[i][0]);
        return T[i][1] + f * (T[i + 1][1] - T[i][1]);
      }
      return p < 0.6 ? 720 : 45;
    };
    const L = lim(v.p), pct = 100 * v.t / L;
    return {
      tiles: [['الحد عند الضغط', 'Limit at pressure', L, 'min', 0],
              ['الجرعة', 'Dose', pct, '%', 0],
              ['الوقت المتبقي', 'Time left', Math.max(0, L - v.t), 'min', 0]],
      plot: {
        xr: [0.6, 1.6], yr: [0, 720], xl: ['الضغط الجزئي', 'Partial pressure'], xu: 'bar',
        yl: ['الحد الزمني', 'Time limit'], yu: 'min',
        curves: [{ pts: T.map(q => [q[0], q[1]]), color: '#38e0c8' }],
        marks: [{ x: v.p, y: L, label: ['حالتك', 'your case'], val: L.toFixed(0) + ' min' }]
      }
    };
  }
});
