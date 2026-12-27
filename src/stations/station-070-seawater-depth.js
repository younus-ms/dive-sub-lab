/* محطة 70 — كثافة الماء مع العمق
   الانضغاطية تجعل الماء أكثف قليلاً في العمق، فيزيد الطفو */
LAB.add({
  g: 'sub', id: 'seawater-depth',
  t: ['الماء أكثف في العمق', 'Denser water below'],
  idea: ['الماء ينضغط بالضغط: عند ١٠٠٠ متر تزيد كثافته ٠.٤٪. على غواصة ٧٠٠٠ طن هذا ٣٠ طناً من الطفو الزائد.',
         'Water compresses with pressure: at 1,000 m it is 0.4% denser. On a 7,000 tonne boat that is 30 tonnes of extra buoyancy.'],
  plain: {
    "ar": [
      "الماء بيتضغط، فالماء في العمق أكثف شوية من الماء على السطح. الفرق صغير: عند 1,000 متر الكثافة تزيد حوالي 0.44%. لكن على غواصة بآلاف الأطنان، النسبة الصغيرة بتبقى عشرات الأطنان من الطفو الزائد.",
      "زي ما تحمل حقيبة فيها 1% زيادة في الوزن: مش هتحس بيها، لكن لو الحقيبة 7,000 كيلو، الـ1% بتبقى 70 كيلو. النسبة الصغيرة على رقم كبير بتبقى رقم كبير، وده اللي بيخلي الفرق يستاهل حساب.",
      "المعادلة: الكثافة عند العمق = الكثافة الأصلية × (1 + معامل الانضغاط × الضغط). بمعامل 4.4 × 10^−10 لكل باسكال، على 1,000 متر الضغط حوالي 10.16 ميجاباسكال، فالكثافة = 1,025 × (1 + 0.00447) = 1,029.5 كجم للمتر المكعب، يعني زيادة 0.44%. على غواصة 7,000 طن: الطفو الزائد = 7,000 × 0.0044 = 31 طن. الشاشة بتعرض التلاتة.",
      "عشان كده الغواصة بتحتاج خزانات ضبط: هي بتصبح أخف في العمق، ولو نزلت بسرعة، الطفو الزائد بيصعّب الرجوع. والملوحة بتعمل نفس الشيء في الاتجاه العكسي، فالماء المالح بيدفع لفوق أكتر، والانتقال بين ماء وماء بيغيّر الرقم."
    ],
    "en": [
      "Water compresses, so water deep down is slightly denser than water at the surface. The difference is small: at 1,000 metres density rises by about 0.44%. On a boat of thousands of tonnes that small percentage becomes tens of tonnes of extra buoyancy.",
      "Like carrying a bag that is 1% heavier: you would not notice, but if the bag is 7,000 kilograms, 1% is 70. A small percentage of a large number is a large number, which is why the difference is worth calculating.",
      "The equation: density at depth = original density × (1 + compressibility × pressure). At 4.4 × 10^−10 per pascal and 1,000 metres, the pressure is about 10.16 megapascals, so density = 1,025 × (1 + 0.00447) = 1,029.5 kg per cubic metre, a rise of 0.44%. On a 7,000 tonne boat: extra buoyancy = 7,000 × 0.0044 = 31 tonnes. The screen shows all three.",
      "That is why a submarine needs trim tanks: it becomes lighter with depth, and a fast descent makes that extra buoyancy hard to reverse. Salinity does the same thing in the opposite direction, since salt water pushes up harder, so moving between water masses changes the number."
    ]
  },
  eq: 'ρ(d) ≈ ρ₀·(1 + κ·p)   ·   κ ≈ 4.4e−10 /Pa',
  simp: ['انضغاطية ثابتة وحرارة ثابتة؛ لا نحسب أثر الملوحة ولا تغيّر الحرارة مع العمق.',
         'Constant compressibility and temperature; salinity and the temperature profile are not modelled.'],
  take: ['الغواصة تصبح «أخف» في العمق؛ لذلك تحتاج خزانات ضبط تعوّض الفرق.',
         'A submarine gets lighter with depth; trim tanks compensate for the difference.'],
  src: 'UNESCO/ICES seawater equations (compressibility); Burcher & Rydill (1995)',
  ctrl: [['d', 'العمق', 'Depth', 0, 3000, 50, 1000, 'm'], ['m', 'كتلة الغواصة', 'Submarine mass', 1000, 18000, 100, 7000, 't']],
  calc(v) {
    const p = 0.1006 * v.d * 1e5, k = 4.4e-10;
    const rho = LAB.K.rho * (1 + k * p), dr = (rho - LAB.K.rho) / LAB.K.rho;
    return {
      tiles: [['الكثافة', 'Density', rho, 'kg/m³', 2],
              ['الزيادة', 'Increase', 100 * dr, '%', 3],
              ['طفو زائد', 'Extra buoyancy', v.m * dr, 't', 1]],
      plot: {
        xr: [0, 3000], yr: [1024, 1032], xl: ['العمق', 'Depth'], xu: 'm',
        yl: ['كثافة الماء', 'Water density'], yu: 'kg/m³',
        curves: [{ pts: LAB.series(0, 3000, 60, d => LAB.K.rho * (1 + k * 0.1006 * d * 1e5)), color: '#38e0c8' }],
        marks: [{ x: v.d, y: rho, label: ['هنا', 'here'], val: rho.toFixed(2) }]
      }
    };
  }
});
