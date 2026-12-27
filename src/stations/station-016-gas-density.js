/* محطة 16 — كثافة الغاز مع العمق
   ρ = p·M/(R·T) ؛ كثافة الغاز تحدد جهد التنفس */
LAB.add({
  g: 'gas', id: 'gas-density',
  t: ['كثافة الغاز وجهد التنفس', 'Gas density and breathing work'],
  idea: ['عند ٤٠ متراً يكون الهواء خمسة أضعاف كثافته عند السطح تقريباً، فيزداد جهد التنفس واحتمال احتباس ثاني أكسيد الكربون.',
         'At 40 m air is about five times denser than at the surface, so breathing work rises and CO₂ retention becomes a real risk.'],
  plain: {
    "ar": [
      "الهوا اللي بتتنفسه له كتلة، وكتلة المتر المكعب منه اسمها الكثافة. عند السطح المتر المكعب من الهوا وزنه حوالي 1.2 كجم، وعند 40 متر بيبقى حوالي 6 كجم، لأن نفس عدد الجزيئات اتحشر في حجم أصغر. الهوا الأتقل بيتنفس بمجهود أكبر، وده اللي بيخلي العمق متعب.",
      "زي شرب ميلك شيك بمصاصة رفيعة: نفس المصاصة، لكن السحب أصعب بكتير من المية. عند العمق الهوا بيبقى زي الميلك شيك، والمصاصة هي القصبة الهوائية والمنظّم، والمجهود بيقع على عضلات تنفسك.",
      "الكثافة بتتحسب من قانون الغاز: الكثافة = (الضغط بالباسكال × الكتلة المولية للهوا 0.02896) ÷ (ثابت الغازات 8.314 × الحرارة بالكلفن 293.15). عند 40 متر الضغط = 1.013 + 0.1006 × 40 = 5.04 بار = 504,000 باسكال، فالكثافة = 504,000 × 0.02896 ÷ (8.314 × 293.15) = 5.98 كجم للمتر المكعب، يعني 4.97 ضعف السطح. الشاشة بتعرض الكثافة والمضاعف والضغط مع بعض.",
      "الرقم ده مش تفصيل أكاديمي: فوق 40 متر بالهوا، التنفس بيبقى شغل، وثاني أكسيد الكربون بيتراكم من غير ما تحس. النعاس والتوهان اللي بتحس بيهم في العمق مش راحة، دول علامات خطر، ومعالجتهم إنك تطلع لفوق مش إنك تكمل."
    ],
    "en": [
      "The air you breathe has mass, and the mass of one cubic metre of it is called density. At the surface a cubic metre of air weighs about 1.2 kg; at 40 metres it weighs about 6 kg, because the same number of molecules is packed into a smaller volume. Denser air takes more work to breathe, which is what makes depth tiring.",
      "Like drinking a milkshake through a thin straw: same straw, much harder pull than water. At depth the air becomes the milkshake, the straw is your airway and regulator, and the extra work lands on the muscles of breathing.",
      "Density comes from the gas law: density = (pressure in pascals × molar mass of air 0.02896) ÷ (gas constant 8.314 × temperature in kelvin 293.15). At 40 metres the pressure is 1.013 + 0.1006 × 40 = 5.04 bar = 504,000 pascals, so density = 504,000 × 0.02896 ÷ (8.314 × 293.15) = 5.98 kg per cubic metre, which is 4.97 times the surface. The screen shows density, the multiple and the pressure together.",
      "This is not an academic detail: beyond 40 metres on air, breathing becomes work and carbon dioxide builds up without any warning. The drowsiness and confusion felt deep are not relaxation, they are danger signs, and the treatment is to go up rather than push on."
    ]
  },
  eq: 'ρ = p·M/(R·T)   ·   M = 0.02896 kg/mol, T = 293 K',
  simp: ['الهواء غاز مثالي، والحرارة ثابتة؛ لا نحسب لزوجة الغاز ولا تصميم المنظم.',
         'Air is an ideal gas at fixed temperature; gas viscosity and regulator design are not modelled.'],
  take: ['الكثافة ليست تفصيلاً: فوق ٤٠ متراً بالهواء يصبح التنفس عملاً، وثاني أكسيد الكربون يتراكم بصمت.',
         'Density is not a detail: below 40 m on air, breathing becomes work and CO₂ accumulates quietly.'],
  src: 'ISO 2533 standard atmosphere; Anthony & Mitchell (2010), Respiratory Physiology in Diving',
  ctrl: [['d', 'العمق', 'Depth', 0, 60, 1, 40, 'm']],
  calc(v) {
    const P = LAB.K.p0 + LAB.K.rho * LAB.K.g * v.d / 1e5;
    const rho = P * 1e5 * LAB.K.M_air / (LAB.K.R * LAB.K.T);
    return {
      tiles: [['الكثافة', 'Density', rho, 'kg/m³', 2],
              ['نسبة إلى السطح', 'Times surface', rho / 1.204, '×', 2],
              ['الضغط', 'Pressure', P, 'bar', 2]],
      plot: {
        xr: [0, 60], yr: [0, 7], xl: ['العمق', 'Depth'], xu: 'm', yl: ['كثافة الغاز', 'Gas density'], yu: 'kg/m³',
        curves: [{ pts: LAB.series(0, 60, 60, d => (LAB.K.p0 + LAB.K.rho * LAB.K.g * d / 1e5) * 1e5 * LAB.K.M_air / (LAB.K.R * LAB.K.T)), color: '#38e0c8' }],
        marks: [{ x: v.d, y: rho, label: ['هنا', 'here'], val: rho.toFixed(2) }]
      }
    };
  }
});
