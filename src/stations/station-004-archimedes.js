/* محطة 4 — قاعدة أرخميدس
   الجسم يطفو إذا كانت قوة الطفو أكبر من وزنه */
LAB.add({
  g: 'press', id: 'archimedes',
  t: ['قاعدة أرخميدس', 'Archimedes principle'],
  idea: ['قوة الطفو تساوي وزن الماء المُزاح. قارنها بالوزن لتعرف: يطفو، يغرق، أو يتعلّق.',
         'Buoyancy equals the weight of the water displaced. Compare it with the object weight to know: float, sink, or hang.'],
  plain: {
    "ar": [
      "أي جسم في الماء بينافسه قوتين: وزنه اللي بيشده لتحت، وزقة الماء اللي بتدفعه لفوق. الزقة دي اسمها قوة الطفو، وقيمتها وزن الماء اللي الجسم زحه، مش وزن الجسم نفسه. لو الزقة أكبر من الوزن، الجسم بيطفو؛ لو أصغر، بيغرق؛ ولو الاتنين متساويين، بيفضل معلق في نص الماء زي ما هو.",
      "خدها زي كفتين في ميزان سوق السمك: كفة فيها السمكة، وكفة فيها كمية مية بحجم السمكة. لو المية أتقل، المية تكسب والسمكة تطلع فوق. اللي بيحدد الكفة بتاعة المية هو الحجم اللي الجسم بيزحه، مش كتلته، وعشان كده حتة حديد مصنوعة على شكل علبة مقفولة بتطفو.",
      "بالحجم الافتراضي 40 لتر وكتلة 45 كجم: الحجم = 0.040 متر مكعب. الطفو = 1025 × 0.040 × 9.81 = 402 نيوتن. الوزن = 45 × 9.81 = 441 نيوتن. الوزن أكبر بـ 39 نيوتن، فالجسم بيغرق، والشاشة بتقول يغرق لنفس السبب. الرسم بيوضح الفرق ده وهو بيتغير مع الحجم والكتلة، والعلامة بتقف عند الحالة اللي انت فيها دلوقتي.",
      "القاعدة دي هي أساس كل حساب وزن في الغوص: عشان تطفو أو تغرق أو تتعلق، مش لازم تغيّر وزنك، انت بتغيّر الحجم اللي بتزحه بالـ BC، أو الوزن اللي شايله بالرصاص. أي واحد من الاتنين بيفتح لك خيار مختلف."
    ],
    "en": [
      "Every object in water is pulled by two forces: its own weight downward, and the water pushing upward. The upward push is called buoyancy, and it equals the weight of the water the object displaced, not the weight of the object. If the push exceeds the weight, the object floats; if it is smaller, the object sinks; if they match, it hangs exactly where it is.",
      "Think of the two pans of a fish-market scale: one holds the fish, the other holds a volume of water the same size as the fish. If the water is heavier, the water wins and the fish rises. What sets the water pan is the volume displaced, not the mass, which is why a steel box sealed shut can float.",
      "With the default volume of 40 litres and mass of 45 kg: volume = 0.040 cubic metres. Buoyancy = 1025 × 0.040 × 9.81 = 402 newtons. Weight = 45 × 9.81 = 441 newtons. Weight is 39 newtons greater, so the body sinks, and the state tile says so for the same reason. The drawing shows that gap moving as you change volume and mass, with the marker sitting at your current case.",
      "This rule is the base of every weighting decision in diving: to float, sink or hang, you do not change your weight, you change the volume you displace with the BC or the weight you carry as lead. Each of the two opens a different option."
    ]
  },
  eq: 'F_b = ρ·V·g   ·   W = m·g   ·   F_net = F_b − W',
  simp: ['الجسم صلب ومغلق تماماً، والحجم لا يتغير مع العمق.',
         'The object is rigid and closed, and its volume does not change with depth.'],
  take: ['نقطة التعادل هي كثافة الجسم = كثافة الماء؛ ١٠٢٥ كجم/م³ في البحر.',
         'The balance point is object density equal to water density: 1025 kg/m³ in the sea.'],
  src: 'OpenStax College Physics, §11.5; Archimedes, On Floating Bodies',
  ctrl: [['V', 'الحجم', 'Volume', 5, 100, 1, 40, 'L'], ['m', 'الكتلة', 'Mass', 5, 120, 1, 45, 'kg']],
  calc(v) {
    const V = v.V / 1000, Fb = LAB.K.rho * V * LAB.K.g, W = v.m * LAB.K.g, net = Fb - W;
    const state = Math.abs(net) < 2 ? ['متعلّق', 'hanging'] : net > 0 ? ['يطفو', 'floats'] : ['يغرق', 'sinks'];
    return {
      tiles: [['قوة الطفو', 'Buoyancy', Fb, 'N', 0],
              ['الوزن', 'Weight', W, 'N', 0],
              ['الحالة', 'State', state[LAB.lang === 'ar' ? 0 : 1], '', 0]],
      plot: {
        xr: [0, 120], yr: [-800, 800], xl: ['الكتلة', 'Mass'], xu: 'kg', yl: ['القوة الصافية', 'Net force'], yu: 'N',
        hlines: [{ y: 0, color: '#64748b' }],
        curves: [{ pts: LAB.series(5, 120, 115, m => Fb - m * LAB.K.g), color: '#38e0c8' }],
        marks: [{ x: v.m, y: net, color: net > 0 ? '#38e0c8' : '#f87171', label: [state[0], state[1]], val: net.toFixed(0) + ' N' }]
      }
    };
  }
});
