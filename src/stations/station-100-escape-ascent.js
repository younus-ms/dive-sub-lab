/* محطة 100 — الصعود من غواصة غارقة
   الصعود السريع بسترة إنقاذ يخالف كل قواعد التخفيف */
LAB.add({
  g: 'ops', id: 'escape-ascent',
  t: ['الصعود من غواصة غارقة', 'Escape ascent'],
  idea: ['الصعود من ١٠٠ متر بسرعة ٢.٥ م/ث يعني ١٥ بار في الدقيقة — أي ١٥ ضعف حد ١٠ م/دقيقة. النجاة تُشترى بمخاطرة التخفيف.',
         'Ascending from 100 m at 2.5 m/s means 15 bar a minute — 15 times the 10 m/min limit. Survival is bought with decompression risk.'],
  plain: {
    "ar": [
      "الهروب من غواصة غارقة معناه الصعود للسطح بسرعة كبيرة، والسرعة دي بتترجم لمعدل تغيّر في الضغط. المعدل ده هو اللي بيحدد الخطر: كل ما أسرع، النسبة اللي بتغيّرها في الدقيقة أكبر، ونفس النسبة اللي بتخلي الصعود آمن في العمق بتبقى خطيرة قرب السطح.",
      "زي ما تفتح باب أوضة مضغوطة مرة واحدة: لو فتحته شوية شوية، الفرق بيتعادل؛ لو فتحته كله، الفرق بيضرب في وشك. الصعود كده، والسرعة هي اللي بتحدد إذا كان الفرق بيتعادل ولا بيتراكم.",
      "المعادلة: الضغط في الدقيقة = السرعة × 0.1006 × 60. بسرعة 2.5 متر في الثانية: 15.1 بار في الدقيقة. وقاعدة 10 متر في الدقيقة = 1.006 بار في الدقيقة، فالنسبة 15 مرة. والزمن من 100 متر = 100 ÷ 2.5 = 40 ثانية. الشاشة بتعرض التلاتة، والرسم بيوضح الزمن مع العمق.",
      "الهروب من غواصة قرار حسابي: أسرع يعني نجاة أكبر من الغرق، وخطر تخفيف أكبر. الأرقام اللي على الشاشة بتخلي القرار ده ظاهر: انت بتبدل نوع خطر بنوع تاني، والاختيار بيتحدد بالعمق والوقت المتاح، مش بالشجاعة."
    ],
    "en": [
      "Escaping a sunk submarine means rising to the surface fast, and that speed turns into a rate of pressure change. The rate is what sets the risk: the faster you go the larger the fraction you change per minute, and the same fraction that is safe deep becomes dangerous near the surface.",
      "Like opening the door of a pressurised room all at once: open it slowly and the difference equalises, throw it open and the difference hits you. An ascent is that door, and speed decides whether the difference equalises or piles up.",
      "The equation: pressure per minute = speed × 0.1006 × 60. At 2.5 metres per second: 15.1 bar per minute. The ten metres per minute rule is 1.006 bar per minute, so the ratio is 15 times. Time from 100 metres = 100 ÷ 2.5 = 40 seconds. The screen shows all three, and the curve follows time with depth.",
      "Escaping a submarine is an arithmetic decision: faster means a better chance against drowning and a worse one against decompression. The numbers on screen make the trade visible, since you are swapping one kind of risk for another, and the choice is set by depth and time rather than by courage."
    ]
  },
  eq: 'Δp/Δt = v·0.1006 bar/min   ·   ratio to the 10 m/min rule = v·60/10',
  simp: ['سرعة صعود ثابتة ولا نحسب التوقف ولا الفقاعات؛ برامج الهروب الحقيقية تستخدم معدات ومراحل محددة.',
         'Constant ascent speed with no stops or bubbles; real escape systems use specific equipment and staged procedures.'],
  take: ['الهروب من غواصة قرار حسابي: أسرع يعني نجاة أكبر وخطر تخفيف أكبر.',
         'Escaping a submarine is arithmetic: faster means more survival and more decompression risk.'],
  src: 'US Navy Submarine Escape and Rescue literature (public); US Navy Diving Manual Vol.1, ch.9',
  ctrl: [['d', 'العمق', 'Depth', 20, 200, 5, 100, 'm'], ['v', 'سرعة الصعود', 'Ascent speed', 0.5, 4, 0.1, 2.5, 'm/s']],
  calc(v) {
    const t = v.d / v.v, dp = v.v * 0.1006 * 60;
    return {
      tiles: [['زمن الصعود', 'Ascent time', t, 's', 0],
              ['الضغط في الدقيقة', 'Pressure per minute', dp, 'bar/min', 1],
              ['نسبة لحد 10 م/د', 'Against 10 m/min', v.v * 6, '×', 2]],
      plot: {
        xr: [20, 200], yr: [0, 120], xl: ['العمق', 'Depth'], xu: 'm', yl: ['زمن الصعود', 'Ascent time'], yu: 's',
        curves: [{ pts: LAB.series(20, 200, 60, d => d / v.v), color: '#38e0c8' }],
        marks: [{ x: v.d, y: t, label: ['غواصتك', 'your boat'], val: t.toFixed(0) + ' s' }]
      }
    };
  }
});
