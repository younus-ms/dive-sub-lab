/* محطة 5 — الوزن المطلوب للاتزان
   وزن الرصاص = مجموع الطفو الزائد في الماء */
LAB.add({
  g: 'press', id: 'neutral-weighting',
  t: ['الوزن المطلوب للاتزان', 'Lead needed for neutral'],
  idea: ['كل لتر طفو زائد يحتاج كيلوجراماً من الرصاص. احسب ما يتبقى بعد وزنك وبدلتك وأسطوانتك.',
         'Every extra litre of buoyancy needs about a kilogram of lead. Work out what is left after your body, suit and tank.'],
  plain: {
    "ar": [
      "الطفو الزايد مش مشكلة نظرية: لو عندك 4 كجم طفو زيادة، هتفضل تصعد لفوق طول الغوصة وأنت بتحاول تنزل. الرصاص اللي على الحزام بيقاوم الطفو ده، وكل كيلوجرام رصاص بيعادل تقريباً كيلوجرام طفو في الماء، لأن الرصاص تقيل جداً فحجمه صغير ومش بيزيح ماء كتير.",
      "فكّر فيه زي بالون صغير مربوط في ضهرك: هيفضل يشدك لفوق كل ثانية. الرصاص هو الثقل اللي بتحطه في الجيب التاني، مش عشان يغلب البالون، بس عشان يتعادل معاه وتسيب انت نفسك تتحكم في الـ BC. ولأن الرصاص كثافته عالية، شريحة صغيرة منه بتعمل شغل كبير.",
      "بالقيم الافتراضية: طفو جسمك وبدلتك وأسطوانتك 7 كجم، والعتاد اللي شايله (كاميرا أو لمبة) وزنه 3 كجم. الرصاص المطلوب = 7 − 3 = 4 كجم. الشاشة بتعرض كمان الوزن في الهوا: 4 ÷ 0.885 = 4.5 كجم، لأن الرصاص في الماء بيحتفظ بحوالي 88.5% من وزنه. والخانة التالتة بتعيد نفس رقم الطفو الصافي 4 كجم تحت اسم الطفو قبل الضبط، وده اللي هتحس بيه لو نزلت من غير رصاص.",
      "لو الرصاص ناقص هتصعد من غير ما تقصد وأنت لسه في القاع، وده بيحصل لغواصين جداد كل سنة. ولو الرصاص زيادة، هتصرف هوا أكتر وأنت بتحاول تفضل نازل، فالغوصة تقصر وترجع بأقل هوا مما خططت."
    ],
    "en": [
      "Extra lift is not a theoretical problem: with 4 kg of surplus buoyancy you keep rising through the whole dive while trying to stay down. The lead on your belt resists that lift, and one kilogram of lead offsets roughly one kilogram of lift in water, because lead is so dense that its own volume displaces very little water.",
      "Think of it as a small balloon tied to your back: it keeps pulling you upward every second. The lead is the weight you hang in the other pocket, not to beat the balloon but to cancel it, so you are left free to steer with the BC. And because lead is dense, a thin slab of it does a large job.",
      "With the defaults: body, suit and tank give 7 kg of lift, and the gear you carry (a camera or a light) weighs 3 kg. Lead needed = 7 − 3 = 4 kg. The screen also shows the weight in air: 4 ÷ 0.885 = 4.5 kg, because lead in water keeps about 88.5% of its weight. The third tile repeats the same net 4 kg as the buoyancy you would have before correction, which is what you would feel entering without lead.",
      "Too little lead and you rise without meaning to while still at the bottom, which happens to new divers every season. Too much lead and you burn air fighting to stay down, so the dive ends short and you surface with less gas than you planned."
    ]
  },
  eq: 'm_lead = B_body + B_suit + B_tank − m_gear   ·   ρ_lead ≈ 11340 kg/m³',
  simp: ['الرصاص يُحسب ككيلوجرامات في الماء مباشرة (وزنه في الماء ٨٨.٥٪ من وزنه في الهواء)، والبدلة لا تنضغط هنا.',
         'Lead is counted as kilograms in water (88.5% of its air weight), and the suit is not compressed here.'],
  take: ['الاتزان عند السطح يعني طفواً موجباً عند القاع؛ اضبط الوزن عند ٣–٥ أمتار مع أسطوانة شبه فارغة.',
         'Neutral at the surface means positive buoyancy at the bottom; trim at 3–5 m with a nearly empty tank.'],
  src: 'PADI Open Water Diver Manual, ch.4; NOAA Diving Manual, ch.5 (weighting)',
  ctrl: [['B', 'طفو الجسم والعتاد', 'Body + gear buoyancy', 2, 14, 0.5, 7, 'kg'],
         ['m', 'وزن العتاد', 'Gear weight in water', 0, 8, 0.5, 3, 'kg']],
  calc(v) {
    const need = v.B - v.m;
    return {
      tiles: [['الرصاص المطلوب', 'Lead needed', need, 'kg', 1],
              ['في الهواء', 'In air', need / 0.885, 'kg', 1],
              ['الطفو قبل الضبط', 'Buoyancy before', v.B - v.m, 'kg', 1]],
      plot: {
        xr: [2, 14], yr: [-6, 6], xl: ['طفو الجسم والعتاد', 'Body + gear buoyancy'], xu: 'kg',
        yl: ['الرصاص المطلوب', 'Lead needed'], yu: 'kg',
        hlines: [{ y: 0, color: '#64748b', label: ['اتزان', 'neutral'] }],
        curves: [{ pts: LAB.series(2, 14, 60, b => b - v.m), color: '#38e0c8' }],
        marks: [{ x: v.B, y: need, label: ['حالتك', 'your setup'], val: need.toFixed(1) + ' kg' }]
      }
    };
  }
});
