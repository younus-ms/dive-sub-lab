/* محطة 62 — سرعة النزول والأذن
   فرق الضغط في الثانية يعتمد على السرعة والعمق */
LAB.add({
  g: 'free', id: 'fast-descent',
  t: ['سرعة النزول والأذن', 'Descent speed and the ear'],
  idea: ['النزول بسرعة ٢ م/ث يعني ٠.٢ بار في الثانية — أسرع من قدرة الأذن على المعادلة عند العمق.',
         'Descending at 2 m/s means 0.2 bar per second — faster than the ear can equalise at depth.'],
  plain: {
    "ar": [
      "سرعة النزول بتتحول لسرعة تغيّر في الضغط. كل متر بيضيف 0.1006 بار، فسرعة 1.5 متر في الثانية = 0.15 بار في الثانية. الأذن محتاجة وقت تعادل فيه الضغط، ولو السرعة أكبر من قدرتها، الفرق بيتراكم على طبلة الأذن.",
      "زي ما تعبي تانك مية بخرطوم: لو فتحت الصنبور كله، المية تدخل أسرع من قدرة التانك على الاستيعاب، والزيادة تفيض. الأذن كده، والمعادلة هي الصنبور اللي بيتفتح بسرعة النزول.",
      "المعادلة: تغيّر الضغط في الثانية = السرعة × 0.1006. بـ1.5 متر في الثانية: 0.151 بار في الثانية. على طبلة 55 مليمتر مربع: القوة = 0.151 × 100000 × 0.000055 = 0.83 نيوتن، يعني وزن 85 جرام. وفي 10 ثواني: الضغط يزيد 1.51 بار، وده الفرق اللي الأذن لازم تعادله. الشاشة بتعرض التلاتة.",
      "عشان كده أول 10 متر هي الجزء اللي بيتعاد فيه الضغط مرات كتير: نسبة التغيير هناك أكبر. الغواص اللي بينزل بسرعة بيلاقي نفسه بيعادل باستمرار، واللي بينزل هادي بيعادل مرة كل مترين. النزول الهادي مش بطء، هو توزيع للمجهود على مسافة أطول."
    ],
    "en": [
      "Descent speed turns into a rate of pressure change. Every metre adds 0.1006 bar, so 1.5 metres per second is 0.15 bar per second. The ear needs time to equalise, and when the speed outruns it, the difference piles up on the eardrum.",
      "Like filling a tank with a hose: open the tap fully and the water arrives faster than the tank can take it, and the surplus spills. The ear is the tank, and the valve is the speed of the descent.",
      "The equation: pressure change per second = speed × 0.1006. At 1.5 metres per second: 0.151 bar per second. On a 55 square millimetre eardrum: force = 0.151 × 100,000 × 0.000055 = 0.83 newtons, about the weight of 85 grams. Over 10 seconds the pressure rises 1.51 bar, which is the difference the ear has to keep up with. The screen shows all three.",
      "That is why the first ten metres are where equalisation happens over and over: the rate of change is largest there. A diver descending fast is equalising constantly; one descending quietly equalises every couple of metres. A slow descent is not delay, it is spreading the work over more distance."
    ]
  },
  eq: 'Δp/Δt = v·0.1006 bar/s   ·   F = Δp·A',
  simp: ['السرعة ثابتة ولا توقف؛ لا نحسب مرونة قناة استاكيوس ولا أثر الاحتقان.',
         'Constant speed with no pauses; Eustachian tube compliance and congestion are not modelled.'],
  take: ['أبطئ في أول ١٠ أمتار؛ فرق الضغط لكل متر أكبر هناك، والمعادلة تحتاج وقتاً.',
         'Slow down in the first 10 m; the pressure change per metre is largest there and equalising takes time.'],
  src: 'US Navy Diving Manual Vol.1, §3-2; AIDA education standards (equalisation)',
  ctrl: [['v', 'سرعة النزول', 'Descent speed', 0.2, 3, 0.1, 1.5, 'm/s'], ['A', 'مساحة الطبلة', 'Eardrum area', 40, 90, 5, 55, 'mm²']],
  calc(v) {
    const dp = v.v * 0.1006, F = dp * 1e5 * v.A * 1e-6;
    return {
      tiles: [['الضغط في الثانية', 'Pressure per second', dp, 'bar/s', 3],
              ['القوة على الطبلة', 'Force on the eardrum', F, 'N', 1],
              ['في ١٠ ثوانٍ', 'In 10 seconds', dp * 10, 'bar', 2]],
      plot: {
        xr: [0.2, 3], yr: [0, 0.35], xl: ['سرعة النزول', 'Descent speed'], xu: 'm/s',
        yl: ['الضغط في الثانية', 'Pressure per second'], yu: 'bar/s',
        curves: [{ pts: LAB.series(0.2, 3, 28, s => s * 0.1006), color: '#38e0c8' }],
        marks: [{ x: v.v, y: dp, label: ['سرعتك', 'your speed'], val: dp.toFixed(2) + ' bar/s' }]
      }
    };
  }
});
