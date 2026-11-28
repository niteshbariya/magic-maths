/* ==========================================================================
   shapes2.js — જાદુઈ આકૃતિઓ & ભૂમિતિ લેબ (ભાગ ૩: ઓટો-એક્સ્ટેન્શન)
   આ ફાઇલ અપલોડ કરતા જ shapes.html માં નીચેના ૩ ટેબ આપોઆપ ઉમેરાઈ જશે:
   • ટેબ ૯: ત્રિકોણમિતિ લેબ
   • ટેબ ૧૦: ઘડિયાળ & કેલેન્ડર લેબ (લાઈવ એનિમેશન)
   • ટેબ ૧૧: અવકાશીય ગણિત & શંકુ લેબ (3D જાળી, પાસો, દ્રશ્યો)
   ========================================================================== */

(function () {
    if (typeof window.registerShapeTab !== "function") return;

    function setLocalPill(containerId, btn) {
        document.querySelectorAll(`#${containerId} .pill-btn`).forEach(b => b.classList.remove("active"));
        if (btn) btn.classList.add("active");
    }

    /* ======================================================================
       ફંક્શન્સ: ટેબ ૯ (ત્રિકોણમિતિ લેબ)
       ====================================================================== */
    window.s2ShowRatio = function (ratio, btn) {
        setLocalPill("s2RatioBtns", btn);
        const svg = document.getElementById("s2RatioSvg");
        const info = document.getElementById("s2RatioInfo");
        const map = {
            sin:   { hi: ["opp", "hyp"], title: "sin θ = સામેની બાજુ (સા.બા.) ÷ કર્ણ", sub: "વ્યસ્ત: cosec θ = 1 / sin θ | ટ્રિક: 'સા-ક' (સામેની ÷ કર્ણ)" },
            cos:   { hi: ["adj", "hyp"], title: "cos θ = પાસેની બાજુ (પા.બા.) ÷ કર્ણ", sub: "વ્યસ્ત: sec θ = 1 / cos θ | ટ્રિક: 'પા-ક' (પાસેની ÷ કર્ણ)" },
            tan:   { hi: ["opp", "adj"], title: "tan θ = સામેની બાજુ (સા.બા.) ÷ પાસેની બાજુ (પા.બા.)", sub: "વ્યસ્ત: cot θ = 1 / tan θ | ખાસ: tan θ = sin θ ÷ cos θ" },
            cosec: { hi: ["hyp", "opp"], title: "cosec θ = કર્ણ ÷ સામેની બાજુ (સા.બા.)", sub: "આ sin θ નો ઊંધો (વ્યસ્ત) ભાઈ છે!" },
            sec:   { hi: ["hyp", "adj"], title: "sec θ = કર્ણ ÷ પાસેની બાજુ (પા.બા.)", sub: "આ cos θ નો ઊંધો (વ્યસ્ત) ભાઈ છે!" },
            cot:   { hi: ["adj", "opp"], title: "cot θ = પાસેની બાજુ (પા.બા.) ÷ સામેની બાજુ (સા.બા.)", sub: "આ tan θ નો ઊંધો (વ્યસ્ત) ભાઈ છે! (cot θ = cos θ ÷ sin θ)" }
        };
        const item = map[ratio];
        const oppCol = item.hi.includes("opp") ? "#ef4444" : "#94a3b8";
        const adjCol = item.hi.includes("adj") ? "#10b981" : "#94a3b8";
        const hypCol = item.hi.includes("hyp") ? "#7c3aed" : "#94a3b8";
        const oppW = item.hi.includes("opp") ? 5 : 2.5;
        const adjW = item.hi.includes("adj") ? 5 : 2.5;
        const hypW = item.hi.includes("hyp") ? 5 : 2.5;

        svg.innerHTML = `
            <polygon points="85,150 265,150 265,40" fill="rgba(124,58,237,0.08)"/>
            <rect x="249" y="134" width="16" height="16" fill="none" stroke="#64748b" stroke-width="2"/>
            <line x1="85" y1="150" x2="265" y2="150" stroke="${adjCol}" stroke-width="${adjW}" stroke-linecap="round"/>
            <line x1="265" y1="150" x2="265" y2="40" stroke="${oppCol}" stroke-width="${oppW}" stroke-linecap="round"/>
            <line x1="85" y1="150" x2="265" y2="40" stroke="${hypCol}" stroke-width="${hypW}" stroke-linecap="round"/>
            <path d="M 122 150 A 37 37 0 0 0 116 131" fill="none" stroke="#ec4899" stroke-width="3"/>
            <text x="128" y="142" fill="#ec4899" font-size="15">θ</text>
            <text x="145" y="172" fill="${adjCol}" font-size="13.5">પાસેની બાજુ (પા.બા.)</text>
            <text x="273" y="100" fill="${oppCol}" font-size="13.5">સા.બા.</text>
            <text x="135" y="84" fill="${hypCol}" font-size="13.5">કર્ણ</text>
        `;
        info.innerHTML = `<span class="formula-highlight">${item.title}</span><br>${item.sub}`;
    };

    window.s2ShowAngleTable = function (ang, btn) {
        setLocalPill("s2TableBtns", btn);
        const vals = {
            0:  { sin: "0",     cos: "1",     tan: "0",     cosec: "અવ્યાખ્યાયિત", sec: "1",     cot: "અવ્યાખ્યાયિત", trick: "√0 ÷ 2 = 0" },
            30: { sin: "1/2",   cos: "√3/2",  tan: "1/√3",  cosec: "2",            sec: "2/√3",  cot: "√3",           trick: "√1 ÷ 2 = 1/2" },
            45: { sin: "1/√2",  cos: "1/√2",  tan: "1",     cosec: "√2",           sec: "√2",    cot: "1",            trick: "√2 ÷ 2 = 1/√2" },
            60: { sin: "√3/2",  cos: "1/2",   tan: "√3",    cosec: "2/√3",         sec: "2",     cot: "1/√3",         trick: "√3 ÷ 2" },
            90: { sin: "1",     cos: "0",     tan: "અવ્યાખ્યાયિત", cosec: "1",     sec: "અવ્યાખ્યાયિત", cot: "0",     trick: "√4 ÷ 2 = 1" }
        };
        const v = vals[ang];
        document.getElementById("s2TableBox").innerHTML = `
            <table class="euler-table">
                <thead><tr><th>sin ${ang}°</th><th>cos ${ang}°</th><th>tan ${ang}°</th></tr></thead>
                <tbody><tr><td style="color:#ef4444;">${v.sin}</td><td style="color:#10b981;">${v.cos}</td><td style="color:#2563eb;">${v.tan}</td></tr></tbody>
                <thead><tr><th>cosec ${ang}°</th><th>sec ${ang}°</th><th>cot ${ang}°</th></tr></thead>
                <tbody><tr><td>${v.cosec}</td><td>${v.sec}</td><td>${v.cot}</td></tr></tbody>
            </table>
        `;
        document.getElementById("s2TableInfo").innerHTML = `<strong>જાદુઈ શોર્ટકટ (sin ${ang}°):</strong> <span class="formula-highlight">${v.trick}</span><br>sin ના ક્રમ (0, 1/2, 1/√2, √3/2, 1) ને ઊંધો લખો એટલે <strong>cos</strong> બની જાય!`;
    };

    window.s2UpdateIdentity = function (deg) {
        deg = parseInt(deg, 10);
        document.getElementById("s2IdVal").innerText = deg + "°";
        const rad = (deg * Math.PI) / 180;
        const s = Math.sin(rad), c = Math.cos(rad);
        document.getElementById("s2IdInfo").innerHTML = `
            <strong>૧. મુખ્ય નિત્યસમ:</strong> sin²(${deg}°) + cos²(${deg}°)<br>
            = ${(s*s).toFixed(3)} + ${(c*c).toFixed(3)} = <span class="formula-highlight">1.000 (હંમેશા 1!)</span><br>
            <strong>૨. કોટિકોણ નિયમ:</strong> sin(${deg}°) = cos(${90 - deg}°) = <strong>${s.toFixed(3)}</strong>
        `;
    };

    let s2ElevAngle = 45;
    window.s2SetElevAngle = function (ang, btn) {
        s2ElevAngle = ang;
        setLocalPill("s2ElevBtns", btn);
        window.s2UpdateHeight();
    };

    window.s2UpdateHeight = function () {
        const d = parseInt(document.getElementById("s2DistSlider").value, 10);
        document.getElementById("s2DistVal").innerText = d + " મી";
        const h = d * Math.tan((s2ElevAngle * Math.PI) / 180);
        const hText = Number.isInteger(h) ? h : h.toFixed(1);
        const towerH = s2ElevAngle === 30 ? 68 : (s2ElevAngle === 45 ? 102 : 132);
        const topY = 160 - towerH;

        document.getElementById("s2HeightSvg").innerHTML = `
            <line x1="35" y1="160" x2="325" y2="160" stroke="#64748b" stroke-width="3"/>
            <rect x="255" y="${topY}" width="26" height="${towerH}" fill="#3b82f6" fill-opacity="0.75" stroke="#1d4ed8" stroke-width="2.5"/>
            <line x1="150" y1="${topY}" x2="255" y2="${topY}" stroke="#10b981" stroke-width="2" stroke-dasharray="5,4"/>
            <line x1="75" y1="160" x2="255" y2="${topY}" stroke="#ec4899" stroke-width="3" class="dash-anim"/>
            <circle cx="75" cy="160" r="6" fill="#ef4444"/>
            <text x="58" y="178" fill="#ef4444" font-size="12">નિરીક્ષક</text>
            <text x="108" y="152" fill="#ec4899" font-size="13">ઉત્સેધકોણ ${s2ElevAngle}°</text>
            <text x="160" y="${topY - 6}" fill="#10b981" font-size="12">અવસેધકોણ ${s2ElevAngle}° (Z)</text>
            <text x="145" y="178" fill="#2563eb" font-size="13">અંતર d = ${d} મી</text>
            <text x="286" y="${topY + towerH/2}" fill="#1d4ed8" font-size="13">h=${hText}</text>
        `;
        const tanLabel = s2ElevAngle === 30 ? "1/√3" : (s2ElevAngle === 45 ? "1" : "√3");
        document.getElementById("s2HeightInfo").innerHTML = `
            <strong>સૂત્ર:</strong> tan ${s2ElevAngle}° = ઊંચાઈ (h) ÷ અંતર (${d})<br>
            <span class="formula-highlight">મીનારાની ઊંચાઈ (h) = ${d} × ${tanLabel} ≈ ${hText} મીટર</span><br>
            <small>ખાસ ટ્રિક: 45° ના ખૂણે ઊંચાઈ અને પડછાયો (અંતર) હંમેશા <strong>સરખા</strong> હોય!</small>
        `;
    };

    /* ======================================================================
       ફંક્શન્સ: ટેબ ૧૦ (ઘડિયાળ & કેલેન્ડર લેબ)
       ====================================================================== */
    function drawClockFace(cx, cy, r, h, m, showArc) {
        const hAng = ((h % 12) * 30 + m * 0.5 - 90) * Math.PI / 180;
        const mAng = (m * 6 - 90) * Math.PI / 180;
        const hx = cx + (r * 0.54) * Math.cos(hAng), hy = cy + (r * 0.54) * Math.sin(hAng);
        const mx = cx + (r * 0.78) * Math.cos(mAng), my = cy + (r * 0.78) * Math.sin(mAng);

        let marks = "";
        for (let i = 1; i <= 12; i++) {
            const a = (i * 30 - 90) * Math.PI / 180;
            const x1 = cx + (r - 6) * Math.cos(a), y1 = cy + (r - 6) * Math.sin(a);
            const x2 = cx + r * Math.cos(a), y2 = cy + r * Math.sin(a);
            const tx = cx + (r - 17) * Math.cos(a), ty = cy + (r - 17) * Math.sin(a) + 4;
            marks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748b" stroke-width="2"/>`;
            if (r >= 62 || i % 3 === 0) {
                marks += `<text x="${tx}" y="${ty}" text-anchor="middle" fill="#334155" font-size="${r >= 62 ? 11 : 10}">${i}</text>`;
            }
        }

        let arcHtml = "";
        if (showArc) {
            const hDeg = (h % 12) * 30 + m * 0.5;
            const mDeg = m * 6;
            let diff = Math.abs(hDeg - mDeg);
            if (diff > 180) diff = 360 - diff;
            if (diff > 1) {
                let startDeg = hDeg, endDeg = mDeg;
                let cw = (endDeg - startDeg + 360) % 360;
                if (cw > 180) { const tmp = startDeg; startDeg = endDeg; endDeg = tmp; }
                const sRad = (startDeg - 90) * Math.PI / 180;
                const eRad = (endDeg - 90) * Math.PI / 180;
                const ar = r * 0.36;
                const sx = cx + ar * Math.cos(sRad), sy = cy + ar * Math.sin(sRad);
                const ex = cx + ar * Math.cos(eRad), ey = cy + ar * Math.sin(eRad);
                arcHtml = `<path d="M ${cx} ${cy} L ${sx} ${sy} A ${ar} ${ar} 0 0 1 ${ex} ${ey} Z" fill="rgba(236,72,153,0.28)" stroke="#ec4899" stroke-width="2"/>`;
            }
        }

        return `
            <circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffffff" stroke="#7c3aed" stroke-width="3.5"/>
            ${marks}
            ${arcHtml}
            <line x1="${cx}" y1="${cy}" x2="${hx}" y2="${hy}" stroke="#1e3a8a" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}" stroke="#ec4899" stroke-width="3" stroke-linecap="round"/>
            <circle cx="${cx}" cy="${cy}" r="4.5" fill="#0f172a"/>
        `;
    }

    window.s2UpdateClockAngle = function () {
        const h = parseInt(document.getElementById("s2ClkH").value, 10);
        const m = parseInt(document.getElementById("s2ClkM").value, 10);
        const mStr = m < 10 ? "0" + m : "" + m;
        document.getElementById("s2ClkHVal").innerText = h + " વાગ્યા";
        document.getElementById("s2ClkMVal").innerText = mStr + " મિ.";

        const raw = Math.abs(30 * h - 5.5 * m);
        const angle = raw > 180 ? 360 - raw : raw;
        const reflex = 360 - angle;

        document.getElementById("s2ClkSvg").innerHTML = `
            ${drawClockFace(180, 105, 84, h, m, true)}
            <text x="18" y="30" fill="#1e3a8a" font-size="13">સમય: ${h}:${mStr}</text>
            <text x="278" y="30" fill="#ec4899" font-size="14">ખૂણો: ${angle}°</text>
        `;

        let special = "";
        if (angle === 0) special = " — <strong>✨ બંને કાંટા એકબીજા પર (0°)!</strong>";
        else if (angle === 90) special = " — <strong>✨ બરાબર કાટખૂણો (90°)!</strong>";
        else if (angle === 180) special = " — <strong>✨ બંને કાંટા સીધી રેખામાં (180°)!</strong>";

        document.getElementById("s2ClkInfo").innerHTML = `
            <strong>સૂત્ર:</strong> |30H - 5.5M| = |30(${h}) - 5.5(${m})| = |${30*h} - ${5.5*m}| = <strong>${raw}°</strong><br>
            <span class="formula-highlight">નાનો ખૂણો = ${angle}° | મોટો (વિપરીત) ખૂણો = ${reflex}°</span>${special}
        `;
    };

    let s2RefMode = "mirror";
    window.s2SetRefMode = function (mode, btn) {
        s2RefMode = mode;
        setLocalPill("s2RefBtns", btn);
        window.s2UpdateClockRef();
    };

    window.s2UpdateClockRef = function () {
        const h = parseInt(document.getElementById("s2RefH").value, 10);
        const m = parseInt(document.getElementById("s2RefM").value, 10);
        const mStr = m < 10 ? "0" + m : "" + m;
        document.getElementById("s2RefHVal").innerText = h;
        document.getElementById("s2RefMVal").innerText = mStr;

        let rh = 0, rm = 0, ruleText = "";
        if (s2RefMode === "mirror") {
            let total = 12 * 60 - ((h % 12) * 60 + m);
            if (total === 0) total = 12 * 60;
            rh = Math.floor(total / 60);
            if (rh === 0) rh = 12;
            rm = total % 60;
            ruleText = `<strong>અરીસામાં સમયની ટ્રિક:</strong> <strong>11:60</strong> માંથી આપેલો સમય બાદ કરો!`;
        } else {
            // Water image trick: 18:30 (or 17:90 if m > 30)
            let baseH = m <= 30 ? 18 : 17;
            let baseM = m <= 30 ? 30 : 90;
            rh = baseH - h;
            rm = baseM - m;
            if (rh > 12) rh -= 12;
            if (rh <= 0) rh += 12;
            ruleText = `<strong>પાણીમાં સમયની ટ્રિક:</strong> <strong>18:30</strong> (અથવા મિનિટ 30 થી વધુ હોય તો <strong>17:90</strong>) માંથી બાદ કરો!`;
        }
        const rmStr = rm < 10 ? "0" + rm : "" + rm;

        const sepLine = s2RefMode === "mirror"
            ? `<line x1="180" y1="22" x2="180" y2="175" stroke="#06b6d4" stroke-width="3.5" class="dash-anim"/><text x="163" y="188" fill="#0891b2" font-size="11.5">અરીસો</text>`
            : `<line x1="25" y1="182" x2="335" y2="182" stroke="#3b82f6" stroke-width="3.5" class="dash-anim"/><text x="155" y="176" fill="#2563eb" font-size="11.5">પાણીની સપાટી</text>`;

        document.getElementById("s2RefSvg").innerHTML = `
            ${drawClockFace(95, 95, 62, h, m, false)}
            <text x="64" y="176" fill="#1e3a8a" font-size="12.5">મૂળ: ${h}:${mStr}</text>
            ${sepLine}
            ${drawClockFace(265, 95, 62, rh, rm, false)}
            <text x="225" y="176" fill="#ec4899" font-size="12.5">પ્રતિબિંબ: ${rh}:${rmStr}</text>
        `;
        document.getElementById("s2RefInfo").innerHTML = `${ruleText}<br><span class="formula-highlight">મૂળ સમય ${h}:${mStr} ➜ ${s2RefMode === "mirror" ? "અરીસામાં" : "પાણીમાં"} સમય = ${rh}:${rmStr}</span>`;
    };

    window.s2CheckLeap = function (yr, btn) {
        if (btn) setLocalPill("s2LeapBtns", btn);
        yr = parseInt(yr, 10);
        document.getElementById("s2LeapSlider").value = yr;
        document.getElementById("s2LeapVal").innerText = yr;

        const isCentury = (yr % 100 === 0);
        const isLeap = isCentury ? (yr % 400 === 0) : (yr % 4 === 0);
        const reason = isCentury
            ? (isLeap ? `${yr} એ શતાબ્દી વર્ષ છે અને <strong>400 વડે ભગાય છે</strong> ➜ લિપ વર્ષ!` : `${yr} એ શતાબ્દી વર્ષ છે, 4 થી ભગાય પણ <strong>400 વડે નથી ભગાતું</strong> ➜ સામાન્ય વર્ષ! (TET ખાસ ટ્રેપ!)`)
            : (isLeap ? `${yr} એ <strong>4 વડે નિઃશેષ ભગાય છે</strong> ➜ લિપ વર્ષ!` : `${yr} એ 4 વડે નિઃશેષ નથી ભગાતું ➜ સામાન્ય વર્ષ!`);

        document.getElementById("s2LeapInfo").innerHTML = `
            <span class="formula-highlight" style="background:${isLeap ? 'rgba(16,185,129,0.18)' : 'rgba(239,68,68,0.15)'}; color:${isLeap ? '#059669' : '#dc2626'};">
                ${yr} = ${isLeap ? "લિપ વર્ષ (366 દિવસ | ફેબ્રુઆરી 29)" : "સામાન્ય વર્ષ (365 દિવસ | ફેબ્રુઆરી 28)"}
            </span><br>
            ${reason}<br>
            <strong>વધારાના દિવસો (Odd Days):</strong> ${isLeap ? "52 અઠવાડિયા + <strong>2 વધારાના દિવસ</strong>" : "52 અઠવાડિયા + <strong>1 વધારાનો દિવસ</strong>"}
        `;
    };

    window.s2SetDatePreset = function (d, m, y, btn) {
        if (btn) setLocalPill("s2DatePresets", btn);
        document.getElementById("s2CalD").value = d;
        document.getElementById("s2CalM").value = m;
        document.getElementById("s2CalY").value = y;
        window.s2CalcDay();
    };

    window.s2CalcDay = function () {
        const d = parseInt(document.getElementById("s2CalD").value, 10);
        const m = parseInt(document.getElementById("s2CalM").value, 10);
        const y = parseInt(document.getElementById("s2CalY").value, 10);
        const info = document.getElementById("s2CalDayInfo");
        if (!d || !m || !y || d < 1 || d > 31 || y < 1600 || y > 2400) {
            info.innerHTML = `<span style="color:#ef4444;">માન્ય તારીખ પસંદ કરો.</span>`;
            return;
        }
        const dt = new Date(y, m - 1, d);
        if (dt.getDate() !== d || dt.getMonth() !== m - 1) {
            info.innerHTML = `<span style="color:#ef4444;">⚠️ આ મહિનામાં ${d} તારીખ આવતી નથી!</span>`;
            return;
        }
        const daysGu = ["રવિવાર (0)", "સોમવાર (1)", "મંગળવાર (2)", "બુધવાર (3)", "ગુરુવાર (4)", "શુક્રવાર (5)", "શનિવાર (6)"];
        const monthsGu = ["", "જાન્યુઆરી", "ફેબ્રુઆરી", "માર્ચ", "એપ્રિલ", "મે", "જૂન", "જુલાઈ", "ઓગસ્ટ", "સપ્ટેમ્બર", "ઓક્ટોબર", "નવેમ્બર", "ડિસેમ્બર"];
        const dayName = daysGu[dt.getDay()];
        info.innerHTML = `
            તારીખ: <strong>${d} ${monthsGu[m]} ${y}</strong><br>
            <span class="formula-highlight">✨ તે દિવસે વાર: ${dayName}</span><br>
            <small>કેલેન્ડર ટ્રિક: 100 વર્ષમાં <strong>5</strong>, 200 વર્ષમાં <strong>3</strong>, 300 વર્ષમાં <strong>1</strong> અને 400 વર્ષમાં <strong>0</strong> વધારાના દિવસ આવે!</small>
        `;
    };

    /* ======================================================================
       ફંક્શન્સ: ટેબ ૧૧ (અવકાશીય ગણિત & શંકુ લેબ)
       ====================================================================== */
    let s2ConeUnfolded = false;
    window.s2SetConePreset = function (r, h, btn) {
        if (btn) setLocalPill("s2ConePresets", btn);
        document.getElementById("s2ConeR").value = r;
        document.getElementById("s2ConeH").value = h;
        window.s2UpdateCone();
    };

    window.s2ToggleConeUnfold = function (btn) {
        s2ConeUnfolded = !s2ConeUnfolded;
        btn.classList.toggle("active", s2ConeUnfolded);
        btn.innerHTML = s2ConeUnfolded
            ? '<i class="fa-solid fa-rotate-left"></i> ફરીથી 3D શંકુ બનાવો'
            : '<i class="fa-solid fa-wand-magic-sparkles"></i> શંકુને કાપીને ખોલો! (વૃત્તાંશ જુઓ)';
        window.s2UpdateCone();
    };

    window.s2UpdateCone = function () {
        const r = parseInt(document.getElementById("s2ConeR").value, 10);
        const h = parseInt(document.getElementById("s2ConeH").value, 10);
        document.getElementById("s2ConeRVal").innerText = r;
        document.getElementById("s2ConeHVal").innerText = h;
        const l = Math.sqrt(r * r + h * h);
        const lText = Number.isInteger(l) ? l : l.toFixed(2);
        const pi = 22 / 7;
        const csa = (pi * r * l).toFixed(1);
        const tsa = (pi * r * (r + l)).toFixed(1);
        const vol = ((1 / 3) * pi * r * r * h).toFixed(1);

        const svg = document.getElementById("s2ConeSvg");
        if (!s2ConeUnfolded) {
            svg.innerHTML = `
                <polygon points="180,25 100,150 260,150" fill="rgba(236,72,153,0.22)" stroke="#be185d" stroke-width="3"/>
                <ellipse cx="180" cy="150" rx="80" ry="20" fill="rgba(244,114,182,0.45)" stroke="#be185d" stroke-width="2.5"/>
                <line x1="180" y1="25" x2="180" y2="150" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5,4"/>
                <line x1="180" y1="150" x2="260" y2="150" stroke="#10b981" stroke-width="3"/>
                <rect x="180" y="136" width="14" height="14" fill="none" stroke="#2563eb" stroke-width="2"/>
                <text x="152" y="95" fill="#2563eb" font-size="13">h=${h}</text>
                <text x="212" y="144" fill="#059669" font-size="13">r=${r}</text>
                <text x="228" y="86" fill="#be185d" font-size="13.5">l=${lText}</text>
            `;
        } else {
            svg.innerHTML = `
                <path d="M 180 35 L 95 135 A 120 120 0 0 0 265 135 Z" fill="rgba(236,72,153,0.32)" stroke="#be185d" stroke-width="3"/>
                <circle cx="180" cy="166" r="24" fill="rgba(16,185,129,0.35)" stroke="#059669" stroke-width="2.5"/>
                <text x="148" y="102" fill="#be185d" font-size="13">વક્રસપાટી = πrl</text>
                <text x="108" y="75" fill="#7c3aed" font-size="12.5">l=${lText}</text>
                <text x="166" y="170" fill="#064e3b" font-size="11.5">πr²</text>
            `;
        }
        document.getElementById("s2ConeInfo").innerHTML = `
            <strong>ત્રાસી ઊંચાઈ (l) = √(r² + h²) = ${lText}</strong><br>
            <span class="formula-highlight">વક્રસપાટી (πrl) ≈ ${csa} | કુલ સપાટી ≈ ${tsa} | ઘનફળ ≈ ${vol}</span>
        `;
    };

    // ૧૧.૨ 3D આકારની જાળી (Net Unfolding)
    let s2NetType = "cube", s2NetOpen = false;
    window.s2SetNetType = function (type, btn) {
        s2NetType = type;
        s2NetOpen = false;
        setLocalPill("s2NetBtns", btn);
        const b = document.getElementById("s2NetToggleBtn");
        b.classList.remove("active");
        b.innerHTML = '<i class="fa-solid fa-box-open"></i> 3D આકારની જાળી (Net) ખોલો!';
        window.s2RenderNet();
    };

    window.s2ToggleNet = function (btn) {
        s2NetOpen = !s2NetOpen;
        btn.classList.toggle("active", s2NetOpen);
        btn.innerHTML = s2NetOpen
            ? '<i class="fa-solid fa-cube"></i> ફરીથી 3D આકાર બંધ કરો'
            : '<i class="fa-solid fa-box-open"></i> 3D આકારની જાળી (Net) ખોલો!';
        window.s2RenderNet();
    };

    window.s2RenderNet = function () {
        const svg = document.getElementById("s2NetSvg");
        const info = document.getElementById("s2NetInfo");
        const nets = {
            cube: {
                d3: `<polygon points="130,65 170,40 250,40 210,65" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5"/>
                     <polygon points="210,65 250,40 250,120 210,145" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2.5"/>
                     <rect x="130" y="65" width="80" height="80" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.5"/>
                     <text x="145" y="172" fill="#1d4ed8" font-size="13">સમઘન (6 ચોરસ)</text>`,
                net: `<rect x="145" y="20" width="44" height="44" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.2"/>
                      <rect x="101" y="64" width="44" height="44" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.2"/>
                      <rect x="145" y="64" width="44" height="44" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2.2"/>
                      <rect x="189" y="64" width="44" height="44" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.2"/>
                      <rect x="233" y="64" width="44" height="44" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.2"/>
                      <rect x="145" y="108" width="44" height="44" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.2"/>
                      <text x="115" y="175" fill="#059669" font-size="13">✨ ખુલેલી જાળી: 6 સરખા ચોરસ!</text>`,
                text: `<strong>સમઘનની જાળી (Cube Net):</strong> સમઘનને ખોલતા <strong>૬ સરખા ચોરસ</strong> મળે. (TET ખાસ: સમઘનની કુલ <strong>૧૧ અલગ-અલગ જાળીઓ</strong> બની શકે!).`
            },
            pyramid: {
                d3: `<polygon points="180,30 110,135 190,155" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/>
                     <polygon points="180,30 190,155 250,125" fill="#ec4899" stroke="#be185d" stroke-width="2.5"/>
                     <text x="128" y="178" fill="#be185d" font-size="13">ચોરસ પિરામિડ (1 ચોરસ + 4 △)</text>`,
                net: `<rect x="155" y="70" width="50" height="50" fill="#ec4899" stroke="#be185d" stroke-width="2.2"/>
                      <polygon points="155,70 205,70 180,22" fill="#f9a8d4" stroke="#be185d" stroke-width="2.2"/>
                      <polygon points="155,120 205,120 180,168" fill="#f9a8d4" stroke="#be185d" stroke-width="2.2"/>
                      <polygon points="155,70 155,120 107,95" fill="#f9a8d4" stroke="#be185d" stroke-width="2.2"/>
                      <polygon points="205,70 205,120 253,95" fill="#f9a8d4" stroke="#be185d" stroke-width="2.2"/>
                      <text x="115" y="185" fill="#059669" font-size="12.5">✨ તારા જેવી જાળી: 1 ચોરસ + 4 ત્રિકોણ!</text>`,
                text: `<strong>ચોરસ પિરામિડની જાળી:</strong> વચ્ચે <strong>૧ ચોરસ પાયો</strong> અને ચારેય બાજુ <strong>૪ ત્રિકોણ</strong> (કુલ 5 સપાટી).`
            },
            prism: {
                d3: `<polygon points="120,145 160,65 200,145" fill="#34d399" stroke="#047857" stroke-width="2.5"/>
                     <polygon points="160,65 245,45 285,125 200,145" fill="#10b981" stroke="#047857" stroke-width="2.5"/>
                     <text x="120" y="175" fill="#047857" font-size="13">ત્રિકોણીય પ્રિઝમ (2 △ + 3 લંબચોરસ)</text>`,
                net: `<rect x="95" y="65" width="56" height="55" fill="#6ee7b7" stroke="#047857" stroke-width="2.2"/>
                      <rect x="151" y="65" width="56" height="55" fill="#10b981" stroke="#047857" stroke-width="2.2"/>
                      <rect x="207" y="65" width="56" height="55" fill="#6ee7b7" stroke="#047857" stroke-width="2.2"/>
                      <polygon points="151,65 207,65 179,22" fill="#34d399" stroke="#047857" stroke-width="2.2"/>
                      <polygon points="151,120 207,120 179,163" fill="#34d399" stroke="#047857" stroke-width="2.2"/>
                      <text x="112" y="183" fill="#059669" font-size="12.5">✨ જાળી: 3 લંબચોરસ + 2 ત્રિકોણ!</text>`,
                text: `<strong>ત્રિકોણીય પ્રિઝમની જાળી:</strong> તંબુ જેવો આકાર! ખોલતા <strong>૩ લંબચોરસ</strong> અને ઉપર-નીચે <strong>૨ ત્રિકોણ</strong> મળે.`
            }
        };
        svg.innerHTML = s2NetOpen ? nets[s2NetType].net : nets[s2NetType].d3;
        info.innerHTML = nets[s2NetType].text;
    };

    // ૧૧.૩ પાસાનો જાદુ (Standard Dice Opposite Faces)
    window.s2ShowDiceOpp = function (num, btn) {
        setLocalPill("s2DiceBtns", btn);
        const opp = 7 - num;
        const cells = [
            { n: 2, x: 158, y: 20 },
            { n: 4, x: 112, y: 66 },
            { n: 1, x: 158, y: 66 },
            { n: 3, x: 204, y: 66 },
            { n: 6, x: 250, y: 66 },
            { n: 5, x: 158, y: 112 }
        ];
        const boxes = cells.map(c => {
            let fill = "#f1f5f9", stroke = "#64748b", txt = "#0f172a";
            if (c.n === num) { fill = "#7c3aed"; stroke = "#5b21b6"; txt = "#ffffff"; }
            else if (c.n === opp) { fill = "#10b981"; stroke = "#047857"; txt = "#ffffff"; }
            return `<rect x="${c.x}" y="${c.y}" width="44" height="44" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>
                    <text x="${c.x + 22}" y="${c.y + 28}" text-anchor="middle" fill="${txt}" font-size="18">${c.n}</text>`;
        }).join("");

        document.getElementById("s2DiceSvg").innerHTML = `
            ${boxes}
            <text x="20" y="45" fill="#7c3aed" font-size="13">પસંદ: ${num}</text>
            <text x="20" y="68" fill="#059669" font-size="13">સામેનો અંક: ${opp}</text>
            <text x="95" y="178" fill="#334155" font-size="12.5">જાળીમાં ૧ ખાનું છોડીને આવતો અંક = સામેનો અંક!</text>
        `;
        document.getElementById("s2DiceInfo").innerHTML = `
            <strong>પ્રમાણિત પાસો (Standard Dice):</strong> સામસામેની સપાટીનો સરવાળો હંમેશા <strong>7</strong> થાય!<br>
            <span class="formula-highlight">${num} ની સામે = 7 - ${num} = ${opp} (${num} + ${opp} = 7)</span>
        `;
    };

    // ૧૧.૪ અવકાશીય દ્રશ્ય (Top, Front, Side Views)
    window.s2ShowView = function (view, btn) {
        setLocalPill("s2ViewBtns", btn);
        const svg = document.getElementById("s2ViewSvg");
        const info = document.getElementById("s2ViewInfo");
        const views = {
            iso: {
                svg: `<!-- 3-block L-stair 3D -->
                      <polygon points="105,110 135,92 175,92 145,110" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
                      <rect x="105" y="110" width="40" height="40" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>
                      <polygon points="145,110 175,92 175,132 145,150" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2"/>
                      <!-- 2nd lower block -->
                      <polygon points="145,110 175,92 215,92 185,110" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>
                      <rect x="145" y="110" width="40" height="40" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2"/>
                      <polygon points="185,110 215,92 215,132 185,150" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2"/>
                      <!-- Top block on left -->
                      <polygon points="105,70 135,52 175,52 145,70" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
                      <rect x="105" y="70" width="40" height="40" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
                      <polygon points="145,70 175,52 175,92 145,110" fill="#eab308" stroke="#ca8a04" stroke-width="2"/>
                      <text x="115" y="175" fill="#1e3a8a" font-size="13">૩ સમઘનથી બનેલો L-આકાર</text>`,
                text: `<strong>3D અવકાશીય આકાર:</strong> આ ૩ સમઘનથી બનેલો L-આકાર છે. ઉપરના બટન દબાવીને જુઓ કે <strong>ઉપરથી, સામેથી અને બાજુથી</strong> કેવો દેખાય!`
            },
            top: {
                svg: `<rect x="125" y="65" width="52" height="52" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
                      <rect x="177" y="65" width="52" height="52" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/>
                      <text x="112" y="155" fill="#059669" font-size="13.5">ઉપરથી (Top View): માત્ર ૨ ચોરસ!</text>`,
                text: `<strong>ઉપરનું દ્રશ્ય (Top View):</strong> આકાશમાંથી નીચે જોતા ઊંચાઈ દેખાતી નથી—માત્ર બાજુ-બાજુમાં <strong>૨ ચોરસ</strong> દેખાય!`
            },
            front: {
                svg: `<rect x="125" y="40" width="50" height="50" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
                      <rect x="125" y="90" width="50" height="50" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/>
                      <rect x="175" y="90" width="50" height="50" fill="#60a5fa" stroke="#1d4ed8" stroke-width="3"/>
                      <text x="105" y="168" fill="#2563eb" font-size="13.5">સામેથી (Front View): 'L' આકાર (૩ ચોરસ)</text>`,
                text: `<strong>સામેનું દ્રશ્ય (Front View):</strong> બરાબર સામેથી જોતા પૂરો <strong>L આકાર (૩ ચોરસ)</strong> દેખાય.`
            },
            side: {
                svg: `<rect x="155" y="40" width="50" height="50" fill="#eab308" stroke="#ca8a04" stroke-width="3"/>
                      <rect x="155" y="90" width="50" height="50" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>
                      <text x="100" y="168" fill="#ec4899" font-size="13.5">બાજુથી (Side View): ઊભા ૨ ચોરસ!</text>`,
                text: `<strong>બાજુનું દ્રશ્ય (Side View):</strong> જમણી કે ડાબી બાજુથી જોતા માત્ર <strong>એકની ઉપર એક એવા ૨ ચોરસ</strong> દેખાય!`
            }
        };
        svg.innerHTML = views[view].svg;
        info.innerHTML = views[view].text;
    };

    /* ======================================================================
       ટેબ ૯, ટેબ ૧૦ અને ટેબ ૧૧ રજીસ્ટર કરો
       ====================================================================== */
    window.registerShapeTab({
        id: "tabTrig",
        title: "૯. ત્રિકોણમિતિ લેબ",
        icon: "fa-solid fa-wave-square",
        html: `
            <div class="shapes-grid">
                <article class="shape-card">
                    <h3><i class="fa-solid fa-shapes" style="color:#7c3aed;"></i> ૧. ૬ ત્રિકોણમિતીય ગુણોત્તરો (ક્લિક કરીને જુઓ)</h3>
                    <div class="pill-group" id="s2RatioBtns">
                        <button class="pill-btn active" onclick="s2ShowRatio('sin', this)">sin θ</button>
                        <button class="pill-btn" onclick="s2ShowRatio('cos', this)">cos θ</button>
                        <button class="pill-btn" onclick="s2ShowRatio('tan', this)">tan θ</button>
                        <button class="pill-btn" onclick="s2ShowRatio('cosec', this)">cosec θ</button>
                        <button class="pill-btn" onclick="s2ShowRatio('sec', this)">sec θ</button>
                        <button class="pill-btn" onclick="s2ShowRatio('cot', this)">cot θ</button>
                    </div>
                    <div class="stage"><svg id="s2RatioSvg" viewBox="0 0 360 190"></svg></div>
                    <div class="formula-box" id="s2RatioInfo"></div>
                </article>

                <article class="shape-card">
                    <h3><i class="fa-solid fa-table-cells" style="color:#ec4899;"></i> ૨. 0° થી 90° ની કિંમતો (જાદુઈ ટ્રિક)</h3>
                    <div class="pill-group" id="s2TableBtns">
                        <button class="pill-btn" onclick="s2ShowAngleTable(0, this)">0°</button>
                        <button class="pill-btn active" onclick="s2ShowAngleTable(30, this)">30°</button>
                        <button class="pill-btn" onclick="s2ShowAngleTable(45, this)">45°</button>
                        <button class="pill-btn" onclick="s2ShowAngleTable(60, this)">60°</button>
                        <button class="pill-btn" onclick="s2ShowAngleTable(90, this)">90°</button>
                    </div>
                    <div id="s2TableBox" style="overflow-x:auto;"></div>
                    <div class="formula-box" id="s2TableInfo"></div>
                </article>

                <article class="shape-card">
                    <h3><i class="fa-solid fa-equals" style="color:#10b981;"></i> ૩. નિત્યસમો &amp; કોટિકોણ (લાઈવ સાબિતી)</h3>
                    <div class="slider-row">
                        <span>ખૂણો θ બદલો:</span>
                        <input type="range" id="s2IdSlider" min="10" max="80" value="30" oninput="s2UpdateIdentity(this.value)">
                        <span class="val-chip" id="s2IdVal">30°</span>
                    </div>
                    <div class="formula-box" id="s2IdInfo"></div>
                    <div class="tet-tip">
                        <strong><i class="fa-solid fa-star" style="color:#f59e0b;"></i> TET-2 ના ૩ ગોલ્ડન નિત્યસમો:</strong><br>
                        • <strong>sin²θ + cos²θ = 1</strong><br>
                        • <strong>1 + tan²θ = sec²θ</strong> (sec²θ - tan²θ = 1)<br>
                        • <strong>1 + cot²θ = cosec²θ</strong> (cosec²θ - cot²θ = 1)
                    </div>
                </article>

                <article class="shape-card">
                    <h3><i class="fa-solid fa-tower-observation" style="color:#f59e0b;"></i> ૪. ઊંચાઈ &amp; અંતર (ઉત્સેધકોણ - અવસેધકોણ)</h3>
                    <div class="pill-group" id="s2ElevBtns">
                        <button class="pill-btn" onclick="s2SetElevAngle(30, this)">30°</button>
                        <button class="pill-btn active" onclick="s2SetElevAngle(45, this)">45°</button>
                        <button class="pill-btn" onclick="s2SetElevAngle(60, this)">60°</button>
                    </div>
                    <div class="slider-row">
                        <span>મીનારાથી અંતર (d):</span>
                        <input type="range" id="s2DistSlider" min="10" max="100" step="5" value="30" oninput="s2UpdateHeight()">
                        <span class="val-chip" id="s2DistVal">30 મી</span>
                    </div>
                    <div class="stage"><svg id="s2HeightSvg" viewBox="0 0 360 190"></svg></div>
                    <div class="formula-box" id="s2HeightInfo"></div>
                </article>
            </div>
        `,
        init: function () {
            window.s2ShowRatio("sin", document.querySelector("#s2RatioBtns .pill-btn"));
            window.s2ShowAngleTable(30, document.querySelectorAll("#s2TableBtns .pill-btn")[1]);
            window.s2UpdateIdentity(30);
            window.s2UpdateHeight();
        }
    });

    window.registerShapeTab({
        id: "tabClockCal",
        title: "૧૦. ઘડિયાળ & કેલેન્ડર લેબ",
        icon: "fa-regular fa-clock",
        html: `
            <div class="shapes-grid">
                <!-- ૧૦.૧ લાઈવ ઘડિયાળના ખૂણા -->
                <article class="shape-card">
                    <h3><i class="fa-regular fa-clock" style="color:#7c3aed;"></i> ૧. લાઈવ ઘડિયાળના ખૂણા (|30H - 5.5M|)</h3>
                    <div class="slider-row">
                        <span>કલાક (H):</span>
                        <input type="range" id="s2ClkH" min="1" max="12" value="3" oninput="s2UpdateClockAngle()">
                        <span class="val-chip" id="s2ClkHVal">3 વાગ્યા</span>
                    </div>
                    <div class="slider-row">
                        <span>મિનિટ (M):</span>
                        <input type="range" id="s2ClkM" min="0" max="59" value="30" oninput="s2UpdateClockAngle()">
                        <span class="val-chip" id="s2ClkMVal">30 મિ.</span>
                    </div>
                    <div class="stage"><svg id="s2ClkSvg" viewBox="0 0 360 205"></svg></div>
                    <div class="formula-box" id="s2ClkInfo"></div>
                </article>

                <!-- ૧૦.૨ અરીસામાં અને પાણીમાં સમય -->
                <article class="shape-card">
                    <h3><i class="fa-solid fa-arrows-left-right-to-line" style="color:#ec4899;"></i> ૨. અરીસામાં &amp; પાણીમાં ઘડિયાળનો સમય</h3>
                    <div class="pill-group" id="s2RefBtns">
                        <button class="pill-btn active" onclick="s2SetRefMode('mirror', this)">અરીસામાં સમય (11:60)</button>
                        <button class="pill-btn" onclick="s2SetRefMode('water', this)">પાણીમાં સમય (18:30)</button>
                    </div>
                    <div class="slider-row">
                        <span>કલાક:</span>
                        <input type="range" id="s2RefH" min="1" max="12" value="3" oninput="s2UpdateClockRef()">
                        <span class="val-chip" id="s2RefHVal">3</span>
                        <span>મિનિટ:</span>
                        <input type="range" id="s2RefM" min="0" max="59" value="20" oninput="s2UpdateClockRef()">
                        <span class="val-chip" id="s2RefMVal">20</span>
                    </div>
                    <div class="stage"><svg id="s2RefSvg" viewBox="0 0 360 195"></svg></div>
                    <div class="formula-box" id="s2RefInfo"></div>
                </article>

                <!-- ૧૦.૩ લિપ વર્ષ & વધારાના દિવસો -->
                <article class="shape-card">
                    <h3><i class="fa-regular fa-calendar-check" style="color:#10b981;"></i> ૩. લિપ વર્ષ &amp; વધારાના દિવસો (TET ટ્રેપ)</h3>
                    <div class="pill-group" id="s2LeapBtns">
                        <button class="pill-btn" onclick="s2CheckLeap(1900, this)">1900 (ટ્રેપ!)</button>
                        <button class="pill-btn" onclick="s2CheckLeap(2000, this)">2000 (શતાબ્દી)</button>
                        <button class="pill-btn active" onclick="s2CheckLeap(2024, this)">2024</button>
                        <button class="pill-btn" onclick="s2CheckLeap(2026, this)">2026</button>
                        <button class="pill-btn" onclick="s2CheckLeap(2100, this)">2100</button>
                    </div>
                    <div class="slider-row">
                        <span>વર્ષ પસંદ કરો:</span>
                        <input type="range" id="s2LeapSlider" min="1900" max="2100" value="2024" oninput="s2CheckLeap(this.value)">
                        <span class="val-chip" id="s2LeapVal">2024</span>
                    </div>
                    <div class="formula-box" id="s2LeapInfo"></div>
                    <div class="tet-tip">
                        <strong><i class="fa-solid fa-bolt" style="color:#f59e0b;"></i> ખાસ યાદ રાખો:</strong> સામાન્ય વર્ષમાં પહેલો અને છેલ્લો દિવસ <strong>સરખો</strong> હોય, જ્યારે લિપ વર્ષમાં છેલ્લો દિવસ <strong>૧ દિવસ આગળ</strong> હોય!
                    </div>
                </article>

                <!-- ૧૦.૪ કોઈ પણ તારીખનો વાર શોધો -->
                <article class="shape-card">
                    <h3><i class="fa-regular fa-calendar-days" style="color:#f59e0b;"></i> ૪. કોઈ પણ તારીખનો વાર શોધો (લાઈવ)</h3>
                    <div class="pill-group" id="s2DatePresets">
                        <button class="pill-btn active" onclick="s2SetDatePreset(15,8,1947, this)">15 ઓગસ્ટ 1947</button>
                        <button class="pill-btn" onclick="s2SetDatePreset(26,1,1950, this)">26 જાન્યુ 1950</button>
                        <button class="pill-btn" onclick="s2SetDatePreset(1,5,1960, this)">1 મે 1960</button>
                        <button class="pill-btn" onclick="s2SetDatePreset(2,10,1869, this)">2 ઓક્ટો 1869</button>
                    </div>
                    <div class="slider-row" style="flex-wrap:wrap;">
                        <span>તારીખ:</span>
                        <input type="number" id="s2CalD" min="1" max="31" value="15" oninput="s2CalcDay()" style="width:58px; padding:5px; border-radius:8px; border:1.5px solid var(--border-color); font-weight:800;">
                        <span>મહિનો:</span>
                        <input type="number" id="s2CalM" min="1" max="12" value="8" oninput="s2CalcDay()" style="width:58px; padding:5px; border-radius:8px; border:1.5px solid var(--border-color); font-weight:800;">
                        <span>વર્ષ:</span>
                        <input type="number" id="s2CalY" min="1600" max="2400" value="1947" oninput="s2CalcDay()" style="width:76px; padding:5px; border-radius:8px; border:1.5px solid var(--border-color); font-weight:800;">
                    </div>
                    <div class="formula-box" id="s2CalDayInfo"></div>
                </article>
            </div>
        `,
        init: function () {
            window.s2UpdateClockAngle();
            window.s2UpdateClockRef();
            window.s2CheckLeap(2024, document.querySelectorAll("#s2LeapBtns .pill-btn")[2]);
            window.s2CalcDay();
        }
    });

    window.registerShapeTab({
        id: "tabSpatialCone",
        title: "૧૧. અવકાશીય ગણિત & શંકુ",
        icon: "fa-solid fa-cubes",
        html: `
            <div class="shapes-grid">
                <!-- ૧૧.૧ શંકુની ત્રાસી ઊંચાઈ & ખુલતો શંકુ -->
                <article class="shape-card">
                    <h3><i class="fa-solid fa-ice-cream" style="color:#ec4899;"></i> ૧. શંકુની ત્રાસી ઊંચાઈ (l) &amp; ખુલતો શંકુ</h3>
                    <div class="pill-group" id="s2ConePresets">
                        <button class="pill-btn active" onclick="s2SetConePreset(3,4, this)">r=3, h=4 (l=5)</button>
                        <button class="pill-btn" onclick="s2SetConePreset(6,8, this)">r=6, h=8 (l=10)</button>
                        <button class="pill-btn" onclick="s2SetConePreset(7,24, this)">r=7, h=24 (l=25)</button>
                    </div>
                    <div class="slider-row">
                        <span>r:</span><input type="range" id="s2ConeR" min="2" max="14" value="3" oninput="s2UpdateCone()">
                        <span class="val-chip" id="s2ConeRVal">3</span>
                        <span>h:</span><input type="range" id="s2ConeH" min="3" max="24" value="4" oninput="s2UpdateCone()">
                        <span class="val-chip" id="s2ConeHVal">4</span>
                    </div>
                    <div class="stage"><svg id="s2ConeSvg" viewBox="0 0 360 195"></svg></div>
                    <button class="magic-btn" onclick="s2ToggleConeUnfold(this)">
                        <i class="fa-solid fa-wand-magic-sparkles"></i> શંકુને કાપીને ખોલો! (વૃત્તાંશ જુઓ)
                    </button>
                    <div class="formula-box" id="s2ConeInfo"></div>
                </article>

                <!-- ૧૧.૨ 3D આકારની જાળી (Net) -->
                <article class="shape-card">
                    <h3><i class="fa-solid fa-box-open" style="color:#2563eb;"></i> ૨. 3D આકારની જાળી (Net Unfolding)</h3>
                    <div class="pill-group" id="s2NetBtns">
                        <button class="pill-btn active" onclick="s2SetNetType('cube', this)">સમઘન (Cube)</button>
                        <button class="pill-btn" onclick="s2SetNetType('pyramid', this)">ચોરસ પિરામિડ</button>
                        <button class="pill-btn" onclick="s2SetNetType('prism', this)">ત્રિકોણીય પ્રિઝમ</button>
                    </div>
                    <div class="stage"><svg id="s2NetSvg" viewBox="0 0 360 195"></svg></div>
                    <button class="magic-btn" id="s2NetToggleBtn" onclick="s2ToggleNet(this)">
                        <i class="fa-solid fa-box-open"></i> 3D આકારની જાળી (Net) ખોલો!
                    </button>
                    <div class="formula-box" id="s2NetInfo"></div>
                </article>

                <!-- ૧૧.૩ પાસાનો જાદુ (Standard Dice) -->
                <article class="shape-card">
                    <h3><i class="fa-solid fa-dice" style="color:#10b981;"></i> ૩. પાસાનો જાદુ (સામસામેના અંકો = 7)</h3>
                    <div class="pill-group" id="s2DiceBtns">
                        <button class="pill-btn active" onclick="s2ShowDiceOpp(1, this)">અંક 1</button>
                        <button class="pill-btn" onclick="s2ShowDiceOpp(2, this)">અંક 2</button>
                        <button class="pill-btn" onclick="s2ShowDiceOpp(3, this)">અંક 3</button>
                        <button class="pill-btn" onclick="s2ShowDiceOpp(4, this)">અંક 4</button>
                        <button class="pill-btn" onclick="s2ShowDiceOpp(5, this)">અંક 5</button>
                        <button class="pill-btn" onclick="s2ShowDiceOpp(6, this)">અંક 6</button>
                    </div>
                    <div class="stage"><svg id="s2DiceSvg" viewBox="0 0 360 190"></svg></div>
                    <div class="formula-box" id="s2DiceInfo"></div>
                </article>

                <!-- ૧૧.૪ અવકાશીય દ્રશ્ય (Top, Front, Side Views) -->
                <article class="shape-card">
                    <h3><i class="fa-solid fa-eye" style="color:#f59e0b;"></i> ૪. અવકાશીય દ્રશ્ય (ઉપર, સામે &amp; બાજુથી)</h3>
                    <div class="pill-group" id="s2ViewBtns">
                        <button class="pill-btn active" onclick="s2ShowView('iso', this)">3D આકાર</button>
                        <button class="pill-btn" onclick="s2ShowView('top', this)">ઉપરથી (Top)</button>
                        <button class="pill-btn" onclick="s2ShowView('front', this)">સામેથી (Front)</button>
                        <button class="pill-btn" onclick="s2ShowView('side', this)">બાજુથી (Side)</button>
                    </div>
                    <div class="stage"><svg id="s2ViewSvg" viewBox="0 0 360 190"></svg></div>
                    <div class="formula-box" id="s2ViewInfo"></div>
                </article>
            </div>
        `,
        init: function () {
            window.s2UpdateCone();
            window.s2RenderNet();
            window.s2ShowDiceOpp(1, document.querySelector("#s2DiceBtns .pill-btn"));
            window.s2ShowView("iso", document.querySelector("#s2ViewBtns .pill-btn"));
        }
    });
})();
