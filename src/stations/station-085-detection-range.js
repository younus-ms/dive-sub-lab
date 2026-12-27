/* محطة 85 — مدى الكشف
   حل TL(r) = FOM عدديًا */
LAB.add({
  g: 'sonar', id: 'detection-range',
  t: ['مدى الكشف', 'Detection range'],
  idea: ['المدى هو المسافة التي يصبح عندها فقد الإرسال مساوياً لميزة الكشف. ميزة ١٠٠ ديسيبل تعني نحو ٢٩ كيلومتراً عند ٥ كيلوهرتز.',
         'Range is where transmission loss equals the figure of merit. A 100 dB figure gives about 29 km at 5 kHz.'],
  plain: {
    "ar": [
      "مدى الكشف هو المسافة اللي عندها فقد الإرسال بيبقى مساوياً لميزة الكشف. أبعد من كده الإشارة أقل من حد الكشف، وقرب من كده أعلى. المعادلة بتتحل بالتقريب لأن الامتصاص بيزيد مع المسافة، مش نسبة ثابتة.",
      "زي ما تحدد امتى تسمع صوت صاحبك في شارع مزدحم: عند مسافة معينة، صوته بيبقى أقل من اللي ودنك تقدر تفرزه من ضجيج الشارع. المدى ده مش خاصية الصوت لوحده، هو نقطة التقاء الصوت بالضجيج.",
      "المعادلة: 20 × لوغاريتم المسافة + الامتصاص × المسافة = ميزة الكشف. بميزة 100 ديسيبل و5 كيلوهرتز، والامتصاص 0.38 ديسيبل لكل كيلومتر: الحل حوالي 28.5 كيلومتر، والفقد الانتشاري عندها 89 ديسيبل. الشاشة بتعرض المدى والامتصاص والفقد، والرسم بيوضح المدى مع ميزة الكشف.",
      "المدى بيتضاعف كل 6 ديسيبل تحسين، وبيسقط بسرعة مع التردد العالي. يعني قرار التردد هو قرار مدى: نفس السونار بتردد أعلى بيشوف أوضح لكن أقصر، والاختيار بيتحدد بالمهمة مش بالرغبة. وفي الحساب الحقيقي، الطبقات ومناطق الظل بتقطع المدى أو بتوصله، فالرقم اللي على الشاشة هو حد أعلى مش وعد."
    ],
    "en": [
      "Detection range is the distance at which transmission loss equals the figure of merit. Beyond it the signal is below the threshold, closer than it the signal is above. The equation is solved numerically because absorption grows with distance rather than staying a fixed share.",
      "Like deciding when you can still hear a friend in a busy street: at some distance their voice falls below what your ear can pick out of the traffic. That range is not a property of the voice alone, it is the point where the voice meets the noise.",
      "The equation: 20 × logarithm of distance + absorption × distance = figure of merit. At a figure of 100 decibels and 5 kilohertz, with absorption of 0.38 decibels per kilometre: the solution is about 28.5 kilometres, with a spreading loss of 89 decibels there. The screen shows range, absorption and loss, and the curve follows range with the figure of merit.",
      "Range doubles with every 6 decibels of improvement, and falls quickly as frequency rises. The frequency decision is a range decision: the same sonar at a higher frequency sees more clearly but less far, and the choice belongs to the job rather than to preference."
    ]
  },
  eq: '20·log₁₀(r) + α(f)·r = FOM   →   solve for r',
  simp: ['انتشار كروي وامتصاص ثورب فقط، ولا انكسار ولا مناطق ظل؛ الأرقام استرشادية.',
         'Spherical spreading and Thorp absorption only, with no refraction or shadow zones; the numbers are indicative.'],
  take: ['المدى يتضاعف كل ٦ ديسيبل تحسين، ويسقط بسرعة عند الترددات العالية.',
         'Range doubles with every 6 dB of improvement and collapses at high frequency.'],
  src: 'Urick (1983), ch.5 and ch.10; Thorp (1967)',
  ctrl: [['fom', 'ميزة الكشف', 'Figure of merit', 60, 130, 1, 100, 'dB'], ['f', 'التردد', 'Frequency', 0.5, 50, 0.5, 5, 'kHz']],
  calc(v) {
    const f = v.f, a = 0.11 * f * f / (1 + f * f) + 44 * f * f / (4100 + f * f) + 2.75e-4 * f * f + 0.003;
    // حل TL(r) = FOM بالتنصيف على لوغاريتم المسافة (من 0.1 إلى 5000 كم)
    const solve = (fom, aa) => {
      let lo = Math.log(0.1), hi = Math.log(5000);
      for (let i = 0; i < 80; i++) {
        const mid = (lo + hi) / 2, rr = Math.exp(mid);
        if (20 * Math.log10(rr * 1000) + aa * rr > fom) hi = mid; else lo = mid;
      }
      return Math.exp((lo + hi) / 2);
    };
    const r = solve(v.fom, a);
    return {
      tiles: [['المدى', 'Range', r, 'km', 1],
              ['الامتصاص', 'Absorption', a, 'dB/km', 2],
              ['فقد الانتشار', 'Spreading loss', 20 * Math.log10(r * 1000), 'dB', 0]],
      plot: {
        xr: [0.5, 50], yr: [0, 220], xl: ['التردد', 'Frequency'], xu: 'kHz', yl: ['المدى', 'Range'], yu: 'km',
        curves: [{ pts: LAB.series(0.5, 50, 80, ff => {
          const aa = 0.11 * ff * ff / (1 + ff * ff) + 44 * ff * ff / (4100 + ff * ff) + 2.75e-4 * ff * ff + 0.003;
          return solve(v.fom, aa);
        }), color: '#38e0c8' }],
        marks: [{ x: v.f, y: r, label: ['ترددك', 'your frequency'], val: r.toFixed(1) + ' km' }]
      }
    };
  }
});
