/* محطة 36 — الطيران بعد الغوص
   كابينة الطائرة عند 0.8 بار تعني هامشاً أقل */
LAB.add({
  g: 'deco', id: 'flying',
  t: ['الطيران بعد الغوص', 'Flying after diving'],
  idea: ['كابينة الطائرة تعادل نحو ٢٤٠٠ متر: ٠.٧٥ بار. هذا ينقص الضغط المحيط، فيكبر فرق النسيج ويقترب من الحد.',
         'An aircraft cabin sits near 2,400 m: about 0.75 bar. Ambient drops, the tissue gradient grows and the margin shrinks.'],
  plain: {
    "ar": [
      "كابينة الطيارة مضغوطة، لكن ضغطها مش زي سطح البحر: بيعادل حوالي 2400 متر، يعني حوالي 0.75 بار. لما تطلع، الضغط المحيط بيك، فالفرق بين نسيجك والجو حواليك بيكبر، والهامش اللي سيبته قبل الطيران بيقل.",
      "زي برطمان مقفول وهو سخن وبعدين يبرد: الضغط جوه بيبقى أعلى من برة، والفرق ده هو اللي بيعمل الطقة لما تفتحه. جسمك بعد الغوصة هو البرطمان، والطيارة هي التبريد اللي بيوسع الفرق.",
      "المعادلة: الهامش = 0.99 − (ضغط النسيج − 0.75). بعد 18 ساعة على السطح، نسيج نصف زمنه 27 دقيقة بيرجع تقريباً لضغط السطح: 0.75 بار، فالفرق = 0.001 والهامش = 0.99، يعني مفيش خطر تقريباً. لو الفاصل ساعة واحدة بس: ضغط النسيج 1.03، والفرق = 0.28، والهامش ينزل لـ0.71، وده قريب من الحد.",
      "عشان كده القاعدة 18 إلى 24 ساعة بعد الغوص المتكرر مش مبالغة: الهامش بيتبني ببطء شديد، والطيارة بتاكل منه في دقايق. الرقم اللي على الشاشة بيقول لك هامشك الحقيقي، مش إنك في أمان."
    ],
    "en": [
      "An aircraft cabin is pressurised, but not to sea level: it is equivalent to about 2,400 metres, roughly 0.75 bar. As you climb, the surrounding pressure falls, the gap between your tissue and the air around you grows, and the margin you kept before flying shrinks.",
      "Like a jar sealed while hot and left to cool: pressure inside ends up above the pressure outside, and that difference is what pops when you open it. Your body after a dive is the jar, and the aircraft is the cooling that widens the gap.",
      "The equation: margin = 0.99 − (tissue pressure − 0.75). After 18 hours on the surface a 27 minute tissue is back at roughly surface pressure, 0.75 bar, so the gap is 0.001 and the margin is 0.99, essentially no risk. With only a one hour interval: tissue pressure 1.03, gap 0.28, and the margin falls to 0.71, close to the limit.",
      "That is why the 18 to 24 hour rule after repetitive diving is not caution for its own sake: the margin builds very slowly and the aircraft spends it in minutes. The number on screen tells you your actual margin, not that you are safe."
    ]
  },
  eq: 'G_cabin = P_tissue − 0.75   ·   must stay under 0.99 bar',
  simp: ['الكابينة عند ضغط ثابت، ولا نحسب تغيّر الضغط أثناء الصعود؛ النموذج نسيج واحد.',
         'The cabin is at a fixed pressure and the climb is not modelled; a single tissue is used.'],
  take: ['انتظر ١٨–٢٤ ساعة بعد الغوص المتكرر قبل الطيران؛ القاعدة بسيطة والهامش صغير.',
         'Wait 18–24 hours after repetitive diving before flying; the rule is simple and the margin is small.'],
  src: 'DAN flying-after-diving guidance; US Navy Diving Manual Vol.1, §9-13',
  ctrl: [['d', 'عمق الغوصة', 'Dive depth', 10, 40, 1, 30, 'm'], ['t', 'زمن القاع', 'Bottom time', 10, 60, 1, 30, 'min'],
         ['si', 'الفاصل قبل الطيران', 'Interval before flying', 1, 48, 1, 18, 'h'], ['ht', 'نصف الزمن', 'Half-time', 5, 120, 1, 27, 'min']],
  calc(v) {
    const H = LAB.HAL, P0 = H.palv(0, 0.79), Pa = H.palv(v.d, 0.79);
    const Pend = H.load(P0, Pa, v.ht, v.t);
    const Pnow = H.load(Pend, P0, v.ht, v.si * 60);
    const G = Pnow - 0.75;
    return {
      tiles: [['الهامش في الكابينة', 'Cabin margin', H.G_MAX - G, 'bar', 2],
              ['الفرق', 'Gradient', G, 'bar', 3],
              ['ضغط النسيج', 'Tissue pressure', Pnow, 'bar', 2]],
      plot: {
        xr: [0, 48], yr: [0, 1.4], xl: ['الفاصل قبل الطيران', 'Interval before flying'], xu: 'h',
        yl: ['الفرق في الكابينة', 'Cabin gradient'], yu: 'bar',
        hlines: [{ y: H.G_MAX, color: '#f87171', label: ['الحد', 'limit'], val: H.G_MAX }],
        curves: [{ pts: LAB.series(0, 48, 96, s => H.load(Pend, P0, v.ht, s * 60) - 0.75), color: '#38e0c8' }],
        marks: [{ x: v.si, y: G, label: ['رحلتك', 'your flight'], val: G.toFixed(2) + ' bar' }]
      }
    };
  }
});
