/* محطة 51 — الملاحة والتيار
   الإزاحة = (سرعة السباحة + التيار) × الزمن */
LAB.add({
  g: 'equip', id: 'navigation',
  t: ['الملاحة والتيار', 'Navigation and current'],
  idea: ['التيار الجانبي يزيحك عن خطك بمقدار سرعته × الزمن. ١٠٠ متر بتيار نصف عقدة يزيحك ٤٦ متراً.',
         'A cross-current pushes you off your line by its speed times the time. One hundred metres in a half-knot current drifts you 46 m.'],
  plain: {
    "ar": [
      "التيار الجانبي بيزحك عن خطك بمقدار = سرعته × الزمن اللي انت قضيه في الماء. والزمن = المسافة ÷ سرعة سباحتك. يعني الزحف بيكبر لو التيار أسرع، أو لو سبحت أبطأ، أو لو المسافة أطول.",
      "زي ما تعبر طريق مائل: انت ماشي لقدام، لكن الميل بيزحك لجنب بمقدار الوقت اللي انت واقف فيه. كل ثانية بتكسب فيها خطوة لقدام، وبتخسر فيها جزء من الجنبل. المحصلة خط مايل، مش خط مستقيم.",
      "المسافة 100 متر بسرعة سباحة 0.8 متر في الثانية: الزمن = 100 ÷ 0.8 = 125 ثانية، يعني 2.1 دقيقة. التيار 0.25 متر في الثانية، ونص العقدة تقريباً كده، بيزحك 0.25 × 125 = 31.3 متر. وزاوية التصحيح = ظل عكسي (31.3 ÷ 100) = 17.4 درجة، يعني لازم تتجه 17 درجة قبل الهدف عشان توصل له. ولو سبحت أبطأ، 0.55 متر في الثانية، الزمن يبقى 182 ثانية والزحف يوصل 46 متر. الشاشة بتعرض التلاتة.",
      "الحساب ده بيحدد قرار النزول: العودة ضد التيار بتاكل وقت وجاز أكتر بكتير. الغواص اللي بيحسب الزحف قبل ما ينزل بيعرف إذا كان عنده جاز يرجع، واللي بيحسبه في الماء بيكتشفه بعد ما الجاز يكون خلص."
    ],
    "en": [
      "A cross-current pushes you off your line by its speed times the time you spend in the water. The time is the distance divided by your swim speed. So the drift grows if the current is faster, if you swim slower, or if the distance is longer.",
      "Like crossing a sloping road: you walk forward while the slope carries you sideways for as long as you are on it. Every second gains you a step forward and loses you a slice sideways. The result is a slanted line, not a straight one.",
      "One hundred metres at a swim speed of 0.8 metres per second: time = 100 ÷ 0.8 = 125 seconds, about 2.1 minutes. A current of 0.25 metres per second, roughly half a knot, pushes you 0.25 × 125 = 31.3 metres. The correction angle is the inverse tangent of (31.3 ÷ 100) = 17.4 degrees, so you aim 17 degrees off the target to arrive at it. Swim slower, at 0.55 metres per second, and the time becomes 182 seconds with 46 metres of drift. The screen shows all three.",
      "That sum decides whether to enter: the return leg against the current costs far more time and gas. A diver who works out the drift before entry knows whether there is enough gas to come back, and one who works it out in the water finds out after the gas is gone."
    ]
  },
  eq: 'drift = v_current·t   ·   t = distance/v_swim   ·   offset angle = atan(drift/distance)',
  simp: ['تيار ثابت الاتجاه والسرعة، والسباحة بسرعة ثابتة؛ لا نحسب التجديف ولا تغيّر التيار مع العمق.',
         'A steady current and constant swim speed; finning efficiency and depth-varying current are not modelled.'],
  take: ['احسب التيار قبل النزول؛ العودة ضد التيار تستهلك ضعف الغاز وتضاعف الوقت.',
         'Work out the current before you splash; swimming back against it doubles gas use and time.'],
  src: 'PADI Underwater Navigator Manual; NOAA Diving Manual ch.2 (currents)',
  ctrl: [['dist', 'المسافة', 'Distance', 20, 300, 10, 100, 'm'], ['v', 'سرعة السباحة', 'Swim speed', 0.3, 1.5, 0.05, 0.8, 'm/s'],
         ['c', 'سرعة التيار', 'Current speed', 0, 1.2, 0.05, 0.25, 'm/s']],
  calc(v) {
    const t = v.dist / v.v, drift = v.c * t, ang = Math.atan2(drift, v.dist) * 180 / Math.PI;
    return {
      tiles: [['زمن المسافة', 'Time for the leg', t / 60, 'min', 1],
              ['الإزاحة', 'Drift', drift, 'm', 1],
              ['زاوية التصحيح', 'Correction angle', ang, '°', 1]],
      plot: {
        xr: [0, 1.2], yr: [0, 300], xl: ['سرعة التيار', 'Current speed'], xu: 'm/s',
        yl: ['الإزاحة', 'Drift'], yu: 'm',
        curves: [{ pts: LAB.series(0, 1.2, 60, c => c * (v.dist / v.v)), color: '#38e0c8' }],
        marks: [{ x: v.c, y: drift, label: ['تيارك', 'your current'], val: drift.toFixed(0) + ' m' }]
      }
    };
  }
});
