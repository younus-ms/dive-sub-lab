/* محطة 1 — الضغط مع العمق
   p = p0 + ρ g h ؛ كثافة ماء البحر 1025 kg/m³ وg = 9.81 */
LAB.add({
  g: 'press', id: 'pressure-depth',
  t: ['الضغط مع العمق', 'Pressure with depth'],
  idea: ['كل عشرة أمتار من ماء البحر تضيف نحو بار واحد فوق ضغط السطح، لأن وزن عمود الماء يزداد مع العمق خطياً.',
         'Every ten metres of seawater adds about one bar on top of surface pressure, because the weight of the water column grows linearly with depth.'],
  plain: {
    "ar": [
      "الضغط اللي بتحس بيه في ودنك وأنت نازل مش حاجة غامضة: ده وزن الماء اللي فوقيك. كل ما تنزل أعمق، بيبقى فوقيك عمود ماء أطول، فالوزن يزيد. وعند السطح فيه أصلاً عمود هوا فوقيك، وده لوحده بيدوس عليك بضغط اسمه الضغط الجوي، قيمته حوالي 1.013 بار، يعني كأن فيه كيلوجرام واحد داس على كل سنتيمتر مربع من جسمك.",
      "فكّر في الموضوع زي رزمة بطاطين مرمية عليك: كل بطانية لوحدها وزنها بسيط، لكن العدد اللي فوقيك هو اللي بيحدد التقلة. الماء شبه ده بالظبط، والبطانية اللي بتتضاف كل ما تنزل هي كل 10 متر، ووزنها تقريباً بار واحد. عشان كده الغواصين عندهم قاعدة سريعة: كل 10 متر زيادة يعني بار زيادة.",
      "الشاشة بتحسب بالمعادلة المكتوبة فوق: ضغط السطح 1.013 بار + (كثافة ماء البحر 1025 كجم للمتر المكعب × عجلة الجاذبية 9.81 × العمق). الناتج بيطلع بوحدة اسمها باسكال، فبنقسمه على 100000 عشان يتحول لبار. على العمق الافتراضي 20 متر: 1025 × 9.81 × 20 = 201,105 باسكال، يعني 2.01 بار. نضيف عليهم 1.013 يبقى الضغط المطلق 3.02 بار. والخانتين التانيين بيوضحوا إن الضغط اللي العداد بيقيسه (المانومتري) هو 2.01 بس لأنه بيتجاهل ضغط الجو، وإن اللي على جسمك يساوي 2.98 مرة الضغط اللي على السطح.",
      "الرقم ده مش للامتحان: هو اللي بيحدد السرعة اللي ودنانا بتستحملها وهي نازلة، وليه الأسطوانة بتخلص أسرع في العمق، وليه الغواصين بيتكلموا بالبار قبل ما يتكلموا بالمتر."
    ],
    "en": [
      "The pressure you feel in your ears on the way down is not mysterious: it is the weight of the water above you. The deeper you go, the taller the column of water, and the more it weighs. At the surface the atmosphere is already pressing on you with about 1.013 bar, which is roughly one kilogram pushing on every square centimetre of your body.",
      "Think of it as a pile of blankets laid on you: each blanket alone is light, but the number stacked on top is what pins you down. Water behaves the same way, and the blanket added every ten metres weighs about one bar. That is why divers keep the shorthand of one bar per ten metres of depth.",
      "The screen works from the equation above: surface pressure 1.013 bar plus (seawater density 1025 kilograms per cubic metre times gravity 9.81 times depth in metres). That product comes out in pascals, so it is divided by 100,000 to become bar. At the default depth of 20 metres: 1025 × 9.81 × 20 = 201,105 pascals, or 2.01 bar. Add 1.013 and the absolute pressure is 3.02 bar. The other two tiles show that the gauge pressure is only 2.01 bar because the gauge ignores the atmosphere, and that the total is 2.98 times what presses on you at the surface.",
      "None of this is exam material: it sets how fast your ears can take a descent, why a tank empties faster deep, and why divers talk in bar before they talk in metres."
    ]
  },
  eq: 'p_abs = p₀ + ρ·g·h   ·   ρ = 1025 kg/m³, g = 9.81 m/s², p₀ = 1.013 bar',
  simp: ['الكثافة ثابتة مع العمق (في الحقيقة تزيد قليلاً بالضغط وتقل بالحرارة)، والجاذبية ثابتة.',
         'Density is held constant with depth (it really rises slightly with pressure and falls with temperature), and gravity is constant.'],
  take: ['العمق والضغط علاقة خطية: ضعف العمق يعني ضعف الضغط المانومتري، لا ضعف الضغط المطلق.',
         'Depth and pressure are linear: double the depth doubles the gauge pressure, not the absolute pressure.'],
  src: 'OpenStax College Physics, §11.4 (2016); US Navy Diving Manual Vol.1, §2-1.1',
  ctrl: [['d', 'العمق', 'Depth', 0, 100, 1, 20, 'm']],
  calc(v) {
    const p = LAB.K.p0 + LAB.K.rho * LAB.K.g * v.d / 1e5;
    return {
      tiles: [['الضغط المطلق', 'Absolute pressure', p, 'bar', 2],
              ['الضغط المانومتري', 'Gauge pressure', p - LAB.K.p0, 'bar', 2],
              ['مضاعف ضغط السطح', 'Times surface pressure', p / LAB.K.p0, '×', 2]],
      plot: {
        xr: [0, 100], yr: [0, 11], xl: ['العمق', 'Depth'], xu: 'm',
        yl: ['الضغط المطلق', 'Absolute pressure'], yu: 'bar',
        curves: [{ pts: LAB.series(0, 100, 100, d => LAB.K.p0 + LAB.K.rho * LAB.K.g * d / 1e5), color: '#38e0c8' }],
        marks: [{ x: v.d, y: p, label: ['هنا', 'here'], val: p.toFixed(2) + ' bar' }]
      }
    };
  }
});
