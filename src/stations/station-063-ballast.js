/* محطة 63 — خزانات الصابورة
   ماء الصابورة = كتلة الماء المزاح − كتلة البدن الجاف */
LAB.add({
  g: 'sub', id: 'ballast',
  t: ['خزانات الصابورة', 'Ballast tanks'],
  idea: ['البدن الفارغ أخف من الماء الذي يزيحه، فيطفو. تملأ خزانات الصابورة ماءً حتى تتساوى الكتلة، فتغوص.',
         'An empty hull is lighter than the water it displaces, so it floats. Ballast tanks take water until the mass matches, and it dives.'],
  plain: {
    "ar": [
      "الغواصة بتغوص لأنها بتحمل مية، مش لأنها تقيلة. البدن الفارغ أخف من الماء اللي بيزيحه، فبيطفو. لما خزانات الصابورة تتفتح وتمتلئ، الكتلة تزيد لحد ما تساوي الماء المزاح، والغواصة تبقى محايدة وتغوص.",
      "زي ما تحط مية في زجاجة بلاستيك مقفولة عشان تغوص: الزجاجة الفاضية بتطفو، وكل ما تزود مية تنزل أكتر. الغواصة نفس الفكرة بحجم كبير، والخزانات هي اللي بتتفتح وتتقفل بدل ما تحط مية بإيدك.",
      "المعادلة: كتلة مية الصابورة = كثافة الماء × حجم البدن − كتلة البدن الجاف. والحجم بيتحسب من الطول والقطر: 0.78 × π × (القطر ÷ 2)² × الطول. بطول 90 متر وقطر 9 متر: الحجم = 0.78 × 3.14 × 20.25 × 90 = 4,466 متر مكعب. الماء المزاح = 4,466 × 1.025 = 4,578 طن. لو البدن الجاف 3,500 طن، الصابورة = 4,578 − 3,500 = 1,078 متر مكعب. الشاشة بتعرض التلاتة.",
      "الحساب ده هو اللي بيحدد حجم الخزانات في التصميم: خزانات أكبر معناها غوص أسرع، لكن وزن أكبر ومساحة أقل للبدن. الغواصة بتتصمم على الرقم ده، مش على إحساس المهندس، وأي تغيير في الطول أو القطر بيغيّر الرقم كله."
    ],
    "en": [
      "A submarine dives because it takes on water, not because it is heavy. An empty hull is lighter than the water it displaces, so it floats. Open the ballast tanks and they fill, mass rises until it equals the displaced water, and the boat becomes neutral and goes down.",
      "Like putting water in a sealed plastic bottle to make it sink: the empty bottle floats, and the more water you add the deeper it sits. A submarine is the same idea at scale, with tanks that open and close instead of your hand.",
      "The equation: ballast water = water density × hull volume − dry hull mass. Volume comes from length and diameter: 0.78 × π × (diameter ÷ 2)² × length. At 90 metres long and 9 metres across: volume = 0.78 × 3.14 × 20.25 × 90 = 4,466 cubic metres. Displaced water = 4,466 × 1.025 = 4,578 tonnes. With a 3,500 tonne dry hull, ballast = 4,578 − 3,500 = 1,078 cubic metres. The screen shows all three.",
      "That sum sets tank size in the design: bigger tanks mean a faster dive but more weight and less space for the hull. A submarine is designed around the number rather than around a feeling, and any change in length or diameter moves it."
    ]
  },
  eq: 'm_ballast = ρ·V_hull − m_dry   ·   V_hull ≈ 0.78·π·(D/2)²·L',
  simp: ['البدن أسطوانة بتضييق في الطرفين (معامل ٠.٧٨)، ولا نحسب خزانات الضبط ولا البدن الخارجي النفاذ ولا انضغاط البدن.',
         'The hull is a cylinder with tapered ends (0.78 factor); trim tanks, free-flood spaces and hull compression are not counted.'],
  take: ['الغواصة تُغرق بملء خزاناتها لا بثقلها؛ حجم الماء الذي تحمله هو ما يحدد طفوها.',
         'A submarine dives by filling tanks, not by being heavy; the water it carries sets its buoyancy.'],
  src: 'Burcher & Rydill (1995), Concepts in Submarine Design, ch.2 (ballast and buoyancy)',
  ctrl: [['L', 'الطول', 'Length', 40, 170, 5, 90, 'm'], ['D', 'القطر', 'Diameter', 4, 14, 0.5, 9, 'm'],
         ['m', 'كتلة البدن الجاف', 'Dry mass', 500, 12000, 100, 3500, 't']],
  calc(v) {
    const Vh = 0.78 * Math.PI * Math.pow(v.D / 2, 2) * v.L;
    const disp = LAB.K.rho * Vh / 1000;          // طن
    const ballast = disp - v.m;                   // طن = متر مكعب
    return {
      tiles: [['ماء الصابورة', 'Ballast water', ballast, 'm³', 0],
              ['حجم البدن', 'Hull volume', Vh, 'm³', 0],
              ['الماء المزاح', 'Water displaced', disp, 't', 0]],
      plot: {
        xr: [500, 12000], yr: [-8000, 8000], xl: ['كتلة البدن الجاف', 'Dry mass'], xu: 't',
        yl: ['ماء الصابورة', 'Ballast water'], yu: 'm³', hlines: [{ y: 0, color: '#64748b', label: ['طفو محايد', 'neutral'] }],
        curves: [{ pts: LAB.series(500, 12000, 60, m => disp - m), color: '#38e0c8' }],
        marks: [{ x: v.m, y: ballast, color: ballast > 0 ? '#38e0c8' : '#f87171', label: ['غواصتك', 'your boat'], val: ballast.toFixed(0) + ' m³' }]
      }
    };
  }
});
