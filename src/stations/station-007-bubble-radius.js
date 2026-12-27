/* محطة 7 — حجم الفقاعة مع العمق
   بويل: نصف القطر يتناسب مع (p0/p)^(1/3) */
LAB.add({
  g: 'press', id: 'bubble-radius',
  t: ['الفقاعة مع العمق', 'A bubble with depth'],
  idea: ['فقاعة عند ٣٠ متراً لها ثلث حجمها عند السطح، ونصف قطرها ٦٩٪ فقط. الفرق بين الحجم ونصف القطر يخدع العين.',
         'A bubble at 30 m has a third of its surface volume, but 69% of its radius. The gap between volume and radius fools the eye.'],
  plain: {
    "ar": [
      "الفقاعة اللي بتطلع من المنظّم عند 20 متر مش هي الفقاعة اللي بتوصل السطح. تحت الماء الغاز مضغوط، فبياخد حجم صغير؛ وكل ما تطلع يقل الضغط عليه فيتمدد. العلاقة دي اسمها قانون بويل: الضغط مضروب في الحجم بيفضل ثابت طول ما الحرارة ما اتغيرتش، فلو الضغط قل، الحجم لازم يزيد بنفس النسبة.",
      "خدها زي كيس شيبسي مقفول أخدته معاك في الطيارة: على الأرض منفوخ عادي، وفي الجو بيانتفخ أكتر لأن الضغط برة قل. الفقاعة هي الكيس نفسه، بس في اتجاه عكسي وأنت نازل: الضغط بيزيد، فالحجم يصغر.",
      "الضغط عند 20 متر = 1.013 + 0.1006 × 20 = 3.02 بار، والضغط عند السطح 1.013. نسبة الحجم = 1.013 ÷ 3.02 = 0.335، يعني الفقاعة عند 20 متر حجمها تلت حجمها على السطح. نصف القطر مش بيتبع نفس النسبة، لأنه بيتغير بالجذر التكعيبي: 4 مم × (0.335)^(1/3) = 2.78 مم، وده 69% من الأصل. الشاشة بتعرض التلاتة مع بعض: نصف القطر 2.78 مم، ونسبة الحجم 0.34، ونسبة نصف القطر 0.69.",
      "الفهم ده هو اللي بيخلي الغواص يحترم الصعود البطيء: رئة مليانة هوا عند 10 متر بتبقى ضعف حجمها على السطح. نفس الرقم اللي بيوصف فقاعة صغيرة بيوصف رئتك، وده الفرق بين صعود هادي وحادثة."
    ],
    "en": [
      "A bubble leaving the regulator at 20 metres is not the bubble that reaches the surface. Under water the gas is compressed and takes a small volume; as it rises the pressure on it falls and it expands. That relation is Boyle's law: pressure times volume stays constant as long as temperature does, so if pressure falls, volume must rise by the same ratio.",
      "Like a sealed bag of crisps taken on a flight: puffed normally on the ground and puffier in the air because the outside pressure dropped. The bubble is that bag, only in reverse as you descend: pressure rises and the volume shrinks.",
      "Pressure at 20 metres = 1.013 + 0.1006 × 20 = 3.02 bar, against 1.013 at the surface. The volume ratio is 1.013 ÷ 3.02 = 0.335, so a bubble at 20 metres holds a third of its surface volume. The radius does not follow the same ratio, because it changes with the cube root: 4 mm × (0.335)^(1/3) = 2.78 mm, which is 69% of the original. The screen shows all three together: radius 2.78 mm, volume ratio 0.34, radius ratio 0.69.",
      "That is what makes a diver respect a slow ascent: a full lung at 10 metres is twice its volume at the surface. The same number that describes a small bubble describes your lung, and the difference between a quiet ascent and an accident sits there."
    ]
  },
  eq: 'p₁·V₁ = p₂·V₂   ·   r₂ = r₁·(p₁/p₂)^(1/3)',
  simp: ['درجة الحرارة ثابتة، وضغط الغاز داخل الفقاعة يساوي ضغط الماء المحيط (تجاهلنا التوتر السطحي).',
         'Temperature is constant, and the pressure inside the bubble equals the surrounding water (surface tension ignored).'],
  take: ['نصف القطر يتغير بجذر تكعيبي، فتبدو الفقاعات أكبر مما هي عليه بالحجم؛ لا تحكم على الحجم من الشكل.',
         'Radius changes with the cube root, so bubbles look bigger than their volume suggests; do not judge volume by the shape.'],
  src: 'Boyle, R. (1662); US Navy Diving Manual Vol.1, §2-2.1',
  ctrl: [['d', 'العمق', 'Depth', 0, 60, 1, 20, 'm'], ['r', 'نصف القطر عند السطح', 'Radius at surface', 1, 10, 0.5, 4, 'mm']],
  calc(v) {
    const P = LAB.K.p0 + LAB.K.rho * LAB.K.g * v.d / 1e5;
    const ratio = LAB.K.p0 / P, r = v.r * Math.pow(ratio, 1 / 3);
    return {
      tiles: [['نصف القطر هنا', 'Radius here', r, 'mm', 2],
              ['نسبة الحجم', 'Volume ratio', ratio, '×', 2],
              ['نسبة نصف القطر', 'Radius ratio', Math.pow(ratio, 1 / 3), '×', 2]],
      plot: {
        xr: [0, 60], yr: [0, 1.1], xl: ['العمق', 'Depth'], xu: 'm', yl: ['النسبة إلى السطح', 'Ratio to surface'], yu: '×', legend: true,
        curves: [
          { pts: LAB.series(0, 60, 60, d => LAB.K.p0 / (LAB.K.p0 + LAB.K.rho * LAB.K.g * d / 1e5)), color: '#38e0c8', name: ['الحجم', 'volume'] },
          { pts: LAB.series(0, 60, 60, d => Math.pow(LAB.K.p0 / (LAB.K.p0 + LAB.K.rho * LAB.K.g * d / 1e5), 1 / 3)), color: '#f59e0b', dash: [5, 4], name: ['نصف القطر', 'radius'] }
        ],
        marks: [{ x: v.d, y: Math.pow(ratio, 1 / 3), color: '#f59e0b' }]
      }
    };
  }
});
