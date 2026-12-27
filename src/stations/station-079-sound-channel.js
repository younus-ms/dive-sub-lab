/* محطة 79 — قناة الصوت
   الحرارة تخفض السرعة والعمق يرفعها، فتنشأ طبقة دنيا */
LAB.add({
  g: 'sonar', id: 'sound-channel',
  t: ['قناة الصوت', 'The sound channel'],
  idea: ['السرعة تقل مع الحرارة حتى نحو ١٠٠٠ متر ثم تزيد بالضغط. عند الحد الأدنى ينحني الصوت ويعود، فيسافر آلاف الكيلومترات.',
         'Speed falls with temperature to about 1,000 m then rises with pressure. At that minimum sound bends back, so it travels for thousands of kilometres.'],
  plain: {
    "ar": [
      "سرعة الصوت في الماء بتقل مع الحرارة وبتزيد مع الضغط. في المحيط، الحرارة بتنزل مع العمق لحد حوالي 1000 متر، وبعد كده الضغط هو اللي بيحكم. النتيجة إن فيه عمق بتبقى فيه السرعة أقل ما يمكن، والصوت بينحني حواليه ويرجع، بدل ما يطلع للسطح.",
      "زي ما تحط كورة في وادي: الكورة بتنزل للقاع وترجع تطلع على الناحية التانية. الصوت كده في قناة السرعة الأقل: بينحني نحو الأبطأ ويرجع، ويفضل يلف حوالين القناة بدل ما يهرب منها.",
      "المحطة بتحسب السرعة بمعادلة ماكنزي عند كل عمق، بمقطع حرارة خطي من 20 درجة عند السطح بينزل 0.012 درجة كل متر. عند 1000 متر: الحرارة 8 درجات والسرعة 1498.9 متر في الثانية، والسرعة الأقل حوالي 1482.8 متر في الثانية عند عمق قريب من 1500 متر. الشاشة بتعرض التلاتة، والرسم بيرسم السرعة مع العمق.",
      "القناة دي هي اللي بتخلي الصوت يمشي آلاف الكيلومترات في المحيط، وهي اللي بتسمح للسونار يسمع سفينة من مسافة كبيرة. ونفس السبب بيخلي الغواصة تستخدم القناة عشان تسمع بدري، وتستخدم طبقة تانية عشان تختبئ."
    ],
    "en": [
      "Sound speed in water falls with temperature and rises with pressure. In the ocean the temperature drops with depth to about 1,000 metres, and below that pressure takes over. The result is a depth where speed is at its lowest, and sound bends around it and comes back instead of escaping to the surface.",
      "Like a ball in a valley: it rolls to the bottom and climbs the far side. Sound behaves that way in a low-speed channel: it bends toward the slower water and returns, staying inside the channel instead of leaving it.",
      "The station evaluates Mackenzie's equation at every depth, using a linear temperature profile starting at 20 degrees and falling 0.012 degrees per metre. At 1,000 metres: temperature 8 degrees and speed 1498.9 metres per second, with the minimum about 1482.8 metres per second near 1,500 metres. The screen shows all three, and the curve follows speed with depth.",
      "That channel is what lets sound cross thousands of kilometres of ocean, and what lets sonar hear a ship from a long way off. The same effect lets a submarine use the channel to listen early, and use another layer to stay hidden."
    ]
  },
  eq: 'c(T,S,D) Mackenzie   ·   T(z) = 20 − 0.012·z (upper layer)',
  simp: ['مقطع حرارة خطي بسيط؛ المقطع الحقيقي متعدد الطبقات ويتغير بالفصول والموقع.',
         'A simple linear temperature profile; real profiles have layers and change with season and place.'],
  take: ['الصوت لا يسير في خط مستقيم؛ القناة العميقة هي سبب سماع السفن من مسافات هائلة.',
         'Sound does not travel in straight lines; the deep channel is why ships are heard at enormous ranges.'],
  src: 'Mackenzie (1981); Urick, R.J. (1983) Principles of Underwater Sound, ch.5 (SOFAR)',
  ctrl: [['T0', 'حرارة السطح', 'Surface temperature', 5, 28, 1, 20, '°C'], ['grad', 'تدرج الحرارة', 'Temperature gradient', 0.005, 0.03, 0.001, 0.012, '°C/m'],
         ['D', 'العمق', 'Depth', 0, 5000, 50, 1000, 'm']],
  calc(v) {
    const c = (T, D) => 1448.96 + 4.591 * T - 5.304e-2 * T * T + 2.374e-4 * T * T * T + 1.630e-2 * D + 1.675e-7 * D * D;
    const Tat = D => Math.max(2, v.T0 - v.grad * D);
    let minD = 0, minC = 1e9;
    for (let D = 0; D <= 5000; D += 25) { const cc = c(Tat(D), D); if (cc < minC) { minC = cc; minD = D; } }
    return {
      tiles: [['السرعة هنا', 'Speed here', c(Tat(v.D), v.D), 'm/s', 1],
              ['أدنى سرعة', 'Minimum speed', minC, 'm/s', 1],
              ['عند عمق', 'At depth', minD, 'm', 0]],
      plot: {
        xr: [minC - 6, minC + 40], yr: [0, 5000], xl: ['سرعة الصوت', 'Sound speed'], xu: 'm/s',
        yl: ['العمق', 'Depth'], yu: 'm',
        curves: [{ pts: LAB.series(0, 5000, 100, D => [c(Tat(D), D), D]), color: '#38e0c8' }],
        marks: [{ x: minC, y: minD, color: '#f97316', label: ['قناة الصوت', 'channel axis'], val: minD + ' m' }]
      }
    };
  }
});
