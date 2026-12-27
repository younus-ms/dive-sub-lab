/* محطة 74 — انكسار المنظار
   سنيل: n1·sinθ1 = n2·sinθ2 بين الهواء والماء */
LAB.add({
  g: 'sub', id: 'periscope-refraction',
  t: ['انكسار المنظار', 'Periscope refraction'],
  idea: ['الضوء ينكسر عند السطح، فيرى المنظار الأجسام أعلى مما هي عليه. عند ٣٠ درجة الخطأ نحو ١٢ درجة.',
         'Light bends at the surface, so a periscope sees objects higher than they are. At 30° the error is about 12°.'],
  plain: {
    "ar": [
      "الضوء لما يعدي من الماء للهوا بينكسر بعيداً عن العمودي، لأن سرعته في الهوا أكبر. المنظار بياخد الضوء من تحت الماء، فالزاوية اللي بيشوف بيها غير الزاوية الحقيقية، والأجسام بتبان أعلى مما هي عليه. الغواص بيصحح الفرق ده في القراءة.",
      "زي ما تحط قلم في كوباية مية: القلم بيبان مكسور عند السطح. السبب نفسه: الضوء بيتغير اتجاهه عند الحد بين الوسطين، وعينك بتكمل الخط على أساس إنه مستقيم.",
      "المعادلة: جا الزاوية في الهوا = معامل انكسار الماء × جا الزاوية في الماء. بزاوية 30 درجة في الماء: جا 30 = 0.5، × 1.333 = 0.6665، والزاوية في الهوا = 41.8 درجة. الفرق = 11.8 درجة، وده حجم الخطأ في الاتجاه اللي المنظار بيشوف بيه. الشاشة بتعرض الزاويتين والفرق والجيب.",
      "الخطأ ده مش عشوائي، هو محسوب ومعروف، وعشان كده قراءات المسافة في المنظار بتصحح زاوياً. والغواص بيستخدم نفس الحساب عشان يقدّر مسافة جسم على السطح وهو تحت الماء، والخطأ لو اتجاهل بيبقى عشرات الأمتار."
    ],
    "en": [
      "Light crossing from water to air bends away from the vertical, because it travels faster in air. A periscope takes light from under the water, so the angle it sees by is not the true angle, and objects appear higher than they are. The crew corrects that difference in the reading.",
      "Like a pencil in a glass of water: it looks broken at the surface. Same cause: light changes direction at the boundary between the two media, and your eye continues the line as if it were straight.",
      "The equation: sine of the angle in air = water refractive index × sine of the angle in water. At 30 degrees in water: sine 30 = 0.5, times 1.333 = 0.6665, and the angle in air is 41.8 degrees. The difference is 11.8 degrees, which is the size of the error in the direction the periscope looks along. The screen shows both angles, the difference and the sine.",
      "That error is not random, it is calculated and known, which is why periscope range readings are corrected by angle. The same sum lets a submerged boat estimate the range of a surface contact, and ignored it becomes tens of metres of error."
    ]
  },
  eq: 'sin θ_air = n_water·sin θ_water   ·   n_water = 1.333',
  simp: ['سطح مستوٍ وماء متجانس؛ لا نحسب الأمواج ولا طبقات الحرارة ولا انحناء الضوء في الماء.',
         'A flat surface and uniform water; waves, thermal layers and in-water bending are not modelled.'],
  take: ['خطأ المنظار ليس عشوائياً بل محسوب؛ لهذا تُصحح قراءات المسافة زاوياً.',
         'Periscope error is systematic, not random; that is why range readings are corrected by angle.'],
  src: 'Snell\'s law (1621); Hecht, Optics, 4th ed.; US Navy periscope fire-control practice',
  ctrl: [['t', 'زاوية الشعاع في الماء', 'Angle in water', 0, 48, 1, 30, '°']],
  calc(v) {
    const th = v.t * Math.PI / 180, sa = 1.333 * Math.sin(th);
    const air = Math.asin(Math.min(1, sa)) * 180 / Math.PI;
    return {
      tiles: [['زاوية الهواء', 'Angle in air', air, '°', 1],
              ['الخطأ', 'Difference', air - v.t, '°', 1],
              ['جيب الزاوية', 'Sine in air', Math.min(1, sa), '—', 3]],
      plot: {
        xr: [0, 48], yr: [0, 90], xl: ['الزاوية في الماء', 'Angle in water'], xu: '°',
        yl: ['الزاوية في الهواء', 'Angle in air'], yu: '°', legend: true,
        curves: [{ pts: LAB.series(0, 48, 48, a => Math.asin(Math.min(1, 1.333 * Math.sin(a * Math.PI / 180))) * 180 / Math.PI), color: '#38e0c8', name: ['منكسر', 'refracted'] },
                 { pts: LAB.series(0, 48, 48, a => a), color: '#64748b', dash: [5, 4], name: ['مستقيم', 'straight'] }],
        marks: [{ x: v.t, y: air, label: ['هنا', 'here'], val: air.toFixed(1) + '°' }]
      }
    };
  }
});
