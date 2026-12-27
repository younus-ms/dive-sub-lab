/* محطة 80 — انكسار الصوت
   سنيل: cosθ/c ثابت في الماء المطبق */
LAB.add({
  g: 'sonar', id: 'refraction',
  t: ['انكسار الصوت', 'Sound refraction'],
  idea: ['الصوت ينحني نحو الماء الأبطأ. في طبقة حرارية تنحني الأشعة لأسفل أو لأعلى حسب التدرج، فتتكوّن مناطق ظل.',
         'Sound bends toward slower water. Across a thermocline rays curve up or down with the gradient, creating shadow zones.'],
  plain: {
    "ar": [
      "الصوت بينحني نحو الوسط الأبطأ، عشان كده في الماء الصوت مش بيمشي في خط مستقيم. لو الطبقة اللي تحت أبرد وأبطأ، الصوت بينحني لتحت؛ ولو أدفأ، بينحني لفوق. النتيجة مناطق الصوت مش واصلها، اسمها مناطق الظل.",
      "زي ما تحط ملعقة في كوباية شاي: الملعقة بتبان مكسورة عند السطح، لأن الضوء انحنى عند الحد بين الوسطين. الصوت بيعمل نفس الشيء، بس مع تغيّر تدريجي في السرعة مع العمق بدل سطح حاد واحد.",
      "المعادلة: جيب تمام الزاوية ÷ سرعة الصوت = ثابت. بزاوية إطلاق 30 درجة عند السطح وسرعة 1500: الثابت = 0.866 ÷ 1500 = 0.000577. على 500 متر، السرعة = 1500 − 0.15 × 500 = 1425 متر في الثانية، فجيب تمام الزاوية = 1425 × 0.000577 = 0.823، والزاوية = 34.6 درجة، يعني الشعاع اتقوس 4.6 درجة. الشاشة بتعرض التلاتة.",
      "مناطق الظل هي اللي بتخلي الغواصة تقدر تختبئ: مش محتاجة حاجة تحجب الصوت، محتاجة طبقة تخلي الصوت ينحني بعيد عنها. والغواص اللي بيفهم الهندسة دي بيختار عمقه بناءً عليها، مش بشكل عشوائي، وده الفرق بين غواصة بتسمع وغواصة بتتكلم."
    ],
    "en": [
      "Sound bends toward slower water, which is why it does not travel in straight lines under the sea. If the layer below is colder and slower, sound bends downward; if it is warmer, it bends upward. The result is water that sound never reaches, called shadow zones.",
      "Like a spoon in a glass of tea: it looks broken at the surface because light bent at the boundary between two media. Sound does the same, except the change in speed is gradual with depth rather than one sharp surface.",
      "The equation: cosine of the angle ÷ sound speed = constant. Launched at 30 degrees at the surface with a speed of 1500: the constant is 0.866 ÷ 1500 = 0.000577. At 500 metres the speed is 1500 − 0.15 × 500 = 1425 metres per second, so the cosine of the angle = 1425 × 0.000577 = 0.823 and the angle is 34.6 degrees, a bend of 4.6 degrees. The screen shows all three.",
      "Shadow zones are what let a submarine hide: it does not need anything to block sound, it needs a layer that bends sound away from it. A boat that understands this geometry chooses its depth from it rather than by habit, and that is the difference between a submarine listening and a submarine being heard."
    ]
  },
  eq: 'cos θ / c = constant   ·   θ(z) = acos(c(z)·cos θ₀/c₀)',
  simp: ['طبقات أفقية فقط، ولا انعكاس من السطح أو القاع؛ ولا نحسب فقد الطاقة عند الانحناء.',
         'Horizontal layers only, with no surface or bottom reflection; energy loss on bending is not modelled.'],
  take: ['مناطق الظل ليست صمماً بل هندسة؛ الغواصة تعرف كيف تختبئ فيها.',
         'Shadow zones are geometry, not silence; submarines use them to hide.'],
  src: 'Urick (1983), ch.5; Jensen et al. (2011) Computational Ocean Acoustics, ch.1',
  ctrl: [['th', 'زاوية الإطلاق', 'Launch angle', 0, 60, 1, 30, '°'], ['grad', 'تدرج السرعة', 'Speed gradient', -0.5, 0.5, 0.02, -0.15, 'm/s per m'],
         ['D', 'العمق', 'Depth', 0, 3000, 50, 500, 'm']],
  calc(v) {
    const c0 = 1500, c = D => Math.max(1400, c0 + v.grad * D);
    const th0 = v.th * Math.PI / 180;
    const cosT = D => Math.min(1, c(D) * Math.cos(th0) / c0);
    const th = D => Math.acos(cosT(D)) * 180 / Math.PI;
    return {
      tiles: [['الزاوية هنا', 'Angle here', th(v.D), '°', 1],
              ['السرعة', 'Speed', c(v.D), 'm/s', 1],
              ['التغير', 'Change', th(v.D) - v.th, '°', 1]],
      plot: {
        xr: [0, 3000], yr: [0, 90], xl: ['العمق', 'Depth'], xu: 'm', yl: ['زاوية الشعاع', 'Ray angle'], yu: '°',
        curves: [{ pts: LAB.series(0, 3000, 60, D => th(D)), color: '#38e0c8' }],
        marks: [{ x: v.D, y: th(v.D), label: ['هنا', 'here'], val: th(v.D).toFixed(1) + '°' }]
      }
    };
  }
});
