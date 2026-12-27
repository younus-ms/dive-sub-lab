/* محطة 22 — كم هيليوم أحتاج؟
   عكس معادلة END: F_He = 1 − (END+10)/(d+10) */
LAB.add({
  g: 'gas', id: 'helium-fraction',
  t: ['كم هيليوم أحتاج؟', 'How much helium?'],
  idea: ['حدّد العمق المكافئ الذي تريده ثم اشتق نسبة الهيليوم. ٦٠ متراً بهدف ٣٠ متراً تعني ٤٣٪ هيليوم.',
         'Pick the equivalent depth you want, then derive the helium. 60 m targeting 30 m means 43% helium.'],
  plain: {
    "ar": [
      "بدل ما تحسب العمق المكافئ وتسأل بعدها «كام هيليوم؟»، الطريقة العملية إنك تبدأ من اللي عايزه: «عايز أحس كأني على 30 متر». بعدين تحسب نسبة الهيليوم اللي توصلك لكده من عمقك الحقيقي. الحساب هندسي بحت ومش معقد.",
      "زي ما تظبط سخان المية: انت بتحدد الدرجة اللي عايزها، والسخان بيحدد كام مية سخنة يخلطها بباردة. هنا انت بتحدد الإحساس بالعمق، والميكس هو اللي بيحدد كام هيليوم تحط. نفس المنطق، بس الأرقام بتاعتك.",
      "المعادلة: نسبة الهيليوم = 1 − (العمق المكافئ + 10) ÷ (العمق + 10). على 60 متر بهدف 30: 1 − 40 ÷ 70 = 0.4286، يعني 43%. والشاشة بتحسب كمان الأكسجين المطلوب لو الحد 1.4 بار: 1.4 ÷ 7.05 = 19.9%، والنيتروجين الباقي 37%. الرسم بيوضح نسبة الهيليوم اللي محتاجها مع كل عمق.",
      "الرقم ده هو اللي بيحدد الخليط اللي بتطلبه قبل الغوصة، مش حاجة بتحسبها في الماء. وكمان بيوريك إن كل متر زيادة في العمق بيطلب هيليوم أكتر، يعني تكلفة أكبر وتدريب أعمق وحد أكسجين أضيق، فالقرار مش مجاني."
    ],
    "en": [
      "Instead of working out the equivalent depth and then asking how much helium it takes, the practical route starts from what you want: this dive should feel like 30 metres. Then you derive the helium that gets you there from your real depth. The sum is purely geometric and not complicated.",
      "Like setting a water heater: you choose the temperature you want and the heater decides how much hot water to mix in. Here you choose how the depth should feel and the mix decides how much helium goes in. Same logic, your numbers.",
      "The equation: helium fraction = 1 − (equivalent depth + 10) ÷ (depth + 10). At 60 metres aiming for 30: 1 − 40 ÷ 70 = 0.4286, so 43%. The screen also works out the oxygen for a 1.4 bar limit: 1.4 ÷ 7.05 = 19.9%, with nitrogen taking the remaining 37%. The curve shows the helium needed at every depth.",
      "That number decides the mix you order before the dive, not something you work out in the water. It also shows that every extra metre of depth demands more helium, which means more cost, more training and a tighter oxygen ceiling, so the decision is not free."
    ]
  },
  eq: 'F_He = 1 − (END + 10)/(d + 10)',
  simp: ['الحساب هندسي بحت؛ لا يراعي حد الأكسجين ولا كثافة الخليط ولا تكلفة الهيليوم.',
         'The sum is purely geometric; the oxygen limit, mix density and helium cost are not included.'],
  take: ['كل زيادة في العمق تطلب هيليوماً أكثر؛ الخليط القياسي ١٨/٤٥ لعمق ٦٠ متراً يعطي END نحو ٢٨ متراً.',
         'Every extra metre needs more helium; a standard 18/45 at 60 m gives an END near 28 m.'],
  src: 'IANTD Trimix standards; GUE Fundamentals of Better Diving (mix planning)',
  ctrl: [['d', 'العمق', 'Depth', 30, 120, 1, 60, 'm'], ['end', 'العمق المكافئ الهدف', 'Target END', 10, 40, 1, 30, 'm']],
  calc(v) {
    const f = 1 - (v.end + 10) / (v.d + 10);
    return {
      tiles: [['الهيليوم المطلوب', 'Helium needed', 100 * Math.max(0, f), '%', 0],
              ['الأكسجين المناسب', 'Oxygen for 1.4', 100 * 1.4 / (LAB.K.p0 + 0.1006 * v.d), '%', 1],
              ['النيتروجين', 'Nitrogen', 100 * (1 - Math.max(0, f) - 1.4 / (LAB.K.p0 + 0.1006 * v.d)), '%', 0]],
      plot: {
        xr: [30, 120], yr: [0, 0.85], xl: ['العمق', 'Depth'], xu: 'm', yl: ['نسبة الهيليوم', 'Helium fraction'],
        curves: [{ pts: LAB.series(30, 120, 45, d => Math.max(0, 1 - (v.end + 10) / (d + 10))), color: '#38e0c8' }],
        marks: [{ x: v.d, y: Math.max(0, f), label: ['هدفك', 'your target'], val: (100 * Math.max(0, f)).toFixed(0) + '%' }]
      }
    };
  }
});
