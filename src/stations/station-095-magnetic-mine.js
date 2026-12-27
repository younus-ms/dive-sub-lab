/* محطة 95 — اللغم المغناطيسي
   مجال ثنائي القطب B = μ0·m/(2π·r³) */
LAB.add({
  g: 'ops', id: 'magnetic-mine',
  t: ['اللغم المغناطيسي', 'Magnetic mine'],
  idea: ['اللغم يشعر بمجال السفينة كثنائي قطب، والمجال يضعف بمكعب المسافة. عزم ٥٠٠ ألف أمبير·متر يصل حدّ ٥٠ نانوتسلا عند ١٢٦ متراً.',
         'A mine senses the ship as a dipole, and the field falls with the cube of distance. A moment of 500,000 A·m reaches a 50 nT threshold at 126 m.'],
  plain: {
    "ar": [
      "اللغم المغناطيسي بيحس بمجال السفينة الحديدية. المجال ده بيتصرف كأنه ثنائي قطب، يعني زي مغناطيس له قطبين، وشدته بتقل مع مكعب المسافة، مش مربعها. عشان كده اللغم لازم يكون قريب أو حساس جداً، ومش أي لغم بيشتغل من أي مسافة.",
      "زي ما تحس بمغناطيس من تحت الترابيزة: من قريب بتحس بقوة، ومن بعيد مش بتحس بحاجة، والفرق مش خطي. المجال بيقل بسرعة كبيرة، واللغم مضطر يبقى في النطاق القريب عشان يشتغل.",
      "المعادلة: المجال = (4π × 10^−7 × العزم) ÷ (2π × المسافة³)، يعني 2 × 10^−7 × العزم ÷ المسافة³. بعزم 500,000 أمبير·متر: المجال = 0.1 ÷ المسافة³. عند 100 متر: 100 نانوتسلا. والمسافة اللي عندها المجال يوصل 50 نانوتسلا: الجذر التكعيبي لـ2,000,000 = 126 متر. الشاشة بتعرض المسافة والمجال عند 100 متر والعزم.",
      "المكعب معناه إن المسافة حساسة جداً: اقتراب 26% بيضاعف المجال. عشان كده التعويض المغناطيسي بيقلل العزم مش بيلغيه، واللغم بيظبط حساسيته على أساس التوقيع المتوقع، ومش على أساس أي سفينة."
    ],
    "en": [
      "A magnetic mine senses the field of a steel ship. That field behaves like a dipole, a magnet with two poles, and its strength falls with the cube of distance rather than the square. That is why a mine has to be close or extremely sensitive, and why not every mine works from any distance.",
      "Like feeling a magnet under a table: close and you feel it clearly, far and you feel nothing, and the change is not linear. The field falls quickly, so the mine has to sit inside the near zone to work at all.",
      "The equation: field = (4π × 10^−7 × moment) ÷ (2π × distance³), which is 2 × 10^−7 × moment ÷ distance³. With a moment of 500,000 amp-metres: field = 0.1 ÷ distance³. At 100 metres that is 100 nanotesla. The distance at which the field reaches 50 nanotesla is the cube root of 2,000,000, which is 126 metres. The screen shows the radius, the field at 100 metres and the moment.",
      "The cube makes distance very sensitive: closing by 26% doubles the field. That is why degaussing reduces the moment rather than removing it, and why a mine is set for an expected signature rather than for any ship that passes."
    ]
  },
  eq: 'B = μ₀·m/(2π·r³)   ·   μ₀ = 4π×10⁻⁷',
  simp: ['ثنائي قطب على المحور، ولا نحسب مجال الأرض ولا التوقيع المغناطيسي المتغير ولا التعويض.',
         'An on-axis dipole with no Earth field, no varying signature and no degaussing.'],
  take: ['التعويض المغناطيسي (deperming) يقلل العزم لا يلغيه؛ المكعب يعني أن اقتراب ٢٦٪ يضاعف المجال، فالمسافة حساسة جداً.',
         'Degaussing lowers the moment, not removes it; the cube means closing by 26% doubles the field, so distance is very sensitive.'],
  src: 'Holmes, J.J. (2006) Exploitation of A Ship\'s Magnetic Field Signatures; naval mine warfare literature (public)',
  ctrl: [['m', 'العزم المغناطيسي', 'Magnetic moment', 1e4, 2e6, 1e4, 5e5, 'A·m²'],
         ['th', 'حد اللغم', 'Mine threshold', 5, 500, 5, 50, 'nT']],
  calc(v) {
    const mu0 = 4 * Math.PI * 1e-7;
    const R = Math.pow(mu0 * v.m / (2 * Math.PI * v.th * 1e-9), 1 / 3);
    return {
      tiles: [['مسافة التأثير', 'Influence radius', R, 'm', 1],
              ['المجال عند ١٠٠ م', 'Field at 100 m', mu0 * v.m / (2 * Math.PI * 1e6) * 1e9, 'nT', 1],
              ['العزم', 'Moment', v.m, 'A·m²', 0]],
      plot: {
        xr: [20, 400], yr: [0, 400], xl: ['المسافة', 'Distance'], xu: 'm',
        yl: ['المجال', 'Field'], yu: 'nT',
        hlines: [{ y: v.th, color: '#f87171', label: ['حد اللغم', 'mine threshold'], val: v.th + ' nT' }],
        curves: [{ pts: LAB.series(20, 400, 80, r => 4 * Math.PI * 1e-7 * v.m / (2 * Math.PI * Math.pow(r, 3)) * 1e9), color: '#38e0c8' }],
        marks: [{ x: R, y: v.th, label: ['حد التأثير', 'influence edge'], val: R.toFixed(0) + ' m' }]
      }
    };
  }
});
