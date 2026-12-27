/* محطة 65 — نفخ الصابورة في العمق
   الهواء المطلوب عند السطح = حجم الخزان × الضغط المطلق */
LAB.add({
  g: 'sub', id: 'blow-at-depth',
  t: ['نفخ الصابورة في العمق', 'Blowing ballast deep'],
  idea: ['لتفريغ ٨٠٠ متر مكعب عند ٢٠٠ متر تحتاج ١٦ ألف متر مكعب من الهواء السطحي — لهذا لا تُنفخ الخزانات عميقاً بالهواء العادي.',
         'To empty 800 m³ at 200 m you need 16,000 m³ of surface air — which is why tanks are not blown deep with ordinary air.'],
  plain: {
    "ar": [
      "عشان تفرغ خزان في العمق، لازم تملاه هوا، وكمية الهوا اللي محتاجها بتزيد مع الضغط. عند 200 متر الضغط حوالي 21 بار، فكل متر مكعب في الخزان محتاج 21 متر مكعب من هوا السطح. عشان كده الخزانات مش بتتنفخ بالهوا العادي في العمق.",
      "زي ما تنفخ بالونة في قاع حوض: البالونة محتاجة هوا أكتر بكتير عشان تبقى بنفس الحجم اللي على السطح، ولو نفخت نفس الكمية، تطلع صغيرة. الخزان بالونة كبيرة، والفرق إن الهوا جاي من ضواغط مش من نفسك.",
      "المعادلة: حجم الهوا عند السطح = حجم الخزان × (الضغط المطلق ÷ ضغط السطح). بخزان 800 متر مكعب على 200 متر: الضغط = 1.013 + 0.1006 × 200 = 21.1 بار، والهوا المطلوب = 800 × (21.1 ÷ 1.013) = 16,686 متر مكعب، يعني 20.86 ضعف حجم الخزان. الشاشة بتعرض التلاتة.",
      "الرقم ده هو سبب إن الغواصة بتصعد بمحركها وزعانفها في الحالة العادية، والنفخ بيبقى للطوارئ ولما تكون قريب من السطح. الغواصة اللي بتعتمد على نفخ الخزانات في العمق بتستهلك هوا أكتر مما عندها، وده قرار طوارئ مش إجراء عادي."
    ],
    "en": [
      "To empty a tank at depth you have to fill it with air, and the air you need grows with pressure. At 200 metres the pressure is about 21 bar, so every cubic metre in the tank needs 21 cubic metres of surface air. That is why tanks are not blown with ordinary air at depth.",
      "Like blowing up a balloon at the bottom of a pool: it needs far more air to reach the size it had at the surface, and the same puff leaves it small. The tank is a very large balloon, except the air comes from compressors rather than your lungs.",
      "The equation: surface air volume = tank volume × (absolute pressure ÷ surface pressure). With an 800 cubic metre tank at 200 metres: pressure = 1.013 + 0.1006 × 200 = 21.1 bar, and air needed = 800 × (21.1 ÷ 1.013) = 16,686 cubic metres, which is 20.86 times the tank. The screen shows all three.",
      "That number is why a submarine normally rises on its engines and planes, with blowing reserved for emergencies and for shallow depths. A boat relying on blowing ballast deep uses more air than it carries, and that is an emergency decision rather than routine procedure."
    ]
  },
  eq: 'V_surface = V_tank·p_abs/p₀',
  simp: ['الخزان يُفرّغ تماماً والهواء لا يذوب في الماء؛ لا نحسب فقد الهواء أثناء الصعود ولا صمامات التصريف.',
         'The tank empties completely and air does not dissolve; air lost during the rise and vent valves are not modelled.'],
  take: ['الغواصة تصعد بمحركها وزعانفها لا بنفخ الخزانات في العمق؛ النفخ للطوارئ والسطح.',
         'A submarine rises on power and planes, not by blowing tanks deep; blowing is for emergencies and the surface.'],
  src: 'Burcher & Rydill (1995); US Navy submarine damage-control practice (blowing ballast)',
  ctrl: [['V', 'حجم الخزان', 'Tank volume', 100, 1500, 50, 800, 'm³'], ['d', 'العمق', 'Depth', 0, 300, 5, 200, 'm']],
  calc(v) {
    const P = LAB.K.p0 + 0.1006 * v.d, Vs = v.V * P / LAB.K.p0;
    return {
      tiles: [['هواء سطحي مطلوب', 'Surface air needed', Vs, 'm³', 0],
              ['الضغط', 'Pressure', P, 'bar', 1],
              ['نسبة التضخم', 'Expansion', Vs / v.V, '×', 2]],
      plot: {
        xr: [0, 300], yr: [0, 35000], xl: ['العمق', 'Depth'], xu: 'm', yl: ['الهواء المطلوب', 'Air needed'], yu: 'm³',
        curves: [{ pts: LAB.series(0, 300, 60, d => v.V * (LAB.K.p0 + 0.1006 * d) / LAB.K.p0), color: '#38e0c8' }],
        marks: [{ x: v.d, y: Vs, label: ['هنا', 'here'], val: Vs.toFixed(0) + ' m³' }]
      }
    };
  }
});
