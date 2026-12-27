/* محطة 6 — انضغاط البدلة والطفو
   جزء من حجم النيوبرين غاز مضغوط يتبع بويل */
LAB.add({
  g: 'press', id: 'wetsuit-compression',
  t: ['انضغاط البدلة والطفو', 'Wetsuit compression'],
  idea: ['النيوبرين إسفنج به فقاعات غاز. عند النزول تنضغط الفقاعات، فيقل الحجم ويقل الطفو — وهذا سبب الإحساس بالثقل عند القاع.',
         'Neoprene is foam full of gas bubbles. Descending squeezes them, so volume and buoyancy fall — the reason you feel heavy at the bottom.'],
  plain: {
    "ar": [
      "بدلة النيوبرين مش قطعة قماش عادية: هي إسفنج صناعي جواه ملايين فقاعات هوائية صغيرة، والفقاعات دي هي اللي بتخليها تطفو. مع النزول، الماء بيضغط الفقاعات فتصغر، فالحجم الكلي يقل والطفو يقل. عشان كده الغواص بيحس إنه بقى تقيل وهو في القاع بعد ما كان مرتاح على السطح.",
      "زي إسفنجة المطبخ مليانة صابون: على السطح منفوخة وخفيفة، ولما تعصرها تحت الماء بتصغر وتبقى تقيلة في إيدك. البدلة بتتعصر بضغط الماء مش بإيدك، لكن النتيجة هي هي: نفس المادة، حجم أقل، طفو أقل.",
      "المحطة بتفترض إن 55% من طفو البدلة جاي من الغاز، و45% من المادة الصلبة اللي مش بتتغير. الطفو عند أي عمق = 4.05 كجم للصلب + 4.95 × (1.013 ÷ الضغط عند العمق). عند 25 متر الضغط = 1.013 + 0.1006 × 25 = 3.53 بار، فالجزء الغازي = 4.95 × 0.287 = 1.42 كجم، والطفو الكلي 5.47 كجم. الفقد = 9 − 5.47 = 3.53 كجم، يعني 39% من الطفو اللي بدأت بيه.",
      "ده اللي بيخلي الغواص يملأ الـ BC شوية وهو نازل ويفضيه وهو طالع. من غير الحساب ده، الغواص بيوصل القاع وهو مش قادر يوقف نفسه، أو بيطلع للسطح بسرعة من غير ما يقصد، وده أخطر حاجة في الغوصة."
    ],
    "en": [
      "A neoprene suit is not plain fabric: it is synthetic foam holding millions of tiny gas bubbles, and those bubbles are what make it float. Descending compresses the bubbles, so the total volume shrinks and the lift falls. That is why a diver who felt comfortable at the surface feels heavy once on the bottom.",
      "Like a kitchen sponge full of soap: puffed and light on the counter, squeezed and heavy in your hand under water. The suit is squeezed by water pressure rather than your hand, but the result is the same: same material, less volume, less lift.",
      "The station assumes 55% of the suit lift comes from gas and 45% from solid material that does not change. Lift at any depth = 4.05 kg of solid + 4.95 × (1.013 ÷ pressure at depth). At 25 metres the pressure is 1.013 + 0.1006 × 25 = 3.53 bar, so the gas part is 4.95 × 0.287 = 1.42 kg and total lift is 5.47 kg. The loss is 9 − 5.47 = 3.53 kg, which is 39% of the lift you started with.",
      "This is why a diver adds a little gas to the BC on the way down and vents it on the way up. Without that correction a diver arrives at the bottom unable to stop, or rises to the surface without meaning to, which is the most dangerous moment of a dive."
    ]
  },
  eq: 'V(d) = V_solid + V_gas·p₀/p(d)   ·   B(d) = (V_solid + V_gas·p₀/p(d))·ρ',
  simp: ['الجزء الصلب ثابت الحجم، والغاز يتبع بويل تماماً؛ لا نحسب امتصاص الماء للبدلة ولا انكماش النيوبرين مع العمر.',
         'The solid part keeps its volume and the gas follows Boyle exactly; water uptake by the suit and ageing are not included.'],
  take: ['البدلة ٥ مم تفقد نحو ٢–٣ كجم طفو بين السطح و٣٠ متراً؛ عوّضها بالـ BC لا بالرصاص.',
         'A 5 mm suit loses about 2–3 kg of buoyancy between the surface and 30 m; replace it with the BC, not with lead.'],
  src: 'PADI Open Water Diver Manual (buoyancy control); NOAA Diving Manual, ch.5',
  ctrl: [['d', 'العمق', 'Depth', 0, 50, 1, 25, 'm'], ['V', 'طفو البدلة', 'Suit buoyancy', 4, 16, 0.5, 9, 'kg']],
  calc(v) {
    const gasFrac = 0.55;                       // نسبة الطفو القادمة من الغاز داخل النيوبرين
    const Vg = v.V * gasFrac, Vs = v.V * (1 - gasFrac);
    const B = d => Vs + Vg * LAB.K.p0 / (LAB.K.p0 + LAB.K.rho * LAB.K.g * d / 1e5);
    const b = B(v.d);
    return {
      tiles: [['الطفو عند العمق', 'Buoyancy at depth', b, 'kg', 2],
              ['الفقد', 'Lost', v.V - b, 'kg', 2],
              ['نسبة الفقد', 'Lost share', 100 * (1 - b / v.V), '%', 0]],
      plot: {
        xr: [0, 50], yr: [0, 17], xl: ['العمق', 'Depth'], xu: 'm', yl: ['طفو البدلة', 'Suit buoyancy'], yu: 'kg',
        curves: [{ pts: LAB.series(0, 50, 100, B), color: '#38e0c8' }],
        marks: [{ x: v.d, y: b, label: ['عند هذا العمق', 'at this depth'], val: b.toFixed(1) + ' kg' }]
      }
    };
  }
});
