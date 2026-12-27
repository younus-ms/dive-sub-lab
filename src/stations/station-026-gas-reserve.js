/* محطة 26 — احتياطي الغاز للصعود
   غاز الصعود = مجموع (SAC × الضغط المطلق × زمن كل مرحلة) */
LAB.add({
  g: 'gas', id: 'gas-reserve',
  t: ['احتياطي الغاز للصعود', 'Gas reserve for the ascent'],
  idea: ['الاحتياطي ليس رقماً ثابتاً: صعود من ٣٠ متراً مع وقفة أمان ومشكلة دقيقة يحتاج نحو ٣٢٠ لتر.',
         'The reserve is not a fixed number: an ascent from 30 m with a safety stop and one minute of problem solving needs about 320 litres.'],
  plain: {
    "ar": [
      "الاحتياطي مش رقم ثابت: بيتغير مع العمق، ومع الوقت اللي هتصرفه في حل مشكلة، ومع وقفة الأمان. الحساب بيقيس الهوا المطلوب لكل مرحلة على حدة: دقيقة في القاع، والصعود، والوقفة، وبعدين يجمعهم.",
      "زي ما تحسب بنزين لمشوار فيه زحمة وطريق بديل: مش بتحسب المسافة بس، بتحسب احتمال إنك تقف. الاحتياطي هو البنزين اللي بتحتفظ بيه للاحتمال ده، وكل ما المشوار أطول أو الطريق أوحش، الاحتياطي يكبر.",
      "المعادلة: الاحتياطي = SAC × [ضغط القاع × دقيقة + مجموع ضغوط الصعود + ضغط 5 متر × مدة الوقفة]. على 30 متر (4.03 بار) بـ20 لتر في الدقيقة: دقيقة في القاع = 80.6 لتر؛ الصعود 3 دقائق بمتوسط ضغط = 151 لتر؛ الوقفة 3 دقائق على 5 متر (1.52 بار) = 91 لتر. المجموع 323 لتر، يعني 27 بار في أسطوانة 12 لتر. الرسم بيوضح الاحتياطي وهو بيكبر مع العمق.",
      "ده الرقم اللي بيتقرر قبل الغوصة: لو احتياطيك 27 بار وانت خططت ترجع بـ50، فانت خططت على غير أساس. والمشكلة مش في الحساب، المشكلة في الغواص اللي بيعتمد على إن المرة اللي فاتت مشي الحال."
    ],
    "en": [
      "A reserve is not a fixed number: it changes with depth, with the time you spend solving a problem, and with the safety stop. The sum measures the gas each stage needs on its own, one minute on the bottom, the ascent, the stop, and then adds them up.",
      "Like fuelling for a trip that has traffic and a possible detour: you do not budget for distance alone, you budget for the chance you stop. The reserve is the fuel you keep for that chance, and the longer or rougher the trip, the bigger it gets.",
      "The equation: reserve = SAC × [bottom pressure × one minute + the pressures along the ascent + 5 metre pressure × stop duration]. At 30 metres (4.03 bar) with 20 litres per minute: one minute on the bottom = 80.6 litres; three minutes of ascent at the average pressure = 151 litres; a three minute stop at 5 metres (1.52 bar) = 91 litres. The total is 323 litres, which is 27 bar in a 12 litre tank. The curve shows the reserve growing with depth.",
      "That is the number settled before the dive: if your reserve is 27 bar and you planned to come back with 50, you planned on nothing. The problem is rarely the arithmetic, it is the diver who trusts that last time it worked out."
    ]
  },
  eq: 'V = SAC·[p(d)·1 + Σ p(d_i)·Δt_i + p(5)·3]',
  simp: ['الصعود ١٠ م/دقيقة بلا توقف تخفيف، والمشكلة دقيقة واحدة في القاع؛ لا نحسب غازاً للشريك.',
         'Ascent at 10 m/min with no decompression stops, one minute of problem solving at the bottom; no gas for a buddy is included.'],
  take: ['قاعدة الثلث للغوص التقني تعني ثلثاً للذهاب وثلثاً للعودة وثلثاً للطوارئ — والطوارئ تشمل الشريك.',
         'The rule of thirds means a third out, a third back, a third for trouble — and trouble includes your buddy.'],
  src: 'GUE Fundamentals of Better Diving (gas planning); US Navy Diving Manual Vol.1, §3-4',
  ctrl: [['d', 'العمق', 'Depth', 10, 60, 1, 30, 'm'], ['sac', 'الاستهلاك', 'SAC', 8, 30, 1, 20, 'L/min'],
         ['stop', 'وقفة الأمان', 'Safety stop', 0, 5, 1, 3, 'min']],
  calc(v) {
    const P = d => LAB.K.p0 + 0.1006 * d;
    const ascentTime = v.d / 10;
    const ascentGas = v.sac * (P(v.d) + P(0)) / 2 * ascentTime;
    const problem = v.sac * P(v.d) * 1;
    const stop = v.sac * P(5) * v.stop;
    const total = ascentGas + problem + stop;
    return {
      tiles: [['الاحتياطي', 'Reserve', total, 'L', 0],
              ['منه للصعود', 'Of which ascent', ascentGas, 'L', 0],
              ['في أسطوانة 12 لتر', 'In a 12 L tank', total / 12, 'bar', 0]],
      plot: {
        xr: [10, 60], yr: [0, 2500], xl: ['العمق', 'Depth'], xu: 'm', yl: ['غاز الاحتياطي', 'Reserve gas'], yu: 'L',
        curves: [
          { pts: LAB.series(10, 60, 50, d => v.sac * ((P(d) + P(0)) / 2 * (d / 10) + P(d) + P(5) * v.stop)), color: '#38e0c8' }
        ],
        marks: [{ x: v.d, y: total, label: ['غوصتك', 'your dive'], val: total.toFixed(0) + ' L' }]
      }
    };
  }
});
