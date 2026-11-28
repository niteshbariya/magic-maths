/* ==========================================================================
   shapes2.js — જાદુઈ આકૃતિઓ & ભૂમિતિ લેબ (ભાગ ૩: ટેબ ૯ — ત્રિકોણમિતિ લેબ)
   આ ફાઇલ અપલોડ કરતા જ shapes.html માં ટેબ ૯ આપોઆપ ઉમેરાઈ જશે!
   ========================================================================== */

(function () {
    if (typeof window.registerShapeTab !== "function") return;

    function setLocalPill(containerId, btn) {
        document.querySelectorAll(`#${containerId} .pill-btn`).forEach(b => b.classList.remove("active"));
        if (btn) btn.classList.add("active");
    }

    /* ==================== ફંક્શન્સ: ટેબ ૯ (ત્રિકોણમિતિ) ==================== */

    // ૯.૧ ૬ ગુણોત્તરો (સા.બા., પા.બા., કર્ણ)
    window.s2ShowRatio = function (ratio, btn) {
        setLocalPill("s2RatioBtns", btn);
        const svg = document.getElementById("s2RatioSvg");
        const info = document.getElementById("s2RatioInfo");

        const map = {
            sin: {
                hi: ["opp", "hyp"],
                title: "sin θ = સામેની બાજુ (સા.બા.) ÷ કર્ણ",
                sub: "વ્યસ્ત: cosec θ = 1 / sin θ | ટ્રિક: 'સા-ક' (સામેની ÷ કર્ણ)"
            },
            cos: {
                hi: ["adj", "hyp"],
                title: "cos θ = પાસેની બાજુ (પા.બા.) ÷ કર્ણ",
                sub: "વ્યસ્ત: sec θ = 1 / cos θ | ટ્રિક: 'પા-ક' (પાસેની ÷ કર્ણ)"
            },
            tan: {
                hi: ["opp", "adj"],
                title: "tan θ = સામેની બાજુ (સા.બા.) ÷ પાસેની બાજુ (પા.બા.)",
                sub: "વ્યસ્ત: cot θ = 1 / tan θ | ખાસ: tan θ = sin θ ÷ cos θ"
            },
            cosec: {
                hi: ["hyp", "opp"],
                title: "cosec θ = કર્ણ ÷ સામેની બાજુ (સા.બા.)",
                sub: "આ sin θ નો ઊંધો (વ્યસ્ત) ભાઈ છે!"
            },
            sec: {
                hi: ["hyp", "adj"],
                title: "sec θ = કર્ણ ÷ પાસેની બાજુ (પા.બા.)",
                sub: "આ cos θ નો ઊંધો (વ્યસ્ત) ભાઈ છે!"
            },
            cot: {
                hi: ["adj", "opp"],
                title: "cot θ = પાસેની બાજુ (પા.બા.) ÷ સામેની બાજુ (સા.બા.)",
                sub: "આ tan θ નો ઊંધો (વ્યસ્ત) ભાઈ છે! (cot θ = cos θ ÷ sin θ)"
            }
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
            <!-- પા.બા. (Adjacent) -->
            <line x1="85" y1="150" x2="265" y2="150" stroke="${adjCol}" stroke-width="${adjW}" stroke-linecap="round"/>
            <!-- સા.બા. (Opposite) -->
            <line x1="265" y1="150" x2="265" y2="40" stroke="${oppCol}" stroke-width="${oppW}" stroke-linecap="round"/>
            <!-- કર્ણ (Hypotenuse) -->
            <line x1="85" y1="150" x2="265" y2="40" stroke="${hypCol}" stroke-width="${hypW}" stroke-linecap="round"/>
            <!-- ખૂણો θ -->
            <path d="M 122 150 A 37 37 0 0 0 116 131" fill="none" stroke="#ec4899" stroke-width="3"/>
            <text x="128" y="142" fill="#ec4899" font-size="15">θ</text>
            <!-- લેબલ્સ -->
            <text x="145" y="172" fill="${adjCol}" font-size="13.5">પાસેની બાજુ (પા.બા.)</text>
            <text x="273" y="100" fill="${oppCol}" font-size="13.5">સા.બા.</text>
            <text x="135" y="84" fill="${hypCol}" font-size="13.5">કર્ણ</text>
        `;
        info.innerHTML = `<span class="formula-highlight">${item.title}</span><br>${item.sub}`;
    };

    // ૯.૨ 0°, 30°, 45°, 60°, 90° નું જાદુઈ કોષ્ટક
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
                <thead>
                    <tr><th>sin ${ang}°</th><th>cos ${ang}°</th><th>tan ${ang}°</th></tr>
                </thead>
                <tbody>
                    <tr><td style="color:#ef4444;">${v.sin}</td><td style="color:#10b981;">${v.cos}</td><td style="color:#2563eb;">${v.tan}</td></tr>
                </tbody>
                <thead>
                    <tr><th>cosec ${ang}°</th><th>sec ${ang}°</th><th>cot ${ang}°</th></tr>
                </thead>
                <tbody>
                    <tr><td>${v.cosec}</td><td>${v.sec}</td><td>${v.cot}</td></tr>
                </tbody>
            </table>
        `;
        document.getElementById("s2TableInfo").innerHTML = `<strong>જાદુઈ શોર્ટકટ (sin ${ang}°):</strong> <span class="formula-highlight">${v.trick}</span><br>sin ના ક્રમ (0, 1/2, 1/√2, √3/2, 1) ને ઊંધો લખો એટલે <strong>cos</strong> બની જાય!`;
    };

    // ૯.૩ ત્રિકોણમિતીય નિત્યસમો & કોટિકોણ (લાઈવ સ્લાઇડર)
    window.s2UpdateIdentity = function (deg) {
        deg = parseInt(deg, 10);
        document.getElementById("s2IdVal").innerText = deg + "°";
        const rad = (deg * Math.PI) / 180;
        const s = Math.sin(rad);
        const c = Math.cos(rad);
        const s2 = (s * s).toFixed(3);
        const c2 = (c * c).toFixed(3);
        const comp = 90 - deg;

        document.getElementById("s2IdInfo").innerHTML = `
            <strong>૧. મુખ્ય નિત્યસમ:</strong> sin²(${deg}°) + cos²(${deg}°)<br>
            = ${s2} + ${c2} = <span class="formula-highlight">1.000 (હંમેશા 1!)</span><br>
            <strong>૨. કોટિકોણ નિયમ:</strong> sin(${deg}°) = cos(${comp}°) = <strong>${s.toFixed(3)}</strong>
        `;
    };

    // ૯.૪ ઊંચાઈ અને અંતર (ઉત્સેધકોણ & અવસેધકોણ)
    let s2ElevAngle = 45;
    window.s2SetElevAngle = function (ang, btn) {
        s2ElevAngle = ang;
        setLocalPill("s2ElevBtns", btn);
        window.s2UpdateHeight();
    };

    window.s2UpdateHeight = function () {
        const d = parseInt(document.getElementById("s2DistSlider").value, 10);
        document.getElementById("s2DistVal").innerText = d + " મી";

        const rad = (s2ElevAngle * Math.PI) / 180;
        const h = d * Math.tan(rad);
        const hText = Number.isInteger(h) ? h : h.toFixed(1);

        const towerH = s2ElevAngle === 30 ? 68 : (s2ElevAngle === 45 ? 102 : 132);
        const topY = 160 - towerH;

        document.getElementById("s2HeightSvg").innerHTML = `
            <!-- જમીન -->
            <line x1="35" y1="160" x2="325" y2="160" stroke="#64748b" stroke-width="3"/>
            <!-- મીનારો -->
            <rect x="255" y="${topY}" width="26" height="${towerH}" fill="#3b82f6" fill-opacity="0.75" stroke="#1d4ed8" stroke-width="2.5"/>
            <!-- ઉપરથી અવસેધકોણની આડી રેખા -->
            <line x1="150" y1="${topY}" x2="255" y2="${topY}" stroke="#10b981" stroke-width="2" stroke-dasharray="5,4"/>
            <!-- દ્રષ્ટિ કિરણ -->
            <line x1="75" y1="160" x2="255" y2="${topY}" stroke="#ec4899" stroke-width="3" class="dash-anim"/>
            <!-- નિરીક્ષક બિંદુ -->
            <circle cx="75" cy="160" r="6" fill="#ef4444"/>
            <text x="58" y="178" fill="#ef4444" font-size="12">નિરીક્ષક</text>
            <!-- ખૂણા -->
            <text x="108" y="152" fill="#ec4899" font-size="13">ઉત્સેધકોણ ${s2ElevAngle}°</text>
            <text x="160" y="${topY - 6}" fill="#10b981" font-size="12">અવસેધકોણ ${s2ElevAngle}° (Z)</text>
            <!-- માપ -->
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

    /* ==================== ટેબ ૯ રજીસ્ટર કરો ==================== */
    window.registerShapeTab({
        id: "tabTrig",
        title: "૯. ત્રિકોણમિતિ લેબ",
        icon: "fa-solid fa-wave-square",
        html: `
            <div class="shapes-grid">
                <!-- ૯.૧ ૬ ગુણોત્તરો -->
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

                <!-- ૯.૨ 0° થી 90° નું જાદુઈ કોષ્ટક -->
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

                <!-- ૯.૩ ત્રિકોણમિતીય નિત્યસમો & કોટિકોણ -->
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

                <!-- ૯.૪ ઊંચાઈ અને અંતર -->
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
})();
