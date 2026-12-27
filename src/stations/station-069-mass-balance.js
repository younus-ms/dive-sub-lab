/* محطة 69 — توازن الكتل
   الطفو المحايد يعني كتلة = كثافة × حجم مغمور */
LAB.add({
  g: 'sub', id: 'mass-balance',
  t: ['توازن الكتل', 'Mass balance'],
  idea: ['الغواصة تحت الماء طافية محايداً: كتلتها تساوي كتلة الماء المُزاح. كل طن زائد يعني أن الغواصة تغرق.',
         'A submerged submarine is neutral: its mass equals the water it displaces. Every extra tonne means it sinks.'],
  plain: {
    "ar": [
      "الغواصة تحت الماء طافية محايداً لما كتلتها تساوي كتلة الماء اللي بتزيحه. كل طن زيادة معناه إنها تغرق، وكل طن ناقص معناه إنها تطلع. الغواص بيظبط الرقم ده بخزانات الصابورة وخزانات الضبط.",
      "زي ميزان في محل: لو الكفتين متساويتين، الميزان واقف. أي زيادة في كفة تنزلها. الغواصة كده، والماء المزاح هو الكفة التانية، والخزانات هي اللي بتتحكم في الكفة الأولى.",
      "المعادلة: الكتلة المطلوبة = كثافة الماء × الحجم، والصافي = الكتلة − الماء المزاح، بالطن. بحجم 7,000 متر مكعب: الماء المزاح = 7,000 × 1.025 = 7,175 طن. لو كتلة الغواصة 7,000 طن، الصافي = 7,000 − 7,175 = −175 طن، يعني أخف من الماء بـ175 طن، وده اللي بيخليها تطفو. الشاشة بتعرض التلاتة.",
      "الرقم ده بيتغير في الواقع مع الملوحة والحرارة، ومع استهلاك الوقود والأكل والمية. عشان كده الغواصة عندها خزانات ضبط بتعوّض الفرق، مش حساب مرة واحدة في التصميم، والفرق الصغير هو اللي بيفرق بين طفو وغرق، وبين غواصة مظبوطة وغواصة بتاكل وقود أكتر عشان تفضل في عمقها."
    ],
    "en": [
      "A submerged submarine is neutral when its mass equals the water it displaces. Every extra tonne means it sinks and every missing tonne means it rises. The crew sets that balance with ballast tanks and trim tanks.",
      "Like a scale in a shop: equal pans and the beam sits level. Any extra weight on one side drops it. The submarine is that scale, the displaced water is the second pan, and the tanks control the first.",
      "The equation: required mass = water density × volume, and the net = mass − displaced water, in tonnes. At 7,000 cubic metres: displaced water = 7,000 × 1.025 = 7,175 tonnes. With a mass of 7,000 tonnes the net is 7,000 − 7,175 = −175 tonnes, meaning it is 175 tonnes lighter than the water, which is what keeps it afloat. The screen shows all three.",
      "In practice that number moves with salinity and temperature and with the fuel, food and water used on board. That is why a submarine carries trim tanks to make up the difference rather than settling the sum once at design, and why a small gap decides whether it floats or sinks."
    ]
  },
  eq: 'net = m_total − ρ·V   ·   in tonnes; negative means it floats',
  simp: ['البدن كامل الحجم مغمور، ولا نحسب البدن الخارجي النفاذ ولا وزن الغاز المضغوط.',
         'The whole hull is submerged and free-flood spaces and compressed gas weight are not modelled.'],
  take: ['الغواصة تُصمّم بكتلة تساوي الماء بالضبط؛ أي تغيير في الملوحة أو الحرارة يزعج التوازن.',
         'A submarine is designed with mass exactly equal to its water; any change in salinity or temperature disturbs it.'],
  src: 'Burcher & Rydill (1995), ch.2 (mass and buoyancy balance)',
  ctrl: [['V', 'الحجم', 'Volume', 1000, 18000, 100, 7000, 'm³'], ['m', 'الكتلة', 'Mass', 1000, 18000, 100, 7000, 't']],
  calc(v) {
    const W = v.m * 1000, B = LAB.K.rho * v.V, net = (W - B) / 1000;
    return {
      tiles: [['الكتلة', 'Mass', v.m, 't', 0],
              ['الماء المُزاح', 'Water displaced', B / 1000, 't', 0],
              ['الصافي', 'Net', net, 't', 1]],
      plot: {
        xr: [1000, 18000], yr: [-3000, 3000], xl: ['الكتلة', 'Mass'], xu: 't',
        yl: ['الصافي', 'Net'], yu: 't', hlines: [{ y: 0, color: '#64748b' }],
        curves: [{ pts: LAB.series(1000, 18000, 60, m => m - B / 1000), color: '#38e0c8' }],
        marks: [{ x: v.m, y: net, color: net > 0 ? '#f87171' : '#38e0c8', label: ['غواصتك', 'your boat'], val: net.toFixed(0) + ' t' }]
      }
    };
  }
});
