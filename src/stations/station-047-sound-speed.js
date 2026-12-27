/* محطة 47 — سرعة الصوت في الماء
   معادلة ماكنزي (1981) التجريبية */
LAB.add({
  g: 'equip', id: 'sound-speed',
  t: ['سرعة الصوت في الماء', 'Speed of sound in water'],
  idea: ['الصوت أسرع أربع مرات في الماء منه في الهواء، وتتغير سرعته بالحرارة والملوحة والعمق — وهذا يصنع طبقات الصوت.',
         'Sound is four times faster in water than in air, and its speed changes with temperature, salinity and depth — which creates sound layers.'],
  plain: {
    "ar": [
      "الصوت في الماء بيمشي أسرع بحوالي 4.4 مرة من الهوا. والسرعة مش ثابتة: بتزيد مع الحرارة والملوحة والعمق، لأن الماء بيبقى أكثف أو أقل انضغاطاً. الفروق الصغيرة دي بتعمل طبقات بتعكس الصوت وتخبيه، وبتخلي السونار يقرا مسافات غلط لو حسبها بسرعة ثابتة.",
      "زي ما الصوت بيوصل أسرع في حديد السكة من الهوا: الوسط الأكثف والأقل انضغاطاً بينقل الاهتزاز أسرع. الماء وسط بين الاتنين، وسرعته بتتغير لو الوسط نفسه اتغير في الحرارة أو الملوحة.",
      "المعادلة المستخدمة هي معادلة ماكنزي، وبتجمع تأثير الحرارة والملوحة والعمق في حد واحد. عند 15 درجة و35 PSU و500 متر: الناتج 1514.9 متر في الثانية. والنسبة لسرعة الصوت في الهوا (حوالي 343 متر في الثانية) = 4.42 مرة. الشاشة بتعرض السرعة والنسبة والرقم المرجعي، والرسم بيوضح السرعة مع العمق عند نفس الحرارة والملوحة.",
      "السرعة المتغيرة دي هي اللي بتخلي الصوت يلف في قناة عميقة ويمشي مئات الكيلومترات، وهي اللي بتخلي السونار يغلط لو حسب السرعة على إنها ثابتة. الفرق 1% في السرعة يعني 1% في المسافة اللي بتحسبها، وده بيترجم لمئات الأمتار في المدى الطويل."
    ],
    "en": [
      "Sound travels through water about 4.4 times faster than through air. The speed is not fixed: it rises with temperature, salinity and depth, because water becomes denser or less compressible. Those small differences create layers that reflect sound and hide it, and they make sonar misread distance if it assumes a constant speed.",
      "Like sound travelling faster along a steel rail than through air: a denser, less compressible medium carries vibration faster. Water sits between the two, and its speed changes when the medium itself changes in temperature or salt.",
      "The equation used is Mackenzie's, which folds temperature, salinity and depth into one figure. At 15 degrees, 35 PSU and 500 metres: the result is 1514.9 metres per second. Against the speed of sound in air, about 343 metres per second, that is 4.42 times. The screen shows the speed, the ratio and the reference value, and the curve follows speed with depth at the same temperature and salinity.",
      "That varying speed is what lets sound bend along a deep channel and travel hundreds of kilometres, and it is what makes sonar wrong when it assumes a fixed speed. A 1% error in speed is a 1% error in the distance you calculate, which becomes hundreds of metres at long range."
    ]
  },
  eq: 'c = 1448.96 + 4.591T − 5.304e−2T² + 2.374e−4T³ + 1.340(S−35) + 1.630e−2D + 1.675e−7D² − 1.025e−2T(S−35) − 7.139e−13·T·D³',
  simp: ['معادلة ماكنزي صالحة للمدى T −2…30 °م، S 25…40، D 0…6000 م؛ خارجها الخطأ يكبر.',
         'The Mackenzie equation is valid for T −2…30 °C, S 25…40, D 0…6000 m; outside that range the error grows.'],
  take: ['سرعة الصوت ليست ثابتة؛ اختلافها بالحرارة هو ما يحبس الصوت في قناة عميقة.',
         'Sound speed is not constant; its temperature dependence is what traps sound in a deep channel.'],
  src: 'Mackenzie, K.V. (1981), J. Acoust. Soc. Am. 70(3):807–812',
  ctrl: [['T', 'الحرارة', 'Temperature', 0, 30, 1, 15, '°C'], ['S', 'الملوحة', 'Salinity', 25, 40, 0.5, 35, 'PSU'],
         ['D', 'العمق', 'Depth', 0, 3000, 50, 500, 'm']],
  calc(v) {
    const c = (T, S, D) => 1448.96 + 4.591 * T - 5.304e-2 * T * T + 2.374e-4 * T * T * T
      + 1.340 * (S - 35) + 1.630e-2 * D + 1.675e-7 * D * D - 1.025e-2 * T * (S - 35) - 7.139e-13 * T * D * D * D;
    return {
      tiles: [['سرعة الصوت', 'Sound speed', c(v.T, v.S, v.D), 'm/s', 1],
              ['مقارنة بالهواء', 'Against air', c(v.T, v.S, v.D) / 343, '×', 2],
              ['في الماء 15°', 'At 15 °C, 35 PSU', c(15, 35, v.D), 'm/s', 1]],
      plot: {
        xr: [0, 3000], yr: [1450, 1560], xl: ['العمق', 'Depth'], xu: 'm', yl: ['سرعة الصوت', 'Sound speed'], yu: 'm/s',
        curves: [{ pts: LAB.series(0, 3000, 60, D => c(v.T, v.S, D)), color: '#38e0c8' }],
        marks: [{ x: v.D, y: c(v.T, v.S, v.D), label: ['هنا', 'here'], val: c(v.T, v.S, v.D).toFixed(1) + ' m/s' }]
      }
    };
  }
});
