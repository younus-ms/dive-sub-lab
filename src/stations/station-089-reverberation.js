/* محطة 89 — الارتداد المتشعب
   نبضة أطول تنير حجماً أكبر فترفع الارتداد */
LAB.add({
  g: 'sonar', id: 'reverberation',
  t: ['الارتداد المتشعب', 'Reverberation'],
  idea: ['كل نبضة تنير حجماً من الماء يرتد إليك. النبضة الأطول تعطي طاقة أكبر لكن ارتداداً أعلى يغطي الهدف.',
         'Every pulse illuminates a volume of water that echoes back. A longer pulse gives more energy but louder reverberation that masks the target.'],
  plain: {
    "ar": [
      "كل نبضة صوت بتنير حجم من الماء، وكل حاجة في الحجم ده بترجع جزء من الصوت: فقاعات، أسماك، عوالق، وحتى تفاوت بسيط في الكثافة. الارتداد المتشعب هو مجموع الردود دي، وهو بيغطي الهدف الصغير اللي انت بتدور عليه.",
      "زي ما تدوس في أوضة فيها ورق مبعثر: الصوت بيرجع من كل حاجة، ومش بتعرف مصدر كل صدى. الهدف الحقيقي هو صوت واحد وسط كل الأصوات دي، ومشكلتك إنك تسمعه لوحده.",
      "المعادلة: مستوى الارتداد = مستوى المصدر − 40 × لوغاريتم المسافة + 10 × لوغاريتم طول النبضة + ثابت. على 5 كيلومتر ونبضة 5 مللي ثانية ومصدر 210 ديسيبل: الناتج 109 ديسيبل بالثابت المستخدم. ودقة المدى للننبضة دي = 1500 × 0.005 ÷ 2 = 3.8 متر. الشاشة بتعرض المستوى وطول النبضة ودقة المدى.",
      "النبضة الطويلة بتدي طاقة أكبر ومدى أطول، لكن ارتداد أعلى بيغطي الأهداف القريبة. والضغط النبضي بيحل المعادلة دي: نبضة طويلة في الطاقة وقصيرة في التأثير، وده اللي بيفرق بين سونار قديم وجديد."
    ],
    "en": [
      "Every pulse lights up a volume of water, and everything in that volume returns some sound: bubbles, fish, plankton, even small differences in density. Reverberation is the sum of those returns, and it masks the small target you are actually looking for.",
      "Like walking through a room scattered with paper: sound comes back off everything and you cannot tell what made each echo. The real target is one voice among many, and the problem is hearing it alone.",
      "The equation: reverberation level = source level − 40 × logarithm of distance + 10 × logarithm of pulse length + a constant. At 5 kilometres with a 5 millisecond pulse and a 210 decibel source: the result is 109 decibels with the constant used here. Range resolution for that pulse = 1500 × 0.005 ÷ 2 = 3.8 metres. The screen shows the level, the pulse length and the resolution.",
      "A longer pulse gives more energy and more range but louder reverberation that hides close targets. Pulse compression solves that: long in energy, short in effect, and that is the difference between an old sonar and a modern one."
    ]
  },
  eq: 'RL ≈ SL − 40·log₁₀(r) + 10·log₁₀(τ) + const',
  simp: ['ارتداد حجمي في ماء متجانس بلا قاع ولا سطح؛ الثابت اختياري لتوضيح المقارنة.',
         'Volume reverberation in uniform water with no bottom or surface; the constant is illustrative.'],
  take: ['النبضة الطويلة تكشف مدى أبعد لكنها تخفي الأهداف القريبة؛ الضغط النبضي يحل المعادلة.',
         'A long pulse reaches further but hides close targets; pulse compression solves the trade.'],
  src: 'Urick (1983), ch.7 (reverberation); Nielsen (1991)',
  ctrl: [['r', 'المسافة', 'Range', 0.5, 20, 0.5, 5, 'km'], ['tau', 'طول النبضة', 'Pulse length', 0.1, 50, 0.1, 5, 'ms'],
         ['sl', 'مستوى المصدر', 'Source level', 180, 230, 1, 210, 'dB']],
  calc(v) {
    const RL = v.sl - 40 * Math.log10(v.r * 1000) + 10 * Math.log10(v.tau) + 40;
    return {
      tiles: [['مستوى الارتداد', 'Reverberation level', RL, 'dB', 1],
              ['طول النبضة', 'Pulse length', v.tau, 'ms', 1],
              ['دقة المدى', 'Range resolution', 1500 * v.tau / 1000 / 2, 'm', 1]],
      plot: {
        xr: [0.1, 50], yr: [0, 120], xl: ['طول النبضة', 'Pulse length'], xu: 'ms',
        yl: ['الارتداد', 'Reverberation'], yu: 'dB',
        curves: [{ pts: LAB.series(0.1, 50, 60, t => v.sl - 40 * Math.log10(v.r * 1000) + 10 * Math.log10(t) + 40), color: '#38e0c8' }],
        marks: [{ x: v.tau, y: RL, label: ['نبضتك', 'your pulse'], val: RL.toFixed(0) + ' dB' }]
      }
    };
  }
});
