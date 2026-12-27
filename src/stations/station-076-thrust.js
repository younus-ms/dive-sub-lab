/* محطة 76 — دفع المروحة
   T = K_T·ρ·n²·D⁴ */
LAB.add({
  g: 'sub', id: 'thrust',
  t: ['دفع المروحة', 'Propeller thrust'],
  idea: ['الدفع يتناسب مع مربع الدوران وأس أربع للقطر. مضاعفة القطر تضاعف الدفع ١٦ مرة عند نفس الدوران.',
         'Thrust scales with the square of rpm and the fourth power of diameter. Doubling diameter multiplies thrust sixteen times at the same rpm.'],
  plain: {
    "ar": [
      "دفع المروحة بيتحسب من قطرها ودورانها وكثافة الماء: الدفع = معامل × الكثافة × الدوران² × القطر⁴. القطر مرفوع لأس أربعة، فزيادته بتغيّر الدفع بسرعة كبيرة، والدوران مرفوع لأس اثنين، فزيادته بتغيّر الدفع بشكل معتدل.",
      "زي ما تجدف بمجداف: الطويل بيدفع أكتر من القصير لنفس المجهود، لأن مساحة الشفرة اللي بتدفع في المية أكبر. المروحة كده، والقطر هو طول المجداف، والدوران هو عدد المرات اللي بتجدف فيها في الدقيقة.",
      "المعادلة: الدفع = 0.25 × 1025 × (الدوران بالثانية)² × (القطر)⁴. بقطر 3.5 متر و120 لفة في الدقيقة، يعني 2 لفة في الثانية: الدفع = 0.25 × 1025 × 4 × 150 = 153,800 نيوتن، يعني 153.8 كيلونيوتن. ولو ضاعفت القطر لـ7 متر بنفس الدوران، الدفع يبقى 16 ضعف. الشاشة بتعرض الدفع والقطر والدوران.",
      "عشان كده الغواصات بتستخدم مروحة كبيرة بتلف ببطء بدل مروحة صغيرة سريعة: نفس الدفع بكفاءة أعلى وصوت أقل. والصوت مهم لأنه هو اللي بيعرّف العدو بمكان الغواصة، فالمروحة الهادية جزء من التخفي مش رفاهية."
    ],
    "en": [
      "Propeller thrust comes from diameter, rotation rate and water density: thrust = coefficient × density × rotation² × diameter⁴. Diameter is raised to the fourth power, so changing it moves thrust a long way, while rotation is squared and changes it more gently.",
      "Like rowing with an oar: a longer oar pushes more for the same effort, because more blade area is working against the water. A propeller is the same idea, the diameter is the oar length, and the rotation rate is how many strokes you take per minute.",
      "The equation: thrust = 0.25 × 1025 × (revolutions per second)² × (diameter)⁴. At 3.5 metres diameter and 120 rpm, which is 2 revolutions per second: thrust = 0.25 × 1025 × 4 × 150 = 153,800 newtons, or 153.8 kilonewtons. Double the diameter to 7 metres at the same rotation and thrust becomes sixteen times larger. The screen shows thrust, diameter and rotation.",
      "That is why submarines use a large propeller turning slowly instead of a small fast one: the same thrust with better efficiency and less noise. Noise matters because it is what tells an adversary where the boat is, which makes a quiet propeller part of hiding rather than a comfort."
    ]
  },
  eq: 'T = K_T·ρ·n²·D⁴   ·   K_T ≈ 0.25 (fixed-pitch, from open-water curves)',
  simp: ['K_T ثابت ولا يعتمد على سرعة التقدم؛ في الواقع ينخفض مع السرعة حتى يصل للصفر.',
         'K_T is constant and independent of advance speed; in reality it falls with speed until it reaches zero.'],
  take: ['القطر أهم من الدوران: مروحة أكبر وأبطأ أعلى كفاءة وأهدأ من مروحة صغيرة سريعة.',
         'Diameter beats rpm: a bigger slower propeller is more efficient and quieter than a small fast one.'],
  src: 'Carlton, J.S. (2019), Marine Propellers and Propulsion, ch.4 (open-water charts)',
  ctrl: [['D', 'قطر المروحة', 'Propeller diameter', 1, 6, 0.1, 3.5, 'm'],
         ['n', 'الدوران', 'Rotation', 30, 400, 5, 120, 'rpm']],
  calc(v) {
    const n = v.n / 60, T = 0.25 * LAB.K.rho * n * n * Math.pow(v.D, 4);
    return {
      tiles: [['الدفع', 'Thrust', T / 1000, 'kN', 1],
              ['القطر', 'Diameter', v.D, 'm', 1],
              ['الدوران', 'Rotation', v.n, 'rpm', 0]],
      plot: {
        xr: [1, 6], yr: [0, 400], xl: ['القطر', 'Diameter'], xu: 'm', yl: ['الدفع', 'Thrust'], yu: 'kN',
        curves: [{ pts: LAB.series(1, 6, 50, D => 0.25 * LAB.K.rho * n * n * Math.pow(D, 4) / 1000), color: '#38e0c8' }],
        marks: [{ x: v.D, y: T / 1000, label: ['مرحلتك', 'your prop'], val: (T / 1000).toFixed(1) + ' kN' }]
      }
    };
  }
});
