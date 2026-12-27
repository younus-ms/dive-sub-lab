/* محطة 72 — الارتفاع المركزي
   GM = BM − BG ، وBM = I/V */
LAB.add({
  g: 'sub', id: 'metacentric',
  t: ['الارتفاع المركزي', 'Metacentric height'],
  idea: ['ثبات الغواصة يُقاس بالارتفاع المركزي: المسافة بين مركز الطفو ومركز الثقل. موجب يعني ثبات، سالب يعني انقلاب.',
         'Submarine stability is measured by metacentric height: the distance between the centre of buoyancy and the centre of gravity. Positive is stable, negative capsizes.'],
  plain: {
    "ar": [
      "ثبات الغواصة بيتقاس برقم اسمه الارتفاع المركزي: المسافة بين مركز الطفو، وهو النقطة اللي الماء بيدفع منها، ومركز الثقل، وهو النقطة اللي الوزن بيتصرف منها. لو نقطة الدفع أعلى من نقطة الثقل، الغواصة بترجع لوضعها لما تميل، ولو العكس بتقلب.",
      "زي ما تحط ثقل في قاع زجاجة: الزجاجة بترجع تقف لو ميلتها، لأن مركز ثقلها واطي. لو حطيت الثقل في الغطا، الزجاجة بتقلب بسهولة. الغواصة كده، ومركز الثقل هو الثقل اللي في القاع.",
      "المعادلة: الارتفاع المركزي = BM − BG. وBM = عزم القصور ÷ الحجم، وعزم القصور لخط ماء مستطيل = الطول × العرض³ ÷ 12. بطول 90 متر وعرض 9 متر وحجم 7,000: عزم القصور = 90 × 729 ÷ 12 = 5,467، فـBM = 0.78 متر. لو المسافة BG نصف متر، الارتفاع المركزي = 0.28 متر، وده رقم صغير، والشاشة بتقول حالته حدّية. الرسم بيوضح الرقم مع BG.",
      "الغواصة المغمورة عندها ثبات أقل بكتير من الطافية، لأن خط الماء اللي بيدفع مش موجود بنفس الشكل. عشان كده أي وزن عالي أو خزان نصه فاضي بيقلل الرقم ده، والغواص بيعرف إن الثبات بيتحسب مش بيتحس، لأن الإحساس بييجي بعد الميل."
    ],
    "en": [
      "Stability is measured by a number called metacentric height: the distance between the centre of buoyancy, the point the water pushes from, and the centre of gravity, the point the weight acts from. If the push is above the weight, the boat returns upright after a tilt; if it is below, the boat rolls over.",
      "Like putting weight in the bottom of a bottle: tilt it and it comes back upright, because its centre of gravity is low. Put the weight in the cap and the bottle tips easily. A submarine is that bottle, and the centre of gravity is the weight at the bottom.",
      "The equation: metacentric height = BM − BG. BM is the second moment of area divided by volume, and for a rectangular waterplane that moment is length × breadth³ ÷ 12. At 90 metres long, 9 metres wide and 7,000 cubic metres: the moment is 90 × 729 ÷ 12 = 5,467, so BM = 0.78 metres. With BG at half a metre the metacentric height is 0.28 metres, a small figure, and the screen calls its state marginal. The curve follows the figure with BG.",
      "A submerged submarine is far less stable than one on the surface, because the waterplane that does the pushing is not the same shape. That is why high weight or a half-empty tank cuts the number, and why a submarine's stability is calculated rather than felt, since the feeling arrives after the tilt."
    ]
  },
  eq: 'GM = BM − BG   ·   BM = I/V   ·   I = L·B³/12',
  simp: ['خط ماء مستطيل وميل صغير؛ البدن الدائري تحت الماء يعطي I/V مختلفاً تماماً.',
         'A rectangular waterplane at small angles; a circular submerged hull gives a very different I/V.'],
  take: ['الغواصة المغمورة لها ثبات أقل بكثير من الطافية؛ هذا سبب حساسيتها للوزن العالي.',
         'A submerged submarine is far less stable than a surfaced one; that is why top weight matters.'],
  src: 'Burcher & Rydill (1995), ch.3 (stability); US Naval Institute naval architecture',
  ctrl: [['L', 'الطول', 'Length', 40, 170, 5, 90, 'm'], ['B', 'العرض', 'Beam', 5, 14, 0.5, 9, 'm'],
         ['V', 'الإزاحة الحجمية', 'Displacement volume', 1000, 18000, 100, 7000, 'm³'], ['bg', 'المسافة BG', 'BG', 0, 6, 0.1, 0.5, 'm']],
  calc(v) {
    const I = v.L * Math.pow(v.B, 3) / 12, BM = I / v.V, GM = BM - v.bg;
    return {
      tiles: [['BM', 'BM', BM, 'm', 2],
              ['GM', 'GM', GM, 'm', 2],
              ['الحالة', 'State', GM > 0.3 ? (LAB.lang === 'ar' ? 'ثابتة' : 'stable') : GM > 0 ? (LAB.lang === 'ar' ? 'حدّية' : 'marginal') : (LAB.lang === 'ar' ? 'غير ثابتة' : 'unstable'), '', 0]],
      plot: {
        xr: [0, 6], yr: [-3, 4], xl: ['المسافة BG', 'BG'], xu: 'm', yl: ['GM', 'GM'], yu: 'm',
        hlines: [{ y: 0, color: '#f87171', label: ['الحد', 'limit'] }],
        curves: [{ pts: LAB.series(0, 6, 60, bg => BM - bg), color: '#38e0c8' }],
        marks: [{ x: v.bg, y: GM, color: GM > 0 ? '#38e0c8' : '#f87171', label: ['غواصتك', 'your boat'], val: GM.toFixed(2) + ' m' }]
      }
    };
  }
});
