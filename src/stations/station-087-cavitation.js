/* محطة 87 — بداية التكهّف
   σ = (p0 − pv)/(½·ρ·v²) */
LAB.add({
  g: 'sonar', id: 'cavitation',
  t: ['بداية التكهّف', 'Cavitation inception'],
  idea: ['عندما ينخفض الضغط المحلي إلى ضغط البخار تتكوّن فقاعات: ضجيج واهتراء وفقد دفع. العمق يؤخرها.',
         'When local pressure falls to vapour pressure, bubbles form: noise, erosion and lost thrust. Depth delays it.'],
  plain: {
    "ar": [
      "التكهّف معناه إن الضغط على شفرة المروحة ينزل لدرجة إن المية تغلي عند درجة حرارة الغرفة، فتتكون فقاعات بتنهار بسرعة. النتيجة صوت عالي واهتراء للمعدن وفقد في الدفع. الرقم اللي بيتحسب اسمه رقم التكهّف، وبيقول لك انت قريب من الحد ولا لأ.",
      "زي ما تحرك عصاية بسرعة في كوباية مية: بتبدأ تشوف فقاعات وخطوط هوا على العصاية. الشفرة في المروحة بتعمل نفس الشيء، لكن بسرعة أكبر وبضغط أقل، والفقاعات بتهري المعدن مع الوقت.",
      "المعادلة: رقم التكهّف = (الضغط المحلي − ضغط البخار) ÷ (نصف × الكثافة × السرعة²). على 50 متر: الضغط المحلي حوالي 6 بار، فالرقم = (604,000 − 2,300) ÷ (0.5 × 1025 × 144) = 8.16، وده أعلى بكتير من حد 0.2. وسرعة بداية التكهّف عند الحد ده 76.6 متر في الثانية. الشاشة بتعرض الرقم والسرعة والحالة.",
      "العمق صديق المروحة: كل ما تنزل، الضغط المحلي يزيد، والمروحة تقدر تلف أسرع قبل التكهّف. عشان كده الغواصة في العمق تقدر تسرع، وفي السطح لأ، والفرق ده بيحدد تكتيكها أكتر من أي رقم تاني."
    ],
    "en": [
      "Cavitation means the pressure on a propeller blade falls far enough for water to boil at room temperature, forming bubbles that collapse instantly. The result is loud noise, erosion of the metal and lost thrust. The figure calculated here is the cavitation number, and it tells you how close to the edge you are.",
      "Like stirring a glass of water fast: bubbles and streaks of air appear along the spoon. A propeller blade does the same at higher speed and lower pressure, and the bubbles eat the metal over time.",
      "The equation: cavitation number = (local pressure − vapour pressure) ÷ (half × density × speed²). At 50 metres the local pressure is about 6 bar, so the number = (604,000 − 2,300) ÷ (0.5 × 1025 × 144) = 8.16, well above the 0.2 threshold. The speed at which inception begins is 76.6 metres per second. The screen shows the number, the speed and the state.",
      "Depth is the propeller's friend: the deeper you are the higher the local pressure, and the faster the propeller can turn before cavitating. That is why a submarine can run fast deep and not near the surface, and that difference sets tactics more than any other number."
    ]
  },
  eq: 'σ = (p₀ − p_v)/(½·ρ·v²)   ·   inception near σ ≈ 0.2',
  simp: ['ضغط مرجعي على السطح وضغط بخار ثابت؛ لا نحسب توزيع الضغط على الشفرة ولا الغاز المذاب.',
         'A surface reference pressure and fixed vapour pressure; blade pressure distribution and dissolved gas are not modelled.'],
  take: ['العمق صديق المروحة: في الماء العميق تستطيع الدوران أسرع قبل التكهّف.',
         'Depth is the propeller\'s friend: in deep water it can turn faster before cavitating.'],
  src: 'Carlton (2019), ch.9 (cavitation); Brennen, C.E. (1995) Cavitation and Bubble Dynamics',
  ctrl: [['d', 'العمق', 'Depth', 0, 400, 5, 50, 'm'], ['v', 'سرعة الشفرة', 'Blade speed', 1, 40, 0.5, 12, 'm/s']],
  calc(v) {
    const p0 = (LAB.K.p0 + 0.1006 * v.d) * 1e5, pv = 2300;
    const sig = (p0 - pv) / (0.5 * LAB.K.rho * v.v * v.v);
    const vIncep = Math.sqrt(2 * (p0 - pv) / (0.2 * LAB.K.rho));
    return {
      tiles: [['رقم التكهّف', 'Cavitation number', sig, '—', 2],
              ['سرعة البداية', 'Inception speed', vIncep, 'm/s', 1],
              ['الحالة', 'State', sig < 0.2 ? (LAB.lang === 'ar' ? 'تكهّف' : 'cavitating') : (LAB.lang === 'ar' ? 'هادئ' : 'quiet'), '', 0]],
      plot: {
        xr: [1, 40], yr: [0, 12], xl: ['سرعة الشفرة', 'Blade speed'], xu: 'm/s',
        yl: ['رقم التكهّف', 'Cavitation number'], yu: '—',
        hlines: [{ y: 0.2, color: '#f87171', label: ['حد التكهّف 0.2', 'inception 0.2'] }],
        curves: [{ pts: LAB.series(1, 40, 60, s => (p0 - pv) / (0.5 * LAB.K.rho * s * s)), color: '#38e0c8' }],
        marks: [{ x: v.v, y: sig, color: sig < 0.2 ? '#f87171' : '#38e0c8', label: ['شفرة', 'your blade'], val: sig.toFixed(2) }]
      }
    };
  }
});
