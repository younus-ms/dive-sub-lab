/* محطة 81 — فقد الإرسال
   TL = 20·log10(r) + α·r ، ومعامل ثورب للامتصاص */
LAB.add({
  g: 'sonar', id: 'transmission-loss',
  t: ['فقد الإرسال', 'Transmission loss'],
  idea: ['الصوت يضعف بالانتشار الهندسي وبالامتصاص. عند ١٠ كيلوهرتز يضيف الامتصاص وحده ١ ديسيبل لكل كيلومتر.',
         'Sound weakens by geometric spreading and by absorption. At 10 kHz absorption alone adds about 1 dB per kilometre.'],
  plain: {
    "ar": [
      "الصوت بيضعف في الماء لسببين. الأول الانتشار: الطاقة بتتوزع على مساحة أكبر كل ما تبعد، فكل متر بياخد جزء أصغر. والتاني الامتصاص: الماء نفسه بيحوّل جزء من الصوت لحرارة. الاتنين بيتجمعوا في رقم واحد اسمه فقد الإرسال، وبيتقاس بالديسيبل.",
      "زي ما تصرخ في شارع فاضي وشارع مليان ناس: الصوت بيمشي في التاني أقل، مش لأن صوتك اتغير، لكن لأن كل واحد خد جزء منه. الامتصاص كده بالظبط: الماء بياخد جزء من الطاقة على طول الطريق، وكل كيلومتر بياخد حصته.",
      "المعادلة: الفقد = 20 × لوغاريتم المسافة بالمتر + الامتصاص × المسافة. على 20 كيلومتر: 20 × لوغاريتم(20,000) = 86 ديسيبل. والامتصاص عند 10 كيلوهرتز حوالي 1.19 ديسيبل لكل كيلومتر، فيضيف 1.19 × 20 = 23.8 ديسيبل. المجموع 109.8 ديسيبل. الشاشة بتعرض التلاتة، والرسم بيوضح الفقد مع المسافة.",
      "الرقم ده هو اللي بيحدد مدى السونار: كل 6 ديسيبل فرق معناها مضاعفة المسافة. وزيادة التردد بتدي دقة أعلى لكنها بتاكل المدى، عشان كده السونار بيختار تردده على أساس المهمة، مش على أساس الدقة بس."
    ],
    "en": [
      "Sound weakens in water for two reasons. The first is spreading: the energy is shared over a larger area as it travels, so each metre receives a smaller share. The second is absorption: the water itself turns part of the sound into heat. Both add up into a single figure called transmission loss, measured in decibels.",
      "Like shouting in an empty street and a crowded one: your voice carries less in the crowd, not because it changed but because everyone took a share. Absorption works the same way: the water takes a share of the energy along the path, and every kilometre takes its own.",
      "The equation: loss = 20 × logarithm of distance in metres + absorption × distance. At 20 kilometres: 20 × log(20,000) = 86 decibels. Absorption at 10 kilohertz is about 1.19 decibels per kilometre, adding 1.19 × 20 = 23.8 decibels. The total is 109.8 decibels. The screen shows all three, and the curve follows loss with distance.",
      "That number sets sonar range: every 6 decibels is a doubling of distance. Raising frequency buys resolution and spends range, which is why sonar picks its frequency for the job rather than for sharpness alone."
    ]
  },
  eq: 'TL = 20·log₁₀(r) + α(f)·r   ·   α from Thorp (dB/km, f in kHz)',
  simp: ['انتشار كروي كامل وامتصاص ثورب لمياه متوسطة؛ لا نحسب الانكسار ولا القاع ولا السطح.',
         'Pure spherical spreading with Thorp absorption for average seawater; refraction, bottom and surface are not modelled.'],
  take: ['التردد العالي يعطي دقة ويكلّف مدى؛ كل مضاعفة في التردد تضاعف الامتصاص تقريباً.',
         'High frequency buys resolution and costs range; every doubling of frequency roughly doubles absorption.'],
  src: 'Thorp, W.H. (1967); Urick (1983), ch.5 (transmission loss)',
  ctrl: [['r', 'المسافة', 'Range', 0.5, 100, 0.5, 20, 'km'], ['f', 'التردد', 'Frequency', 0.5, 100, 0.5, 10, 'kHz']],
  calc(v) {
    const f = v.f, a = 0.11 * f * f / (1 + f * f) + 44 * f * f / (4100 + f * f) + 2.75e-4 * f * f + 0.003;
    const TL = 20 * Math.log10(v.r * 1000) + a * v.r;
    return {
      tiles: [['فقد الإرسال', 'Transmission loss', TL, 'dB', 1],
              ['الامتصاص', 'Absorption', a, 'dB/km', 2],
              ['الانتشار', 'Spreading', 20 * Math.log10(v.r * 1000), 'dB', 1]],
      plot: {
        xr: [0.5, 100], yr: [40, 180], xl: ['المسافة', 'Range'], xu: 'km', yl: ['فقد الإرسال', 'Transmission loss'], yu: 'dB',
        curves: [{ pts: LAB.series(0.5, 100, 100, r => 20 * Math.log10(r * 1000) + a * r), color: '#38e0c8' }],
        marks: [{ x: v.r, y: TL, label: ['هنا', 'here'], val: TL.toFixed(0) + ' dB' }]
      }
    };
  }
});
