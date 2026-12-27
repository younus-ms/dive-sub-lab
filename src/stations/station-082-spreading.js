/* محطة 82 — الانتشار الكروي والأسطواني
   كروي 20·log r ، أسطواني (قناة) 10·log r */
LAB.add({
  g: 'sonar', id: 'spreading',
  t: ['الانتشار الكروي والأسطواني', 'Spherical vs cylindrical spreading'],
  idea: ['في الماء المفتوح ينتشر الصوت كروياً (٦ ديسيبل لكل مضاعفة مسافة). داخل قناة الصوت ينتشر أسطوانياً (٣ ديسيبل فقط).',
         'In open water sound spreads spherically (6 dB per doubling of range). Inside a sound channel it spreads cylindrically (only 3 dB).'],
  plain: {
    "ar": [
      "لما الصوت يطلع من مصدر، طاقته بتتوزع على سطح كورة بتكبر مع المسافة، فالشدة تقل. ولو الصوت محبوس في قناة، بيتوزع على دايرة مش كورة، فالنقص أقل. الفرق بين الحالتين 3 ديسيبل لكل مضاعفة مسافة، والفرق ده بيتراكم بسرعة.",
      "زي ما تنشر طلاء وانت واقف في نص أوضة: لو رشيت في كل الاتجاهات، الحيطة بتاخد جزء صغير؛ لو رشيت في اتجاه واحد بس، نفس الكمية تغطي مساحة أطول. القناة بتخلي الصوت يرش في اتجاه واحد بدل ما يتوزع في كل حاجة.",
      "المعادلة: الفقد الكروي = 20 × لوغاريتم المسافة، والفقد الأسطواني = 10 × لوغاريتم المسافة. على 50 كيلومتر: الكروي = 20 × لوغاريتم(50,000) = 94 ديسيبل، والأسطواني = 47 ديسيبل، والفرق 47 ديسيبل. الشاشة بتعرض التلاتة، والرسم بيوضح المنحنيين مع المسافة.",
      "الفرق ده مش تفصيل حسابي: هو الفرق بين سونار بيسمع عشرات الكيلومترات وسونار بيسمع مئات. وعشان كده الغواصات بتستخدم قناة الصوت بدل ما تسمع في الماء المفتوح، لأن القناة بتحفظ لها المدى."
    ],
    "en": [
      "When sound leaves a source its energy is spread over a sphere that grows with distance, so intensity falls. Trap the sound in a channel and it spreads over a circle instead of a sphere, so it falls less. The difference is 3 decibels per doubling of distance, and it accumulates fast.",
      "Like spraying paint while standing in the middle of a room: spray in every direction and the wall gets a small share; spray in one direction and the same amount covers a longer strip. A channel makes sound spray in one direction instead of everywhere.",
      "The equation: spherical loss = 20 × logarithm of distance, cylindrical loss = 10 × logarithm of distance. At 50 kilometres: spherical = 20 × log(50,000) = 94 decibels, cylindrical = 47 decibels, and the difference is 47 decibels. The screen shows all three, and the plot puts both curves against distance.",
      "That gap is not an accounting detail: it is the difference between a sonar that hears tens of kilometres and one that hears hundreds. That is why submarines use the sound channel rather than listening in open water, because the channel preserves their range."
    ]
  },
  eq: 'TL_spherical = 20·log₁₀(r)   ·   TL_cylindrical = 10·log₁₀(r)',
  simp: ['نموذجان مثاليان بلا امتصاص؛ الانتقال بينهما في الواقع تدريجي ويعتمد على العمق والتردد.',
         'Two ideal models with no absorption; the transition in reality is gradual and depends on depth and frequency.'],
  take: ['الفرق بين النموذجين ٥٠ ديسيبل عند ١٠٠ كيلومتر لصالح القناة؛ نفس المصدر يُسمع من مسافة أطول بكثير، والقناة ليست تفصيلاً.',
         'At 100 km the two models differ by 50 dB in favour of the channel; the same source is heard from far further, and the channel is not a detail.'],
  src: 'Urick (1983), ch.5; Jensen et al. (2011)',
  ctrl: [['r', 'المسافة', 'Range', 1, 200, 1, 50, 'km']],
  calc(v) {
    const sp = 20 * Math.log10(v.r * 1000), cy = 10 * Math.log10(v.r * 1000);
    return {
      tiles: [['كروي', 'Spherical', sp, 'dB', 1],
              ['أسطواني', 'Cylindrical', cy, 'dB', 1],
              ['الفرق', 'Difference', sp - cy, 'dB', 1]],
      plot: {
        xr: [1, 200], yr: [40, 180], xl: ['المسافة', 'Range'], xu: 'km', yl: ['فقد الانتشار', 'Spreading loss'], yu: 'dB', legend: true,
        curves: [{ pts: LAB.series(1, 200, 100, r => 20 * Math.log10(r * 1000)), color: '#f87171', name: ['كروي', 'spherical'] },
                 { pts: LAB.series(1, 200, 100, r => 10 * Math.log10(r * 1000)), color: '#38e0c8', name: ['أسطواني', 'cylindrical'] }],
        marks: [{ x: v.r, y: sp, color: '#f87171' }, { x: v.r, y: cy, color: '#38e0c8' }]
      }
    };
  }
});
