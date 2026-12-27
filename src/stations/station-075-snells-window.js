/* محطة 75 — نافذة سنيل
   زاوية حرجة 48.6° تعني أن كل ما فوق الماء يتراءى في مخروط */
LAB.add({
  g: 'sub', id: 'snells-window',
  t: ['نافذة سنيل', 'Snell\'s window'],
  idea: ['من تحت الماء ترى السماء كلها في مخروط نصف زاويته ٤٨.٦ درجة؛ وخارجه لا ترى إلا انعكاس الماء.',
         'From underwater the whole sky appears inside a cone of half-angle 48.6°; outside it you see only reflected water.'],
  plain: {
    "ar": [
      "من تحت الماء، السماء كلها بتظهر في دايرة فوقك. السبب إن الضوء اللي جاي من برة بزاوية أكبر من الزاوية الحرجة بيتعكس بالكامل ويرجع في الماء، فاللي بيوصل عينك من فوق محصور في مخروط. نصف زاوية المخروط اسمه الزاوية الحرجة.",
      "زي ما تبص من جوه حوض سمك للدنيا فوق: كل حاجة برة بتظهر في دايرة في النص، وحواليها السطح بيبقى مرآة. الحوض الصغير نسخة مصغرة من البحر، والقناع بتاعك هو النافذة اللي بتشوف منها.",
      "المعادلة: الزاوية الحرجة = ظل عكسي (1 ÷ معامل الانكسار). بمعامل 1.333: الزاوية = 48.6 درجة. ونصف قطر الدايرة على السطح = العمق × ظل الزاوية. على 20 متر: 20 × 1.135 = 22.7 متر، وقطرها 45.4 متر. الشاشة بتعرض التلاتة، والرسم بيرسم المخروط على العمق اللي بتختاره.",
      "النافذة دي مش ظاهرة غريبة، هي هندسة: هي اللي بتفسر ليه السطح بيبان مرآة من تحت، وليه الغواص بيشوف الأسماك في دايرة صغيرة فوقه. والقناع المسطح بيوسّع المجال شوية لأنه بيغيّر الزوايا، لكنه بيزوّد التشويه في نفس الوقت."
    ],
    "en": [
      "Under water the whole sky appears inside a circle above you. Light arriving from outside at an angle greater than the critical angle is fully reflected back into the water, so everything reaching your eye from above is confined to a cone. The half angle of that cone is the critical angle.",
      "Like looking up from inside a fish tank: the world outside appears in a circle in the middle, and the surface around it becomes a mirror. The tank is a small copy of the sea, and your mask is the window you look through.",
      "The equation: critical angle = inverse tangent of (1 ÷ refractive index). At 1.333 the angle is 48.6 degrees. The radius of the circle on the surface is depth × tangent of that angle. At 20 metres: 20 × 1.135 = 22.7 metres, with a diameter of 45.4 metres. The screen shows all three, and the drawing plots the cone at whatever depth you set.",
      "The window is not a curiosity, it is geometry: it explains why the surface looks like a mirror from below, and why a diver sees fish inside a small circle overhead. A flat mask widens the field a little by changing the angles, at the cost of some distortion."
    ]
  },
  eq: 'θ_c = asin(1/n)   ·   n = 1.333 → 48.6°',
  simp: ['سطح مستوٍ وضوء أحادي اللون؛ لا نحسب الأمواج ولا الأجسام القريبة ولا العين نفسها.',
         'A flat surface and monochromatic light; waves, nearby objects and the eye itself are not modelled.'],
  take: ['النافذة تفسر لماذا يبدو السطح مرآة من الأسفل؛ والخوذة أو القناع يوسّعان المجال بصرياً.',
         'The window explains why the surface looks like a mirror from below; a mask or dome widens the view optically.'],
  src: 'Snell\'s law; Hecht, Optics 4th ed. §4.3 (total internal reflection)',
  ctrl: [['n', 'معامل الانكسار', 'Refractive index', 1.30, 1.50, 0.001, 1.333], ['d', 'عمق الرؤية', 'Viewing depth', 5, 60, 1, 20, 'm']],
  calc(v) {
    const tc = Math.asin(1 / v.n) * 180 / Math.PI;
    const radius = v.d * Math.tan(tc * Math.PI / 180);
    return {
      tiles: [['الزاوية الحرجة', 'Critical angle', tc, '°', 1],
              ['نصف قطر النافذة', 'Window radius', radius, 'm', 1],
              ['قطرها', 'Its diameter', radius * 2, 'm', 1]],
      draw(ctx, W, H, lang) {
        const cx = W / 2, surf = 62;
        L.water(ctx, 0, 0, W, H);
        L.line(ctx, 0, surf, W, surf, '#5eead4', 2);
        L.text(ctx, 12, 30, lang === 'ar' ? 'السطح' : 'surface', lang, 'left', { size: 11, color: '#5eead4' });
        const r = Math.min(W * 0.42, H * 0.9 * Math.tan(tc * Math.PI / 180));
        const by = H - 40;
        ctx.save();
        const g = ctx.createLinearGradient(0, surf, 0, by);
        g.addColorStop(0, 'rgba(147,197,253,0.35)');
        g.addColorStop(1, 'rgba(147,197,253,0.06)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(cx - r, surf); ctx.lineTo(cx + r, surf); ctx.lineTo(cx, by); ctx.closePath(); ctx.fill();
        ctx.restore();
        L.line(ctx, cx - r, surf, cx, by, 'rgba(147,197,253,0.5)', 1, [4, 4]);
        L.line(ctx, cx + r, surf, cx, by, 'rgba(147,197,253,0.5)', 1, [4, 4]);
        L.diver(ctx, cx, by - 26, 1.15, '#e2e8f0');
        L.mix(ctx, cx - r * 0.55, surf + 78, lang === 'ar' ? ['نصف القطر'] : ['radius'], { align: 'center', size: 12, color: L.DIM });
        L.mix(ctx, cx - r * 0.55, surf + 96, [(radius).toFixed(1) + ' m'], { align: 'center', size: 13, color: L.ACC });
        L.mix(ctx, cx - r - 8, surf + 22, [tc.toFixed(1) + '°'], { align: 'right', size: 12, color: '#fbbf24' });
      }
    };
  }
});
