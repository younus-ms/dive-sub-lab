# SOURCES — per-station reference and simplification

Every station names where its physics comes from and exactly what was reduced. Where a model is a teaching simplification rather than a published formula, the station and this file both say so. Numbers on screen are computed from the equation at render time; no value is stored.

# SOURCES — مرجع كل محطة وما تم تبسيطه

كل محطة تذكر مصدر فيزيائها وما تم تبسيطه بالضبط. وحيث يكون النموذج تبسيطاً تعليمياً لا معادلة منشورة، تذكر المحطة وهذا الملف ذلك صراحة. الأرقام على الشاشة تُحسب من المعادلة وقت العرض ولا تُخزَّن.

## 1. Pressure with depth · الضغط مع العمق

**Equation:** `p_abs = p₀ + ρ·g·h   ·   ρ = 1025 kg/m³, g = 9.81 m/s², p₀ = 1.013 bar`

**Reference:** OpenStax College Physics, §11.4 (2016); US Navy Diving Manual Vol.1, §2-1.1

**Simplified:** Density is held constant with depth (it really rises slightly with pressure and falls with temperature), and gravity is constant.

**مبسَّط:** الكثافة ثابتة مع العمق (في الحقيقة تزيد قليلاً بالضغط وتقل بالحرارة)، والجاذبية ثابتة.

## 2. Absolute vs gauge pressure · المطلق والمانومتري

**Equation:** `p_abs = p_gauge + p_atm   ·   p_atm = 1.013 bar`

**Reference:** US Navy Diving Manual Vol.1, §2-1; PADI Open Water Diver Manual, ch.4

**Simplified:** Atmospheric pressure is treated as fixed; its change with weather or altitude is ignored here.

**مبسَّط:** الضغط الجوي ثابت مع العمق داخل الماء؛ تغيّره مع الطقس أو الارتفاع مُهمَل هنا.

## 3. Seawater vs fresh water · ماء البحر والماء العذب

**Equation:** `F_b = ρ·V·g   ·   ρ = 1000 (fresh) / 1010 (brackish) / 1025 (sea) kg/m³`

**Reference:** OpenStax College Physics, §11.4; NOAA Diving Manual, 4th ed., ch.2

**Simplified:** Salinity and temperature are fixed; the effect of depth on density is not included here.

**مبسَّط:** الملوحة والحرارة ثابتتان؛ لا نحسب تأثير العمق على الكثافة هنا.

## 4. Archimedes principle · قاعدة أرخميدس

**Equation:** `F_b = ρ·V·g   ·   W = m·g   ·   F_net = F_b − W`

**Reference:** OpenStax College Physics, §11.5; Archimedes, On Floating Bodies

**Simplified:** The object is rigid and closed, and its volume does not change with depth.

**مبسَّط:** الجسم صلب ومغلق تماماً، والحجم لا يتغير مع العمق.

## 5. Lead needed for neutral · الوزن المطلوب للاتزان

**Equation:** `m_lead = B_body + B_suit + B_tank − m_gear   ·   ρ_lead ≈ 11340 kg/m³`

**Reference:** PADI Open Water Diver Manual, ch.4; NOAA Diving Manual, ch.5 (weighting)

**Simplified:** Lead is counted as kilograms in water (88.5% of its air weight), and the suit is not compressed here.

**مبسَّط:** الرصاص يُحسب ككيلوجرامات في الماء مباشرة (وزنه في الماء ٨٨.٥٪ من وزنه في الهواء)، والبدلة لا تنضغط هنا.

## 6. Wetsuit compression · انضغاط البدلة والطفو

**Equation:** `V(d) = V_solid + V_gas·p₀/p(d)   ·   B(d) = (V_solid + V_gas·p₀/p(d))·ρ`

**Reference:** PADI Open Water Diver Manual (buoyancy control); NOAA Diving Manual, ch.5

**Simplified:** The solid part keeps its volume and the gas follows Boyle exactly; water uptake by the suit and ageing are not included.

**مبسَّط:** الجزء الصلب ثابت الحجم، والغاز يتبع بويل تماماً؛ لا نحسب امتصاص الماء للبدلة ولا انكماش النيوبرين مع العمر.

## 7. A bubble with depth · الفقاعة مع العمق

**Equation:** `p₁·V₁ = p₂·V₂   ·   r₂ = r₁·(p₁/p₂)^(1/3)`

**Reference:** Boyle, R. (1662); US Navy Diving Manual Vol.1, §2-2.1

**Simplified:** Temperature is constant, and the pressure inside the bubble equals the surrounding water (surface tension ignored).

**مبسَّط:** درجة الحرارة ثابتة، وضغط الغاز داخل الفقاعة يساوي ضغط الماء المحيط (تجاهلنا التوتر السطحي).

## 8. How much floats below? · كم يغمر الجسم؟

**Equation:** `V_sub/V = ρ_body/ρ_water   ·   freeboard = 1 − V_sub/V`

**Reference:** OpenStax College Physics, §11.5; Archimedes, On Floating Bodies, prop.5

**Simplified:** The body has uniform density and fixed shape; surface tension and tilt are ignored.

**مبسَّط:** الجسم متجانس الكثافة وثابت الشكل؛ لا نحسب التوتر السطحي ولا ميل الجسم.

## 9. Buoyancy of a tank · طفو الأسطوانة

**Equation:** `B = ρ·(V_steel + V_int)·g   ·   m_air = p·V_int·M/(R·T)`

**Reference:** PADI Equipment Manual; Luxfer steel cylinder data (12 L, 14.0 kg empty)

**Simplified:** Air is an ideal gas and the internal volume does not change with pressure (steel expansion is negligible here).

**مبسَّط:** الهواء غاز مثالي، وحجم الأسطوانة الداخلي لا يتغير بالضغط (الصلب لا يتمدد عملياً هنا).

## 10. Force of water on you · قوة الماء على جسمك

**Equation:** `F = p_gauge·A   ·   p_gauge = ρ·g·h`

**Reference:** OpenStax College Physics, §11.4; US Navy Diving Manual Vol.1, §2-1

**Simplified:** The body is a flat area of fixed size; pressure distribution over curves and tissue fluid pressure are not modelled.

**مبسَّط:** الجسم سطح مستوٍ بمساحة ثابتة؛ لا نحسب توزيع الضغط على الانحناءات ولا ضغط الأنسجة السائلة.

## 11. The BC bubble on ascent · فقاعة الـ BC عند الصعود

**Equation:** `V₂ = V₁·p₁/p₂   ·   B = ρ·V₂`

**Reference:** PADI Open Water Diver Manual (buoyancy); US Navy Diving Manual Vol.1, §2-2

**Simplified:** The air follows Boyle exactly and gas weight is ignored; fabric stretch and water drag are not modelled.

**مبسَّط:** الهواء يتبع بويل تماماً، ووزن الغاز مهمَل؛ لا نحسب تمدد النسيج ولا مقاومة الماء.

## 12. Mask squeeze · ضغط القناع على الوجه

**Equation:** `V(d) = V₀·p₀/p(d)   ·   ΔV = V₀·(p/p₀ − 1)`

**Reference:** NOAA Diving Manual, 4th ed., ch.3 (barotrauma); PADI Open Water Diver Manual

