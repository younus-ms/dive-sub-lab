/* ============================================================
   مكتبة الرسم
   نصوص آمنة الاتجاه (كل قطعة نص لوحدها) + محاور + منحنيات + أشكال
   ============================================================ */
var L = (function () {
  'use strict';
  var INK = '#dbeafe', DIM = '#8fb3cc', GRID = '#17324a', ACC = '#38e0c8';

  function font(size, bold) { return (bold ? '600 ' : '') + size + 'px "Noto Kufi Arabic","Noto Sans",system-ui,sans-serif'; }

  /* نص عادي: اللغة تحدد اتجاهه. النص العربي الخالص يرسم صحيحاً، واللاتيني أيضاً. */
  function text(ctx, x, y, s, lang, align, o) {
    o = o || {};
    ctx.save();
    ctx.font = font(o.size || 13, o.bold);
    ctx.fillStyle = o.color || INK;
    ctx.textBaseline = o.base || 'alphabetic';
    ctx.direction = 'ltr';
    ctx.textAlign = align === 'center' ? 'center' : align === 'right' ? 'right' : 'left';
    ctx.fillText(s, x, y);
    ctx.restore();
  }

  /* نص مختلط: قطع منفصلة، كل قطعة خالصة (عربي أو لاتيني/رقمي)، تُرتَّب يدوياً
     حتى لا يعيد محرك الاتجاه ترتيب الأرقام والمعادلات داخل الجملة العربية. */
  function mix(ctx, x, y, pieces, o) {
    o = o || {};
    ctx.save();
    ctx.font = font(o.size || 13, o.bold);
    ctx.fillStyle = o.color || INK;
    ctx.textBaseline = o.base || 'alphabetic';
    ctx.direction = 'ltr';
    var gap = o.gap || 0;
    var ws = pieces.map(function (p) { return ctx.measureText(p).width; });
    var total = ws.reduce(function (a, b) { return a + b; }, 0) + gap * (pieces.length - 1);
    var rtl = (o.rtl !== undefined) ? o.rtl : (LAB.lang === 'ar');
    var start = x;
    if (o.align === 'right') start = x - total;
    else if (o.align === 'center') start = x - total / 2;
    if (rtl) {
      ctx.textAlign = 'right';
      var cur = start + total;
      for (var i = 0; i < pieces.length; i++) { ctx.fillText(pieces[i], cur, y); cur -= ws[i] + gap; }
    } else {
      ctx.textAlign = 'left';
      var c2 = start;
      for (var j = 0; j < pieces.length; j++) { ctx.fillText(pieces[j], c2, y); c2 += ws[j] + gap; }
    }
    ctx.restore();
  }

  /* ---------- محاور وأرقام ---------- */
  function niceTicks(min, max, count) {
    if (!(isFinite(min) && isFinite(max)) || max === min) return [min];
    var span = max - min, step = Math.pow(10, Math.floor(Math.log10(span / count)));
    var err = (span / count) / step;
    if (err >= 7.5) step *= 10; else if (err >= 3.5) step *= 5; else if (err >= 1.5) step *= 2;
    var out = [], v = Math.ceil(min / step) * step;
    for (; v <= max + step * 1e-6; v += step) out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
    return out;
  }
  function tickFmt(v, step) {
    if (v === 0) return '0';
    var a = Math.abs(v);
    if (a >= 1e5 || (a < 1e-3 && a > 0)) return v.toExponential(0).replace('e+', 'e');
    var d = step >= 1 ? 0 : step >= 0.1 ? 1 : step >= 0.01 ? 2 : 3;
    return v.toFixed(d);
  }

  /* ---------- منحنى عام ---------- */
  function plot(ctx, box, spec, lang) {
    var x0 = box.x, y0 = box.y, w = box.w, h = box.h;
    var xr = (spec.xr || [0, 1]).slice(), yr = (spec.yr || [0, 1]).slice();
    var pad = 4;
    // توسيع تلقائي للمدى حتى لا يُقطع أي منحنى أو علامة
    if (spec.fit !== false) {
      var lo = Infinity, hi = -Infinity, xlo = Infinity, xhi = -Infinity;
      (spec.curves || []).forEach(function (c) {
        (c.pts || []).forEach(function (p) {
          if (!isFinite(p[0]) || !isFinite(p[1])) return;
          if (p[1] < lo) lo = p[1]; if (p[1] > hi) hi = p[1];
          if (p[0] < xlo) xlo = p[0]; if (p[0] > xhi) xhi = p[0];
        });
      });
      (spec.marks || []).forEach(function (m) {
        if (isFinite(m.y)) { if (m.y < lo) lo = m.y; if (m.y > hi) hi = m.y; }
        if (isFinite(m.x)) { if (m.x < xlo) xlo = m.x; if (m.x > xhi) xhi = m.x; }
      });
      if (isFinite(hi) && hi > yr[1]) yr[1] = hi + (hi - yr[0]) * 0.06;
      if (isFinite(lo) && lo < yr[0]) yr[0] = lo - (yr[1] - lo) * 0.04;
      if (isFinite(xhi) && xhi > xr[1]) xr[1] = xhi + (xhi - xr[0]) * 0.02;
      if (isFinite(xlo) && xlo < xr[0]) xr[0] = xlo - (xr[1] - xlo) * 0.02;
    }
    function X(v) { return x0 + (v - xr[0]) / (xr[1] - xr[0]) * w; }
    function Y(v) { return y0 + h - (v - yr[0]) / (yr[1] - yr[0]) * h; }

    ctx.save();
    ctx.fillStyle = 'rgba(6,24,38,0.65)';
    ctx.fillRect(x0 - pad, y0 - pad, w + pad * 2, h + pad * 2);

    // شبكة
    var xt = spec.xticks || niceTicks(xr[0], xr[1], spec.xtickCount || 6);
    var yt = spec.yticks || niceTicks(yr[0], yr[1], spec.ytickCount || 5);
    ctx.strokeStyle = GRID; ctx.lineWidth = 1;
    var xs = xt.length > 1 ? (xt[1] - xt[0]) : 1, ys = yt.length > 1 ? (yt[1] - yt[0]) : 1;
    yt.forEach(function (v) {
      ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x0 + w, Y(v)); ctx.stroke();
    });
    xt.forEach(function (v) {
      ctx.beginPath(); ctx.moveTo(X(v), y0); ctx.lineTo(X(v), y0 + h); ctx.stroke();
    });
    // إطار
    ctx.strokeStyle = '#2a4a63';
    ctx.strokeRect(x0, y0, w, h);

    // أرقام المحاور
    ctx.font = font(11);
    yt.forEach(function (v) {
      text(ctx, x0 - 6, Y(v) + 4, tickFmt(v, ys), lang, 'right', { size: 11, color: DIM });
    });
    xt.forEach(function (v) {
      text(ctx, X(v), y0 + h + 15, tickFmt(v, xs), lang, 'center', { size: 11, color: DIM });
    });

    // أسماء المحاور
    if (spec.xl) {
      var xlx = x0 + w / 2, xly = y0 + h + 32;
      var pieces = (lang === 'ar') ? [spec.xl[0]] : [spec.xl[1]];
      if (spec.xu) pieces.push(' (' + spec.xu + ')');
      mix(ctx, xlx, xly, pieces, { align: 'center', size: 12, color: DIM, gap: 3 });
    }
    if (spec.yl) {
      ctx.save();
      ctx.translate(x0 - 46, y0 + h / 2);
      ctx.rotate(-Math.PI / 2);
      var py = (lang === 'ar') ? [spec.yl[0]] : [spec.yl[1]];
      if (spec.yu) py.push(' (' + spec.yu + ')');
      mix(ctx, 0, 0, py, { align: 'center', size: 12, color: DIM, gap: 3 });
      ctx.restore();
    }

    // خطوط أفقية/رأسية مساعدة
    (spec.hlines || []).forEach(function (l) {
      ctx.save();
      ctx.strokeStyle = l.color || '#f59e0b'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(x0, Y(l.y)); ctx.lineTo(x0 + w, Y(l.y)); ctx.stroke();
      ctx.restore();
      if (l.label) {
        var lp = (lang === 'ar') ? [l.label[0]] : [l.label[1]];
        if (l.val !== undefined) lp.push(' ' + l.val);
        mix(ctx, x0 + w - 4, Y(l.y) - 5, lp, { align: 'right', size: 11, color: l.color || '#f59e0b', gap: 4 });
      }
    });
    (spec.vlines || []).forEach(function (l) {
      ctx.save();
      ctx.strokeStyle = l.color || '#f59e0b'; ctx.lineWidth = 1.2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.moveTo(X(l.x), y0); ctx.lineTo(X(l.x), y0 + h); ctx.stroke();
      ctx.restore();
    });

    // المنحنيات
    (spec.curves || []).forEach(function (c) {
      if (!c.pts || !c.pts.length) return;
      ctx.save();
      ctx.beginPath();
      ctx.strokeStyle = c.color || ACC;
      ctx.lineWidth = c.w || 2.2;
      if (c.dash) ctx.setLineDash(c.dash);
      var started = false;
      c.pts.forEach(function (p) {
        if (!isFinite(p[0]) || !isFinite(p[1])) { started = false; return; }
        var px = X(p[0]), py = Y(p[1]);
        if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
      });
      ctx.stroke();
      if (c.fill) {
        ctx.lineTo(X(c.pts[c.pts.length - 1][0]), y0 + h);
        ctx.lineTo(X(c.pts[0][0]), y0 + h);
        ctx.closePath();
        ctx.fillStyle = c.fill; ctx.fill();
      }
      ctx.restore();
    });

    // نقاط/علامات
    (spec.marks || []).forEach(function (m) {
      if (!isFinite(m.x) || !isFinite(m.y)) return;
      var px = X(m.x), py = Y(m.y);
      ctx.save();
      ctx.fillStyle = m.color || '#f97316';
      ctx.beginPath(); ctx.arc(px, py, m.r || 4.5, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();
      if (m.label) {
        var pieces = (lang === 'ar') ? [m.label[0]] : [m.label[1]];
        if (m.val !== undefined) pieces.push(String(m.val));
        var lx = px + (m.dx === undefined ? 10 : m.dx), ly = py + (m.dy === undefined ? -12 : m.dy);
        ctx.save();
        ctx.font = font(12);
        var tw = pieces.reduce(function (a, q) { return a + ctx.measureText(q).width; }, 0) + 3 * (pieces.length - 1);
        var lw = (m.align === 'right') ? lx - tw : (m.align === 'center' ? lx - tw / 2 : lx);
        if (m.align === 'right') lw = lx - tw; else if (m.align === 'center') lw = lx - tw / 2; else lw = lx;
        ctx.fillStyle = 'rgba(5,18,28,0.82)';
        ctx.fillRect(lw - 4, ly - 12, tw + 8, 17);
        ctx.restore();
        mix(ctx, lx, ly, pieces, { align: m.align || 'left', size: 12, color: m.color || '#fbbf24', gap: 3 });
      }
    });

    // مفتاح المنحنيات
    if (spec.legend) {
      var ly = y0 + 14;
      (spec.curves || []).forEach(function (c) {
        if (!c.name) return;
        ctx.save();
        ctx.strokeStyle = c.color || ACC; ctx.lineWidth = 3;
        if (c.dash) ctx.setLineDash(c.dash);
        ctx.beginPath(); ctx.moveTo(x0 + 10, ly - 4); ctx.lineTo(x0 + 32, ly - 4); ctx.stroke();
        ctx.restore();
        mix(ctx, x0 + 38, ly, [(lang === 'ar') ? c.name[0] : c.name[1]], { size: 11, color: DIM });
        ly += 17;
      });
    }
    ctx.restore();
  }

  /* ---------- أشكال مساعدة ---------- */
  function rect(ctx, x, y, w, h, fill, stroke) {
    ctx.save();
    if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.strokeRect(x, y, w, h); }
    ctx.restore();
  }
  function circle(ctx, x, y, r, fill, stroke) {
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke(); }
    ctx.restore();
  }
  function line(ctx, x1, y1, x2, y2, color, w, dash) {
    ctx.save(); ctx.strokeStyle = color || INK; ctx.lineWidth = w || 1.5;
    if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
  }
  function arrow(ctx, x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), hl = 8;
    line(ctx, x1, y1, x2, y2, color, w || 2);
    ctx.save(); ctx.fillStyle = color || INK;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(a - 0.4), y2 - hl * Math.sin(a - 0.4));
    ctx.lineTo(x2 - hl * Math.cos(a + 0.4), y2 - hl * Math.sin(a + 0.4));
    ctx.closePath(); ctx.fill(); ctx.restore();
  }
  /* خلفية ماء متدرجة: من السطح (أعلى) إلى العمق */
  function water(ctx, x, y, w, h) {
    var g = ctx.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, '#0e3b5c');
    g.addColorStop(0.55, '#0a2740');
    g.addColorStop(1, '#061520');
    ctx.save(); ctx.fillStyle = g; ctx.fillRect(x, y, w, h); ctx.restore();
    // خط السطح
    line(ctx, x, y, x + w, y, '#5eead4', 1.4);
  }
  /* غواص: رأس + جسم + زعانف، مقياس s */
  function diver(ctx, x, y, s, color) {
    color = color || '#e2e8f0';
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(0, -10, 5, 0, 6.2832); ctx.fill();           // رأس
    ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(0, 12); ctx.stroke();   // الجسم
    ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(9, 0); ctx.stroke();    // الذراعان
    ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(-8, 26); ctx.moveTo(0, 12); ctx.lineTo(8, 26); ctx.stroke();
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath(); ctx.ellipse(-10, 27, 7, 3, -0.4, 0, 6.2832); ctx.fill();
    ctx.beginPath(); ctx.ellipse(10, 27, 7, 3, 0.4, 0, 6.2832); ctx.fill();
    ctx.restore();
  }
  /* غواصة مبسّطة: بدن + برج + دفة */
  function sub(ctx, x, y, s, color) {
    color = color || '#94a3b8';
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.ellipse(0, 0, 60, 13, 0, 0, 6.2832); ctx.fill();
    ctx.fillRect(-12, -22, 22, 12);                       // البرج
    ctx.fillRect(-62, -14, 8, 8);                          // دفة خلفية
    ctx.fillStyle = '#475569';
    ctx.fillRect(-4, -26, 2, 6);                           // منظار
    ctx.restore();
  }
  /* فقاعة */
  function bubble(ctx, x, y, r, color) {
    ctx.save();
    ctx.strokeStyle = color || 'rgba(147,197,253,0.85)';
    ctx.fillStyle = 'rgba(147,197,253,0.15)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  /* لوحة مفتاح صغيرة أعلى الرسم */
  function caption(ctx, w, s, lang, o) {
    o = o || {};
    var pieces = Array.isArray(s) ? ((lang === 'ar') ? s[0] : s[1]) : [s];
    mix(ctx, w - 14, o.y || 16, pieces, { align: 'right', size: o.size || 12, color: o.color || DIM, gap: 4 });
  }

  return {
    plot: plot, text: text, mix: mix, rect: rect, circle: circle, line: line, arrow: arrow,
    water: water, diver: diver, sub: sub, bubble: bubble, caption: caption,
    ticks: niceTicks, tickFmt: tickFmt, INK: INK, DIM: DIM, ACC: ACC
  };
})();
