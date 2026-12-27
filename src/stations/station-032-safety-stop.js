/* محطة 32 — وقفة الأمان
   ثلاث دقائق عند ٥ أمتار تنقص ضغط النسيج وتفتح هامشاً للصعود */
LAB.add({
  g: 'deco', id: 'safety-stop',
  t: ['وقفة الأمان', 'The safety stop'],
  idea: ['ثلاث دقائق عند ٥ أمتار لا «تعالج» شيئاً لكنها تخفض ضغط النسيج وتمنح الصعود هامشاً — والفرق يُقاس.',
         'Three minutes at 5 m do not cure anything, but they lower tissue pressure and give the ascent a margin — and the gap is measurable.'],
  plain: {
    "ar": [
      "وقفة الأمان تلات دقايق على 5 متر مش علاج لأي حاجة، لكنها بتخفض ضغط النسيج شوية وتدي هامش قبل السطح. الفرق صغير في الأرقام، لكنه بيحصل في المكان الصح: النسبة اللي بتحدد الخطر بتزيد كل ما تقرب من السطح.",
      "زي ما تفتح باب عربية واقفة في مكان ضيق: بتفتحه شوية وتستنى، مش بتفتحه كله مرة واحدة. الوقفة هي الشوية دي، واللي بيستغنى عنها بيفتح الباب مرة واحدة وبيشيل النتيجة.",
      "الضغط عند 5 متر = 1.013 + 0.1006 × 5 = 1.52 بار، وضغط الحويصلة هناك = (1.52 − 0.0627) × 0.79 = 1.15 بار. النسيج وصل بعد 30 دقيقة على 30 متر إلى 2.03 بار. بعد 3 دقايق بنصف زمن 27: 1.15 + (2.03 − 1.15) × 0.926 = 1.97 بار. الفرق 0.065 بار، يعني حوالي 6.5% من الحمل اللي كان فيه. الشاشة بتعرض الرقمين والفرق بينهم.",
      "الوقفة رخيصة جداً: 3 دقايق وشوية بارات من الأسطوانة، مقابل إنك توصل السطح بنسيج أهدى. عشان كده بتتعمل في كل غوصة، حتى لو الحاسوب مش طالبها، لأن اللي بتشتريه بيها أرخص بكتير من اللي بتخسره لو استغنيت عنها."
    ],
    "en": [
      "A three minute safety stop at 5 metres does not cure anything, but it lowers tissue pressure a little and gives the ascent a margin. The change is small in numbers, but it happens in the right place: the fraction that decides risk grows as you approach the surface.",
      "Like opening a car door in a tight parking space: you open it a little and wait, you do not swing it fully at once. The stop is that small opening, and skipping it is swinging the door in one motion and taking what comes.",
      "Pressure at 5 metres = 1.013 + 0.1006 × 5 = 1.52 bar, and alveolar pressure there = (1.52 − 0.0627) × 0.79 = 1.15 bar. After 30 minutes at 30 metres the tissue is at 2.03 bar. Three minutes with a 27 minute half-time gives 1.15 + (2.03 − 1.15) × 0.926 = 1.97 bar. The difference is 0.065 bar, about 6.5% of the load it carried. The screen shows both values and the gap between them.",
      "The stop is very cheap: three minutes and a few bar out of the cylinder, against reaching the surface with a calmer tissue. That is why it is done on every dive even when no computer demands it, because what it buys costs far less than what skipping it can cost."
    ]
  },
  eq: 'P_stop = P_alv(5) + (P_end − P_alv(5))·e^(−t·ln2/t½)',
  simp: ['الوقفة عند ضغط ثابت ٥ أمتار، والنسيج واحد؛ لا نحسب الفقاعات الدقيقة ولا التغيرات الفردية.',
         'The stop is at a fixed 5 m and a single tissue; microbubbles and individual variation are not modelled.'],
  take: ['الوقفة رخيصة جداً مقابل ما تعطيه؛ خذها في كل غوصة ولو لم يطلبها الحاسوب.',
         'The stop is very cheap for what it gives; take it on every dive even when the computer does not ask.'],
  src: 'US Navy Diving Manual Vol.1, §9-12; DAN Europe safety-stop guidance',
  ctrl: [['d', 'عمق الغوصة', 'Dive depth', 10, 40, 1, 30, 'm'], ['t', 'زمن الغوصة', 'Dive time', 10, 60, 1, 30, 'min'],
         ['ht', 'نصف الزمن', 'Half-time', 5, 120, 1, 27, 'min'], ['stop', 'زمن الوقفة', 'Stop time', 1, 5, 1, 3, 'min']],
  calc(v) {
    const H = LAB.HAL, P0 = H.palv(0, 0.79), Pa = H.palv(v.d, 0.79);
    const P1 = H.load(P0, Pa, v.ht, v.t);
    const P2 = H.load(P1, H.palv(5, 0.79), v.ht, v.stop);
    return {
      tiles: [['قبل الوقفة', 'Before the stop', P1, 'bar', 2],
              ['بعد الوقفة', 'After the stop', P2, 'bar', 2],
              ['الفرق', 'Reduction', P1 - P2, 'bar', 3]],
      plot: {
        xr: [0, 60], yr: [0, Pa * 1.1], xl: ['الزمن', 'Time'], xu: 'min', yl: ['ضغط النسيج', 'Tissue pressure'], yu: 'bar',
        vlines: [{ x: v.t, color: '#f59e0b' }],
        curves: [{ pts: LAB.series(0, v.t, 60, t => H.load(P0, Pa, v.ht, t)), color: '#38e0c8' },
                 { pts: LAB.series(v.t, v.t + v.stop, 20, t => H.load(P1, H.palv(5, 0.79), v.ht, t - v.t)), color: '#f59e0b' }],
        marks: [{ x: v.t, y: P1, label: ['بداية الوقفة', 'stop starts'], val: P1.toFixed(2) },
                { x: v.t + v.stop, y: P2, color: '#f59e0b', label: ['النهاية', 'end'], val: P2.toFixed(2) }]
      }
    };
  }
});