**Simplified:** The mask body itself does not compress; the whole shortfall is taken from the diver's face. Frame and silicone flex are ignored.

**مبسَّط:** القناع لا ينضغط هو نفسه؛ النقص كله يُدفع من وجه الغواص. تجاهلنا مرونة الإطار والسيليكون.

## 13. Force on the eardrum · القوة على طبلة الأذن

**Equation:** `Δp = ρ·g·Δh   ·   F = Δp·A   ·   A ≈ 55 mm²`

**Reference:** US Navy Diving Manual Vol.1, §3-2 (barotrauma); NOAA Diving Manual, ch.3

**Simplified:** The difference is taken over the eardrum area alone; bone flex and sound transmission are not modelled.

**مبسَّط:** الفرق يُحسب على مساحة الطبلة وحدها؛ لا نحسب مرونة العظم ولا انتقال الصوت.

## 14. A submarine hatch · فتحة الغواصة

**Equation:** `F = p_gauge·A   ·   p_gauge = ρ·g·h`

**Reference:** US Navy Diving Manual Vol.1, §2-1; submarine pressure-hull practice (see station 66)

**Simplified:** The hatch is flat and horizontal with uniform pressure; hull curvature and internal air pressure are not modelled.

**مبسَّط:** الفتحة مستوية وأفقية والضغط منتظم عليها؛ لا نحسب انحناء البدن ولا ضغط الماء داخل الغواصة.

## 15. A full lung at depth · رئة كاملة عند العمق

**Equation:** `p₁·V₁ = p₂·V₂   ·   V₂ = V₁·p₀/p(d)`

**Reference:** Boyle, R. (1662); US Navy Diving Manual Vol.1, §2-2; PADI Open Water Diver Manual

**Simplified:** Temperature is constant and the gas is ideal; gas dissolving into blood during the ascent is not modelled.

**مبسَّط:** الحرارة ثابتة والغاز مثالي؛ لا نحسب ذوبان الغاز في الدم أثناء الصعود.

## 16. Gas density and breathing work · كثافة الغاز وجهد التنفس

**Equation:** `ρ = p·M/(R·T)   ·   M = 0.02896 kg/mol, T = 293 K`

**Reference:** ISO 2533 standard atmosphere; Anthony & Mitchell (2010), Respiratory Physiology in Diving

**Simplified:** Air is an ideal gas at fixed temperature; gas viscosity and regulator design are not modelled.

**مبسَّط:** الهواء غاز مثالي، والحرارة ثابتة؛ لا نحسب لزوجة الغاز ولا تصميم المنظم.

## 17. Dalton: oxygen partial pressure · دالتون: ضغط الأكسجين

**Equation:** `pO₂ = F_O₂·p_abs   ·   air: F_O₂ = 0.21`

**Reference:** Dalton, J. (1801); NOAA Diving Manual, 4th ed., ch.4 (oxygen limits)

**Simplified:** The mix fraction is fixed and not consumed in this sum; water vapour in the lungs is ignored.

**مبسَّط:** الخليط ثابت النسبة ولا يستهلكه الجسم في هذه الحسبة؛ تجاهلنا بخار الماء في الرئة.

## 18. Maximum operating depth · أقصى عمق تشغيل

**Equation:** `MOD = (pO₂max/F_O₂ − 1)·10 m   ·   using 1 bar per 10 m`

**Reference:** NOAA Diving Manual, 4th ed., ch.4; IANTD Trimix/Advanced Nitrox standards

**Simplified:** The 10 m per bar rule is used (it is really 10.06 m in seawater); vapour pressure is ignored.

**مبسَّط:** نستخدم قاعدة ١٠ أمتار لكل بار (في الحقيقة ١٠.٠٦ م في ماء البحر)؛ لا نحسب ضغط البخار.

## 19. Blending nitrox · خلط النيتروكس

**Equation:** `F_O₂ = (p_O₂ + 0.21·(p_fill − p_O₂))/p_fill   ·   p_O₂ = p_fill·(F_O₂ − 0.21)/(1 − 0.21)`

**Reference:** NOAA Diving Manual, 4th ed., ch.4 (gas blending); PADI Enriched Air Diver Manual

**Simplified:** Mixing is ideal with no heat loss; humidity, gauge accuracy and final analysis are not modelled.

**مبسَّط:** الخلط مثالي بلا فقد حراري؛ لا نحسب أثر الرطوبة ولا دقة المقياس ولا تحليل الخليط النهائي.

## 20. Equivalent air depth · العمق المكافئ للهواء

**Equation:** `EAD = (F_N₂/0.79)·(d + 10) − 10   ·   F_N₂ = 1 − F_O₂`

**Reference:** NOAA Diving Manual, 4th ed., ch.4; PADI Enriched Air Diver Manual (EAD table)

**Simplified:** The 10 m per bar rule and a standard air table are used; individual half-time differences are not modelled.

**مبسَّط:** قاعدة ١٠ أمتار لكل بار، والجدول المستخدم جدول هواء قياسي؛ لا نحسب فروق نصف الزمن الفردية.

## 21. Equivalent narcotic depth · العمق المكافئ المخدّر

**Equation:** `END = (d + 10)·(1 − F_He) − 10   ·   treating O₂ as narcotic`

**Reference:** IANTD Trimix standards; NOAA Diving Manual, 4th ed., ch.4 (mixed gas)

**Simplified:** Oxygen is counted as narcotic like nitrogen (a common conservative choice); gas density effects and the depth limit are not included.

**مبسَّط:** نعتبر الأكسجين مخدّراً مثل النيتروجين (رأي متحفظ شائع)، ولا نحسب أثر كثافة الغاز ولا الحد الأقصى للعمق.

## 22. How much helium? · كم هيليوم أحتاج؟

**Equation:** `F_He = 1 − (END + 10)/(d + 10)`

**Reference:** IANTD Trimix standards; GUE Fundamentals of Better Diving (mix planning)

**Simplified:** The sum is purely geometric; the oxygen limit, mix density and helium cost are not included.

**مبسَّط:** الحساب هندسي بحت؛ لا يراعي حد الأكسجين ولا كثافة الخليط ولا تكلفة الهيليوم.

## 23. Gas consumption (SAC) · استهلاك الغاز SAC

**Equation:** `V_free = SAC·p_abs·t   ·   p_abs = p₀ + 0.1006·d`

**Reference:** PADI Open Water Diver Manual (SAC/RMV); US Navy Diving Manual Vol.1, §3-4

**Simplified:** Consumption is constant with depth and effort; in reality cold, current and stress raise it.

**مبسَّط:** الاستهلاك ثابت مع العمق والجهد؛ في الحقيقة يزيد مع البرد والتيار والشد العصبي.

## 24. How long the tank lasts · مدة الأسطوانة

**Equation:** `t = V_tank·(p_start − p_reserve)/(SAC·p_abs)`

**Reference:** PADI Open Water Diver Manual; NOAA Diving Manual, ch.5 (gas planning)

**Simplified:** Consumption is constant with no emergency reserve or ascent; tank temperature does not change.

