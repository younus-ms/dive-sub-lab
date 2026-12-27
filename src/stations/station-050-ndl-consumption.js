/* محطة 50 — استهلاك حد الغوصة على مرحلتين
   كل دقيقة تستهلك جزءاً من حد عمقها */
LAB.add({
  g: 'equip', id: 'ndl-consumption',
  t: ['كم استهلكت من حدك؟', 'How much of the limit you used'],
  idea: ['الغوصة على مرحلتين تستهلك من الحد بنسبة كل مرحلة. نصف الحد عند ٢٠ متراً ثم ربع عند ٣٠ يعني ٧٥٪ استُهلكت.',
         'A two-level dive consumes the limit stage by stage. Half the limit at 20 m then a quarter at 30 m means 75% used.'],
  plain: {
    "ar": [
      "لو غوصتك على أكتر من عمق، مش بتقارن بأقصى عمق بس: كل مرحلة بتاكل من حدها هي. مرحلة على 25 متر بتاكل من حد 25 متر، ومرحلة على 12 متر بتاكل من حد 12 متر، والمجموع هو اللي بيقول لك انت قربت من الحد ولا لأ.",
      "زي رصيد موزع على تلات حسابات: كل حساب بيصرف بمعدل مختلف، والمجموع هو اللي بيقول لك انت فين. المحطة بتجمع النسب مش الأوقات، عشان كل مرحلة بتاكل بمعدل مختلف.",
      "بالمعادلة: المستهلك = مجموع (زمن المرحلة ÷ حدها). على 25 متر الحد 29 دقيقة، فـ15 دقيقة = 52%. على 12 متر الحد 147 دقيقة، فـ20 دقيقة = 14%. المجموع 65%، يعني فاضل 35% من الحد. الشاشة بتعرض التلاتة، والرسم بيرسم الحد وهو بيقرب مع الزمن.",
      "ترتيب المراحل بيفرق: لو بدأت بالعميق وخلصت بالضحل، بتاكل من الحد الأكبر وأنت في الأول، وبتخلص عند حد أوسع. اللي بيعكس الترتيب بيلاقي نفسه قريب من الحد وهو لسه عنده وقت، وده الفرق بين خطة وخطة تانية بنفس الأرقام."
    ],
    "en": [
      "If your dive covers more than one depth, you do not compare against the deepest one alone: each stage spends its own limit. A stage at 25 metres spends the 25 metre limit, a stage at 12 metres spends the 12 metre limit, and the total tells you whether you are close to the edge.",
      "Like a balance split across three accounts: each spends at a different rate, and the total is what tells you where you stand. The station adds fractions rather than times, because each stage spends at its own rate.",
      "The equation: used = the sum of (stage time ÷ its limit). At 25 metres the limit is 29 minutes, so 15 minutes = 52%. At 12 metres the limit is 147 minutes, so 20 minutes = 14%. The total is 65%, leaving 35% of the limit. The screen shows all three, and the plot tracks the approach to the limit over time.",
      "The order of stages matters: start deep and finish shallow and you spend the larger limit first, ending at a wider one. Reverse the order and you find yourself close to the limit while time remains, which is the difference between two plans built on the same numbers."
    ]
  },
  eq: 'used = Σ Δt_i / NDL(d_i)   ·   NDL from a 15-row table (station 30 shows four of its rows)',
  simp: ['الاستهلاك يُجمع خطياً؛ الجداول الحقيقية تحسب النيتروجين المتبقي لا النسب، والنموذج هنا تقريبي.',
         'Consumption is summed linearly; real tables track residual nitrogen rather than fractions, so this is an approximation.'],
  take: ['المرحلة العميقة أولاً تستهلك أكثر؛ ابدأ بالأعمق وانتهِ بالأضحل.',
         'The deep stage costs most; go deep first and finish shallow.'],
  src: 'PADI Recreational Dive Planner (multi-level use); US Navy Diving Manual Vol.1, ch.9',
  ctrl: [['d1', 'العمق الأول', 'First depth', 10, 40, 1, 25, 'm'], ['t1', 'زمنه', 'Time there', 5, 40, 1, 15, 'min'],
         ['d2', 'العمق الثاني', 'Second depth', 5, 30, 1, 12, 'm'], ['t2', 'زمنه', 'Time there', 5, 40, 1, 20, 'min']],
  calc(v) {
    const T = [[10, 219], [12, 147], [14, 98], [16, 72], [18, 56], [20, 45], [22, 37], [25, 29], [28, 25], [30, 20], [32, 17], [34, 15], [36, 13], [38, 11], [40, 9]];
    const ndl = d => {
      for (let i = 0; i < T.length - 1; i++) if (d >= T[i][0] && d <= T[i + 1][0]) {
        const f = (d - T[i][0]) / (T[i + 1][0] - T[i][0]);
        return T[i][1] + f * (T[i + 1][1] - T[i][1]);
      }
      return d < 10 ? 219 : 9;
    };
    const u1 = v.t1 / ndl(v.d1), u2 = v.t2 / ndl(v.d2), used = u1 + u2;
    return {
      tiles: [['المستهلك', 'Used', 100 * used, '%', 0],
              ['من المرحلة الأولى', 'From stage one', 100 * u1, '%', 0],
              ['المتبقي', 'Remaining', 100 * Math.max(0, 1 - used), '%', 0]],
      plot: {
        xr: [0, 60], yr: [0, 1.2], xl: ['الزمن الكلي', 'Total time'], xu: 'min',
        yl: ['الحد المستهلك', 'Limit used'], yu: '×',
        hlines: [{ y: 1, color: '#f87171', label: ['الحد', 'limit'] }],
        curves: [{ pts: LAB.series(0, 60, 60, t => Math.min(1.3, t * u1 / Math.max(0.001, v.t1) * (t <= v.t1 ? 1 : 1))), color: '#64748b', dash: [4, 4] },
                 { pts: [[0, 0], [v.t1, u1], [v.t1 + v.t2, used]], color: '#38e0c8' }],
        marks: [{ x: v.t1 + v.t2, y: used, label: ['غوصتك', 'your dive'], val: (100 * used).toFixed(0) + '%' }]
      }
    };
  }
});
