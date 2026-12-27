/* محطة 58 — فقدان الوعي عند الصعود
   ضغط الأكسجين السنخي يتبع الضغط الكلي أثناء الصعود */
LAB.add({
  g: 'free', id: 'ascent-blackout',
  t: ['فقدان الوعي عند الصعود', 'Ascent blackout'],
  idea: ['آخر ١٠ أمتار هي الأخطر: ضغط الأكسجين ينخفض إلى النصف بينما يبقى الاستهلاك، فينطفئ الوعي قبل السطح.',
         'The last 10 metres are the danger: oxygen pressure halves while consumption continues, so consciousness can go before the surface.'],
  plain: {
    "ar": [
      "ضغط الأكسجين اللي بيوصل مخك = نسبة الأكسجين × (الضغط المطلق − ضغط بخار الماء في الرئة). كل ما تطلع، الضغط المطلق بيقل، وضغط الأكسجين بينزل معاه، والاستهلاك مستمر. في آخر 10 متر ممكن الضغط ينزل تحت الحد اللي المخ محتاجه، والوعي يروح قبل السطح.",
      "زي ما تطلع من نفق طويل ولمبة على بطارية: اللمبة بتنوّر أقل كل ما البطارية تنزل، والنفق لسه طويل. المخ كده: مش بينطفئ فجأة، لكن النور بيقل لحد ما مش بيبقى كفاية.",
      "المعادلة: ضغط الأكسجين في الحويصلة = نسبة الأكسجين × (الضغط المطلق − 0.0627). على 15 متر بنسبة 16%: الضغط المطلق 2.52 بار، وضغط الأكسجين = 0.16 × (2.52 − 0.0627) = 0.394 بار. على السطح: 0.16 × (1.013 − 0.0627) = 0.152 بار، يعني 39% بس من اللي كان عندك في القاع. الشاشة بتعرض التلاتة.",
      "الانخفاض ده هو سبب قاعدة «متطلعش لوحدك»: فقدان الوعي بيحصل في آخر أمتار، والوقت اللي محتاجه للنجاة بيبقى قصير جداً. الشريك هو اللي بيحوّل الحادثة لموقف بيتحكي عنه، مش لخبر."
    ],
    "en": [
      "The oxygen pressure reaching your brain = oxygen fraction × (absolute pressure − water vapour pressure in the lung). As you ascend the absolute pressure falls, oxygen pressure falls with it, and consumption carries on. Over the last ten metres the pressure can drop below what the brain needs, and consciousness goes before the surface.",
      "Like walking out of a long tunnel with a torch on a failing battery: the light dims as the battery drains and the tunnel is still long. The brain is that torch: it does not switch off suddenly, the light just falls until it is not enough.",
      "The equation: alveolar oxygen pressure = oxygen fraction × (absolute pressure − 0.0627). At 15 metres with 16% oxygen: absolute pressure 2.52 bar, so oxygen pressure = 0.16 × (2.52 − 0.0627) = 0.394 bar. At the surface: 0.16 × (1.013 − 0.0627) = 0.152 bar, only 39% of what you had on the bottom. The screen shows all three.",
      "That fall is why the rule says never ascend alone: blackout happens in the last few metres, and the time available to rescue someone becomes very short. A buddy is what turns the incident into a story instead of a headline."
    ]
  },
  eq: 'pO₂_alv = F_O₂·(p_abs − 0.0627)   ·   blackout near 0.045 bar',
  simp: ['الخليط في الرئة ثابت ولا يستهلك أثناء الصعود؛ الواقع أسوأ لأن الاستهلاك يستمر.',
         'The lung fraction is fixed and not consumed during the ascent; reality is worse because consumption continues.'],
  take: ['لا تصعد وحدك في الغطس الحر؛ فقدان الوعي يحدث في آخر أمتار وبلا تحذير.',
         'Never do a breath-hold ascent alone; blackout happens in the last few metres with no warning.'],
  src: 'Lindholm & Lundgren (2009); Craig (1968); DAN freediving safety guidance',
  ctrl: [['d', 'عمق البداية', 'Starting depth', 5, 40, 1, 15, 'm'], ['f', 'نسبة الأكسجين', 'Oxygen fraction', 0.10, 0.21, 0.01, 0.16]],
  calc(v) {
    const P = LAB.K.p0 + 0.1006 * v.d;
    const pd = v.f * (P - 0.0627), ps = v.f * (LAB.K.p0 - 0.0627);
    return {
      tiles: [['عند العمق', 'At depth', pd, 'bar', 3],
              ['عند السطح', 'At surface', ps, 'bar', 3],
              ['نسبة السطح', 'Surface share', 100 * ps / pd, '%', 0]],
      plot: {
        xr: [0, 40], yr: [0, 0.5], xl: ['العمق', 'Depth'], xu: 'm', yl: ['ضغط الأكسجين السنخي', 'Alveolar oxygen pressure'], yu: 'bar',
        hlines: [{ y: 0.045, color: '#f87171', label: ['حد الوعي 0.045', 'blackout 0.045'] }],
        curves: [{ pts: LAB.series(0, 40, 40, d => v.f * (LAB.K.p0 + 0.1006 * d - 0.0627)), color: '#38e0c8' }],
        marks: [{ x: v.d, y: pd, label: ['بدايتك', 'your start'], val: pd.toFixed(3) + ' bar' }]
      }
    };
  }
});
