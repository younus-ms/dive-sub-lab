/* محطة 84 — السونار النشط
   SNR = SL − 2·TL + TS − (NL − DI) */
LAB.add({
  g: 'sonar', id: 'active-sonar',
  t: ['السونار النشط', 'Active sonar'],
  idea: ['السونار النشط يدفع الثمن مرتين: ذهاباً وإياباً. كل زيادة في المدى تكلف ضعف الفقد مقارنة بالسلبي.',
         'Active sonar pays twice: out and back. Every extra metre of range costs double the loss compared with passive.'],
  plain: {
    "ar": [
      "السونار النشط بيصدر نبضة وبيسمع الصدى، وده بيديه مدى واتجاهاً، لكنه بيدّي موقعه كمان. والفقد بيتحسب مرتين: مرة في الذهاب ومرة في الرجوع، عشان كده المدى بيتكلف ضعف مقارنة بالسلبي.",
      "زي ما تنادي على حد في وادي: انت بتسمع الصدى، لكن كل اللي في الوادي سمع نداءك وعرف مكانك. النشط كده: بيديك معلومة، وبيدّي غيرك معلومة عنك في نفس اللحظة.",
      "المعادلة: نسبة الإشارة للضجيج = مستوى المصدر − 2 × الفقد في اتجاه واحد + قوة الهدف − (الضجيج − الاتجاهية). بمستوى 210 ديسيبل وفقد 85 على 10 كيلومتر وقوة هدف 10 وضجيج 65 واتجاهية 20: 210 − 170 + 10 − 45 = 5 ديسيبل، وده ضعيف. الشاشة بتعرض التلاتة وحالة الإشارة.",
      "5 ديسيبل إشارة مش كفاية لكشف موثوق، وده اللي بيخلي النشط محتاج نبضات قوية وتكلفة عالية. والغواصة بتستخدمه في لحظات محددة، لأن كل نبضة بتعلن وجودها، والخصم بيسمعها من مسافة أكبر مما تسمع هي، وده اللي بيخلي النشط أداة قصيرة المدى في الاستخدام التكتيكي."
    ],
    "en": [
      "Active sonar sends a pulse and listens for the echo, which gives range and bearing, and gives away position too. The loss is paid twice, once going out and once coming back, which is why range costs double compared with passive.",
      "Like calling to someone in a valley: you hear the echo, but everyone in the valley heard the call and knows where you are. Active sonar is that call: it gives you information and hands information about you to everyone else at the same moment.",
      "The equation: signal to noise = source level − 2 × one-way loss + target strength − (noise − directivity). With 210 decibels of source, 85 decibels of loss at 10 kilometres, a target strength of 10, noise at 65 and directivity of 20: 210 − 170 + 10 − 45 = 5 decibels, which is weak. The screen shows all three plus the state of the signal.",
      "Five decibels is not enough for reliable detection, which is why active sonar needs powerful pulses and a high price. A submarine uses it in short moments, because every pulse announces it, and the other side hears that pulse from further away than it hears the return."
    ]
  },
  eq: 'SNR = SL − 2·TL + TS − (NL − DI)',
  simp: ['هدف واحد وانتشار كروي وامتصاص ثابت؛ لا نحسب الارتدادات من القاع ولا التشتت.',
         'One target, spherical spreading and fixed absorption; bottom returns and scattering are not modelled.'],
  take: ['النشط يعطي مدى واتجاهاً لكنه يعلن موقعك؛ السلبي يخفي المستمع ويكلّفه وقتاً.',
         'Active gives range and bearing but announces you; passive hides the listener and costs time.'],
  src: 'Urick (1983), ch.2 (active sonar equation); Etter (2013)',
  ctrl: [['sl', 'مستوى المصدر', 'Source level', 180, 230, 1, 210, 'dB'],
         ['r', 'المسافة', 'Range', 1, 50, 1, 10, 'km'],
         ['ts', 'قوة الهدف', 'Target strength', -10, 30, 1, 10, 'dB'],
         ['nl', 'الضجيج', 'Noise level', 40, 100, 1, 65, 'dB'], ['di', 'الاتجاهية', 'Directivity', 0, 30, 1, 20, 'dB']],
  calc(v) {
    const a = 0.5, TL = 20 * Math.log10(v.r * 1000) + a * v.r;
    const snr = v.sl - 2 * TL + v.ts - (v.nl - v.di);
    return {
      tiles: [['الإشارة إلى الضجيج', 'Signal to noise', snr, 'dB', 1],
              ['فقد الذهاب', 'One-way loss', TL, 'dB', 1],
              ['الحالة', 'State', snr > 10 ? (LAB.lang === 'ar' ? 'كشف' : 'detected') : (LAB.lang === 'ar' ? 'ضعيف' : 'weak'), '', 0]],
      plot: {
        xr: [1, 50], yr: [-40, 80], xl: ['المسافة', 'Range'], xu: 'km',
        yl: ['الإشارة إلى الضجيج', 'Signal to noise'], yu: 'dB', hlines: [{ y: 10, color: '#f87171', label: ['حد الكشف 10', 'detection 10'] }],
        curves: [{ pts: LAB.series(1, 50, 50, r => v.sl - 2 * (20 * Math.log10(r * 1000) + a * r) + v.ts - (v.nl - v.di)), color: '#38e0c8' }],
        marks: [{ x: v.r, y: snr, label: ['هنا', 'here'], val: snr.toFixed(0) + ' dB' }]
      }
    };
  }
});
