/* محطة 11 — فقاعة الـ BC عند الصعود
   كتلة الغاز ثابتة، والحجم يكبر مع نقص الضغط */
LAB.add({
  g: 'press', id: 'bc-bubble',
  t: ['فقاعة الـ BC عند الصعود', 'The BC bubble on ascent'],
  idea: ['لو صعدت بدون تفريغ الهواء، تتضاعف فقاعة الـ BC بين ٢٠ متراً و٥ أمتار، ويتضاعف الطفو معها — أسرع طريق لصعود غير مسيطر عليه.',
         'Ascend without venting and the BC bubble doubles between 20 m and 5 m, and buoyancy doubles with it — the fastest route to an uncontrolled ascent.'],
  plain: {
    "ar": [
      "الهوا اللي بيفضل جوه الـ BC وأنت طالع هو أخطر حاجة في الغوصة. كل ما تقرب من السطح، الضغط حواليك بيقل، والهوا اللي كان مضغوط بيتمدد. الحجم بيزيد بنفس نسبة انخفاض الضغط، والطفو بيزيد مع الحجم، فكل متر بتطلع فيه بيديك دفع أكبر من اللي قبله.",
      "تخيل بالون مربوط فيك وأنت بتحاول تطلعه من قاع حوض: كل ما يطلع يتضخم أكتر، ويسحبك أسرع، فتطلع أسرع، فيتضخم أكتر. الحلقة دي بتلف لوحدها لو مسيبتش الهوا يطلع منها. الـ BC هو البالون نفسه، بس انت اللي ماسك الصمام.",
      "الضغط عند 20 متر = 1.013 + 0.1006 × 20 = 3.02 بار، وعند 5 متر = 1.013 + 0.1006 × 5 = 1.52 بار. الحجم عند النهاية = 10 × (3.02 ÷ 1.52) = 19.9 لتر. الطفو اللي كسبته = 19.9 − 10 = 9.9 كجم، يعني الضعف تقريباً، والشاشة بتقول 1.99 مرة. الرسم بيوضح الحجمين على نفس المحور عشان تشوف الفرق بعينك.",
      "عشان كده «افرّغ الهوا وأنت طالع» مش نصيحة عامة: هو الفرق بين صعود هادي بخطوات صغيرة وصعود صاروخي بيخلص في المستشفى. والقاعدة العملية إنك تفرّغ شوية قبل ما تبدأ تصعد، مش بعد ما تحس إنك بتطلع."
    ],
    "en": [
      "The air left in the BC on the way up is the most dangerous thing in a dive. As you approach the surface the pressure around you falls, and air that was compressed expands. Volume grows by the same ratio the pressure falls, and lift grows with volume, so every metre of ascent gives you more push than the one before.",
      "Picture a balloon tied to you while you try to bring it up from the bottom of a pool: the higher it goes the bigger it gets, the harder it pulls, so you rise faster and it grows faster still. That loop feeds itself unless you let the air out. The BC is that balloon, with you holding the valve.",
      "Pressure at 20 metres = 1.013 + 0.1006 × 20 = 3.02 bar, and at 5 metres = 1.013 + 0.1006 × 5 = 1.52 bar. Volume at the end = 10 × (3.02 ÷ 1.52) = 19.9 litres. Lift gained = 19.9 − 10 = 9.9 kg, almost double, and the screen reports 1.99 times. The drawing puts both volumes on the same axis so the difference is visible at a glance.",
      "That is why venting on ascent is not general advice: it is the difference between a controlled climb in small steps and a rocket ride that ends in a hospital. The working habit is to vent a little before you start up, not after you feel yourself going."
    ]
  },
  eq: 'V₂ = V₁·p₁/p₂   ·   B = ρ·V₂',
  simp: ['الهواء يتبع بويل تماماً، ووزن الغاز مهمَل؛ لا نحسب تمدد النسيج ولا مقاومة الماء.',
         'The air follows Boyle exactly and gas weight is ignored; fabric stretch and water drag are not modelled.'],
  take: ['كل صعود يضاعف الطفو إذا لم تُفرّغ؛ الفرّغ في خطوات صغيرة أثناء الصعود.',
         'Every ascent doubles the buoyancy if you do not vent; vent in small steps on the way up.'],
  src: 'PADI Open Water Diver Manual (buoyancy); US Navy Diving Manual Vol.1, §2-2',
  ctrl: [['V', 'حجم الهواء في الـ BC', 'Air in the BC', 4, 20, 0.5, 10, 'L'],
         ['d1', 'عمق البداية', 'Start depth', 10, 40, 1, 20, 'm'],
         ['d2', 'عمق النهاية', 'End depth', 0, 30, 1, 5, 'm']],
  calc(v) {
    const p1 = LAB.K.p0 + LAB.K.rho * LAB.K.g * v.d1 / 1e5;
    const p2 = LAB.K.p0 + LAB.K.rho * LAB.K.g * v.d2 / 1e5;
    const V2 = v.V * p1 / p2;
    return {
      tiles: [['الحجم عند النهاية', 'Volume at end', V2, 'L', 1],
              ['الطفو المكتسب', 'Buoyancy gained', V2 - v.V, 'kg', 1],
              ['نسبة التضاعف', 'Growth', V2 / v.V, '×', 2]],
      plot: {
        xr: [0, 40], yr: [0, 45], xl: ['العمق', 'Depth'], xu: 'm', yl: ['حجم الغاز', 'Gas volume'], yu: 'L',
        curves: [{ pts: LAB.series(0, 40, 80, d => v.V * p1 / (LAB.K.p0 + LAB.K.rho * LAB.K.g * d / 1e5)), color: '#38e0c8' }],
        marks: [{ x: v.d1, y: v.V, label: ['البداية', 'start'], val: v.V + ' L' },
                { x: v.d2, y: V2, color: '#f97316', label: ['النهاية', 'end'], val: V2.toFixed(1) + ' L' }]
      }
    };
  }
});
