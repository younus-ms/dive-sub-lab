/* محطة 68 — الانبعاج
   الضغط الحرج يتناسب مع مكعب نسبة السماكة إلى القطر */
LAB.add({
  g: 'sub', id: 'buckling',
  t: ['الانبعاج', 'Buckling'],
  idea: ['في البدن الطويل لا ينهار الصلب بالخضوع بل بالانبعاج، والضغط الحرج يتناسب مع مكعب نسبة السماكة إلى القطر.',
         'A long hull does not fail by yielding but by buckling, and the critical pressure scales with the cube of the thickness-to-diameter ratio.'],
  plain: {
    "ar": [
      "في بدن طويل، الصلب مش بينهار لأنه اتشد أكتر من قدرته، لكن لأنه اتقوس: الانبعاج. الضغط اللي بيسبب الانبعاج بيعتمد على نسبة السماكة للقطر مكعبة، مش مربعة. يعني مضاعفة السماكة بتدي 8 أضعاف في الضغط الحرج.",
      "زي ما تنضغط علبة صفيح من الجنب: مش بتتشقق، بتتقوس وتنطبق. القوس هو الانبعاج، وبيحصل بضغط أقل بكتير من اللي بيكسر المعدن نفسه، وده اللي بيخلي الشكل أهم من الكتلة.",
      "المحطة بتستخدم قانون تناسب معايَر على بدن مرجعي: نسبة سماكة لقطر 0.00556 بتدي 60 بار، والقانون بيعدّل بمكعب النسبة وبجذر طول المسافة بين الحلقات. بقطر 9 متر وسماكة 5 سنتيمتر: النسبة 0.00556، فالضغط الحرج 60 بار تقريباً، وعمق الانبعاج = (60 − 1.013) ÷ 0.1006 = 585 متر. الشاشة بتعرض التلاتة.",
      "الانبعاج هو اللي بيحدد عمق الغواصة الحقيقية، وعشان كده البدن بيتقسم بحلقات كل متر تقريباً: الحلقات بتقصّر المسافة الحرة للانبعاج وترفع الضغط الحرج. الرقم اللي على الشاشة بيوضح ليه السماكة والشكل أغلى من الحجم."
    ],
    "en": [
      "In a long hull the steel does not fail because it was stretched past its strength but because it bows: buckling. The pressure that causes it depends on the thickness-to-diameter ratio cubed, not squared. Double the thickness and the critical pressure goes up eight times.",
      "Like crushing a tin can from the side: it does not tear, it bows and folds. The bow is the buckle, and it happens at a pressure far below what would break the metal itself, which is why shape matters more than mass.",
      "The station uses a scaling law calibrated on a reference hull: a thickness-to-diameter ratio of 0.00556 gives 60 bar, and the law adjusts with the cube of the ratio and the square root of the frame spacing. At 9 metres diameter and 5 centimetres of wall: the ratio is 0.00556, so critical pressure is about 60 bar and buckling depth = (60 − 1.013) ÷ 0.1006 = 585 metres. The screen shows all three.",
      "Buckling is what sets the depth of a real submarine, which is why the hull is divided by frames roughly every metre: frames shorten the unsupported span and raise the critical pressure. The number on screen shows why thickness and shape cost more than size."
    ]
  },
  eq: 'p_cr ∝ E·(t/D)³   ·   normalised to a reference hull (t/D = 0.0055, p_cr = 60 bar)',
  simp: ['قانون تناسب معايَر على بدن مرجعي، لا صيغة تصميم؛ الحلقات والفواصل تغيّر النتيجة كثيراً.',
         'A scaling law calibrated on a reference hull, not a design formula; frames and bulkheads change the result a lot.'],
  take: ['مضاعفة السماكة تضاعف العمق ثماني مرات؛ هذا سبب أن العمق مسألة مادة وهندسة لا حجم.',
         'Doubling the thickness multiplies depth by eight; that is why depth is a materials problem, not a size one.'],
  src: 'Ross, C.T.F. (2006); DNV rules for submarine pressure hulls (buckling of ring-stiffened cylinders)',
  ctrl: [['D', 'القطر', 'Diameter', 5, 12, 0.25, 9, 'm'], ['t', 'السماكة', 'Thickness', 20, 120, 5, 50, 'mm'],
         ['L', 'الطول بين الحلقات', 'Frame spacing', 0.5, 3, 0.1, 1.2, 'm']],
  calc(v) {
    const ratio = (v.t / 1000) / v.D;
    const ref = 0.00556, refP = 60;
    const pcr = refP * Math.pow(ratio / ref, 3) * Math.pow(1.2 / v.L, 0.5);
    return {
      tiles: [['الضغط الحرج', 'Critical pressure', pcr, 'bar', 0],
              ['t/D', 't/D', ratio, '—', 4],
              ['عمق الانبعاج', 'Buckling depth', (pcr - LAB.K.p0) / 0.1006, 'm', 0]],
      plot: {
        xr: [20, 120], yr: [0, 1200], xl: ['السماكة', 'Thickness'], xu: 'mm',
        yl: ['الضغط الحرج', 'Critical pressure'], yu: 'bar',
        curves: [{ pts: LAB.series(20, 120, 50, t => refP * Math.pow(((t / 1000) / v.D) / ref, 3) * Math.pow(1.2 / v.L, 0.5)), color: '#38e0c8' }],
        marks: [{ x: v.t, y: pcr, label: ['بدنك', 'your hull'], val: pcr.toFixed(0) + ' bar' }]
      }
    };
  }
});
