/* محطة 60 — شكل الغطسة الحرة
   النزول والصعود بسرعات مختلفة، والزمن الكلي مجموع المراحل */
LAB.add({
  g: 'free', id: 'freedive-profile',
  t: ['شكل الغطسة الحرة', 'The freedive profile'],
  idea: ['نزول ٤٠ متراً بسرعة ١ م/ث وصعود بسرعة ٠.٨ م/ث يعني ٩٠ ثانية تحت الماء قبل وقت القاع.',
         'Descending 40 m at 1 m/s and ascending at 0.8 m/s means 90 seconds underwater before any bottom time.'],
  plain: {
    "ar": [
      "زمن الغطسة الحرة = زمن النزول + زمن القاع + زمن الصعود. النزول والصعود بيتحسبوا من العمق ÷ السرعة. معظم الزمن بيروح في الحركة، مش في القاع، وده اللي الناس مش بتحسبه وهي بتخطط. والقاع هو الجزء اللي الناس بتفتكره الأهم، وهو في الحقيقة أقصر جزء في الغطسة.",
      "زي رحلة بالعربية: الوقت الأكبر بيروح في الطريق مش في الزيارة. لو الطريق ساعة والزيارة 10 دقايق، فانت مسافر أكتر مما انت زائر. الغطسة الحرة كده بالظبط، والقاع هو الزيارة.",
      "بسرعة نزول 1 متر في الثانية وصعود 0.8: على 40 متر، النزول = 40 ثانية، والصعود = 50 ثانية، والقاع 10 ثواني، فالمجموع 100 ثانية. الشاشة بتعرض التلاتة، والرسم بيوضح الزمن الكلي مع العمق. ولو غيّرت سرعة الصعود لـ0.5، الصعود لوحده يبقى 80 ثانية، والمجموع 130.",
      "معظم زمن الغطسة بيذهب في الحركة، عشان كده الغواص الحر بيهتم بسرعة صعوده أكثر من اهتمامه بالقاع: زيادة بسيطة في سرعة الصعود بتديك ثواني، والثواني دي هي الفرق بين غطسة آمنة وغطسة بتقرب من الحد."
    ],
    "en": [
      "Freedive time = descent time + bottom time + ascent time. Descent and ascent are depth divided by speed. Most of the time goes into travelling rather than into the bottom, and that is what people leave out when they plan.",
      "Like a trip by car: most of the time goes on the road, not on the visit. An hour of driving and a ten minute visit means you are mostly a traveller rather than a guest. A freedive works exactly that way, and the bottom is the visit.",
      "At 1 metre per second down and 0.8 up: at 40 metres, descent = 40 seconds, ascent = 50 seconds, bottom 10 seconds, so the total is 100 seconds. The screen shows all three, and the plot follows total time with depth. Slow the ascent to 0.5 metres per second and the ascent alone becomes 80 seconds, with a total of 130.",
      "Most of a dive goes into travelling, which is why a freediver cares about ascent speed more than about bottom time: a small gain in ascent speed returns seconds, and those seconds are the difference between a safe dive and one that runs close to the limit."
    ]
  },
  eq: 't = d/v_down + t_bottom + d/v_up',
  simp: ['سرعات ثابتة بلا تسارع ولا طفو متغير؛ الواقع أسرع في النزول بسبب الوزن وأبطأ في الصعود.',
         'Constant speeds with no acceleration or changing buoyancy; in reality the descent is faster from weight and the ascent slower.'],
  take: ['معظم زمن الغطسة يذهب في الحركة لا في القاع؛ لهذا يهتم الغواص الحر بسرعة صعوده.',
         'Most of a freedive is travel, not bottom time; that is why ascent speed matters so much.'],
  src: 'AIDA International education standards; Lindholm & Lundgren (2009)',
  ctrl: [['d', 'العمق', 'Depth', 5, 120, 1, 40, 'm'], ['vd', 'سرعة النزول', 'Descent speed', 0.4, 2, 0.1, 1.0, 'm/s'],
         ['vu', 'سرعة الصعود', 'Ascent speed', 0.3, 1.6, 0.1, 0.8, 'm/s'], ['tb', 'زمن القاع', 'Bottom time', 0, 60, 5, 10, 's']],
  calc(v) {
    const td = v.d / v.vd, tu = v.d / v.vu, tot = td + v.tb + tu;
    return {
      tiles: [['الزمن الكلي', 'Total time', tot, 's', 0],
              ['النزول', 'Descent', td, 's', 1],
              ['الصعود', 'Ascent', tu, 's', 1]],
      plot: {
        xr: [0, 120], yr: [0, 120], xl: ['العمق', 'Depth'], xu: 'm', yl: ['الزمن', 'Time'], yu: 's',
        curves: [{ pts: LAB.series(0, 120, 60, d => d / v.vd + v.tb + d / v.vu), color: '#38e0c8' }],
        marks: [{ x: v.d, y: tot, label: ['غطستك', 'your dive'], val: tot.toFixed(0) + ' s' }]
      }
    };
  }
});
