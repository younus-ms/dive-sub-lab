/* محطة 42 — صمام الطلب والانخفاض
   Δp = ρ·(Q/(Cd·A))²/2 ؛ كثافة الغاز ترفع الانخفاض */
LAB.add({
  g: 'equip', id: 'second-stage',
  t: ['صمام الطلب', 'The demand valve'],
  idea: ['كل نفس يمر عبر فتحة صغيرة. الانخفاض اللازم يزيد بمربع معدل التدفق وبكثافة الغاز، أي بضغط العمق.',
         'Every breath passes a small orifice. The pressure drop rises with the square of flow and with gas density, meaning with depth.'],
  plain: {
    "ar": [
      "كل نفس بيمر من فتحة صغيرة جوه المنظّم. عشان الغاز يعدي من الفتحة دي، لازم الضغط ينزل شوية، والانخفاض ده هو اللي بتعمله عضلات تنفسك. وكل ما التدفق يزيد، الانخفاض يزيد بمربع الزيادة: الضعف في التدفق يعني أربع أضعاف في المجهود.",
      "زي مية في خرطوم: لو عايز مية أكتر، لازم تضغط أكتر، والضغط اللي بتحتاجه بيزيد بسرعة مش بالتناسب. الفتحة الصغيرة في المنظّم هي الخرطوم، والضغط اللي بتحتاجه هو مجهود نفسك.",
      "المعادلة: الانخفاض = نصف × كثافة الغاز × (التدفق ÷ (معامل التصريف × المساحة)) تربيع. على 30 متر الكثافة = 4.79 كجم للمتر المكعب، وبفتحة 1.2 سنتيمتر مربع وتدفق 60 لتر في الدقيقة: السرعة = 13.9 متر في الثانية، والانخفاض = 0.5 × 4.79 × 13.9² = 4.62 مللي بار. والشاشة بتعرض الانخفاض والكثافة ومضاعفها عن السطح 3.98.",
      "4.6 مللي بار مش رقم كبير، لكنه بيكبر مع الكثافة ومع التدفق، والتدفق نفسه بيكبر لو مجهودك زاد. عشان كده جهد التنفس بيبقى مشكلة حقيقية في العمق، ومش مشكلة في المنظّم لوحده، لأن نص المشكلة في اللي بيتنفس."
    ],
    "en": [
      "Every breath passes through a small orifice inside the regulator. For the gas to get through that opening the pressure has to drop a little, and that drop is what your breathing muscles pay for. As flow rises the drop rises with the square of the flow: double the flow and you need four times the effort.",
      "Like water through a hose: want more water and you have to push harder, and the pressure you need climbs much faster than the flow. The orifice in the regulator is the hose, and the pressure you need is the effort in your chest.",
      "The equation: drop = half × gas density × (flow ÷ (discharge coefficient × area)) squared. At 30 metres density is 4.79 kg per cubic metre, and with a 1.2 square centimetre orifice at 60 litres per minute: velocity = 13.9 metres per second, and the drop = 0.5 × 4.79 × 13.9² = 4.62 millibar. The screen shows the drop, the density and the 3.98 multiple over the surface.",
      "4.6 millibar is not a large number, but it grows with density and with flow, and flow grows when you work harder. That is why breathing effort becomes a real problem at depth, and why it is not the regulator's problem alone: half of it is the person breathing."
    ]
  },
  eq: 'Δp = ρ·(Q/(C_d·A))²/2   ·   Q in m³/s, ρ from p·M/(R·T)',
  simp: ['تدفق ثابت بلا دوامات، ومعامل تصريف ٠.٦؛ لا نحسب الصمام الثاني كاملاً ولا مرونة الحجاب.',
         'Steady flow with no turbulence and a 0.6 discharge coefficient; the full second stage and diaphragm stiffness are not modelled.'],
  take: ['جهد التنفس يزداد مع العمق حتى مع منظّم جيد؛ هذا سبب استخدم الهيليوم في الأعماق.',
         'Breathing effort rises with depth even on a good regulator; that is why helium is used deep.'],
  src: 'Harlow, V. Scuba Regulator Maintenance; Anthony & Mitchell (2010), gas density and work of breathing',
  ctrl: [['d', 'العمق', 'Depth', 0, 60, 1, 30, 'm'], ['Q', 'معدل التدفق', 'Flow rate', 20, 120, 5, 60, 'L/min'],
         ['A', 'مساحة الفتحة', 'Orifice area', 0.5, 2.5, 0.1, 1.2, 'cm²']],
  calc(v) {
    const P = LAB.K.p0 + 0.1006 * v.d;
    const rho = P * 1e5 * LAB.K.M_air / (LAB.K.R * LAB.K.T);
    const Q = v.Q / 1000 / 60, A = v.A * 1e-4, Cd = 0.6;
    const dp = rho * Math.pow(Q / (Cd * A), 2) / 2;   // باسكال
    return {
      tiles: [['انخفاض الضغط', 'Pressure drop', dp / 100, 'mbar', 2],
              ['كثافة الغاز', 'Gas density', rho, 'kg/m³', 2],
              ['نسبة إلى السطح', 'Times surface', dp / (1.204 * Math.pow(Q / (Cd * A), 2) / 2), '×', 2]],
      plot: {
        xr: [0, 60], yr: [0, 12], xl: ['العمق', 'Depth'], xu: 'm', yl: ['انخفاض الضغط', 'Pressure drop'], yu: 'mbar',
        curves: [{ pts: LAB.series(0, 60, 60, d => {
          const r = (LAB.K.p0 + 0.1006 * d) * 1e5 * LAB.K.M_air / (LAB.K.R * LAB.K.T);
          return r * Math.pow(Q / (Cd * A), 2) / 2 / 100;
        }), color: '#38e0c8' }],
        marks: [{ x: v.d, y: dp / 100, label: ['هنا', 'here'], val: (dp / 100).toFixed(1) + ' mbar' }]
      }
    };
  }
});