**مبسَّط:** الاستهلاك ثابت ولا يوجد احتياطي طارئ ولا صعود؛ الأسطوانة لا تتغير حرارتها.

## 25. Tank pressure over a dive · ضغط الأسطوانة مع الوقت

**Equation:** `p(t) = p₀ − (SAC·p_abs/V_tank)·t`

**Reference:** US Navy Diving Manual Vol.1, §3-4; PADI Open Water Diver Manual

**Simplified:** Consumption is constant and temperature fixed (a real tank cools, dropping pressure without losing gas).

**مبسَّط:** الاستهلاك ثابت، والحرارة ثابتة (الأسطوانة تبرد فعلاً فينخفض الضغط دون فقد غاز).

## 26. Gas reserve for the ascent · احتياطي الغاز للصعود

**Equation:** `V = SAC·[p(d)·1 + Σ p(d_i)·Δt_i + p(5)·3]`

**Reference:** GUE Fundamentals of Better Diving (gas planning); US Navy Diving Manual Vol.1, §3-4

**Simplified:** Ascent at 10 m/min with no decompression stops, one minute of problem solving at the bottom; no gas for a buddy is included.

**مبسَّط:** الصعود ١٠ م/دقيقة بلا توقف تخفيف، والمشكلة دقيقة واحدة في القاع؛ لا نحسب غازاً للشريك.

## 27. Tissue loading (Haldane) · تحميل النسيج بالنيتروجين

**Equation:** `P(t) = P_alv + (P₀ − P_alv)·e^(−t·ln2 / t½)   ·   P_alv = (p_abs − 0.0627)·0.79`

**Reference:** Haldane, J.S. (1908), J. Hyg. 8:342; Buhlmann, Tauchmedizin (ZH-L16)

**Simplified:** One tissue only, alveolar pressure fixed, and the body does not consume nitrogen. Real tables use 16 compartments.

**مبسَّط:** نسيج واحد فقط، وضغط الحويصلة ثابت، ولا يستهلك الجسم النيتروجين. الجداول الحقيقية تستخدم ١٦ نسيجاً.

## 28. Half-times change everything · نصف الزمن يغيّر كل شيء

**Equation:** `P_i(t) = P_alv + (P₀ − P_alv)·e^(−t·ln2/t½_i)`

**Reference:** Buhlmann, Tauchmedizin (ZH-L16 coefficients); US Navy Diving Manual Vol.1, ch.9

**Simplified:** All tissues share one alveolar pressure with no variable blood flow; real tables give each compartment its own M-values.

**مبسَّط:** نفس ضغط الحويصلة لكل الأنسجة، ولا تدفق دم متغير؛ الجداول الحقيقية تعطي كل نسيج معاملات M خاصة.

## 29. The gradient you can carry · الفرق المسموح

**Equation:** `G = P_tissue − p_amb   ·   allowed G ≈ 0.99 bar (model assumption)`

**Reference:** Workman, R.D. (1965), permissible supersaturation; Buhlmann, Tauchmedizin

**Simplified:** One fixed limit for all tissues; in reality the limit changes with half-time (M-values). This number is for illustration, not planning.

**مبسَّط:** حد ثابت لكل الأنسجة؛ في الواقع يتغير الحد مع نصف الزمن (معاملات M). الرقم هنا للتوضيح لا للتخطيط.

## 30. No-stop limit from the table · حد بلا توقف من الجدول

**Equation:** `NDL: 10 m → 219 min · 20 m → 45 · 30 m → 20 · 40 m → 9   (table, linear between rows)`

**Reference:** PADI Recreational Dive Planner (2008), no-decompression limits table; US Navy Diving Manual Vol.1, ch.9 (comparison)

**Simplified:** Table values are read and linearly interpolated between listed depths; the model is not re-derived and repetitive dives are not included.

**مبسَّط:** قيم الجدول تُقرأ وتُداخَل خطياً بين الأعماق المعلنة؛ لا نعيد اشتقاق النموذج ولا نحسب الغوصات المتكررة.

## 31. Ascent rate · سرعة الصعود

**Equation:** `Δp/Δt = rate·0.1006 bar/min   ·   relative = (rate·0.1006)/p_abs`

**Reference:** US Navy Diving Manual Vol.1, §9-11; PADI Open Water Diver Manual (ascent rate)

**Simplified:** The ascent is steady and density constant; bubble behaviour and the surface pause are not modelled.

**مبسَّط:** الصعود منتظم والكثافة ثابتة؛ لا نحسب أثر الفقاعات ولا التوقف عند السطح.

## 32. The safety stop · وقفة الأمان

**Equation:** `P_stop = P_alv(5) + (P_end − P_alv(5))·e^(−t·ln2/t½)`

**Reference:** US Navy Diving Manual Vol.1, §9-12; DAN Europe safety-stop guidance

**Simplified:** The stop is at a fixed 5 m and a single tissue; microbubbles and individual variation are not modelled.

**مبسَّط:** الوقفة عند ضغط ثابت ٥ أمتار، والنسيج واحد؛ لا نحسب الفقاعات الدقيقة ولا التغيرات الفردية.

## 33. The decompression ceiling · سقف التخفيف

**Equation:** `ceiling = (P_tissue − G_max − p₀)/0.1006`

**Reference:** US Navy Diving Manual Vol.1, ch.9; Buhlmann, Tauchmedizin (ceiling concept)

**Simplified:** A fixed 0.99 bar allowance and a single tissue; real tables use per-compartment M-values and multiple stops.

**مبسَّط:** فرق مسموح ثابت ٠.٩٩ بار ونسيج واحد؛ الجداول الحقيقية تستخدم معاملات M لكل نسيج وتوقفاً متعدداً.

## 34. Residual nitrogen · النيتروجين المتبقي

**Equation:** `P(t) = P_surf + (P_end − P_surf)·e^(−t·ln2/t½)`

**Reference:** PADI Recreational Dive Planner (repetitive dives); US Navy Diving Manual Vol.1, ch.9

**Simplified:** The tissue decays toward surface air pressure only and the second dive has not started; a full repetitive table is not computed.

**مبسَّط:** النسيج يعود إلى ضغط الهواء عند السطح فقط، والغوصة الثانية لم تبدأ بعد؛ لا نحسب جدولاً متكرراً كاملاً.

## 35. How long between dives? · كم أنتظر بين الغوصتين؟

**Equation:** `t = t½·log₂(R₀/R_target)`

**Reference:** US Navy Diving Manual Vol.1, ch.9 (repetitive dive procedure)

**Simplified:** One tissue and a chosen target ratio; tables use the worst ratio across all compartments.

**مبسَّط:** نسيج واحد ونسبة هدف محددة؛ الجداول تستخدم النسبة الأسوأ بين كل الأنسجة.

## 36. Flying after diving · الطيران بعد الغوص

**Equation:** `G_cabin = P_tissue − 0.75   ·   must stay under 0.99 bar`

**Reference:** DAN flying-after-diving guidance; US Navy Diving Manual Vol.1, §9-13

**Simplified:** The cabin is at a fixed pressure and the climb is not modelled; a single tissue is used.

**مبسَّط:** الكابينة عند ضغط ثابت، ولا نحسب تغيّر الضغط أثناء الصعود؛ النموذج نسيج واحد.

