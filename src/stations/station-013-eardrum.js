/* محطة 13 — القوة على طبلة الأذن
   F = Δp × A ؛ مساحة الطبلة نحو 55 mm² */
LAB.add({
  g: 'press', id: 'eardrum',
  t: ['القوة على طبلة الأذن', 'Force on the eardrum'],
  idea: ['طبلة الأذن ٥٥ مليمتراً مربعاً فقط، لكن مترين بلا معادلة يضعان عليها قوة تعادل حمل مئة جرام تقريباً على نقطة صغيرة.',
         'An eardrum is only 55 mm², yet two metres without equalising puts a force on it like resting about a hundred grams on a small point.'],
  plain: {
    "ar": [
      "طبلة الأذن رقيقة ومقفولة من جوه. لما تنزل، ضغط الماء على برّا بيزيد، والهوا اللي ورا الطبلة لسه على ضغطه القديم. الفرق بين الضغطين بيتحول لقوة على مساحة صغيرة جداً، والطبلة هي اللي بتستقبلها كلها.",
      "زي غطا برطمان مخلل: لو الضغط جوه البرطمان أقل من برة، الغطا بيتشد لتحت وبيبقى صعب تفتحه. طبلة الأذن هي الغطا، وأذنك الوسطى هي البرطمان، و«فتح الغطا» هو معادلة الضغط اللي بتعملها بالأنف أو بمن maneuvers البلع.",
      "على فرق مترين: فرق الضغط = 1025 × 9.81 × 2 = 20,110 باسكال = 0.20 بار. مساحة الطبلة 55 مليمتر مربع = 0.000055 متر مربع. القوة = 0.20 × 100000 × 0.000055 = 1.11 نيوتن، يعني وزن 0.11 كجم على نقطة صغيرة. الشاشة بتعرض الفرق والقوة والكتلة المكافئة، والرسم بيوضح القوة وهي بتزيد مع فرق العمق.",
      "الرقم صغير على الورق، لكنه على 55 مليمتر مربع بس، وده اللي بيوجع. والأخطر إن الأذن ممكن تتأذى قبل ما تحس بالألم الكامل، عشان كده المعادلة بتتعمل من أول متر، مش لما توجع."
    ],
    "en": [
      "The eardrum is a thin membrane with air behind it. As you descend, water pressure on the outside rises while the air behind the drum stays at its old pressure. That difference becomes a force over a very small area, and the drum takes all of it.",
      "Like the lid of a pickle jar: when the pressure inside is lower than outside, the lid is pulled down and becomes hard to open. The eardrum is the lid, your middle ear is the jar, and equalising is opening that lid from the inside.",
      "Across two metres: pressure difference = 1025 × 9.81 × 2 = 20,110 pascals = 0.20 bar. The eardrum area is 55 square millimetres = 0.000055 square metres. Force = 0.20 × 100,000 × 0.000055 = 1.11 newtons, which is the weight of about 0.11 kg on a small point. The screen shows the difference, the force and the equivalent mass, and the curve follows the force up with depth difference.",
      "The number looks small on paper, but it sits on 55 square millimetres only, which is why it hurts. More importantly, an ear can be injured before the pain peaks, so the sum is done from the first metre rather than once it starts to ache."
    ]
  },
  eq: 'Δp = ρ·g·Δh   ·   F = Δp·A   ·   A ≈ 55 mm²',
  simp: ['الفرق يُحسب على مساحة الطبلة وحدها؛ لا نحسب مرونة العظم ولا انتقال الصوت.',
         'The difference is taken over the eardrum area alone; bone flex and sound transmission are not modelled.'],
  take: ['المعادلة من أول متر؛ الألم ليس مقياساً — التلف يبدأ قبل أن يصل الألم إلى ذروته.',
         'Equalise from the first metre; pain is not the gauge — damage starts before pain peaks.'],
  src: 'US Navy Diving Manual Vol.1, §3-2 (barotrauma); NOAA Diving Manual, ch.3',
  ctrl: [['h', 'فرق العمق بلا معادلة', 'Unequalised depth change', 0, 10, 0.5, 2, 'm'], ['A', 'مساحة الطبلة', 'Eardrum area', 40, 90, 5, 55, 'mm²']],
  calc(v) {
    const dp = LAB.K.rho * LAB.K.g * v.h, F = dp * v.A * 1e-6;
    return {
      tiles: [['فرق الضغط', 'Pressure difference', dp / 1e5, 'bar', 2],
              ['القوة', 'Force', F, 'N', 2],
              ['ما يعادلها', 'Equivalent mass', F / LAB.K.g, 'kg', 2]],
      plot: {
        xr: [0, 10], yr: [0, 20], xl: ['فرق العمق', 'Depth change'], xu: 'm', yl: ['القوة على الطبلة', 'Force on eardrum'], yu: 'N',
        curves: [{ pts: LAB.series(0, 10, 50, h => LAB.K.rho * LAB.K.g * h * v.A * 1e-6), color: '#38e0c8' }],
        marks: [{ x: v.h, y: F, label: ['الآن', 'now'], val: F.toFixed(1) + ' N' }]
      }
    };
  }
});
