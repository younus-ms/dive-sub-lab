/* محطة 92 — زاوية التقدم
   مثلث الرمي: sinθ = v_target·sin(β)/v_torpedo */
LAB.add({
  g: 'ops', id: 'lead-angle',
  t: ['زاوية التقدم', 'Lead angle'],
  idea: ['لتصيب هدفاً متحركاً ترمي أمامه. هدف بسرعة ١٢ عقدة على ٤٥ درجة يحتاج تقدماً نحو ٩.٨ درجة أمامه.',
         'To hit a moving target you aim ahead. A 12-knot target at 45° needs about 9.8° of lead.'],
  plain: {
    "ar": [
      "لو الهدف متحرك، لازم ترمي قدامه مش عليه. الزاوية دي اسمها زاوية التقدم، وبتتحسب من نسبة سرعة الهدف لسرعة الطوربيد، ومن الزاوية اللي الهدف واقف عليها بالنسبة لخط الرمي. لو الهدف عمودي على خط الرمي، التقدم بيبقى أكبر.",
      "زي ما ترمي كورة لصاحبك وهو بيجري: مش بترمي على مكانه، بترمي على المكان اللي هيبقى فيه. زاوية التقدم هي الفرق بين المكانين، وكل ما هو أسرع، الفرق يكبر، وكل ما هو أبعد، الوقت يكبر والفرق يكبر معاه.",
      "المعادلة: جا زاوية التقدم = (سرعة الهدف × جا زاوية الهدف) ÷ سرعة الطوربيد. بهدف 12 عقدة على 45 درجة وطوربيد 50 عقدة: (12 × 0.707) ÷ 50 = 0.170، فالزاوية = 9.8 درجة. يعني ترمي على اتجاه 54.8 درجة بدل 45. الشاشة بتعرض الزاوية وزاوية الرمي والجيب.",
      "الزاوية بتتحسب قبل الرمي، وأي خطأ في تقدير سرعة الهدف بيتحول لخطأ في المسافة عند الوصول، مش في الاتجاه بس. عشان كده تقدير السرعة هو أهم قياس في الرمية وأصعبها، والطوربيدات الحديثة بتعالج الفرق بالتوجيه بدل الرمية الواحدة."
    ],
    "en": [
      "Against a moving target you aim ahead of it rather than at it. That angle is the lead angle, worked out from the ratio of target speed to torpedo speed and from the angle the target presents to the firing line. A target crossing your line needs the largest lead.",
      "Like throwing a ball to a friend who is running: you do not throw at where they are, you throw at where they will be. The lead angle is the gap between the two, and the faster they run the wider it gets, while a longer flight time widens it further.",
      "The equation: sine of the lead angle = (target speed × sine of the target angle) ÷ torpedo speed. With a 12 knot target at 45 degrees and a 50 knot torpedo: (12 × 0.707) ÷ 50 = 0.170, so the angle is 9.8 degrees. You fire on 54.8 degrees instead of 45. The screen shows the angle, the firing bearing and the sine.",
      "The angle is worked out before the shot, and any error in target speed becomes an error in distance at arrival rather than only in direction. That is why speed estimation is the most important measurement in the shot and the hardest, and why modern torpedoes handle the difference with guidance rather than with one perfect aim."
    ]
  },
  eq: 'sin θ_lead = v_target·sin β / v_torpedo',
  simp: ['هدف بسرعة ثابتة ومسار مستقيم، ورمية واحدة؛ لا نحسب زمن الاستجابة ولا التوجيه السلكي.',
         'A constant-speed straight-running target and a single shot; reaction time and wire guidance are not modelled.'],
  take: ['الزاوية تُحسب قبل الرمي؛ أي خطأ في تقدير سرعة الهدف يتحول إلى خطأ في المسافة عند الوصول.',
         'The angle is computed before the shot; any error in target speed becomes a miss at arrival.'],
  src: 'US Navy fire-control mathematics (torpedo triangle); Friedman, Submarine Design and Development',
  ctrl: [['vt', 'سرعة الهدف', 'Target speed', 0, 30, 1, 12, 'kn'], ['b', 'زاوية الهدف', 'Target bearing', 10, 170, 5, 45, '°'],
         ['v', 'سرعة الطوربيد', 'Torpedo speed', 30, 70, 1, 50, 'kn']],
  calc(v) {
    const s = Math.min(1, v.vt * Math.sin(v.b * Math.PI / 180) / v.v);
    const lead = Math.asin(s) * 180 / Math.PI;
    return {
      tiles: [['زاوية التقدم', 'Lead angle', lead, '°', 1],
              ['الزاوية المطلوبة', 'Aim off bearing', v.b + lead, '°', 1],
              ['جيب الزاوية', 'Sine', s, '—', 3]],
      plot: {
        xr: [10, 170], yr: [0, 45], xl: ['زاوية الهدف', 'Target bearing'], xu: '°',
        yl: ['زاوية التقدم', 'Lead angle'], yu: '°',
        curves: [{ pts: LAB.series(10, 170, 80, b => Math.asin(Math.min(1, v.vt * Math.sin(b * Math.PI / 180) / v.v)) * 180 / Math.PI), color: '#38e0c8' }],
        marks: [{ x: v.b, y: lead, label: ['هدفك', 'your target'], val: lead.toFixed(1) + '°' }]
      }
    };
  }
});