## 37. Diving at altitude · الغوص على ارتفاع

**Equation:** `p(h) = 1.01325·(1 − 2.25577e−5·h)^5.25588   ·   d_eq = d·(p_sea/p_local)`

**Reference:** ICAO International Standard Atmosphere; US Navy Diving Manual Vol.1, §9-14 (altitude)

**Simplified:** Standard dry atmosphere with no local weather effect; this is the International Standard Atmosphere.

**مبسَّط:** جو قياسي جاف، ولا نحسب أثر البحيرة نفسها على ضغطها؛ معادلة الغلاف الجوي القياسي (ISA).

## 38. CNS oxygen clock · ساعة الأكسجين المركزية

**Equation:** `CNS% = 100·t / t_limit(pO₂)   ·   limit interpolated from the NOAA table`

**Reference:** NOAA Diving Manual, 4th ed., Table 4-2 (single exposure limits)

**Simplified:** Limits come from the table with linear interpolation; effort, cold, heat and individual sensitivity are not modelled.

**مبسَّط:** الحدود جدولية وتُداخَل خطياً؛ لا نحسب الجهد والبرد والحرارة ولا الحساسية الفردية.

## 39. Oxygen toxicity units · وحدات سمية الأكسجين

**Equation:** `OTU = t·((pO₂ − 0.5)/0.5)^(5/6)`

**Reference:** NOAA Diving Manual, 4th ed., §4-3 (OTU, REPEX method)

**Simplified:** The REPEX formula as adopted by NOAA; effort and recovery between dives are not modelled.

**مبسَّط:** صيغة REPEX المعتمدة في NOAA؛ لا نحسب أثر الجهد ولا التعافي بين الغوصات.

## 40. CO₂ scrubbing · تنظيف ثاني أكسيد الكربون

**Equation:** `2 LiOH + CO₂ → Li₂CO₃ + H₂O   ·   capacity = m·(44.01/47.90)`

**Reference:** US Navy Diving Manual Vol.1, §3-6 (CO₂ absorbents); NATO STANAG 1411 (lithium hydroxide)

**Simplified:** Absorption is complete up to saturation with no humidity or dead air channels; real canisters lose efficiency before saturation.

**مبسَّط:** امتصاص كامل حتى التشبع، بلا رطوبة ولا قنوات هواء ميتة؛ في الواقع تنخفض الكفاءة قبل التشبع.

## 41. The first stage · المرحلة الأولى

**Equation:** `p_IP = p_amb + 9.5 bar   ·   p_amb = p₀ + 0.1006·d`

**Reference:** PADI Equipment Manual; Harlow, V. (ed.) Scuba Regulator Maintenance (regulator IP)

**Simplified:** An ideal balanced regulator with fixed intermediate pressure; air flow, hose loss and water freezing are not modelled.

**مبسَّط:** منظّم موازن مثالي بضغط وسيط ثابت؛ لا نحسب تدفق الهواء ولا فقد الأنبوب ولا تجمّد الماء.

## 42. The demand valve · صمام الطلب

**Equation:** `Δp = ρ·(Q/(C_d·A))²/2   ·   Q in m³/s, ρ from p·M/(R·T)`

**Reference:** Harlow, V. Scuba Regulator Maintenance; Anthony & Mitchell (2010), gas density and work of breathing

**Simplified:** Steady flow with no turbulence and a 0.6 discharge coefficient; the full second stage and diaphragm stiffness are not modelled.

**مبسَّط:** تدفق ثابت بلا دوامات، ومعامل تصريف ٠.٦؛ لا نحسب الصمام الثاني كاملاً ولا مرونة الحجاب.

## 43. Work of breathing · جهد التنفس مع العمق

**Equation:** `P = Δp·Q   ·   Δp ∝ ρ·Q²   ·   ρ ∝ p_abs`

**Reference:** Anthony & Mitchell (2010), Respiratory Physiology of Diving; US Navy Diving Manual Vol.1, §3-4

**Simplified:** The same flow rate at every depth; in reality flow changes with effort and breathing pattern.

**مبسَّط:** نفس معدل التدفق في كل الأعماق؛ في الحقيقة يتغير التدفق مع الجهد ونمط التنفس.

## 44. Light absorption · امتصاص الضوء مع العمق

**Equation:** `I(z) = I₀·e^(−k·z)   ·   k: red 0.30, green 0.06, blue 0.02 per metre`

**Reference:** Jerlov, N.G. (1976), Marine Optics; NOAA Diving Manual, ch.2 (underwater light)

**Simplified:** Clear water with constant absorption coefficients; turbidity, scattering and eye sensitivity are not modelled.

**مبسَّط:** مياه صافية معامل امتصاصها ثابت؛ لا نحسب العكارة ولا تشتت الجزيئات ولا حساسية العين.

## 45. Where colours go · عمق اختفاء الألوان

**Equation:** `z = ln(100/threshold)/k`

**Reference:** Jerlov, N.G. (1976), Marine Optics; PADI Open Water Diver Manual (colour loss)

**Simplified:** One fixed threshold for all colours and surface light only; a torch and turbid water are not modelled.

**مبسَّط:** الحد ثابت لكل الألوان، والضوء من السطح فقط؛ لا نحسب المصباح ولا الضوء المتاح في الماء العكر.

## 46. Visibility and contrast · الرؤية والتباين

**Equation:** `C(z) = C₀·e^(−k·z)   ·   z_secchi ≈ ln(C₀/0.02)/k`

**Reference:** Jerlov (1976); NOAA Diving Manual ch.2; Preisendorfer (1986) Secchi theory

**Simplified:** One combined attenuation coefficient and vertical daylight; water type and eye sensitivity are not modelled.

**مبسَّط:** معامل واحد للامتصاص والتشتت معاً، وضوء نهاري عمودي؛ لا نحسب نوع الماء ولا حساسية العين.

## 47. Speed of sound in water · سرعة الصوت في الماء

**Equation:** `c = 1448.96 + 4.591T − 5.304e−2T² + 2.374e−4T³ + 1.340(S−35) + 1.630e−2D + 1.675e−7D² − 1.025e−2T(S−35) − 7.139e−13·T·D³`

**Reference:** Mackenzie, K.V. (1981), J. Acoust. Soc. Am. 70(3):807–812

**Simplified:** The Mackenzie equation is valid for T −2…30 °C, S 25…40, D 0…6000 m; outside that range the error grows.

**مبسَّط:** معادلة ماكنزي صالحة للمدى T −2…30 °م، S 25…40، D 0…6000 م؛ خارجها الخطأ يكبر.

## 48. Heat loss in water · فقد الحرارة في الماء

**Equation:** `q = h·A·(T_skin − T_water)   ·   h_water/h_air ≈ 25`

**Reference:** OpenStax College Physics, §14.6; NOAA Diving Manual ch.2 (thermal balance)

**Simplified:** A fixed convective coefficient and no suit; movement, breathing and head cooling are not modelled.

**مبسَّط:** معامل حمل حراري ثابت، وبدون بدلة؛ لا نحسب الحركة ولا التنفس ولا تبريد الرأس.

## 49. Wetsuit insulation · عزل البدلة

