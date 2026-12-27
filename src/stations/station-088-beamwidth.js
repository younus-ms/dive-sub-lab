/* محطة 88 — عرض الحزمة
   θ ≈ 2·asin(0.44·λ/L) */
LAB.add({
  g: 'sonar', id: 'beamwidth',
  t: ['عرض الحزمة', 'Beam width'],
  idea: ['الحزمة تضيق بزيادة طول المصفوفة وبزيادة التردد. ١٠ أمتار عند ٥ كيلوهرتز تعطي نحو ١.٥ درجة.',
         'The beam narrows with a longer array and a higher frequency. Ten metres at 5 kHz gives about 1.5 degrees.'],
  plain: {
    "ar": [
      "المصفوفة بتبعت الصوت في حزمة، والحزمة مش شعاع رفيع تماماً: ليها عرض. العرض بيتحدد من طول المصفوفة ومن الطول الموجي، والطول الموجي بيتحدد من التردد. كل ما الطول أكبر أو التردد أعلى، الحزمة تضيق، والدقة تزيد.",
      "زي ما تشوف بمصباح بيد: الشعاع العريض بيغطي أكتر لكن مش بيحدد حاجة، والشعاع الضيق بيحدد أكتر لكن بيغطي مساحة أقل. المصفوفة كده، وعرض الحزمة هو عرض الشعاع، وانت بتختار بين الاتساع والدقة.",
      "المعادلة: عرض الحزمة = 2 × ظل عكسي (0.44 × الطول الموجي ÷ الطول). عند 5 كيلوهرتز: الطول الموجي = 1500 ÷ 5000 = 0.3 متر. بطول 10 متر: 2 × ظل عكسي(0.0132) = 1.51 درجة. ومكسب الاتجاهية = 10 × لوغاريتم(2 × 10 ÷ 0.3) = 18.2 ديسيبل. الشاشة بتعرض التلاتة.",
      "الدقة بتيجي من الطول والتردد مع بعض، مش من التردد لوحده: مصفوفة قصيرة بتردد عالي بتدي حزمة ضيقة لكن مدى أقل بسبب الامتصاص. عشان كده تصميم السونار اختيار بين الدقة والمدى، مش جمع للاتنين."
    ],
    "en": [
      "The array sends sound in a beam, and a beam is not a perfectly thin line: it has a width. The width comes from the array length and the wavelength, and the wavelength comes from the frequency. Longer array or higher frequency and the beam narrows and resolution rises.",
      "Like looking with a torch: a wide beam covers more but identifies less, a narrow beam identifies more but covers a smaller patch. The array is that torch, the beam width is the width of the light, and you choose between coverage and precision.",
      "The equation: beam width = 2 × inverse sine of (0.44 × wavelength ÷ length). At 5 kilohertz the wavelength is 1500 ÷ 5000 = 0.3 metres. At 10 metres length: 2 × inverse sine(0.0132) = 1.51 degrees. Directivity gain = 10 × log(2 × 10 ÷ 0.3) = 18.2 decibels. The screen shows all three.",
      "Resolution comes from length and frequency together rather than from frequency alone: a short array at high frequency gives a narrow beam but a shorter range because of absorption. Sonar design is a choice between precision and reach, not a way to have both."
    ]
  },
  eq: 'θ = 2·asin(0.44·λ/L)   ·   λ = c/f, c = 1500 m/s',
  simp: ['مصفوفة خطية منتظمة بلا توجيه إلكتروني؛ لا نحسب الفصوص الجانبية ولا التخميد.',
         'A uniform linear array with no steering; side lobes and shading are not modelled.'],
  take: ['الدقة تأتي من الطول والتردد معاً؛ لا يمكنك تعويض مصفوفة قصيرة بتردد عالٍ بلا فقد مدى.',
         'Resolution comes from length and frequency together; a short array cannot be rescued by frequency alone without losing range.'],
  src: 'Urick (1983), ch.3 (arrays); Nielsen, R.O. (1991) Sonar Signal Processing',
  ctrl: [['L', 'طول المصفوفة', 'Array length', 0.5, 30, 0.5, 10, 'm'], ['f', 'التردد', 'Frequency', 0.5, 50, 0.5, 5, 'kHz']],
  calc(v) {
    const lam = 1500 / (v.f * 1000);
    const th = 2 * Math.asin(Math.min(1, 0.44 * lam / v.L)) * 180 / Math.PI;
    return {
      tiles: [['عرض الحزمة', 'Beam width', th, '°', 2],
              ['الطول الموجي', 'Wavelength', lam, 'm', 2],
              ['الكسب', 'Directivity', 10 * Math.log10(2 * v.L / lam), 'dB', 1]],
      plot: {
        xr: [0.5, 30], yr: [0, 40], xl: ['طول المصفوفة', 'Array length'], xu: 'm',
        yl: ['عرض الحزمة', 'Beam width'], yu: '°',
        curves: [{ pts: LAB.series(0.5, 30, 60, L => 2 * Math.asin(Math.min(1, 0.44 * lam / L)) * 180 / Math.PI), color: '#38e0c8' }],
        marks: [{ x: v.L, y: th, label: ['مصفوفتك', 'your array'], val: th.toFixed(1) + '°' }]
      }
    };
  }
});
