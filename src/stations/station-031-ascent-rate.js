/* محطة 31 — سرعة الصعود
   تغيّر الضغط النسبي في الدقيقة، وليس الأمتار */
LAB.add({
  g: 'deco', id: 'ascent-rate',
  t: ['سرعة الصعود', 'Ascent rate'],
  idea: ['الصعود ١٠ م/دقيقة من ٣٠ متراً يغيّر الضغط ٢٥٪ في الدقيقة، لكنه من ١٠ أمتار يغيّره ٥٠٪. لهذا نبطئ قرب السطح.',
         'Ascending 10 m/min from 30 m changes pressure 25% a minute; from 10 m it changes it 50%. That is why we slow near the surface.'],
  plain: {
    "ar": [
      "الخطر في الصعود مش في المسافة اللي بتقطعها، لكن في نسبة الضغط اللي بتغيّرها. آخر 10 متر قبل السطح بيتغير فيهم الضغط بنسبة أكبر بكتير من أي 10 متر في العمق، لأن الضغط الكلي هناك أصغر، فنفس التغيير بيمثل جزء أكبر من الإجمالي.",
      "زي خصم 10 جنيه: على شاي بـ15 جنيه ده خصم كبير، وعلى تليفون بـ15000 جنيه ده مفيش. نفس الـ10 جنيه بالظبط، والفرق في الحاجة اللي بتقيس عليها. هنا نفس التغيير في الضغط، والفرق في الضغط المتبقي اللي بتقيس عليه.",
      "تغيّر الضغط = سرعة الصعود × 0.1006 بار لكل متر. بـ10 متر في الدقيقة: 1.01 بار في الدقيقة. النسبة = التغيّر ÷ الضغط المطلق عندك. على 30 متر الضغط 4.03 بار، فالنسبة 1.01 ÷ 4.03 = 25% في الدقيقة. على 10 متر (2.02 بار) بتبقى 50%، وعلى السطح تقريباً 100%. والزمن للسطح = 30 ÷ 10 = 3 دقايق. الشاشة بتعرض التلاتة، والرسم بيوضح النسبة وهي بتزيد كل ما تقرب من السطح.",
      "عشان كده قاعدة 10 متر في الدقيقة مش رقم تعسفي: هي حد أقصى لنسبة التغيّر، مش للسرعة. والغواص اللي بيبطأ في آخر 10 متر بيقلل أكبر نسبة تغيير في الغوصة كلها، وده الفرق بين صعود نظيف وصعود بتعب بعد كام ساعة."
    ],
    "en": [
      "The risk on an ascent is not the distance you cover but the fraction of pressure you change. The last ten metres before the surface change pressure by a much larger percentage than any ten metres deep, because the total pressure there is small, so the same change is a bigger share of it.",
      "Like a ten pound discount: on a fifteen pound sandwich it is huge, on a fifteen thousand pound car it is nothing. Same ten pounds, different base. Here the change in pressure is the same and the base is the pressure you still have left.",
      "Pressure change = ascent rate × 0.1006 bar per metre. At 10 metres per minute that is 1.01 bar per minute. The fraction is that change divided by the absolute pressure you are at. At 30 metres the pressure is 4.03 bar, so the fraction is 1.01 ÷ 4.03 = 25% per minute. At 10 metres (2.02 bar) it becomes 50%, and at the surface almost 100%. Time to surface = 30 ÷ 10 = 3 minutes. The screen shows all three, and the curve shows the fraction rising as you near the surface.",
      "That is why ten metres a minute is not an arbitrary number: it caps the fraction of pressure changed, not the speed. A diver who slows over the last ten metres cuts the largest percentage change of the whole dive, which is the difference between a clean ascent and one you feel hours later."
    ]
  },
  eq: 'Δp/Δt = rate·0.1006 bar/min   ·   relative = (rate·0.1006)/p_abs',
  simp: ['الصعود منتظم والكثافة ثابتة؛ لا نحسب أثر الفقاعات ولا التوقف عند السطح.',
         'The ascent is steady and density constant; bubble behaviour and the surface pause are not modelled.'],
  take: ['القاعدة ١٠ م/دقيقة تقريب عملي؛ الأخطر هو آخر ١٠ أمتار، فخذها أبطأ.',
         'The 10 m/min rule is a practical approximation; the last 10 m are the dangerous part, so take them slower.'],
  src: 'US Navy Diving Manual Vol.1, §9-11; PADI Open Water Diver Manual (ascent rate)',
  ctrl: [['d', 'العمق', 'Depth', 5, 45, 1, 30, 'm'], ['rate', 'سرعة الصعود', 'Ascent rate', 3, 20, 0.5, 10, 'm/min']],
  calc(v) {
    const P = LAB.K.p0 + 0.1006 * v.d, dp = v.rate * 0.1006, rel = dp / P;
    return {
      tiles: [['تغيّر الضغط', 'Pressure change', dp, 'bar/min', 2],
              ['التغيّر النسبي', 'Relative change', 100 * rel, '%/min', 0],
              ['الزمن إلى السطح', 'Time to surface', v.d / v.rate, 'min', 1]],
      plot: {
        xr: [5, 45], yr: [0, 1.2], xl: ['العمق', 'Depth'], xu: 'm', yl: ['التغيّر النسبي في الدقيقة', 'Relative change per minute'], yu: '×',
        curves: [{ pts: LAB.series(5, 45, 40, d => (v.rate * 0.1006) / (LAB.K.p0 + 0.1006 * d)), color: '#38e0c8' }],
        marks: [{ x: v.d, y: rel, label: ['هنا', 'here'], val: (100 * rel).toFixed(0) + '%/min' }]
      }
    };
  }
});