**Equation:** `q = A·ΔT/(0.155·clo)   ·   clo ≈ 0.15·thickness_mm`

**Reference:** ISO 11092 (thermal resistance, clo); NOAA Diving Manual ch.2 (exposure suits)

**Simplified:** Insulation is linear with thickness with no compression at depth and no water exchange; in reality insulation drops with depth.

**مبسَّط:** عزل خطي مع السماكة، ولا انضغاط للبدلة مع العمق ولا ماء متجدد؛ يقل العزل فعلياً في العمق.

## 50. How much of the limit you used · كم استهلكت من حدك؟

**Equation:** `used = Σ Δt_i / NDL(d_i)   ·   NDL from a 15-row table (station 30 shows four of its rows)`

**Reference:** PADI Recreational Dive Planner (multi-level use); US Navy Diving Manual Vol.1, ch.9

**Simplified:** Consumption is summed linearly; real tables track residual nitrogen rather than fractions, so this is an approximation.

**مبسَّط:** الاستهلاك يُجمع خطياً؛ الجداول الحقيقية تحسب النيتروجين المتبقي لا النسب، والنموذج هنا تقريبي.

## 51. Navigation and current · الملاحة والتيار

**Equation:** `drift = v_current·t   ·   t = distance/v_swim   ·   offset angle = atan(drift/distance)`

**Reference:** PADI Underwater Navigator Manual; NOAA Diving Manual ch.2 (currents)

**Simplified:** A steady current and constant swim speed; finning efficiency and depth-varying current are not modelled.

**مبسَّط:** تيار ثابت الاتجاه والسرعة، والسباحة بسرعة ثابتة؛ لا نحسب التجديف ولا تغيّر التيار مع العمق.

## 52. Regulator freeze · تجمّد المنظّم

**Equation:** `T₂ = T₁ − μ_JT·(p₁ − p₂)   ·   μ_JT ≈ 0.25 K/bar for air at high pressure`

**Reference:** PADI Equipment Manual; Harlow, V. Scuba Regulator Maintenance; Joule & Thomson (1852), Phil. Trans.

**Simplified:** One fixed Joule-Thomson coefficient; in reality it varies with pressure and temperature, and the metal absorbs part of the cooling, so the ice forms on the outside, not in the gas.

**مبسَّط:** معامل جول-طومسون واحد ثابت؛ في الواقع يتغير بالضغط والحرارة، والمعدن يمتص جزءاً من البرودة فتتكون الثلجة على السطح الخارجي لا في الغاز.

## 53. Lung compression · انضغاط الرئة

**Equation:** `V(d) = V_TLC·p₀/p(d)   ·   V_RV ≈ 1.5 L`

**Reference:** Boyle (1662); Lindholm & Lundgren (2009), The physiology of human breath-hold diving

**Simplified:** The lung is an ideal gas bag with no elasticity or blood shift; in reality blood shifts into the chest and delays the limit.

**مبسَّط:** الرئة كيس غاز مثالي بلا مرونة ولا توزيع دم؛ في الواقع ينتقل الدم إلى الصدر ويؤجل الحد قليلاً.

## 54. The residual-volume depth · عمق الحجم المتبقي

**Equation:** `d_limit = (V_TLC/V_RV − 1)·p₀/0.1006`

**Reference:** Lindholm & Lundgren (2009); AIDA International education standards

**Simplified:** Residual volume is fixed at 1.5 L with no blood shift; the theoretical number is higher than the practical limit.

**مبسَّط:** الحجم المتبقي ثابت ١.٥ لتر ولا يوجد انتقال دم؛ الرقم النظري أعلى من الحد العملي.

## 55. Pressure on the chest · الضغط على الصدر

**Equation:** `Δp = p(d) − p_lung   ·   F = Δp·A   ·   A_chest ≈ 0.06 m² (front)`

**Reference:** Lindholm & Lundgren (2009); Craig, A.B. (1968) depth limits of breath-hold diving

**Simplified:** Force over a flat frontal area with lung pressure at residual volume; rib-cage elasticity and blood shift are not modelled.

**مبسَّط:** القوة على مساحة أمامية مسطحة، وضغط الرئة عند الحجم المتبقي؛ لا نحسب مرونة القفص الصدري ولا انتقال الدم.

## 56. Static apnea · كتم النفس

**Equation:** `t = O₂_store / VO₂   ·   store ≈ lung + blood + tissue`

**Reference:** Lindholm & Lundgren (2009); Ferretti, G. (2001) extreme human breath-hold diving

**Simplified:** Constant consumption with no training effect and no cold; in reality the hold ends on CO₂, not on empty oxygen.

**مبسَّط:** استهلاك ثابت ولا يقل مع التدريب ولا يتغير بالبرد؛ الواقع يتوقف عند CO2 لا عند نفاد الأكسجين.

## 57. Hyperventilation · فرط التهوية

**Equation:** `t_extra = (CO₂_start − CO₂_target)/production_rate   ·   O₂ unchanged`

**Reference:** Craig (1968); Lindholm & Lundgren (2009); AIDA education standards (hyperventilation warning)

**Simplified:** CO₂ falls linearly; blood alkalinity and cerebral vasoconstriction are not modelled.

**مبسَّط:** CO2 يخفض خطياً، ولا نحسب أثر قلوية الدم ولا انقباض الأوعية الدماغية.

## 58. Ascent blackout · فقدان الوعي عند الصعود

**Equation:** `pO₂_alv = F_O₂·(p_abs − 0.0627)   ·   blackout near 0.045 bar`

**Reference:** Lindholm & Lundgren (2009); Craig (1968); DAN freediving safety guidance

**Simplified:** The lung fraction is fixed and not consumed during the ascent; reality is worse because consumption continues.

**مبسَّط:** الخليط في الرئة ثابت ولا يستهلك أثناء الصعود؛ الواقع أسوأ لأن الاستهلاك يستمر.

## 59. Pressure at record depths · الضغط في الأعماق القياسية

**Equation:** `p = p₀ + 0.1006·d   ·   V/V₀ = p₀/p`

**Reference:** US Navy Diving Manual Vol.1, §2-1; AIDA records and depth regulations

**Simplified:** Constant density and the lung as a gas bag; blood shift and tissue compression are not modelled.

**مبسَّط:** الكثافة ثابتة، والرئة كيس غاز؛ لا نحسب انتقال الدم ولا انضغاط الأنسجة السائلة.

## 60. The freedive profile · شكل الغطسة الحرة

**Equation:** `t = d/v_down + t_bottom + d/v_up`

**Reference:** AIDA International education standards; Lindholm & Lundgren (2009)

**Simplified:** Constant speeds with no acceleration or changing buoyancy; in reality the descent is faster from weight and the ascent slower.

**مبسَّط:** سرعات ثابتة بلا تسارع ولا طفو متغير؛ الواقع أسرع في النزول بسبب الوزن وأبطأ في الصعود.

## 61. Freedive weighting · وزن الغطس الحر

**Equation:** `m_lead = B_surface − V_lung·(p(d)/p₀ − 1)·ρ`

**Reference:** AIDA International education standards; PADI Freediver Manual

**Simplified:** The lung is a full gas bag and the suit does not compress; suit compression and gas use are not modelled.

