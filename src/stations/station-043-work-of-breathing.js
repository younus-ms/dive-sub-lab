/* محطة 43 — جهد التنفس
   القدرة = Δp × Q ؛ تزيد بمكعب الضغط تقريباً */
LAB.add({
  g: 'equip', id: 'work-of-breathing',
  t: ['جهد التنفس مع العمق', 'Work of breathing'],
  idea: ['قدرة التنفس = الانخفاض × التدفق، وكلاهما يزيد مع العمق. عند ٤٠ متراً تبذل خمسة أضعاف ما تبذله على السطح.',
         'Breathing power is pressure drop times flow, and both rise with depth. At 40 m you spend about five times the surface effort.'],
  plain: {
    "ar": [
      "القدرة اللي بتصرفها في التنفس = الانخفاض في الضغط × التدفق. الاتنين بيزيدوا مع العمق: الكثافة تزيد فالتدفق محتاج انخفاض أكبر، والانخفاض نفسه بيكبر. عشان كده الشغل اللي بتعمله عضلات تنفسك بيكبر أسرع من العمق نفسه.",
      "زي ما تطلع سلم: كل درجة لوحدها سهلة، لكن الشغل الكلي هو وزنك × الارتفاع، والاتنين بيتضاعفوا مع بعض. هنا الضغط × التدفق، والاتنين بيكبروا في نفس الاتجاه، فالناتج بيكبر أسرع من أي واحد فيهم.",
      "على 40 متر الكثافة 5.99 كجم للمتر المكعب، يعني 4.97 ضعف السطح، والتدفق 50 لتر في الدقيقة. الانخفاض بيطلع حوالي 257 باسكال، والقدرة = 0.257 × 0.000833 = 0.214 وات، يعني 213.8 مللي وات. على السطح نفس التدفق بيدي 43 مللي وات تقريباً، فالمضاعف 4.97. الشاشة بتعرض التلاتة، والرسم بيوضح القدرة وهي بتزيد مع العمق.",
      "الشغل الزايد ده بيستهلك غاز أكتر ويولّد ثاني أكسيد كربون أكتر، وده بيرجع عليك بتعب ونهجان أسرع. فوق 40 متر، التريمكس مش رفاهية: هو اللي بيرجع مجهود التنفس لرقم معقول، وده الفرق بين غوصة طويلة وغوصة بتخلص بدري."
    ],
    "en": [
      "The power you spend breathing = pressure drop × flow. Both rise with depth: denser gas means the flow needs a bigger drop, and the drop itself grows. So the work your breathing muscles do grows faster than depth does.",
      "Like climbing stairs: each step is easy, but the total work is your weight times the height, and both add up together. Here it is pressure times flow, both growing in the same direction, so the product grows faster than either.",
      "At 40 metres the density is 5.99 kg per cubic metre, 4.97 times the surface, with a flow of 50 litres per minute. The drop works out at about 257 pascals, so power = 0.257 × 0.000833 = 0.214 watts, or 213.8 milliwatts. The same flow at the surface gives about 43 milliwatts, which is the 4.97 multiple. The screen shows all three, and the curve follows power up with depth.",
      "That extra work burns more gas and produces more carbon dioxide, which comes back to you as faster fatigue and breathlessness. Beyond 40 metres trimix is not a luxury: it is what brings breathing effort back to a sane number, and that is the difference between a long dive and one that ends early."
    ]
  },
  eq: 'P = Δp·Q   ·   Δp ∝ ρ·Q²   ·   ρ ∝ p_abs',
  simp: ['نفس معدل التدفق في كل الأعماق؛ في الحقيقة يتغير التدفق مع الجهد ونمط التنفس.',
         'The same flow rate at every depth; in reality flow changes with effort and breathing pattern.'],
  take: ['فوق ٤٠ متراً يصبح التنفس عملاً يستهلك غازاً ويولّد CO2؛ التريمكس ليس رفاهية.',
         'Below 40 m breathing becomes work that burns gas and makes CO₂; trimix is not a luxury.'],
  src: 'Anthony & Mitchell (2010), Respiratory Physiology of Diving; US Navy Diving Manual Vol.1, §3-4',
  ctrl: [['d', 'العمق', 'Depth', 0, 60, 1, 40, 'm'], ['Q', 'معدل التدفق', 'Flow rate', 20, 120, 5, 50, 'L/min']],
  calc(v) {
    const rho = d => (LAB.K.p0 + 0.1006 * d) * 1e5 * LAB.K.M_air / (LAB.K.R * LAB.K.T);
    const Q = v.Q / 1000 / 60;
    const power = d => rho(d) * Math.pow(Q / 0.9e-4, 2) / 2 * Q;   // واط
    return {
      tiles: [['القدرة', 'Power', power(v.d) * 1000, 'mW', 1],
              ['نسبة إلى السطح', 'Times surface', power(v.d) / power(0), '×', 2],
              ['كثافة الغاز', 'Gas density', rho(v.d), 'kg/m³', 2]],
      plot: {
        xr: [0, 60], yr: [0, 60], xl: ['العمق', 'Depth'], xu: 'm', yl: ['قدرة التنفس', 'Breathing power'], yu: 'mW',
        curves: [{ pts: LAB.series(0, 60, 60, d => power(d) * 1000), color: '#38e0c8' }],
        marks: [{ x: v.d, y: power(v.d) * 1000, label: ['هنا', 'here'], val: (power(v.d) * 1000).toFixed(1) + ' mW' }]
      }
    };
  }
});
