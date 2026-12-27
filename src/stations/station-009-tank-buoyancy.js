/* محطة 9 — طفو الأسطوانة
   الأسطوانة تزيح حجمها الثابت، ووزنها يتغير بضغط الهواء داخلها */
LAB.add({
  g: 'press', id: 'tank-buoyancy',
  t: ['طفو الأسطوانة', 'Buoyancy of a tank'],
  idea: ['الأسطوانة تزيح حجمها مهما كان الضغط، لكن وزنها يزيد بالهواء المضغوط: من ٢٠٠ بار إلى ٥٠ بار تفقد نحو ٢ كجم.',
         'A tank displaces the same volume at any pressure, but its weight changes with the air inside: from 200 to 50 bar it sheds about 2 kg.'],
  plain: {
    "ar": [
      "الأسطوانة حديد، لكن جواها هوا مضغوط، والهوا ده له وزن حقيقي. الحجم اللي الأسطوانة بتزحه من الماء ثابت مهما كان الضغط جواها، لأن الحديد مش بيتمدد بشكل محسوس؛ اللي بيتغير هو الوزن. كل ما الهوا يقل، الأسطوانة تخف وطفوها النسبي يزيد.",
      "زي شنطة سفر: حجمها هو هو، لكن وزنها بيتغير حسب اللي جواها. لو شايل فيها كتب تقيلة، ولو فضيت الكتب وسبت الحجم زي ما هو، خفت. الأسطوانة كده بالظبط، والهوا هو الكتب اللي بتخف مع كل نفس.",
      "الأسطوانة 12 لتر يعني 0.012 متر مكعب، والحديد بتاعها 14 كجم وبيزيح 14 ÷ 7850 = 0.00178 متر مكعب. الحجم المزاح الكلي 0.01378، والطفو = 1025 × 0.01378 × 9.81 = 139 نيوتن. وزن الهوا عند 200 بار = (200 × 100000 × 0.012 × 0.02896) ÷ (8.314 × 293.15) = 2.85 كجم، فالوزن الكلي (14 + 2.85) × 9.81 = 165 نيوتن. الصافي سالب 2.72 كجم، يعني الأسطوانة بتغرق، والرسم بيوضح إنها بتفضل تغرق لحد ما الضغط يقرب من الصفر.",
      "عشان كده الغواص بيحس إنه بقى أخف في آخر الغوصة، وممكن يطلع من غير ما يقصد لو مش حاسبها. ونفس الحساب بيتعمل في الغواصة لكل خزان هوا على البدن، لأن كل كيلوجرام هوا بيتحول لطفو في لحظة النفخ."
    ],
    "en": [
      "A scuba tank is steel, but it holds compressed air, and that air has real weight. The volume the tank displaces in water stays the same at any pressure, because steel does not expand noticeably; what changes is the weight. As the air is used, the tank gets lighter and its relative buoyancy rises.",
      "Like a suitcase: the same size every trip, but the weight depends on what is inside. Packed with books it is heavy; empty it is light while the volume is unchanged. The tank is exactly that, and the air is the books that come out with every breath.",
      "A 12 litre tank is 0.012 cubic metres, and its 14 kg of steel displaces 14 ÷ 7850 = 0.00178 cubic metres. Total displacement is 0.01378, so buoyancy = 1025 × 0.01378 × 9.81 = 139 newtons. Air mass at 200 bar = (200 × 100,000 × 0.012 × 0.02896) ÷ (8.314 × 293.15) = 2.85 kg, so total weight is (14 + 2.85) × 9.81 = 165 newtons. The net is minus 2.72 kg, so the tank sinks, and the curve shows it sinking until pressure approaches zero.",
      "This is why a diver feels lighter at the end of a dive and can rise without meaning to. The same sum is done inside a submarine for every air bank on the hull, because every kilogram of air becomes buoyancy the moment it is blown into a tank."
    ]
  },
  eq: 'B = ρ·(V_steel + V_int)·g   ·   m_air = p·V_int·M/(R·T)',
  simp: ['الهواء غاز مثالي، وحجم الأسطوانة الداخلي لا يتغير بالضغط (الصلب لا يتمدد عملياً هنا).',
         'Air is an ideal gas and the internal volume does not change with pressure (steel expansion is negligible here).'],
  take: ['الأسطوانة تصبح أخف كلما استهلكت الهواء؛ عوّض ذلك بطفو إضافي عند نهاية الغوصة.',
         'The tank gets lighter as you breathe it down; add a little buoyancy at the end of the dive.'],
  src: 'PADI Equipment Manual; Luxfer steel cylinder data (12 L, 14.0 kg empty)',
  ctrl: [['p', 'ضغط الأسطوانة', 'Tank pressure', 0, 230, 5, 200, 'bar'], ['V', 'الحجم الداخلي', 'Internal volume', 8, 16, 0.5, 12, 'L']],
  calc(v) {
    const mSteel = 14.0, Vint = v.V / 1000;
    const mAir = v.p * 1e5 * Vint * LAB.K.M_air / (LAB.K.R * LAB.K.T);
    const disp = Vint + mSteel / 7850;
    const B = LAB.K.rho * disp * LAB.K.g, W = (mSteel + mAir) * LAB.K.g;
    return {
      tiles: [['الطفو', 'Buoyancy', B, 'N', 0],
              ['الوزن', 'Weight', W, 'N', 0],
              ['الصافي', 'Net', (B - W) / LAB.K.g, 'kg', 2]],
      plot: {
        xr: [0, 230], yr: [-4, 1], xl: ['ضغط الأسطوانة', 'Tank pressure'], xu: 'bar',
        yl: ['الطفو الصافي', 'Net buoyancy'], yu: 'kg', hlines: [{ y: 0, color: '#64748b' }],
        curves: [{ pts: LAB.series(0, 230, 46, p => (B - (mSteel + p * 1e5 * Vint * LAB.K.M_air / (LAB.K.R * LAB.K.T)) * LAB.K.g) / LAB.K.g), color: '#38e0c8' }],
        marks: [{ x: v.p, y: (B - W) / LAB.K.g, label: ['الآن', 'now'], val: ((B - W) / LAB.K.g).toFixed(2) + ' kg' }]
      }
    };
  }
});
