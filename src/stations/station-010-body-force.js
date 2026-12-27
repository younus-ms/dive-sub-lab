/* محطة 10 — قوة الماء على سطح الجسم
   F = p × A ؛ ولماذا لا يسحقنا الضغط */
LAB.add({
  g: 'press', id: 'body-force',
  t: ['قوة الماء على جسمك', 'Force of water on you'],
  idea: ['عند ٣٠ متراً يضغط الماء على كل متر مربع بقوة ٣٠٠ كيلونيوتن. لا نسحق لأن الضغط نفسه يصل داخل الجسم بالتنفس.',
         'At 30 m the water pushes 300 kN on every square metre. We are not crushed because the same pressure reaches inside through breathing.'],
  plain: {
    "ar": [
      "الماء بيضغط على كل سنتيمتر من جسمك، والقوة على أي مساحة = الضغط مضروب في المساحة. الضغط لوحده مش هو اللي بيأذي، لأن جسمك مليان سوائل وضغطها قريب من ضغط الماء حواليك، فالضغطين بيلغوا بعض. المشكلة بتبدأ لما يبقى فيه فرق ضغط في مكان مقفول زي الأذن أو القناع أو الجيب الهوائي في البدلة.",
      "زي ما حد يحط إيده على صدرك ويدوس: الضغط نفسه مش بيوجع. بس لو داس بنفس القوة على نقطة صغيرة زي فتحة إبرة، الإحساس يبقى مؤلم جداً. المساحة هي اللي بتحول الضغط لإحساس، والقوة الكلية مش هي اللي بتوجع.",
      "على 30 متر: الضغط المانومتري = 1025 × 9.81 × 30 = 301,800 باسكال، يعني 3.02 بار. لو مساحة جسمك من قدام 1.8 متر مربع، القوة = 3.02 × 100000 × 1.8 = 543,000 نيوتن، يعني 543 كيلونيوتن. الشاشة بتحولها لكتلة مكافئة: 543,000 ÷ 9.81 = 55,350 كجم، حوالي 55 طن. الرقم ضخم لأن الضغط بيتوزع على مساحة كبيرة، وعشان كده مش حاسس بيه.",
      "الأرقام دي هي اللي بتفسر ليه الغواص لازم يساوي الضغط في ودنه وهو نازل، وليه بدن الغواصة بيتصمم لضغط العمق مش للوزن اللي فوقه، وليه فتحة صغيرة في بدن مقفول بتتحول لقوة تقدر تمنع الفتح."
    ],
    "en": [
      "Water presses on every square centimetre of your body, and the force on any area equals pressure times area. Pressure alone does not harm you, because your body is full of fluid at nearly the same pressure as the water, so the two cancel. Trouble starts when a pressure difference appears in a closed space such as an ear, a mask, or the air pocket inside a suit.",
      "Like a hand pressed flat on your chest: the pressure itself does not hurt. Press the same force onto a tiny point, a needle tip, and it hurts sharply. Area is what turns pressure into a sensation; the total force is not what you feel.",
      "At 30 metres: gauge pressure = 1025 × 9.81 × 30 = 301,800 pascals, or 3.02 bar. If the front of your body is 1.8 square metres, the force is 3.02 × 100,000 × 1.8 = 543,000 newtons, about 543 kilonewtons. The screen turns that into an equivalent mass: 543,000 ÷ 9.81 = 55,350 kg, roughly 55 tonnes. The number is enormous because the pressure is spread over a large area, which is exactly why you do not feel it.",
      "These numbers explain why a diver must equalise their ears on the way down, why a submarine hull is built for the pressure of its depth rather than the weight above it, and why a small hatch in a sealed hull turns into a force you cannot pull open."
    ]
  },
  eq: 'F = p_gauge·A   ·   p_gauge = ρ·g·h',
  simp: ['الجسم سطح مستوٍ بمساحة ثابتة؛ لا نحسب توزيع الضغط على الانحناءات ولا ضغط الأنسجة السائلة.',
         'The body is a flat area of fixed size; pressure distribution over curves and tissue fluid pressure are not modelled.'],
  take: ['القوة هائلة لكنها متوازنة. أي فرق ضغط — أذن مسدودة أو قناع — هو ما يؤذي فعلاً.',
         'The force is huge but balanced. Any pressure difference — a blocked ear or a mask — is what actually hurts.'],
  src: 'OpenStax College Physics, §11.4; US Navy Diving Manual Vol.1, §2-1',
  ctrl: [['d', 'العمق', 'Depth', 0, 60, 1, 30, 'm'], ['A', 'مساحة السطح', 'Surface area', 0.5, 2.5, 0.1, 1.8, 'm²']],
  calc(v) {
    const p = LAB.K.rho * LAB.K.g * v.d, F = p * v.A;
    return {
      tiles: [['القوة', 'Force', F / 1000, 'kN', 1],
              ['ما يعادلها', 'Equivalent mass', F / LAB.K.g, 'kg', 0],
              ['الضغط', 'Pressure', p / 1e5, 'bar', 2]],
      plot: {
        xr: [0, 60], yr: [0, 700], xl: ['العمق', 'Depth'], xu: 'm', yl: ['القوة على المساحة', 'Force on the area'], yu: 'kN',
        curves: [{ pts: LAB.series(0, 60, 60, d => LAB.K.rho * LAB.K.g * d * v.A / 1000), color: '#38e0c8' }],
        marks: [{ x: v.d, y: F / 1000, label: ['هنا', 'here'], val: (F / 1000).toFixed(0) + ' kN' }]
      }
    };
  }
});
