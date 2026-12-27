/* محطة 24 — مدة الأسطوانة
   الزمن = الغاز المتاح ÷ (SAC × الضغط المطلق) */
LAB.add({
  g: 'gas', id: 'tank-duration',
  t: ['مدة الأسطوانة', 'How long the tank lasts'],
  idea: ['أسطوانة ١٢ لتراً من ٢٠٠ إلى ٥٠ بار تحمل ١٨٠٠ لتر هواء حر. عند ٢٠ متراً وبـ SAC ٢٠ تعطي ٣٠ دقيقة.',
         'A 12 L tank from 200 to 50 bar holds 1800 litres of free gas. At 20 m with SAC 20 that is 30 minutes.'],
  plain: {
    "ar": [
      "مدة الأسطوانة مش معناها إن الأسطوانة هتفضل تدي هوا لحد آخر بار. انت بتستخدم الجزء اللي بين ضغط البداية والضغط الاحتياطي اللي خططت تسيبه. الباقي اسمه احتياطي، ومش من حقه يتصرف في الغوصة العادية.",
      "زي تانك بنزين فيه علامة احتياطي: انت بتحسب مشوارك على الجزء اللي قبل العلامة، مش على التانك كله. اللي بيحسب على التانك كله بيلاقي نفسه ماشي على الاحتياطي وهو في نص الطريق، وده اللي بيحصل للغواص اللي بيحسب على آخر بار.",
      "أسطوانة 12 لتر من 200 إلى 50 بار: الغاز المتاح = 12 × (200 − 50) = 1800 لتر. على 20 متر الاستهلاك = 20 × 3.02 = 60.5 لتر في الدقيقة. المدة = 1800 ÷ 60.5 = 29.8 دقيقة، والشاشة بتعرضها 30. ولو نزلت 30 متر، الاستهلاك يبقى 20 × 4.03 = 80.6 لتر، والمدة تنزل لحوالي 22 دقيقة.",
      "المدة بتتحسب قبل النزول، لأن تحت الماء انت مش هتعمل حساب. وأي خطة مش فيها احتياطي للصعود والطوارئ مش خطة، دي تخمين لابس شكل خطة، والفرق بينهم بيظهر في اللحظة اللي مش فيها وقت."
    ],
    "en": [
      "Tank duration does not mean the tank will feed you down to the last bar. You use the part between your starting pressure and the reserve you planned to keep. The rest is the reserve, and it is not yours to spend on an ordinary dive.",
      "Like a fuel tank with a reserve light: you plan the journey on the part before the light, not on the whole tank. Anyone who plans on the whole tank finds themselves running on reserve halfway there, which is exactly what a diver planning to the last bar does.",
      "A 12 litre tank from 200 to 50 bar: usable gas = 12 × (200 − 50) = 1800 litres. At 20 metres the rate is 20 × 3.02 = 60.5 litres per minute. Duration = 1800 ÷ 60.5 = 29.8 minutes, shown as 30. At 30 metres the rate becomes 20 × 4.03 = 80.6 litres per minute and the duration drops to about 22 minutes.",
      "Duration is worked out before entry, because under water you will not be doing arithmetic. A plan with no reserve for the ascent and for trouble is not a plan, it is a guess wearing a plan's clothes, and the difference shows up at the moment there is no time to spare."
    ]
  },
  eq: 't = V_tank·(p_start − p_reserve)/(SAC·p_abs)',
  simp: ['الاستهلاك ثابت ولا يوجد احتياطي طارئ ولا صعود؛ الأسطوانة لا تتغير حرارتها.',
         'Consumption is constant with no emergency reserve or ascent; tank temperature does not change.'],
  take: ['مدة الغوصة تُحسب قبل النزول لا بعده؛ احتياطي الصعود والطوارئ ليس جزءاً من الوقت المتاح.',
         'Dive time is worked out before you get in; the ascent and emergency reserve are not part of your usable time.'],
  src: 'PADI Open Water Diver Manual; NOAA Diving Manual, ch.5 (gas planning)',
  ctrl: [['V', 'حجم الأسطوانة', 'Tank volume', 8, 24, 0.5, 12, 'L'],
         ['p1', 'ضغط البداية', 'Start pressure', 100, 230, 5, 200, 'bar'],
         ['p2', 'الضغط الاحتياطي', 'Reserve pressure', 20, 100, 5, 50, 'bar'],
         ['sac', 'الاستهلاك', 'SAC', 8, 30, 1, 20, 'L/min'],
         ['d', 'العمق', 'Depth', 5, 45, 1, 20, 'm']],
  calc(v) {
    const P = LAB.K.p0 + 0.1006 * v.d, free = v.V * (v.p1 - v.p2), t = free / (v.sac * P);
    return {
      tiles: [['المدة', 'Duration', t, 'min', 0],
              ['الغاز المتاح', 'Usable gas', free, 'L', 0],
              ['الاستهلاك عند العمق', 'Rate at depth', v.sac * P, 'L/min', 0]],
      plot: {
        xr: [5, 45], yr: [0, 200], xl: ['العمق', 'Depth'], xu: 'm', yl: ['المدة', 'Duration'], yu: 'min',
        curves: [{ pts: LAB.series(5, 45, 40, d => free / (v.sac * (LAB.K.p0 + 0.1006 * d))), color: '#38e0c8' }],
        marks: [{ x: v.d, y: t, label: ['هنا', 'here'], val: t.toFixed(0) + ' min' }]
      }
    };
  }
});
