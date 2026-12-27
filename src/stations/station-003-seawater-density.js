/* محطة 3 — ماء البحر والماء العذب
   قوة الطفو F = ρ V g ؛ الفرق بين 1025 و1000 كجم/م³ */
LAB.add({
  g: 'press', id: 'seawater-density',
  t: ['ماء البحر والماء العذب', 'Seawater vs fresh water'],
  idea: ['نفس الحجم يزيح كتلة أكبر في ماء البحر، فقوة الطفو تزيد نحو ٢.٥٪ — وهي كافية لتغيير وزنك المطلوب.',
         'The same volume displaces more mass in seawater, so buoyancy is about 2.5% higher — enough to change how much lead you need.'],
  plain: {
    "ar": [
      "قوة الطفو مش سحر. أي جسم بينزل في الماء بيزق كمية من الماء بعيد عن طريقه، والماء بيرد عليه بزقة لفوق وزنها وزن الماء اللي اتزح. ماء البحر فيه ملح، فهو أثقل من الماء العذب لنفس الحجم، فبيرد بزقة أكبر. يعني نفس جسمك بالظبط بيدعمه البحر أكتر من البحيرة.",
      "تخيل كرسي بلاستيك في حمام سباحة بماء عذب، ونفس الكرسي في البحر: الكرسي هو هو، لكن الماء اللي تحته في البحر أثقل، فالرفعة اللي بيردها أكبر. الفرق على الورق حوالي 2.5% بس، لكنه كفاية إنه يخليك تطلع لفوق من غير ما تقصد في آخر الغوصة.",
      "الحساب كده: حجم الغواص 70 لتر يعني 0.070 متر مكعب. في البحر: 1025 × 0.070 × 9.81 = 704 نيوتن. في الماء العذب: 1000 × 0.070 × 9.81 = 687 نيوتن. الفرق 17 نيوتن، وبنقسمه على 9.81 عشان نعرضه بالكيلوجرام اللي الغواصين بيتكلموا بيه: حوالي 1.8 كجم طفو زيادة.",
      "ده مش رقم صغير: غواص ظبط رصاصه في بحيرة وراح البحر من غير ما يزود، بيلاقي نفسه طالع في آخر الغوصة وهو مش قاصد. عشان كده أي تغيير في الملوحة أو في وزن البدلة بيتحسب قبل ما تنزل، مش بعد ما تطلع."
    ],
    "en": [
      "Buoyancy is not magic. Any object lowered into water pushes some water out of the way, and the water pushes back upward with a force equal to the weight of the water displaced. Seawater holds salt, so the same volume weighs more than fresh water and pushes back harder. The same diver is therefore supported more in the sea than in a lake.",
      "Picture a plastic chair in a freshwater pool and the same chair in the sea: the chair has not changed, but the water beneath it in the sea is heavier, so the upward push is larger. On paper the difference is about 2.5%, yet it is enough to lift you upward when you were not planning to go.",
      "The arithmetic: a diver of 70 litres is 0.070 cubic metres. In seawater: 1025 × 0.070 × 9.81 = 704 newtons. In fresh water: 1000 × 0.070 × 9.81 = 687 newtons. The gap is 17 newtons, divided by 9.81 to show it in the kilograms divers actually use: about 1.8 kg of extra lift.",
      "That is not a small number: a diver who set their lead in a lake and then dives the sea without adding any finds themselves rising at the end of the dive with no intention of doing so. That is why a change of salinity or suit is worked out before entry, not after the dive."
    ]
  },
  eq: 'F_b = ρ·V·g   ·   ρ = 1000 (fresh) / 1010 (brackish) / 1025 (sea) kg/m³',
  simp: ['الملوحة والحرارة ثابتتان؛ لا نحسب تأثير العمق على الكثافة هنا.',
         'Salinity and temperature are fixed; the effect of depth on density is not included here.'],
  take: ['الانتقال من بحيرة إلى البحر يضيف طفواً يعادل كيلوجراماً أو أكثر — سبّب حالات صعود غير مسيطر عليها.',
         'Moving from a lake to the sea adds buoyancy worth a kilogram or more — the cause of uncontrolled ascents.'],
  src: 'OpenStax College Physics, §11.4; NOAA Diving Manual, 4th ed., ch.2',
  ctrl: [['V', 'حجم الغواص', 'Diver volume', 50, 120, 1, 70, 'L']],
  calc(v) {
    const V = v.V / 1000;
    const sea = 1025 * V * LAB.K.g, fresh = 1000 * V * LAB.K.g;
    return {
      tiles: [['طفو في البحر', 'Buoyancy at sea', sea, 'N', 0],
              ['طفو في العذب', 'Buoyancy in fresh', fresh, 'N', 0],
              ['الفرق', 'Difference', (sea - fresh) / LAB.K.g, 'kg', 1]],
      plot: {
        xr: [50, 120], yr: [400, 1300], xl: ['الحجم', 'Volume'], xu: 'L', yl: ['قوة الطفو', 'Buoyant force'], yu: 'N', legend: true,
        curves: [
          { pts: LAB.series(50, 120, 70, x => 1025 * x / 1000 * LAB.K.g), color: '#38e0c8', name: ['بحر 1025', 'sea 1025'] },
          { pts: LAB.series(50, 120, 70, x => 1000 * x / 1000 * LAB.K.g), color: '#60a5fa', dash: [6, 4], name: ['عذب 1000', 'fresh 1000'] }
        ],
        marks: [{ x: v.V, y: sea, label: ['حجمك', 'your volume'], val: sea.toFixed(0) + ' N' }]
      }
    };
  }
});
