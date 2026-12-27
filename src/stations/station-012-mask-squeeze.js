/* محطة 12 — ضغط القناع
   حجم الهواء المطلوب لإبقاء القناع عند ضغط الماء */
LAB.add({
  g: 'press', id: 'mask-squeeze',
  t: ['ضغط القناع على الوجه', 'Mask squeeze'],
  idea: ['القناع حجرة هواء صلبة نسبياً. عند النزول يقل حجمه إن لم تُضف هواءً بالأنف، فيسحب الجلد داخل العين.',
         'A mask is a fairly rigid air space. Descending, it shrinks unless you add air through your nose, and it pulls the skin into the eyes.'],
  plain: {
    "ar": [
      "القناع حجرة هوا مقفولة على وشك. الهوا اللي جواه بيتعرض لنفس ضغط الماء اللي حواليك، فلما تنزل بيقل حجمه. لو مضفتش هوا من مناخيرك، القناع هيشد الجلد والعين لجواه عشان يعوّض النقص، وده اللي اسمه ضغط القناع.",
      "زي كوباية بلاستيك مقلوبة ومضغوطة على وشك في حوض: الماء بيضغطها من برة، والهوا اللي جواها لو مساحتش له يدخل، الكوباية تتحشر في وشك. القناع نفس الفكرة، بس السيليكون بيقفل الحواف فمافيش ماء يدخل يعوّض.",
      "على 15 متر: الضغط = 1.013 + 0.1006 × 15 = 2.52 بار. الحجم = 250 × (1.013 ÷ 2.52) = 100 مللي. النقص = 250 − 100 = 150 مللي، وده اللي بيتسحب من وشك. الشاشة بتعرض الحجم والنقص والضغط مع بعض، والرسم بيوضح الحجم وهو بينزل مع العمق.",
      "150 مللي مش رقم كبير، لكنه بيتوزع على مساحة صغيرة حوالي العين، فبيوجع بسرعة وبيسيب علامات. عشان كده أول حاجة بتتعلمها في الغوص: نفس من مناخيرك في القناع من أول مترين، وقبل ما تحس بضيق."
    ],
    "en": [
      "A mask is a sealed air space on your face. The air inside it is exposed to the same water pressure as the rest of you, so it shrinks as you descend. If you do not add air through your nose, the mask pulls the skin and the eye inward to make up the shortfall, which is what mask squeeze means.",
      "Like a plastic cup pressed upside down onto your face in a pool: water pushes from outside, and unless you let air in, the cup presses into your skin. The mask is the same idea, except the silicone seals the rim so no water gets in to take up the space.",
      "At 15 metres: pressure = 1.013 + 0.1006 × 15 = 2.52 bar. Volume = 250 × (1.013 ÷ 2.52) = 100 millilitres. The shortfall is 250 − 100 = 150 millilitres, and that is the volume taken out of your face. The screen shows volume, shortfall and pressure together, and the curve follows the volume down with depth.",
      "150 millilitres is not a large number, but it is drawn from a small area around the eye, so it hurts quickly and leaves marks. That is why the first habit taught in diving is to breathe out through the nose into the mask from the first metre, before any tightness starts."
    ]
  },
  eq: 'V(d) = V₀·p₀/p(d)   ·   ΔV = V₀·(p/p₀ − 1)',
  simp: ['القناع لا ينضغط هو نفسه؛ النقص كله يُدفع من وجه الغواص. تجاهلنا مرونة الإطار والسيليكون.',
         'The mask body itself does not compress; the whole shortfall is taken from the diver\'s face. Frame and silicone flex are ignored.'],
  take: ['أضف هواءً بالأنف من أول مترين؛ حجم القناع ثابت فالفارق كله يُسحب من الأنسجة.',
         'Add air through your nose from the first couple of metres; mask volume is fixed, so the difference is taken from tissue.'],
  src: 'NOAA Diving Manual, 4th ed., ch.3 (barotrauma); PADI Open Water Diver Manual',
  ctrl: [['d', 'العمق', 'Depth', 0, 40, 1, 15, 'm'], ['V', 'حجم هواء القناع', 'Mask air volume', 150, 400, 10, 250, 'mL']],
  calc(v) {
    const P = LAB.K.p0 + LAB.K.rho * LAB.K.g * v.d / 1e5;
    const V = v.V * LAB.K.p0 / P, dV = v.V - V;
    return {
      tiles: [['الحجم عند العمق', 'Volume at depth', V, 'mL', 0],
              ['النقص', 'Shortfall', dV, 'mL', 0],
              ['الضغط', 'Pressure', P, 'bar', 2]],
      plot: {
        xr: [0, 40], yr: [0, 400], xl: ['العمق', 'Depth'], xu: 'm', yl: ['حجم هواء القناع', 'Mask air volume'], yu: 'mL',
        curves: [{ pts: LAB.series(0, 40, 80, d => v.V * LAB.K.p0 / (LAB.K.p0 + LAB.K.rho * LAB.K.g * d / 1e5)), color: '#38e0c8' }],
        marks: [{ x: v.d, y: V, label: ['هنا', 'here'], val: V.toFixed(0) + ' mL' }]
      }
    };
  }
});
