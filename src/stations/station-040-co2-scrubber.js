/* محطة 40 — منظّم ثاني أكسيد الكربون
   2LiOH + CO2 → Li2CO3 + H2O ؛ ١ كجم LiOH يمتص نحو ٠.٩٢ كجم CO2 */
LAB.add({
  g: 'deco', id: 'co2-scrubber',
  t: ['تنظيف ثاني أكسيد الكربون', 'CO₂ scrubbing'],
  idea: ['كل كيلوجرام هيدروكسيد ليثيوم يمتص نحو ٠.٩٢ كجم ثاني أكسيد كربون. شخص ينتج ١ كجم يومياً، فالكيلوجرام يوم شخص واحد.',
         'A kilogram of lithium hydroxide absorbs about 0.92 kg of CO₂. A person makes about 1 kg a day, so one kilogram is one person-day.'],
  plain: {
    "ar": [
      "في الغواصة أو في الغوص المغلق، الهوا بيتنفس وبيترجع، وثاني أكسيد الكربون لازم يتشال وإلا بيتراكم وبيقتل. المنظّم فيه مادة كيميائية، هيدروكسيد الليثيوم، بتتفاعل مع ثاني أكسيد الكربون وتحوله لملح صلب ومية.",
      "زي فلتر مية في البيت: بيشيل الشوائب من المية، ولما يتشبع، المية بتعدي زي ما هي من غير ما تحس. المنظّم كده: بيشيل ثاني أكسيد الكربون لحد ما يتشبع، وبعدها مفيش حماية، والانتقال بين الحالتين مش واضح.",
      "المعادلة: السعة = الكتلة × (44.01 ÷ 47.90)، وده نسبة وزن ثاني أكسيد الكربون اللي بيتشال لكل وحدة هيدروكسيد ليثيوم. بـ1.2 كجم: 1.2 × 0.9188 = 1.10 كجم. وشخص واحد بينتج 1 كجم في اليوم، فالمدة = 1.10 ÷ (1 × 1.0) = 1.10 يوم، يعني 26.5 ساعة. الشاشة بتعرض السعة والمدة والساعات، والرسم بيوضح المدة مع كتلة المنظّم.",
      "المدة بتتحسب بالكتلة، مش بالحجم: منظّم كبير مش معناه كفاية لو الكتلة الفعالة قليلة. وفي الواقع الكفاءة بتنزل قبل التشبع الكامل، فالاحتياطي هو اللي بيفرق بين غوصة محسوبة وغوصة بتعتمد على الحظ."
    ],
    "en": [
      "In a submarine or a closed-circuit set the air is breathed and breathed again, and carbon dioxide has to be removed or it accumulates and kills. The canister holds a chemical, lithium hydroxide, which reacts with carbon dioxide and turns it into a solid salt and water.",
      "Like a water filter at home: it takes the impurities out, and once it is saturated the water passes through unchanged without telling you. The canister works the same way: it absorbs carbon dioxide until it is spent, then there is no protection, and the change between the two states is not obvious.",
      "The equation: capacity = mass × (44.01 ÷ 47.90), the weight of carbon dioxide removed per unit of lithium hydroxide. With 1.2 kg: 1.2 × 0.9188 = 1.10 kg. One person produces about 1 kg a day, so duration = 1.10 ÷ (1 × 1.0) = 1.10 days, which is 26.5 hours. The screen shows capacity, duration and hours, and the curve follows duration with canister mass.",
      "Duration is set by mass, not volume: a big canister is not enough if the active mass is small. In reality efficiency falls before full saturation, and the reserve is what separates a calculated dive from one that relies on luck."
    ]
  },
  eq: '2 LiOH + CO₂ → Li₂CO₃ + H₂O   ·   capacity = m·(44.01/47.90)',
  simp: ['امتصاص كامل حتى التشبع، بلا رطوبة ولا قنوات هواء ميتة؛ في الواقع تنخفض الكفاءة قبل التشبع.',
         'Absorption is complete up to saturation with no humidity or dead air channels; real canisters lose efficiency before saturation.'],
  take: ['المدة تُحسب بالكتلة لا بالحجم؛ الاحتياطي في المنظّم هو ما يحدد الغوصة الطويلة.',
         'Duration is set by mass, not volume; canister reserve is what limits a long dive.'],
  src: 'US Navy Diving Manual Vol.1, §3-6 (CO₂ absorbents); NATO STANAG 1411 (lithium hydroxide)',
  ctrl: [['m', 'كتلة المنظّم', 'Canister mass', 0.5, 3, 0.1, 1.2, 'kg LiOH'],
         ['people', 'عدد الأشخاص', 'People', 1, 4, 1, 1], ['rate', 'الإنتاج للشخص', 'Production per person', 0.6, 1.4, 0.05, 1.0, 'kg/day']],
  calc(v) {
    const cap = v.m * (44.01 / 47.90);
    const days = cap / (v.people * v.rate);
    return {
      tiles: [['السعة', 'Capacity', cap, 'kg CO₂', 2],
              ['المدة', 'Duration', days, 'day', 2],
              ['بالساعات', 'In hours', days * 24, 'h', 1]],
      plot: {
        xr: [0.5, 3], yr: [0, 4], xl: ['كتلة المنظّم', 'Canister mass'], xu: 'kg',
        yl: ['المدة', 'Duration'], yu: 'day',
        curves: [{ pts: LAB.series(0.5, 3, 50, m => m * (44.01 / 47.90) / (v.people * v.rate)), color: '#38e0c8' }],
        marks: [{ x: v.m, y: days, label: ['منظّمك', 'your canister'], val: days.toFixed(1) + ' day' }]
      }
    };
  }
});
