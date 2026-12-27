/* محطة 53 — انضغاط الرئة في الغطس الحر
   بويل على رئة كاملة: من 6 لتر إلى 1.5 لتر عند 30 متراً */
LAB.add({
  g: 'free', id: 'lung-compression',
  t: ['انضغاط الرئة', 'Lung compression'],
  idea: ['رئة كاملة ٦ لترات تصبح ١.٥ لتر عند ٣٠ متراً — وهو الحجم المتبقي. بعد ذلك لا شيء يتبقى للانضغاط.',
         'A full 6-litre lung becomes 1.5 litres at 30 m, which is residual volume. Beyond that there is nothing left to squeeze.'],
  plain: {
    "ar": [
      "الرئة كيس غاز، والغاز بيتقلص مع الضغط. الغواص الحر بينزل بكمية هوا واحدة، فحجم رئته بيقل مع العمق. لو بدأ بـ6 لتر عند السطح، عند 30 متر يبقى حوالي 1.5 لتر، وده الحجم المتبقي اللي مش بيقدر يقل عنه.",
      "زي بالون مقفول تأخذه معاك للقاع: كل متر بينقص حجمه، وفي نقطة معينة البالون بيبقى مضغوط على آخره ومش هينفع يتقلص أكتر. الرئة عندها حد زي ده، واسمه الحجم المتبقي، والحد ده هو اللي بيوقف النزول.",
      "المعادلة: الحجم = السعة الكلية × (ضغط السطح ÷ الضغط عند العمق). على 25 متر: الضغط = 3.53 بار، والحجم = 6 × (1.013 ÷ 3.53) = 1.72 لتر، يعني 29% من السعة. والشاشة بتعرض الحجم والنسبة والضغط. الرسم بيوضح الحجم وهو بينزل مع العمق.",
      "الحد ده هو اللي بيحدد عمق الغطس الحر: مش الشجاعة ولا التدريب، لكن الحجم اللي فاضل في الرئة. وعشان كده الغواصين الأحرار بيعملوا انتقال دم للصدر يخفف الضغط شوية، لكنه بيأجل الحد مش بيلغيه، والفرق بين الاتنين هو الفرق بين غطسة محسوبة ومقامرة."
    ],
    "en": [
      "The lung is a gas bag, and gas shrinks with pressure. A freediver descends with one lungful, so the volume of the lung falls with depth. Start at 6 litres at the surface and at 30 metres you have about 1.5 litres, which is the residual volume you cannot go below.",
      "Like a sealed balloon taken to the bottom: every metre shrinks it, and at some point it is squeezed as far as it goes and will not compress further. The lung has a limit like that, called residual volume, and that limit is what stops the descent.",
      "The equation: volume = total lung capacity × (surface pressure ÷ pressure at depth). At 25 metres: pressure 3.53 bar, so volume = 6 × (1.013 ÷ 3.53) = 1.72 litres, which is 29% of capacity. The screen shows volume, percentage and pressure, and the curve follows the volume down with depth.",
      "That limit sets how deep a freedive can go: not courage and not training, but the volume left in the lung. That is why freedivers use a blood shift into the chest that eases the pressure a little, but it delays the limit rather than removing it, and the difference between the two is a calculated dive against a gamble."
    ]
  },
  eq: 'V(d) = V_TLC·p₀/p(d)   ·   V_RV ≈ 1.5 L',
  simp: ['الرئة كيس غاز مثالي بلا مرونة ولا توزيع دم؛ في الواقع ينتقل الدم إلى الصدر ويؤجل الحد قليلاً.',
         'The lung is an ideal gas bag with no elasticity or blood shift; in reality blood shifts into the chest and delays the limit.'],
  take: ['حد الغطس الحر العميق ليس الشجاعة بل الحجم المتبقي؛ معظم الغواصين يصلونه عند ٣٠–٤٠ متراً.',
         'The deep freediving limit is residual volume, not courage; most divers reach it around 30–40 m.'],
  src: 'Boyle (1662); Lindholm & Lundgren (2009), The physiology of human breath-hold diving',
  ctrl: [['d', 'العمق', 'Depth', 0, 60, 1, 25, 'm'], ['tlc', 'السعة الكلية', 'Total lung capacity', 4, 8, 0.1, 6, 'L']],
  calc(v) {
    const P = LAB.K.p0 + 0.1006 * v.d, V = v.tlc * LAB.K.p0 / P;
    return {
      tiles: [['حجم الرئة', 'Lung volume', V, 'L', 2],
              ['نسبة إلى السعة', 'Of TLC', 100 * V / v.tlc, '%', 0],
              ['الضغط', 'Pressure', P, 'bar', 2]],
      plot: {
        xr: [0, 60], yr: [0, 8], xl: ['العمق', 'Depth'], xu: 'm', yl: ['حجم الرئة', 'Lung volume'], yu: 'L',
        hlines: [{ y: 1.5, color: '#f87171', label: ['الحجم المتبقي 1.5', 'residual 1.5'] }],
        curves: [{ pts: LAB.series(0, 60, 60, d => v.tlc * LAB.K.p0 / (LAB.K.p0 + 0.1006 * d)), color: '#38e0c8' }],
        marks: [{ x: v.d, y: V, label: ['هنا', 'here'], val: V.toFixed(2) + ' L' }]
      }
    };
  }
});
