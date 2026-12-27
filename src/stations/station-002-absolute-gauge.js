/* محطة 2 — الضغط المطلق والمانومتري
   المانومتر يقيس الفرق عن الضغط الجوي، وقوانين الغاز تحتاج الضغط المطلق */
LAB.add({
  g: 'press', id: 'absolute-gauge',
  t: ['المطلق والمانومتري', 'Absolute vs gauge pressure'],
  idea: ['عداد الأسطوانة يقيس الفرق عن الجو، لكن قانون بويل يحتاج الضغط المطلق. الفرق بينهما ثابت: ضغط جوي واحد.',
         'A tank gauge reads the difference from the atmosphere, but Boyle\'s law needs absolute pressure. The gap between them is always one atmosphere.'],
  plain: {
    "ar": [
      "فيه نوعين من الضغط بيتلخبطوا مع بعض. الضغط المطلق بيحسب كل اللي فوقك، بما فيه الهوا. والضغط المانومتري هو اللي عدادات الضغط بتقيسه، وده الفرق بين الضغط اللي حواليك والضغط الجوي. عداد الأسطوانة بتاعتك بيقيس المانومتري، لأن العداد متظبط على صفر وهو على سطح البحر، فبيتجاهل الهوا اللي فوقيه.",
      "خدها زي ميزان الخضار في السوق: العداد بتاعه متظبط يقرأ صفر وهو فاضي، فالقراءة بتديك وزن الخضار بس، مش وزن الصندوق. لو حطيت الصندوق على ميزان طبي بيقيس كل حاجة، هيقرأ أكتر. الفرق بين القراءتين ثابت ومش بيتغير، وهو وزن الصندوق نفسه، وده في حالتنا هو ضغط الجو.",
      "على العمق الافتراضي 30 متر: الضغط المانومتري = 1025 × 9.81 × 30 ÷ 100000 = 3.02 بار. نضيف 1.013 بتاع الجو، يبقى المطلق 4.03 بار. والخانة التالتة بتحسب نسبة المانومتري من الكل: 3.02 ÷ 4.03 = 75%. يعني تلات تربع التقلة اللي على جسمك سببها الماء، والربع الباقي هوا الجو اللي فوق راسك من ساعة ما اتولدت.",
      "اللبس ده مش تفصيلة أكاديمية: قانون بويل وقانون دالتون وكل حساب الغاز بيشتغل بالضغط المطلق. لو حسبت بالمانومتري، الأرقام هتطلع غلط، وده الفرق بين خطة غوص سليمة وخطة بتخليك تفتكر إن الأسطوانة فيها هوا أكتر مما فيها."
    ],
    "en": [
      "Two kinds of pressure get mixed up. Absolute pressure counts everything above you, including the air. Gauge pressure is what a pressure gauge reads: the difference between the pressure around you and the atmosphere. Your tank gauge reads gauge pressure, because it was set to zero at the surface, so it ignores the air above it.",
      "Picture the scale at a vegetable stall: it is set to zero when empty, so it shows the weight of the vegetables only, not the crate. Put the crate on a medical scale that weighs everything and the reading jumps. The gap between the two readings is fixed and equals the crate, which here is the atmosphere.",
      "At the default depth of 30 metres: gauge pressure = 1025 × 9.81 × 30 ÷ 100,000 = 3.02 bar. Add the 1.013 of the atmosphere and the absolute pressure is 4.03 bar. The third tile takes the gauge share of the total: 3.02 ÷ 4.03 = 75%. Three quarters of the load on your body comes from water, and the remaining quarter is the air above you that has been there since you were born.",
      "The distinction is not academic: Boyle's law, Dalton's law and every gas calculation work in absolute pressure. Work in gauge pressure and the numbers come out wrong, which is the difference between a sound dive plan and one that makes you believe a tank holds more air than it does."
    ]
  },
  eq: 'p_abs = p_gauge + p_atm   ·   p_atm = 1.013 bar',
  simp: ['الضغط الجوي ثابت مع العمق داخل الماء؛ تغيّره مع الطقس أو الارتفاع مُهمَل هنا.',
         'Atmospheric pressure is treated as fixed; its change with weather or altitude is ignored here.'],
  take: ['الخطأ الشائع: مضاعفة الضغط عند ١٠ أمتار يعني ٢ بار مطلق، أي ١ بار مانومتري فقط.',
         'The common mistake: at 10 m the pressure doubles to 2 bar absolute, which is only 1 bar on the gauge.'],
  src: 'US Navy Diving Manual Vol.1, §2-1; PADI Open Water Diver Manual, ch.4',
  ctrl: [['d', 'العمق', 'Depth', 0, 60, 1, 30, 'm']],
  calc(v) {
    const abs = LAB.K.p0 + LAB.K.rho * LAB.K.g * v.d / 1e5, g = abs - LAB.K.p0;
    return {
      tiles: [['المطلق', 'Absolute', abs, 'bar', 2],
              ['على العدّاد', 'On the gauge', g, 'bar', 2],
              ['نسبة المانومتري', 'Gauge share', 100 * g / abs, '%', 0]],
      plot: {
        xr: [0, 60], yr: [0, 7], xl: ['العمق', 'Depth'], xu: 'm', yl: ['الضغط', 'Pressure'], yu: 'bar', legend: true,
        curves: [
          { pts: LAB.series(0, 60, 60, d => LAB.K.p0 + LAB.K.rho * LAB.K.g * d / 1e5), color: '#38e0c8', name: ['مطلق', 'absolute'] },
          { pts: LAB.series(0, 60, 60, d => LAB.K.rho * LAB.K.g * d / 1e5), color: '#f59e0b', dash: [6, 4], name: ['مانومتري', 'gauge'] }
        ],
        marks: [{ x: v.d, y: abs, color: '#38e0c8' }, { x: v.d, y: g, color: '#f59e0b' }]
      }
    };
  }
});