**مبسَّط:** الرئة كيس غاز كامل والبدلة لا تنضغط؛ لا نحسب انضغاط البدلة ولا وزن الغاز المستهلك.

## 62. Descent speed and the ear · سرعة النزول والأذن

**Equation:** `Δp/Δt = v·0.1006 bar/s   ·   F = Δp·A`

**Reference:** US Navy Diving Manual Vol.1, §3-2; AIDA education standards (equalisation)

**Simplified:** Constant speed with no pauses; Eustachian tube compliance and congestion are not modelled.

**مبسَّط:** السرعة ثابتة ولا توقف؛ لا نحسب مرونة قناة استاكيوس ولا أثر الاحتقان.

## 63. Ballast tanks · خزانات الصابورة

**Equation:** `m_ballast = ρ·V_hull − m_dry   ·   V_hull ≈ 0.78·π·(D/2)²·L`

**Reference:** Burcher & Rydill (1995), Concepts in Submarine Design, ch.2 (ballast and buoyancy)

**Simplified:** The hull is a cylinder with tapered ends (0.78 factor); trim tanks, free-flood spaces and hull compression are not counted.

**مبسَّط:** البدن أسطوانة بتضييق في الطرفين (معامل ٠.٧٨)، ولا نحسب خزانات الضبط ولا البدن الخارجي النفاذ ولا انضغاط البدن.

## 64. Reserve buoyancy · الطفو الاحتياطي

**Equation:** `RB% = V_MBT/V_displacement × 100`

**Reference:** Burcher & Rydill (1995), Concepts in Submarine Design; US Naval Institute naval architecture

**Simplified:** Main ballast tanks are the whole reserve and trim tanks and free-flood spaces are not counted.

**مبسَّط:** الخزانات هي كل الطفو الاحتياطي، ولا نحسب خزانات الضبط ولا البدن الخارجي النفاذ.

## 65. Blowing ballast deep · نفخ الصابورة في العمق

**Equation:** `V_surface = V_tank·p_abs/p₀`

**Reference:** Burcher & Rydill (1995); US Navy submarine damage-control practice (blowing ballast)

**Simplified:** The tank empties completely and air does not dissolve; air lost during the rise and vent valves are not modelled.

**مبسَّط:** الخزان يُفرّغ تماماً والهواء لا يذوب في الماء؛ لا نحسب فقد الهواء أثناء الصعود ولا صمامات التصريف.

## 66. Hull stress · إجهاد البدن

**Equation:** `σ = p·r/t   ·   p in Pa, r and t in m`

**Reference:** Young, Budynas & Nisbett, Roark's Formulas for Stress and Strain (thin cylinder); Burcher & Rydill (1995)

**Simplified:** A thin-walled cylinder with no ring stiffeners or openings; a real hull has frames, hatches and complex stress paths.

**مبسَّط:** أسطوانة رقيقة الجدار بلا تقوية حلقية ولا فتحات؛ البدن الحقيقي به حلقات وأبواب وتوزيع إجهاد معقد.

## 67. Crush depth · عمق السحق

**Equation:** `p_cr = σ_y·(t/r)/SF   ·   d_cr = (p_cr − p₀)/0.1006`

**Reference:** Burcher & Rydill (1995); Ross, C.T.F. (2006) Pressure Vessels: external pressure technology

**Simplified:** Yielding failure rather than buckling, with no ring frames; in reality buckling governs a long hull first.

**مبسَّط:** انهيار بالخضوع لا بالانبعاج، وبلا حلقات تقوية؛ الواقع يحكمه الانبعاج أولاً في البدن الطويل.

## 68. Buckling · الانبعاج

**Equation:** `p_cr ∝ E·(t/D)³   ·   normalised to a reference hull (t/D = 0.0055, p_cr = 60 bar)`

**Reference:** Ross, C.T.F. (2006); DNV rules for submarine pressure hulls (buckling of ring-stiffened cylinders)

**Simplified:** A scaling law calibrated on a reference hull, not a design formula; frames and bulkheads change the result a lot.

**مبسَّط:** قانون تناسب معايَر على بدن مرجعي، لا صيغة تصميم؛ الحلقات والفواصل تغيّر النتيجة كثيراً.

## 69. Mass balance · توازن الكتل

**Equation:** `net = m_total − ρ·V   ·   in tonnes; negative means it floats`

**Reference:** Burcher & Rydill (1995), ch.2 (mass and buoyancy balance)

**Simplified:** The whole hull is submerged and free-flood spaces and compressed gas weight are not modelled.

**مبسَّط:** البدن كامل الحجم مغمور، ولا نحسب البدن الخارجي النفاذ ولا وزن الغاز المضغوط.

## 70. Denser water below · الماء أكثف في العمق

**Equation:** `ρ(d) ≈ ρ₀·(1 + κ·p)   ·   κ ≈ 4.4e−10 /Pa`

**Reference:** UNESCO/ICES seawater equations (compressibility); Burcher & Rydill (1995)

**Simplified:** Constant compressibility and temperature; salinity and the temperature profile are not modelled.

**مبسَّط:** انضغاطية ثابتة وحرارة ثابتة؛ لا نحسب أثر الملوحة ولا تغيّر الحرارة مع العمق.

## 71. Submarine trim · تريم الغواصة

**Equation:** `M = m·d   ·   θ ≈ M/(Δ·GM_L)   ·   in degrees`

**Reference:** Burcher & Rydill (1995), ch.4 (trim and stability); US Naval Institute naval architecture

**Simplified:** Small angles (under 10°) and a rectangular waterplane; mass distribution and plane effects are not modelled.

**مبسَّط:** زوايا صغيرة (أقل من ١٠ درجات) وخط مائي مستطيل؛ لا نحسب توزيع الكتل ولا أثر الدفات.

## 72. Metacentric height · الارتفاع المركزي

**Equation:** `GM = BM − BG   ·   BM = I/V   ·   I = L·B³/12`

**Reference:** Burcher & Rydill (1995), ch.3 (stability); US Naval Institute naval architecture

**Simplified:** A rectangular waterplane at small angles; a circular submerged hull gives a very different I/V.

**مبسَّط:** خط ماء مستطيل وميل صغير؛ البدن الدائري تحت الماء يعطي I/V مختلفاً تماماً.

## 73. Roll period · زمن التمايل

**Equation:** `T = 2π·√(k²/(g·GM))   ·   k = radius of gyration ≈ 0.35·B`

**Reference:** Burcher & Rydill (1995); Bhattacharyya, R. Dynamics of Marine Vehicles

**Simplified:** Free roll with no damping or waves; plane and slack-tank effects are not modelled.

**مبسَّط:** تمايل حر بلا تخميد ولا أمواج؛ لا نحسب أثر الدفات ولا الخزانات نصف الممتلئة.

## 74. Periscope refraction · انكسار المنظار

**Equation:** `sin θ_air = n_water·sin θ_water   ·   n_water = 1.333`

**Reference:** Snell's law (1621); Hecht, Optics, 4th ed.; US Navy periscope fire-control practice

**Simplified:** A flat surface and uniform water; waves, thermal layers and in-water bending are not modelled.

