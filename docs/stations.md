# Stations · المحطات

1. **Pressure with depth** · الضغط مع العمق — `p_abs = p₀ + ρ·g·h   ·   ρ = 1025 kg/m³, g = 9.81 m/s², p₀ = 1.013 bar`
2. **Absolute vs gauge pressure** · المطلق والمانومتري — `p_abs = p_gauge + p_atm   ·   p_atm = 1.013 bar`
3. **Seawater vs fresh water** · ماء البحر والماء العذب — `F_b = ρ·V·g   ·   ρ = 1000 (fresh) / 1010 (brackish) / 1025 (sea) kg/m³`
4. **Archimedes principle** · قاعدة أرخميدس — `F_b = ρ·V·g   ·   W = m·g   ·   F_net = F_b − W`
5. **Lead needed for neutral** · الوزن المطلوب للاتزان — `m_lead = B_body + B_suit + B_tank − m_gear   ·   ρ_lead ≈ 11340 kg/m³`
6. **Wetsuit compression** · انضغاط البدلة والطفو — `V(d) = V_solid + V_gas·p₀/p(d)   ·   B(d) = (V_solid + V_gas·p₀/p(d))·ρ`
7. **A bubble with depth** · الفقاعة مع العمق — `p₁·V₁ = p₂·V₂   ·   r₂ = r₁·(p₁/p₂)^(1/3)`
8. **How much floats below?** · كم يغمر الجسم؟ — `V_sub/V = ρ_body/ρ_water   ·   freeboard = 1 − V_sub/V`
9. **Buoyancy of a tank** · طفو الأسطوانة — `B = ρ·(V_steel + V_int)·g   ·   m_air = p·V_int·M/(R·T)`
10. **Force of water on you** · قوة الماء على جسمك — `F = p_gauge·A   ·   p_gauge = ρ·g·h`
11. **The BC bubble on ascent** · فقاعة الـ BC عند الصعود — `V₂ = V₁·p₁/p₂   ·   B = ρ·V₂`
12. **Mask squeeze** · ضغط القناع على الوجه — `V(d) = V₀·p₀/p(d)   ·   ΔV = V₀·(p/p₀ − 1)`
13. **Force on the eardrum** · القوة على طبلة الأذن — `Δp = ρ·g·Δh   ·   F = Δp·A   ·   A ≈ 55 mm²`
14. **A submarine hatch** · فتحة الغواصة — `F = p_gauge·A   ·   p_gauge = ρ·g·h`
15. **A full lung at depth** · رئة كاملة عند العمق — `p₁·V₁ = p₂·V₂   ·   V₂ = V₁·p₀/p(d)`
16. **Gas density and breathing work** · كثافة الغاز وجهد التنفس — `ρ = p·M/(R·T)   ·   M = 0.02896 kg/mol, T = 293 K`
17. **Dalton: oxygen partial pressure** · دالتون: ضغط الأكسجين — `pO₂ = F_O₂·p_abs   ·   air: F_O₂ = 0.21`
18. **Maximum operating depth** · أقصى عمق تشغيل — `MOD = (pO₂max/F_O₂ − 1)·10 m   ·   using 1 bar per 10 m`
19. **Blending nitrox** · خلط النيتروكس — `F_O₂ = (p_O₂ + 0.21·(p_fill − p_O₂))/p_fill   ·   p_O₂ = p_fill·(F_O₂ − 0.21)/(1 − 0.21)`
20. **Equivalent air depth** · العمق المكافئ للهواء — `EAD = (F_N₂/0.79)·(d + 10) − 10   ·   F_N₂ = 1 − F_O₂`
21. **Equivalent narcotic depth** · العمق المكافئ المخدّر — `END = (d + 10)·(1 − F_He) − 10   ·   treating O₂ as narcotic`
22. **How much helium?** · كم هيليوم أحتاج؟ — `F_He = 1 − (END + 10)/(d + 10)`
23. **Gas consumption (SAC)** · استهلاك الغاز SAC — `V_free = SAC·p_abs·t   ·   p_abs = p₀ + 0.1006·d`
24. **How long the tank lasts** · مدة الأسطوانة — `t = V_tank·(p_start − p_reserve)/(SAC·p_abs)`
25. **Tank pressure over a dive** · ضغط الأسطوانة مع الوقت — `p(t) = p₀ − (SAC·p_abs/V_tank)·t`
26. **Gas reserve for the ascent** · احتياطي الغاز للصعود — `V = SAC·[p(d)·1 + Σ p(d_i)·Δt_i + p(5)·3]`
27. **Tissue loading (Haldane)** · تحميل النسيج بالنيتروجين — `P(t) = P_alv + (P₀ − P_alv)·e^(−t·ln2 / t½)   ·   P_alv = (p_abs − 0.0627)·0.79`
28. **Half-times change everything** · نصف الزمن يغيّر كل شيء — `P_i(t) = P_alv + (P₀ − P_alv)·e^(−t·ln2/t½_i)`
29. **The gradient you can carry** · الفرق المسموح — `G = P_tissue − p_amb   ·   allowed G ≈ 0.99 bar (model assumption)`
30. **No-stop limit from the table** · حد بلا توقف من الجدول — `NDL: 10 m → 219 min · 20 m → 45 · 30 m → 20 · 40 m → 9   (table, linear between rows)`
31. **Ascent rate** · سرعة الصعود — `Δp/Δt = rate·0.1006 bar/min   ·   relative = (rate·0.1006)/p_abs`
32. **The safety stop** · وقفة الأمان — `P_stop = P_alv(5) + (P_end − P_alv(5))·e^(−t·ln2/t½)`
33. **The decompression ceiling** · سقف التخفيف — `ceiling = (P_tissue − G_max − p₀)/0.1006`
34. **Residual nitrogen** · النيتروجين المتبقي — `P(t) = P_surf + (P_end − P_surf)·e^(−t·ln2/t½)`
35. **How long between dives?** · كم أنتظر بين الغوصتين؟ — `t = t½·log₂(R₀/R_target)`
36. **Flying after diving** · الطيران بعد الغوص — `G_cabin = P_tissue − 0.75   ·   must stay under 0.99 bar`
37. **Diving at altitude** · الغوص على ارتفاع — `p(h) = 1.01325·(1 − 2.25577e−5·h)^5.25588   ·   d_eq = d·(p_sea/p_local)`
38. **CNS oxygen clock** · ساعة الأكسجين المركزية — `CNS% = 100·t / t_limit(pO₂)   ·   limit interpolated from the NOAA table`
39. **Oxygen toxicity units** · وحدات سمية الأكسجين — `OTU = t·((pO₂ − 0.5)/0.5)^(5/6)`
40. **CO₂ scrubbing** · تنظيف ثاني أكسيد الكربون — `2 LiOH + CO₂ → Li₂CO₃ + H₂O   ·   capacity = m·(44.01/47.90)`
41. **The first stage** · المرحلة الأولى — `p_IP = p_amb + 9.5 bar   ·   p_amb = p₀ + 0.1006·d`
42. **The demand valve** · صمام الطلب — `Δp = ρ·(Q/(C_d·A))²/2   ·   Q in m³/s, ρ from p·M/(R·T)`
43. **Work of breathing** · جهد التنفس مع العمق — `P = Δp·Q   ·   Δp ∝ ρ·Q²   ·   ρ ∝ p_abs`
44. **Light absorption** · امتصاص الضوء مع العمق — `I(z) = I₀·e^(−k·z)   ·   k: red 0.30, green 0.06, blue 0.02 per metre`
45. **Where colours go** · عمق اختفاء الألوان — `z = ln(100/threshold)/k`
46. **Visibility and contrast** · الرؤية والتباين — `C(z) = C₀·e^(−k·z)   ·   z_secchi ≈ ln(C₀/0.02)/k`
47. **Speed of sound in water** · سرعة الصوت في الماء — `c = 1448.96 + 4.591T − 5.304e−2T² + 2.374e−4T³ + 1.340(S−35) + 1.630e−2D + 1.675e−7D² − 1.025e−2T(S−35) − 7.139e−13·T·D³`
48. **Heat loss in water** · فقد الحرارة في الماء — `q = h·A·(T_skin − T_water)   ·   h_water/h_air ≈ 25`
49. **Wetsuit insulation** · عزل البدلة — `q = A·ΔT/(0.155·clo)   ·   clo ≈ 0.15·thickness_mm`
50. **How much of the limit you used** · كم استهلكت من حدك؟ — `used = Σ Δt_i / NDL(d_i)   ·   NDL from a 15-row table (station 30 shows four of its rows)`
51. **Navigation and current** · الملاحة والتيار — `drift = v_current·t   ·   t = distance/v_swim   ·   offset angle = atan(drift/distance)`
52. **Regulator freeze** · تجمّد المنظّم — `T₂ = T₁ − μ_JT·(p₁ − p₂)   ·   μ_JT ≈ 0.25 K/bar for air at high pressure`
53. **Lung compression** · انضغاط الرئة — `V(d) = V_TLC·p₀/p(d)   ·   V_RV ≈ 1.5 L`
54. **The residual-volume depth** · عمق الحجم المتبقي — `d_limit = (V_TLC/V_RV − 1)·p₀/0.1006`
55. **Pressure on the chest** · الضغط على الصدر — `Δp = p(d) − p_lung   ·   F = Δp·A   ·   A_chest ≈ 0.06 m² (front)`
56. **Static apnea** · كتم النفس — `t = O₂_store / VO₂   ·   store ≈ lung + blood + tissue`
57. **Hyperventilation** · فرط التهوية — `t_extra = (CO₂_start − CO₂_target)/production_rate   ·   O₂ unchanged`
58. **Ascent blackout** · فقدان الوعي عند الصعود — `pO₂_alv = F_O₂·(p_abs − 0.0627)   ·   blackout near 0.045 bar`
59. **Pressure at record depths** · الضغط في الأعماق القياسية — `p = p₀ + 0.1006·d   ·   V/V₀ = p₀/p`
60. **The freedive profile** · شكل الغطسة الحرة — `t = d/v_down + t_bottom + d/v_up`
61. **Freedive weighting** · وزن الغطس الحر — `m_lead = B_surface − V_lung·(p(d)/p₀ − 1)·ρ`
62. **Descent speed and the ear** · سرعة النزول والأذن — `Δp/Δt = v·0.1006 bar/s   ·   F = Δp·A`
63. **Ballast tanks** · خزانات الصابورة — `m_ballast = ρ·V_hull − m_dry   ·   V_hull ≈ 0.78·π·(D/2)²·L`
64. **Reserve buoyancy** · الطفو الاحتياطي — `RB% = V_MBT/V_displacement × 100`
65. **Blowing ballast deep** · نفخ الصابورة في العمق — `V_surface = V_tank·p_abs/p₀`
66. **Hull stress** · إجهاد البدن — `σ = p·r/t   ·   p in Pa, r and t in m`
67. **Crush depth** · عمق السحق — `p_cr = σ_y·(t/r)/SF   ·   d_cr = (p_cr − p₀)/0.1006`
68. **Buckling** · الانبعاج — `p_cr ∝ E·(t/D)³   ·   normalised to a reference hull (t/D = 0.0055, p_cr = 60 bar)`
69. **Mass balance** · توازن الكتل — `net = m_total − ρ·V   ·   in tonnes; negative means it floats`
70. **Denser water below** · الماء أكثف في العمق — `ρ(d) ≈ ρ₀·(1 + κ·p)   ·   κ ≈ 4.4e−10 /Pa`
71. **Submarine trim** · تريم الغواصة — `M = m·d   ·   θ ≈ M/(Δ·GM_L)   ·   in degrees`
72. **Metacentric height** · الارتفاع المركزي — `GM = BM − BG   ·   BM = I/V   ·   I = L·B³/12`
73. **Roll period** · زمن التمايل — `T = 2π·√(k²/(g·GM))   ·   k = radius of gyration ≈ 0.35·B`
74. **Periscope refraction** · انكسار المنظار — `sin θ_air = n_water·sin θ_water   ·   n_water = 1.333`
75. **Snell's window** · نافذة سنيل — `θ_c = asin(1/n)   ·   n = 1.333 → 48.6°`
76. **Propeller thrust** · دفع المروحة — `T = K_T·ρ·n²·D⁴   ·   K_T ≈ 0.25 (fixed-pitch, from open-water curves)`
77. **Hull resistance and power** · مقاومة البدن والقدرة — `R = ½·ρ·v²·S·C_d   ·   P = R·v/η`
78. **Submerged endurance** · التحمل تحت الماء — `t = E/P   ·   range = v·t   ·   E in kWh, P in kW`
79. **The sound channel** · قناة الصوت — `c(T,S,D) Mackenzie   ·   T(z) = 20 − 0.012·z (upper layer)`
80. **Sound refraction** · انكسار الصوت — `cos θ / c = constant   ·   θ(z) = acos(c(z)·cos θ₀/c₀)`
81. **Transmission loss** · فقد الإرسال — `TL = 20·log₁₀(r) + α(f)·r   ·   α from Thorp (dB/km, f in kHz)`
82. **Spherical vs cylindrical spreading** · الانتشار الكروي والأسطواني — `TL_spherical = 20·log₁₀(r)   ·   TL_cylindrical = 10·log₁₀(r)`
83. **Passive sonar** · السونار السلبي — `FOM = SL − (NL − DI) − DT`
84. **Active sonar** · السونار النشط — `SNR = SL − 2·TL + TS − (NL − DI)`
85. **Detection range** · مدى الكشف — `20·log₁₀(r) + α(f)·r = FOM   →   solve for r`
86. **Target strength** · قوة الهدف — `TS(θ) = TS_beam + 10·log₁₀(cos²θ + ε)   ·   ε = 0.02`
87. **Cavitation inception** · بداية التكهّف — `σ = (p₀ − p_v)/(½·ρ·v²)   ·   inception near σ ≈ 0.2`
88. **Beam width** · عرض الحزمة — `θ = 2·asin(0.44·λ/L)   ·   λ = c/f, c = 1500 m/s`
89. **Reverberation** · الارتداد المتشعب — `RL ≈ SL − 40·log₁₀(r) + 10·log₁₀(τ) + const`
90. **Range resolution** · دقة المدى — `Δr = c·τ/2   ·   c = 1500 m/s`
91. **Torpedo run time** · زمن جريان الطوربيد — `t = d/v   ·   1 kn = 0.5144 m/s`
92. **Lead angle** · زاوية التقدم — `sin θ_lead = v_target·sin β / v_torpedo`
93. **Underwater blast pressure** · ضغط الانفجار تحت الماء — `P = K·(W^(1/3)/R)^1.13   ·   K = 52.4 MPa (TNT), W in kg, R in m`
94. **Blast damage radius** · نصف قطر الضرر — `R = W^(1/3)·(K/P_threshold)^(1/1.13)`
95. **Magnetic mine** · اللغم المغناطيسي — `B = μ₀·m/(2π·r³)   ·   μ₀ = 4π×10⁻⁷`
96. **Talking to a submarine** · كيف تتكلم مع غواصة؟ — `δ = √(2/(ω·μ·σ))   ·   σ ≈ 4 S/m, μ = μ₀, attenuation = 8.686/δ dB/m`
97. **The acoustic modem** · المودم الصوتي — `SNR = SL − TL − (NL − DI)   ·   C = B·log₂(1 + SNR_linear)`
98. **ROV tether** · كبل الروبوت الغاطس — `ΔV = 2·I·R_per_m·L   ·   P_loss = I²·R`
99. **Making oxygen aboard** · توليد الأكسجين — `V_O₂ = m/ρ   ·   ρ = 1.429 kg/m³   ·   E ≈ 4.5 kWh/m³`
100. **Escape ascent** · الصعود من غواصة غارقة — `Δp/Δt = v·0.1006 bar/min   ·   ratio to the 10 m/min rule = v·60/10`
