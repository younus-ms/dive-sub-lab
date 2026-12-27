/* محطة 97 — مودم صوتي تحت الماء
   شانون + فقد الإرسال: C = B·log2(1+SNR) */
LAB.add({
  g: 'ops', id: 'acoustic-modem',
  t: ['المودم الصوتي', 'The acoustic modem'],
  idea: ['الموجات الصوتية تحمل بيانات، لكن المدى والسرعة عدوّان: ١٠ كيلومترات تعطي نحو ٩٦ كيلوبت في الثانية في هذا النموذج المثالي، والقناة الحقيقية أقل بكثير.',
         'Sound carries data, but range and rate fight: at 10 km this ideal model gives about 96 kbit/s, and the real channel far less.'],
  plain: {
    "ar": [
      "المودم الصوتي بيستخدم الصوت بدل الكهرباء، لأن الصوت بيمشي في الماء مسافات كبيرة. المشكلة إن المدى والسرعة بيتنافسوا: كل ما تبعد، الإشارة تضعف، فتحتاج نطاق أضيق ومعدل بيانات أقل عشان توصل.",
      "زي ما تكلم حد من بعيد: لازم تتكلم أبطأ وتكرر عشان يوصل. المودم كده: بيبطأ معدل البيانات عشان توصل، والمسافة هي اللي بتفرض البطء، مش ضعف الجهاز.",
      "المعادلة: نسبة الإشارة للضجيج = مستوى المصدر − الفقد − (الضجيج − الاتجاهية). بمصدر 180 ديسيبل وفقد 86 على 10 كيلومتر وضجيج 65: النسبة = 29 ديسيبل. والسعة = عرض النطاق × لوغاريتم 2 لـ(1 + النسبة الخطية) = 10,000 × لوغاريتم 2 لـ(795) = 96.4 كيلوبت في الثانية. الشاشة بتعرض التلاتة.",
      "الرقم ده في النموذج المثالي، والقناة الحقيقية أسوأ بكتير بسبب الارتدادات المتعددة والضجيج المتغير. عشان كده المودمات الحقيقية بتدي معدلات أقل بكثير، والنموذج هنا بيوضح العلاقة بين المدى والسرعة، مش بيوعد بالرقم، ومعدل البيانات الحقيقي بيتقاس في البحر مش على الورق."
    ],
    "en": [
      "An acoustic modem uses sound rather than electricity, because sound travels long distances in water. The problem is that range and rate compete: the further you go the weaker the signal, so you need a narrower band and a lower data rate to get through at all.",
      "Like talking to someone far away: you slow down and repeat yourself so the words arrive. The modem does the same, lowering its data rate so the message lands, and distance is what forces the slowness rather than a weak device.",
      "The equation: signal to noise = source level − loss − (noise − directivity). With a 180 decibel source, 86 decibels of loss at 10 kilometres and noise at 65: the ratio is 29 decibels. Capacity = bandwidth × log base 2 of (1 + the linear ratio) = 10,000 × log2(795) = 96.4 kilobits per second. The screen shows all three.",
      "That figure belongs to an ideal model, and the real channel is far worse because of multi-path and noise that changes. Real modems therefore deliver much lower rates, and the model here shows the relation between range and rate rather than promising a number."
    ]
  },
  eq: 'SNR = SL − TL − (NL − DI)   ·   C = B·log₂(1 + SNR_linear)',
  simp: ['ضجيج أبيض وقناة مثالية بلا ارتدادات متعددة؛ القناة الحقيقية أسوأ بكثير.',
         'White noise and an ideal channel with no multi-path; the real channel is far worse.'],
  take: ['المدى والسرعة يتبادلان: كل مضاعفة في المدى تكلف نصف السرعة تقريباً.',
         'Range and rate trade: every doubling of range roughly halves the rate.'],
  src: 'Stojanovic, M. (2008) Underwater Acoustic Communications; Urick (1983) ch.5',
  ctrl: [['r', 'المسافة', 'Range', 0.1, 50, 0.1, 10, 'km'], ['B', 'عرض النطاق', 'Bandwidth', 0.5, 50, 0.5, 10, 'kHz'],
         ['sl', 'مستوى المصدر', 'Source level', 150, 200, 1, 180, 'dB'], ['nl', 'الضجيج', 'Noise', 40, 100, 1, 65, 'dB']],
  calc(v) {
    const TL = 20 * Math.log10(v.r * 1000) + 0.6 * v.r;
    const snr = v.sl - TL - v.nl;
    const snrLin = Math.pow(10, snr / 10);
    const cap = v.B * 1000 * Math.log2(1 + snrLin) / 1000;   // كيلوبت/ث
    return {
      tiles: [['الإشارة إلى الضجيج', 'Signal to noise', snr, 'dB', 1],
              ['السعة', 'Capacity', Math.max(0, cap), 'kbit/s', 1],
              ['فقد الإرسال', 'Transmission loss', TL, 'dB', 0]],
      plot: {
        xr: [0.1, 50], yr: [0, 20], xl: ['المسافة', 'Range'], xu: 'km',
        yl: ['السعة', 'Capacity'], yu: 'kbit/s',
        curves: [{ pts: LAB.series(0.1, 50, 100, r => {
          const tl = 20 * Math.log10(r * 1000) + 0.6 * r;
          return Math.max(0, v.B * Math.log2(1 + Math.pow(10, (v.sl - tl - v.nl) / 10)));
        }), color: '#38e0c8' }],
        marks: [{ x: v.r, y: Math.max(0, cap), label: ['وصلتك', 'your link'], val: Math.max(0, cap).toFixed(1) + ' kbit/s' }]
      }
    };
  }
});
