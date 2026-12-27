/* محطة 96 — اختراق الموجات الكهرومغناطيسية للماء
   عمق القشرة δ = √(2/(ω·μ·σ)) */
LAB.add({
  g: 'ops', id: 'elf-skin-depth',
  t: ['كيف تتكلم مع غواصة؟', 'Talking to a submarine'],
  idea: ['الموجات اللاسلكية تموت في الماء خلال أمتار. عند ٧٦ هرتز فقط يصل عمق القشرة ٢٩ متراً، ولهذا تُستخدم الترددات فائقة الانخفاض.',
         'Radio dies in water within metres. At 76 Hz the skin depth is 29 m, which is why extremely low frequencies are used.'],
  plain: {
    "ar": [
      "الموجات اللاسلكية بتضعف بسرعة جداً في ماء البحر، لأن الماء موصل، والموصل بيمتص الموجة ويحولها لتيار. المسافة اللي بتضعف فيها الموجة لثلث تقريباً اسمها عمق القشرة، وبتعتمد على التردد والموصلية: تردد أقل يعني عمق أكبر.",
      "زي ما تحاول تنور بمصباح في مية عكرة: الضوء بيمشي مسافة قصيرة وبعدها مش بيبان. الموجة الكهرومغناطيسية كده في الماء، بس المسافة بتتحسب بمعادلة، والتردد المنخفض هو اللي بيدي مسافة أكبر.",
      "المعادلة: عمق القشرة = الجذر التربيعي (2 ÷ (التردد الزاوي × النفاذية × الموصلية)). عند 76 هرتز وموصلية 4 سيمنز لكل متر: العمق = 28.9 متر. والتوهين = 8.686 ÷ 28.9 = 0.30 ديسيبل لكل متر، فالتوهين على 100 متر = 30.1 ديسيبل. الشاشة بتعرض التلاتة، والرسم بيوضح العمق مع التردد.",
      "عشان كده الاتصال بالغواصة بيستخدم ترددات فائقة الانخفاض: الموجة بتوصل عشرات الأمتار، لكن معدل البيانات بيبقى بضع كلمات في الدقيقة. الاختيار بين العمق والسرعة، ومفيش اتنين مع بعض، وده اللي بيفسر ليه الغواصة بتستقبل أوامر قصيرة مش بيانات."
    ],
    "en": [
      "Radio waves fade very quickly in seawater because the water conducts, and a conductor absorbs the wave and turns it into current. The distance over which the wave falls to about a third is the skin depth, and it depends on frequency and conductivity: lower frequency means greater depth.",
      "Like shining a lamp in cloudy water: the light travels a short way and then is gone. An electromagnetic wave does the same in water, except the distance is calculated, and low frequency is what buys more of it.",
      "The equation: skin depth = the square root of (2 ÷ (angular frequency × permeability × conductivity)). At 76 hertz and 4 siemens per metre: depth = 28.9 metres. Attenuation = 8.686 ÷ 28.9 = 0.30 decibels per metre, so over 100 metres it is 30.1 decibels. The screen shows all three, and the curve follows depth with frequency.",
      "That is why submarine communication uses extremely low frequencies: the wave reaches tens of metres, but the data rate falls to a few words a minute. Depth and speed are a trade, never both, which is why a submarine receives short orders rather than data."
    ]
  },
  eq: 'δ = √(2/(ω·μ·σ))   ·   σ ≈ 4 S/m, μ = μ₀, attenuation = 8.686/δ dB/m',
  simp: ['ماء بحر متجانس وموصل جيد، والهوائي بعيد؛ لا نحسب الضجيج الجوي ولا الترددات المتعددة.',
         'Uniform seawater as a good conductor with a distant antenna; atmospheric noise and multi-path are not modelled.'],
  take: ['الاتصال بالغواصة يعني حزاماً عريضاً ضيقاً جداً: بضع كلمات في الدقيقة، وعمق محدود.',
         'Submarine communication means a very narrow pipe: a few words a minute, at limited depth.'],
  src: 'ITU-R P.368 (ground-wave propagation); Griffiths, D.J. Introduction to Electrodynamics (skin depth)',
  ctrl: [['f', 'التردد', 'Frequency', 10, 10000, 10, 76, 'Hz'], ['sig', 'الموصلية', 'Conductivity', 1, 6, 0.1, 4, 'S/m'],
         ['d', 'العمق', 'Depth', 0, 300, 5, 100, 'm']],
  calc(v) {
    const w = 2 * Math.PI * v.f, mu = 4 * Math.PI * 1e-7;
    const delta = Math.sqrt(2 / (w * mu * v.sig));
    const att = 8.686 / delta, loss = att * v.d;
    return {
      tiles: [['عمق القشرة', 'Skin depth', delta, 'm', 1],
              ['التوهين', 'Attenuation', att, 'dB/m', 4],
              ['الفقد عند العمق', 'Loss at depth', loss, 'dB', 1]],
      plot: {
        xr: [10, 10000], yr: [0, 200], xl: ['التردد', 'Frequency'], xu: 'Hz',
        yl: ['عمق القشرة', 'Skin depth'], yu: 'm',
        curves: [{ pts: LAB.series(10, 10000, 100, f => Math.sqrt(2 / (2 * Math.PI * f * mu * v.sig))), color: '#38e0c8' }],
        marks: [{ x: v.f, y: delta, label: ['ترددك', 'your frequency'], val: delta.toFixed(1) + ' m' }]
      }
    };
  }
});