**مبسَّط:** سطح مستوٍ وماء متجانس؛ لا نحسب الأمواج ولا طبقات الحرارة ولا انحناء الضوء في الماء.

## 75. Snell's window · نافذة سنيل

**Equation:** `θ_c = asin(1/n)   ·   n = 1.333 → 48.6°`

**Reference:** Snell's law; Hecht, Optics 4th ed. §4.3 (total internal reflection)

**Simplified:** A flat surface and monochromatic light; waves, nearby objects and the eye itself are not modelled.

**مبسَّط:** سطح مستوٍ وضوء أحادي اللون؛ لا نحسب الأمواج ولا الأجسام القريبة ولا العين نفسها.

## 76. Propeller thrust · دفع المروحة

**Equation:** `T = K_T·ρ·n²·D⁴   ·   K_T ≈ 0.25 (fixed-pitch, from open-water curves)`

**Reference:** Carlton, J.S. (2019), Marine Propellers and Propulsion, ch.4 (open-water charts)

**Simplified:** K_T is constant and independent of advance speed; in reality it falls with speed until it reaches zero.

**مبسَّط:** K_T ثابت ولا يعتمد على سرعة التقدم؛ في الواقع ينخفض مع السرعة حتى يصل للصفر.

## 77. Hull resistance and power · مقاومة البدن والقدرة

**Equation:** `R = ½·ρ·v²·S·C_d   ·   P = R·v/η`

**Reference:** Carlton (2019); ITTC resistance and propulsion practice; Burcher & Rydill (1995)

**Simplified:** One form drag coefficient held constant; wave resistance, planes and sail flow are not modelled.

**مبسَّط:** مقاومة شكلية واحدة ومعامل ثابت؛ لا نحسب مقاومة الأمواج ولا الدفات ولا التدفق حول البرج.

## 78. Submerged endurance · التحمل تحت الماء

**Equation:** `t = E/P   ·   range = v·t   ·   E in kWh, P in kW`

**Reference:** Burcher & Rydill (1995), ch.6 (propulsion and endurance); Friedman, Submarine Design and Development

**Simplified:** Constant load independent of speed and a full discharge; real capacity falls with age and cold.

**مبسَّط:** حمل ثابت ولا يفقد مع السرعة، والبطارية تُفرّغ كاملاً؛ الواقع يقلل السعة مع العمر والبرد.

## 79. The sound channel · قناة الصوت

**Equation:** `c(T,S,D) Mackenzie   ·   T(z) = 20 − 0.012·z (upper layer)`

**Reference:** Mackenzie (1981); Urick, R.J. (1983) Principles of Underwater Sound, ch.5 (SOFAR)

**Simplified:** A simple linear temperature profile; real profiles have layers and change with season and place.

**مبسَّط:** مقطع حرارة خطي بسيط؛ المقطع الحقيقي متعدد الطبقات ويتغير بالفصول والموقع.

## 80. Sound refraction · انكسار الصوت

**Equation:** `cos θ / c = constant   ·   θ(z) = acos(c(z)·cos θ₀/c₀)`

**Reference:** Urick (1983), ch.5; Jensen et al. (2011) Computational Ocean Acoustics, ch.1

**Simplified:** Horizontal layers only, with no surface or bottom reflection; energy loss on bending is not modelled.

**مبسَّط:** طبقات أفقية فقط، ولا انعكاس من السطح أو القاع؛ ولا نحسب فقد الطاقة عند الانحناء.

## 81. Transmission loss · فقد الإرسال

**Equation:** `TL = 20·log₁₀(r) + α(f)·r   ·   α from Thorp (dB/km, f in kHz)`

**Reference:** Thorp, W.H. (1967); Urick (1983), ch.5 (transmission loss)

**Simplified:** Pure spherical spreading with Thorp absorption for average seawater; refraction, bottom and surface are not modelled.

**مبسَّط:** انتشار كروي كامل وامتصاص ثورب لمياه متوسطة؛ لا نحسب الانكسار ولا القاع ولا السطح.

## 82. Spherical vs cylindrical spreading · الانتشار الكروي والأسطواني

**Equation:** `TL_spherical = 20·log₁₀(r)   ·   TL_cylindrical = 10·log₁₀(r)`

**Reference:** Urick (1983), ch.5; Jensen et al. (2011)

**Simplified:** Two ideal models with no absorption; the transition in reality is gradual and depends on depth and frequency.

**مبسَّط:** نموذجان مثاليان بلا امتصاص؛ الانتقال بينهما في الواقع تدريجي ويعتمد على العمق والتردد.

## 83. Passive sonar · السونار السلبي

**Equation:** `FOM = SL − (NL − DI) − DT`

**Reference:** Urick (1983), ch.2 and ch.10 (sonar equations); Etter, P.C. (2013) Underwater Acoustic Modeling

**Simplified:** Fixed values for each term with no signal processing or array loss; typical levels, not measurements.

**مبسَّط:** قيم ثابتة لكل حد ولا نحسب معالجة الإشارة ولا الخسارة في المصفوفة؛ مستويات نموذجية لا قياسات.

## 84. Active sonar · السونار النشط

**Equation:** `SNR = SL − 2·TL + TS − (NL − DI)`

**Reference:** Urick (1983), ch.2 (active sonar equation); Etter (2013)

**Simplified:** One target, spherical spreading and fixed absorption; bottom returns and scattering are not modelled.

**مبسَّط:** هدف واحد وانتشار كروي وامتصاص ثابت؛ لا نحسب الارتدادات من القاع ولا التشتت.

## 85. Detection range · مدى الكشف

**Equation:** `20·log₁₀(r) + α(f)·r = FOM   →   solve for r`

**Reference:** Urick (1983), ch.5 and ch.10; Thorp (1967)

**Simplified:** Spherical spreading and Thorp absorption only, with no refraction or shadow zones; the numbers are indicative.

**مبسَّط:** انتشار كروي وامتصاص ثورب فقط، ولا انكسار ولا مناطق ظل؛ الأرقام استرشادية.

## 86. Target strength · قوة الهدف

**Equation:** `TS(θ) = TS_beam + 10·log₁₀(cos²θ + ε)   ·   ε = 0.02`

**Reference:** Urick (1983), ch.9 (target strength); Etter (2013)

**Simplified:** An illustrative ellipsoid model; real targets depend on frequency, angle and coating.

**مبسَّط:** نموذج توضيحي بسيط لجسم إهليلجي؛ الأهداف الحقيقية تعتمد على التردد والزوايا والطلاء.

## 87. Cavitation inception · بداية التكهّف

**Equation:** `σ = (p₀ − p_v)/(½·ρ·v²)   ·   inception near σ ≈ 0.2`

**Reference:** Carlton (2019), ch.9 (cavitation); Brennen, C.E. (1995) Cavitation and Bubble Dynamics

**Simplified:** A surface reference pressure and fixed vapour pressure; blade pressure distribution and dissolved gas are not modelled.

**مبسَّط:** ضغط مرجعي على السطح وضغط بخار ثابت؛ لا نحسب توزيع الضغط على الشفرة ولا الغاز المذاب.

## 88. Beam width · عرض الحزمة

**Equation:** `θ = 2·asin(0.44·λ/L)   ·   λ = c/f, c = 1500 m/s`

