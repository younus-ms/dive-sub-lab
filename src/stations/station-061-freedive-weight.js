/* محطة 61 — وزن الغطس الحر
   الاتزان عند العمق يعني طفواً موجباً عند السطح */
LAB.add({
  g: 'free', id: 'freedive-weight',
  t: ['وزن الغطس الحر', 'Freedive weighting'],
  idea: ['الغواص الحر يريد طفواً محايداً عند عمقه الهدف، أي موجب عند السطح. الفرق هو ما يدفعه لأعلى بعد آخر نفس.',
         'A freediver wants neutral buoyancy at the target depth, meaning positive at the surface. That difference is what lifts them after the last breath.'],
  plain: {
    "ar": [
      "الغواص الحر عايز حاجة مختلفة عن غواص الأسطوانة: عايز طفو محايد عند العمق الهدف، يعني يفضل معلق هناك من غير مجهود، وفي نفس الوقت طفو موجب عند السطح يساعده يرجع. الفرق بين الحالتين هو الهوا اللي بيتقلص في رئته مع العمق.",
      "زي ما تظبط وزنك على سلم متحرك: انت عايز تقف على السلم من غير ما تتمسك ولا تنزل بيه. الرصاص هو الوزن اللي بيخليك واقف في النص، والرئة هي اللي بتغيّر الرقم مع العمق، عشان كده الرقم مش ثابت.",
      "المعادلة: الرصاص = طفو الجسم عند السطح − فقد طفو الرئة. وفقد الرئة = حجم الرئة × (1 − ضغط السطح ÷ الضغط عند العمق) × 1.025. بـ6 لتر و20 متر: الضغط = 3.02 بار، فالفقد = 6 × (1 − 0.335) × 1.025 = 4.09 كجم. لو طفو جسمك 6 كجم، الرصاص المطلوب = 6 − 4.09 = 1.91 كجم، والطفو عند السطح 6 كجم. الشاشة بتعرض التلاتة.",
      "زيادة الرصاص بتخلي الصعود الأخير قتالاً: انت طالع بعضلاتك مش بطفوك، والأكسجين بيخلص أسرع. ونقص الرصاص بيخليك تصعد بدري من غير ما توصل للعمق اللي انت عايزه. الاتزان عند العمق هو اللي بيحدد الاتنين، مش الرقم اللي على السطح."
    ],
    "en": [
      "A freediver wants something different from a scuba diver: neutral buoyancy at the target depth, hanging there without effort, and positive buoyancy at the surface to help them back. The difference between the two is the air in the lung compressing with depth.",
      "Like setting your weight on a moving escalator: you want to stand on it without holding on and without sliding down. The lead is what holds you in the middle, and the lung is what changes the number with depth, which is why the figure is not fixed.",
      "The equation: lead = body buoyancy at the surface − the buoyancy the lung loses. Lung loss = lung volume × (1 − surface pressure ÷ pressure at depth) × 1.025. With 6 litres at 20 metres: pressure 3.02 bar, so loss = 6 × (1 − 0.335) × 1.025 = 4.09 kg. If the body gives 6 kg of buoyancy, lead needed = 6 − 4.09 = 1.91 kg, and surface buoyancy is 6 kg. The screen shows all three.",
      "Too much lead turns the final ascent into a fight: you climb on muscle rather than on buoyancy, and the oxygen runs out faster. Too little and you turn around before reaching the depth you came for. Neutrality at depth sets both, not the figure at the surface."
    ]
  },
  eq: 'm_lead = B_surface − V_lung·(p(d)/p₀ − 1)·ρ',
  simp: ['الرئة كيس غاز كامل والبدلة لا تنضغط؛ لا نحسب انضغاط البدلة ولا وزن الغاز المستهلك.',
         'The lung is a full gas bag and the suit does not compress; suit compression and gas use are not modelled.'],
  take: ['زيادة الرصاص تجعل الصعود الأخير قتالاً؛ الاتزان عند العمق يعني ألا تصعد بسهولة عند السطح.',
         'Extra lead turns the last ascent into a fight; neutral at depth means you do not float easily at the surface.'],
  src: 'AIDA International education standards; PADI Freediver Manual',
  ctrl: [['B', 'طفو الجسم', 'Body buoyancy', 1, 10, 0.25, 6, 'kg'],
         ['V', 'حجم الرئة', 'Lung volume', 3, 8, 0.1, 6, 'L'], ['d', 'العمق الهدف', 'Target depth', 5, 60, 1, 20, 'm']],
  calc(v) {
    const P = LAB.K.p0 + 0.1006 * v.d;
    const lungLoss = v.V * (1 - LAB.K.p0 / P) * 1.025;   // كجم: الفرق بين حجم الرئة عند السطح وعند العمق
    const lead = v.B - lungLoss;
    return {
      tiles: [['الرصاص المطلوب', 'Lead needed', Math.max(0, lead), 'kg', 2],
              ['فقد طفو الرئة', 'Lung buoyancy lost', lungLoss, 'kg', 2],
              ['الطفو عند السطح', 'Buoyancy at surface', lead + lungLoss, 'kg', 2]],
      plot: {
        xr: [5, 60], yr: [-15, 8], xl: ['العمق الهدف', 'Target depth'], xu: 'm',
        yl: ['الرصاص المطلوب', 'Lead needed'], yu: 'kg', hlines: [{ y: 0, color: '#64748b' }],
        curves: [{ pts: LAB.series(5, 60, 55, d => v.B - v.V * (1 - LAB.K.p0 / (LAB.K.p0 + 0.1006 * d)) * 1.025), color: '#38e0c8' }],
        marks: [{ x: v.d, y: lead, label: ['هدفك', 'your target'], val: lead.toFixed(1) + ' kg' }]
      }
    };
  }
});
