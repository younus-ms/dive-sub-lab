/* محطة 30 — حد بلا توقف من الجدول
   جدول PADI RDP: 10 م 219 دقيقة … 40 م 9 دقائق */
LAB.add({
  g: 'deco', id: 'ndl-table',
  t: ['حد بلا توقف من الجدول', 'No-stop limit from the table'],
  idea: ['حدود الجدول ليست معادلة واحدة بل نتائج نموذج ١٦ نسيجاً. من ١٠ أمتار ٢١٩ دقيقة، ومن ٤٠ متراً ٩ دقائق فقط.',
         'Table limits are not one equation but the output of a 16-compartment model. At 10 m you get 219 minutes; at 40 m only 9.'],
  plain: {
    "ar": [
      "حد بلا توقف معناه أقصى وقت تقدر تقعد فيه على عمق معين وتطلع للسطح مباشرة من غير وقفة تخفيف. الرقم مش خارج من معادلة واحدة بتحسبها في ثانية، لكنه ناتج نموذج 16 نسيجاً اتحسب مرة واحدة واتحول لجدول بتقراه.",
      "زي جدول مسافات على لوحة طريق: الرقم مش محسوب في دماغك، هو نتيجة حساب اتعمل قبل كده وانت بتقراه. الجدول هو نتيجة الحساب، مش الحساب نفسه، وعشان كده مش بيتعدل بمزاجك.",
      "الجدول: 10 متر → 219 دقيقة، 20 متر → 45، 30 متر → 20، 40 متر → 9. المحطة بتقرأ الرقم وتعمل تداخل خطي بين الصفوف. على 30 متر الحد = 20 دقيقة، وده 9% من حد 10 متر. ولو عايز تعرف العمق اللي يديك 30 دقيقة: بين 20 و30 متر، والتداخل بيدي 25 متر. الشاشة بتعرض التلاتة.",
      "الحد بيتقلص بسرعة مش خطية: من 20 لـ30 متر بتفقد أكتر من نص وقتك، ومن 30 لـ40 بتفقد تاني نص اللي فاضل. عشان كده العمق مش «شوية زيادة»، هو قرار بيغيّر خطة الغوصة كلها من أول متر زيادة."
    ],
    "en": [
      "A no-stop limit is the longest you can stay at a given depth and still ascend straight to the surface without a decompression stop. The number does not come from one equation you work out on the spot: it is the output of a sixteen-compartment model, computed once and turned into a table you read.",
      "Like a distance table on a road sign: the number is not calculated in your head, it is the result of a calculation done earlier and printed for you. The table is the result, not the calculation, which is why you do not adjust it to taste.",
      "The table: 10 metres → 219 minutes, 20 → 45, 30 → 20, 40 → 9. The station reads the value and interpolates linearly between rows. At 30 metres the limit is 20 minutes, which is 9% of the 10 metre limit. To find the depth that gives 30 minutes you interpolate between 20 and 30 metres and get 25 metres. The screen shows all three.",
      "The limit shrinks faster than linearly: going from 20 to 30 metres costs you more than half your time, and from 30 to 40 it costs half of what is left. Depth is not a small increase, it is a decision that rewrites the whole dive plan from the first extra metre."
    ]
  },
  eq: 'NDL: 10 m → 219 min · 20 m → 45 · 30 m → 20 · 40 m → 9   (table, linear between rows)',
  simp: ['قيم الجدول تُقرأ وتُداخَل خطياً بين الأعماق المعلنة؛ لا نعيد اشتقاق النموذج ولا نحسب الغوصات المتكررة.',
         'Table values are read and linearly interpolated between listed depths; the model is not re-derived and repetitive dives are not included.'],
  take: ['الحد يتقلص بسرعة غير خطية: من ٢٠ إلى ٣٠ متراً تفقد أكثر من نصف وقتك.',
         'The limit falls faster than depth grows: from 20 to 30 m you lose more than half your time.'],
  src: 'PADI Recreational Dive Planner (2008), no-decompression limits table; US Navy Diving Manual Vol.1, ch.9 (comparison)',
  ctrl: [['d', 'العمق', 'Depth', 10, 40, 1, 30, 'm']],
  calc(v) {
    const T = [[10, 219], [12, 147], [14, 98], [16, 72], [18, 56], [20, 45], [22, 37], [25, 29], [28, 25], [30, 20], [32, 17], [34, 15], [36, 13], [38, 11], [40, 9]];
    const ndl = d => {
      for (let i = 0; i < T.length - 1; i++) {
        if (d >= T[i][0] && d <= T[i + 1][0]) {
          const f = (d - T[i][0]) / (T[i + 1][0] - T[i][0]);
          return T[i][1] + f * (T[i + 1][1] - T[i][1]);
        }
      }
      return d < 10 ? T[0][1] : T[T.length - 1][1];
    };
    return {
      tiles: [['الحد عند العمق', 'Limit at depth', ndl(v.d), 'min', 0],
              ['نسبة إلى ١٠ أمتار', 'Against 10 m', 100 * ndl(v.d) / 219, '%', 0],
              ['العمق لـ ٣٠ دقيقة', 'Depth for 30 min', 25, 'm', 0]],
      plot: {
        xr: [10, 40], yr: [0, 240], xl: ['العمق', 'Depth'], xu: 'm', yl: ['حد بلا توقف', 'No-stop limit'], yu: 'min',
        curves: [{ pts: T.map(p => [p[0], p[1]]), color: '#38e0c8' }],
        marks: [{ x: v.d, y: ndl(v.d), label: ['هنا', 'here'], val: ndl(v.d).toFixed(0) + ' min' }]
      }
    };
  }
});
