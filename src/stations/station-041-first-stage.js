/* محطة 41 — المرحلة الأولى والضغط الوسيط
   الضغط الوسيط = الضغط المحيط + ٩.٥ بار (منظّم موازن) */
LAB.add({
  g: 'equip', id: 'first-stage',
  t: ['المرحلة الأولى', 'The first stage'],
  idea: ['المرحلة الأولى تخفض ٢٠٠ بار إلى نحو ٩.٥ بار فوق الضغط المحيط، فيبقى الفرق ثابتاً مهما نزلت.',
         'The first stage drops 200 bar to about 9.5 bar above ambient, so the difference stays constant at any depth.'],
  plain: {
    "ar": [
      "الأسطوانة فيها 200 بار، لكن جسمك مش بيستقبل 200 بار. المرحلة الأولى، وهي الحتة الموصولة بالأسطوانة، بتخفض الضغط لرقم أقل بكتير اسمه الضغط الوسيط، وبتخليه أعلى من ضغط الماء حواليك بحوالي 9.5 بار، مش أعلى من الصفر.",
      "زي محول الكهرباء في الشارع: بياخد جهد عالي متغير من الشبكة ويطلعه جهد ثابت تقدر تستخدمه في البيت. المرحلة الأولى نفس الشغل، بس الفرق إنها بتثبت الفرق فوق الضغط المحيط، عشان اللي بعدها يشتغل بنفس الظروف مهما كان العمق.",
      "المعادلة: الضغط الوسيط = ضغط الماء عندك + 9.5 بار. على 30 متر: ضغط الماء = 1.013 + 0.1006 × 30 = 4.03 بار، فالضغط الوسيط = 13.53 بار. والشاشة بتعرض كمان إن الـ9.5 دول 6.8% من 200 بار، وإنهم ثابتين مهما نزلت. الرسم بيوضح الضغط الوسيط وهو بيزيد مع العمق بنفس ميل ضغط الماء.",
      "عشان كده المنظّم الموازن بيدي نفس الإحساس في العمق: الفرق بين الضغط اللي بيوصلك والضغط اللي حواليك ثابت. المنظّم غير الموازن الفرق عنده بيقل مع العمق، فالسحب يبقى أصعب كل ما تنزل، والفرق ده هو اللي بتحسه في نفسك."
    ],
    "en": [
      "A cylinder holds 200 bar, but your body never receives 200 bar. The first stage, the part attached to the cylinder, drops the pressure to a much lower figure called the intermediate pressure, and holds it about 9.5 bar above the water pressure around you rather than above zero.",
      "Like the transformer on a street supply: it takes a high and variable voltage and delivers a steady one you can use in the house. The first stage does the same job, except it holds its output a fixed amount above ambient pressure, so everything downstream works in the same conditions at any depth.",
      "The equation: intermediate pressure = water pressure at your depth + 9.5 bar. At 30 metres: water pressure = 1.013 + 0.1006 × 30 = 4.03 bar, so intermediate pressure is 13.53 bar. The screen also shows that those 9.5 bar are 6.8% of 200, and that they stay fixed however deep you go. The curve shows the intermediate pressure rising with depth at exactly the slope of the water pressure.",
      "That is why a balanced regulator feels the same at depth: the gap between the pressure delivered to you and the pressure around you is constant. An unbalanced regulator lets that gap shrink with depth, so the pull gets harder the deeper you are, and that difference is what your chest feels."
    ]
  },
  eq: 'p_IP = p_amb + 9.5 bar   ·   p_amb = p₀ + 0.1006·d',
  simp: ['منظّم موازن مثالي بضغط وسيط ثابت؛ لا نحسب تدفق الهواء ولا فقد الأنبوب ولا تجمّد الماء.',
         'An ideal balanced regulator with fixed intermediate pressure; air flow, hose loss and water freezing are not modelled.'],
  take: ['المنظّم الموازن يحافظ على الإحساس نفسه في العمق؛ غير الموازن يثقل كلما نزلت.',
         'A balanced regulator keeps the same feel at depth; an unbalanced one gets heavier as you descend.'],
  src: 'PADI Equipment Manual; Harlow, V. (ed.) Scuba Regulator Maintenance (regulator IP)',
  ctrl: [['d', 'العمق', 'Depth', 0, 60, 1, 30, 'm'], ['ip', 'الضغط الوسيط فوق المحيط', 'IP above ambient', 6, 12, 0.5, 9.5, 'bar']],
  calc(v) {
    const pamb = LAB.K.p0 + 0.1006 * v.d, ip = pamb + v.ip;
    return {
      tiles: [['الضغط الوسيط', 'Intermediate pressure', ip, 'bar', 2],
              ['منه فوق المحيط', 'Above ambient', v.ip, 'bar', 1],
              ['نسبة إلى 200 بار', 'Of 200 bar', 100 * ip / 200, '%', 1]],
      plot: {
        xr: [0, 60], yr: [0, 20], xl: ['العمق', 'Depth'], xu: 'm', yl: ['الضغط الوسيط', 'Intermediate pressure'], yu: 'bar',
        curves: [{ pts: LAB.series(0, 60, 60, d => LAB.K.p0 + 0.1006 * d + v.ip), color: '#38e0c8' }],
        marks: [{ x: v.d, y: ip, label: ['هنا', 'here'], val: ip.toFixed(1) + ' bar' }]
      }
    };
  }
});