**Reference:** Urick (1983), ch.3 (arrays); Nielsen, R.O. (1991) Sonar Signal Processing

**Simplified:** A uniform linear array with no steering; side lobes and shading are not modelled.

**مبسَّط:** مصفوفة خطية منتظمة بلا توجيه إلكتروني؛ لا نحسب الفصوص الجانبية ولا التخميد.

## 89. Reverberation · الارتداد المتشعب

**Equation:** `RL ≈ SL − 40·log₁₀(r) + 10·log₁₀(τ) + const`

**Reference:** Urick (1983), ch.7 (reverberation); Nielsen (1991)

**Simplified:** Volume reverberation in uniform water with no bottom or surface; the constant is illustrative.

**مبسَّط:** ارتداد حجمي في ماء متجانس بلا قاع ولا سطح؛ الثابت اختياري لتوضيح المقارنة.

## 90. Range resolution · دقة المدى

**Equation:** `Δr = c·τ/2   ·   c = 1500 m/s`

**Reference:** Urick (1983), ch.2 (resolution); Nielsen (1991) Sonar Signal Processing

**Simplified:** A rectangular pulse and ideal receiver; pulse compression, shaping and noise are not modelled.

**مبسَّط:** نبضة مستطيلة ومستقبل مثالي؛ لا نحسب ضغط النبضة ولا تشكيلها ولا الضجيج.

## 91. Torpedo run time · زمن جريان الطوربيد

**Equation:** `t = d/v   ·   1 kn = 0.5144 m/s`

**Reference:** US Navy torpedo employment doctrine (public summaries); Friedman, Submarine Design and Development

**Simplified:** Constant speed with no acceleration or target manoeuvre; torpedo path and guidance are not modelled.

**مبسَّط:** سرعة ثابتة بلا تسارع ولا مناورة من الهدف؛ لا نحسب مسار الطوربيد ولا التوجيه.

## 92. Lead angle · زاوية التقدم

**Equation:** `sin θ_lead = v_target·sin β / v_torpedo`

**Reference:** US Navy fire-control mathematics (torpedo triangle); Friedman, Submarine Design and Development

**Simplified:** A constant-speed straight-running target and a single shot; reaction time and wire guidance are not modelled.

**مبسَّط:** هدف بسرعة ثابتة ومسار مستقيم، ورمية واحدة؛ لا نحسب زمن الاستجابة ولا التوجيه السلكي.

## 93. Underwater blast pressure · ضغط الانفجار تحت الماء

**Equation:** `P = K·(W^(1/3)/R)^1.13   ·   K = 52.4 MPa (TNT), W in kg, R in m`

**Reference:** Keil, A.H. (1961), The Response of Ships to Underwater Explosions; Cole, R.H. (1948) Underwater Explosions

**Simplified:** Keil-type scaling for a spherical charge in open water; surface and bottom reflection and bubble pulsation are not modelled.

**مبسَّط:** تحجيم كيل لت انفجار كروي في ماء مفتوح؛ لا نحسب الانعكاس من السطح أو القاع ولا الفقاعة النابضة.

## 94. Blast damage radius · نصف قطر الضرر

**Equation:** `R = W^(1/3)·(K/P_threshold)^(1/1.13)`

**Reference:** Keil (1961); Cole (1948); US Navy damage-assessment literature (public)

**Simplified:** One damage threshold for all hulls, with no depth or target type; the scaling gives order of magnitude only.

**مبسَّط:** عتبة ضرر واحدة لكل الأبدان، ولا نحسب العمق ولا نوع الهدف؛ التحجيم يعطي رتبة مقدار فقط.

## 95. Magnetic mine · اللغم المغناطيسي

**Equation:** `B = μ₀·m/(2π·r³)   ·   μ₀ = 4π×10⁻⁷`

**Reference:** Holmes, J.J. (2006) Exploitation of A Ship's Magnetic Field Signatures; naval mine warfare literature (public)

**Simplified:** An on-axis dipole with no Earth field, no varying signature and no degaussing.

**مبسَّط:** ثنائي قطب على المحور، ولا نحسب مجال الأرض ولا التوقيع المغناطيسي المتغير ولا التعويض.

## 96. Talking to a submarine · كيف تتكلم مع غواصة؟

**Equation:** `δ = √(2/(ω·μ·σ))   ·   σ ≈ 4 S/m, μ = μ₀, attenuation = 8.686/δ dB/m`

**Reference:** ITU-R P.368 (ground-wave propagation); Griffiths, D.J. Introduction to Electrodynamics (skin depth)

**Simplified:** Uniform seawater as a good conductor with a distant antenna; atmospheric noise and multi-path are not modelled.

**مبسَّط:** ماء بحر متجانس وموصل جيد، والهوائي بعيد؛ لا نحسب الضجيج الجوي ولا الترددات المتعددة.

## 97. The acoustic modem · المودم الصوتي

**Equation:** `SNR = SL − TL − (NL − DI)   ·   C = B·log₂(1 + SNR_linear)`

**Reference:** Stojanovic, M. (2008) Underwater Acoustic Communications; Urick (1983) ch.5

**Simplified:** White noise and an ideal channel with no multi-path; the real channel is far worse.

**مبسَّط:** ضجيج أبيض وقناة مثالية بلا ارتدادات متعددة؛ القناة الحقيقية أسوأ بكثير.

## 98. ROV tether · كبل الروبوت الغاطس

**Equation:** `ΔV = 2·I·R_per_m·L   ·   P_loss = I²·R`

**Reference:** IMO/IMCA ROV operations guidance (public); standard copper resistance tables

**Simplified:** Copper resistance at 20 °C with no connector loss; inductance, insulation loss and cable tension are not modelled.

**مبسَّط:** مقاومة نحاسية عند ٢٠° وبلا فقد في الموصلات؛ لا نحسب الحث ولا فقد العزل ولا شدّ الكبل.

## 99. Making oxygen aboard · توليد الأكسجين

**Equation:** `V_O₂ = m/ρ   ·   ρ = 1.429 kg/m³   ·   E ≈ 4.5 kWh/m³`

**Reference:** US Navy submarine atmosphere-control literature (public); IAPWS steam tables; Faraday electrolysis

**Simplified:** Electrolysis at 4.5 kWh per cubic metre (theoretical about 2.9), with no water by-product or fire use counted.

**مبسَّط:** كفاءة تحليل ٤.٥ كيلوواط ساعة للمتر المكعب (النظري نحو ٢.٩)، ولا نحسب الماء المنتج ولا استهلاك الأكسجين في الحرائق.

## 100. Escape ascent · الصعود من غواصة غارقة

**Equation:** `Δp/Δt = v·0.1006 bar/min   ·   ratio to the 10 m/min rule = v·60/10`

**Reference:** US Navy Submarine Escape and Rescue literature (public); US Navy Diving Manual Vol.1, ch.9

**Simplified:** Constant ascent speed with no stops or bubbles; real escape systems use specific equipment and staged procedures.

**مبسَّط:** سرعة صعود ثابتة ولا نحسب التوقف ولا الفقاعات؛ برامج الهروب الحقيقية تستخدم معدات ومراحل محددة.

