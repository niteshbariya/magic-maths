/* ==========================================================================
   shapes1.js — જાદુઈ આકૃતિઓ & ભૂમિતિ લેબ (ભાગ ૨: ઓટો-એક્સ્ટેન્શન)
   આ ફાઇલ અપલોડ કરતા જ shapes.html માં ટેબ ૭ અને ટેબ ૮ આપોઆપ ઉમેરાઈ જશે!
   ========================================================================== */

(function () {
    if (typeof window.registerShapeTab !== "function") return;

    function setLocalPill(containerId, btn) {
        document.querySelectorAll(`#${containerId} .pill-btn`).forEach(b => b.classList.remove("active"));
        if (btn) btn.classList.add("active");
    }

    /* ==================== ટેબ ૭: સમમિતિ, એકરૂપતા, સમરૂપતા & વિકર્ણો ==================== */
    window.registerShapeTab({
        id: "tabSymCong",
        title: "૭. સમમિતિ, એકરૂપતા & વિકર્ણો",
        icon: "fa-solid fa-clone",
        html: `
            <div class="shapes-grid">
                <!-- ૭.૧ રેખીય સમમિતિ (Line of Symmetry) -->
                <article class="shape-card">
                    <h3><i class="fa-solid fa-yin-yang" style="color:#7c3aed;"></i> ૧. રેખીય સમમિતિ (અરીસા જેવા સરખા ભાગ)</h3>
                    <div class="pill-group" id="symBtns">
                        <button class="pill-btn active" onclick="s1ShowSym('square', this)">ચોરસ (4)</button>
                        <button class="pill-btn" onclick="s1ShowSym('rect', this)">લંબચોરસ (2)</button>
                        <button class="pill-btn" onclick="s1ShowSym('equi', this)">સમબાજુ △ (3)</button>
                        <button class="pill-btn" onclick="s1ShowSym('iso', this)">સમદ્વિબાજુ △ (1)</button>
                        <button class="pill-btn" onclick="s1ShowSym('para', this)">સમાંતરબાજુ (0)</button>
                        <button class="pill-btn" onclick="s1ShowSym('circle', this)">વર્તુળ (∞)</button>
                        <button class="pill-btn" onclick="s1ShowSym('letterA', this)">અક્ષર A (1)</button>
                        <button class="pill-btn" onclick="s1ShowSym('letterH', this)">અક્ષર H (2)</button>
                        <button class="pill-btn" onclick="s1ShowSym('letterS', this)">અક્ષર S (0)</button>
                    </div>
                    <div class="stage">
                        <svg id="s1SymSvg" viewBox="0 0 360 190"></svg>
                    </div>
                    <div class="formula-box" id="s1SymInfo"></div>
                </article>

                <!-- ૭.૨ પરિભ્રમણીય સમમિતિ (Rotational Symmetry) -->
                <article class="shape-card">
                    <h3><i class="fa-solid fa-rotate" style="color:#ec4899;"></i> ૨. પરિભ્રમણીય સમમિતિ (ફેરવીને જુઓ!)</h3>
                    <div class="pill-group" id="rotBtns">
                        <button class="pill-btn active" onclick="s1SetRotShape('square', this)">ચોરસ (ક્રમ 4)</button>
                        <button class="pill-btn" onclick="s1SetRotShape('equi', this)">સમબાજુ △ (ક્રમ 3)</button>
                        <button class="pill-btn" onclick="s1SetRotShape('rect', this)">લંબચોરસ (ક્રમ 2)</button>
                        <button class="pill-btn" onclick="s1SetRotShape('letterH', this)">અક્ષર H (ક્રમ 2)</button>
                    </div>
                    <div class="slider-row">
                        <span>આકૃતિ ફેરવો:</span>
                        <input type="range" id="s1RotSlider" min="0" max="360" value="0" oninput="s1UpdateRot(this.value)">
                        <span class="val-chip" id="s1RotVal">0°</span>
                    </div>
                    <div class="stage">
                        <svg id="s1RotSvg" viewBox="0 0 360 190"></svg>
                    </div>
                    <div class="formula-box" id="s1RotInfo"></div>
                </article>

                <!-- ૭.૩ એકરૂપતા (≅) અને સમરૂપતા (~) -->
                <article class="shape-card">
                    <h3><i class="fa-solid fa-equals" style="color:#10b981;"></i> ૩. એકરૂપતા (≅) vs સમરૂપતા (~)</h3>
                    <div class="pill-group" id="congBtns">
                        <button class="pill-btn active" onclick="s1ShowCong('diff', this)">મુખ્ય ફરક</button>
                        <button class="pill-btn" onclick="s1ShowCong('sss', this)">બાબાબા (SSS)</button>
                        <button class="pill-btn" onclick="s1ShowCong('sas', this)">બાખૂબા (SAS)</button>
                        <button class="pill-btn" onclick="s1ShowCong('asa', this)">ખૂબાખૂ (ASA)</button>
                        <button class="pill-btn" onclick="s1ShowCong('rhs', this)">કાકબા (RHS)</button>
                    </div>
                    <div class="stage">
                        <svg id="s1CongSvg" viewBox="0 0 360 190"></svg>
                    </div>
                    <div class="formula-box" id="s1CongInfo"></div>
                </article>

                <!-- ૭.૪ બહુકોણના વિકર્ણો અને બહિષ્કોણનો સરવાળો -->
                <article class="shape-card">
                    <h3><i class="fa-solid fa-diagram-project" style="color:#f59e0b;"></i> ૪. બહુકોણના કુલ વિકર્ણો &amp; બહિષ્કોણ</h3>
                    <div class="slider-row">
                        <span>બાજુઓ (n):</span>
                        <input type="range" id="s1DiagSlider" min="3" max="10" value="5" oninput="s1UpdateDiag(this.value)">
                        <span class="val-chip" id="s1DiagVal">5 (પંચકોણ)</span>
                    </div>
                    <div class="stage">
                        <svg id="s1DiagSvg" viewBox="0 0 360 195"></svg>
                    </div>
                    <div class="formula-box" id="s1DiagInfo"></div>
                </article>
            </div>
        `,
        init: function () {
            s1ShowSym("square", document.querySelector("#symBtns .pill-btn"));
            s1SetRotShape("square", document.querySelector("#rotBtns .pill-btn"));
            s1ShowCong("diff", document.querySelector("#congBtns .pill-btn"));
            s1UpdateDiag(5);
        }
    });

    /* ==================== ટેબ ૮: યામ ભૂમિતિ, ત્રિકોણના કેન્દ્રો & હેરોન ==================== */
    window.registerShapeTab({
        id: "tabCoordHeron",
        title: "૮. યામ ભૂમિતિ, કેન્દ્રો & હેરોન",
        icon: "fa-solid fa-crosshairs",
        html: `
            <div class="shapes-grid">
                <!-- ૮.૧ યામ ભૂમિતિ — ૪ ચરણ લાઈવ ગ્રાફ -->
                <article class="shape-card">
                    <h3><i class="fa-solid fa-border-all" style="color:#2563eb;"></i> ૧. યામ ભૂમિતિ — ૪ ચરણ (લાઈવ ગ્રાફ)</h3>
                    <div class="slider-row">
                        <span>X યામ:</span>
                        <input type="range" id="s1CoordX" min="-5" max="5" value="3" oninput="s1UpdateCoord()">
                        <span class="val-chip" id="s1CoordXVal">3</span>
                        <span>Y યામ:</span>
                        <input type="range" id="s1CoordY" min="-5" max="5" value="4" oninput="s1UpdateCoord()">
                        <span class="val-chip" id="s1CoordYVal">4</span>
                    </div>
                    <div class="stage tall">
                        <svg id="s1CoordSvg" viewBox="0 0 360 230"></svg>
                    </div>
                    <div class="formula-box" id="s1CoordInfo"></div>
                </article>

                <!-- ૮.૨ ત્રિકોણના ૪ ખાસ કેન્દ્રો (TET-2 ખાસ) -->
                <article class="shape-card">
                    <h3><i class="fa-solid fa-bullseye" style="color:#ec4899;"></i> ૨. ત્રિકોણના ૪ ખાસ કેન્દ્રો (TET-2 ખાસ)</h3>
                    <div class="pill-group" id="centerBtns">
                        <button class="pill-btn active" onclick="s1ShowCenter('centroid', this)">મધ્યકેન્દ્ર (G)</button>
                        <button class="pill-btn" onclick="s1ShowCenter('ortho', this)">લંબકેન્દ્ર (H)</button>
                        <button class="pill-btn" onclick="s1ShowCenter('circum', this)">પરિકેન્દ્ર (O)</button>
                        <button class="pill-btn" onclick="s1ShowCenter('in', this)">અંતઃકેન્દ્ર (I)</button>
                    </div>
                    <div class="stage tall">
                        <svg id="s1CenterSvg" viewBox="0 0 360 230"></svg>
                    </div>
                    <div class="formula-box" id="s1CenterInfo"></div>
                </article>

                <!-- ૮.૩ હેરોનનું સૂત્ર — વિષમબાજુ ત્રિકોણનું ક્ષેત્રફળ -->
                <article class="shape-card">
                    <h3><i class="fa-solid fa-calculator" style="color:#10b981;"></i> ૩. હેરોનનું સૂત્ર (લાઈવ કેલ્ક્યુલેટર)</h3>
                    <div class="pill-group" id="heronPresets">
                        <button class="pill-btn active" onclick="s1SetHeron(3,4,5, this)">3, 4, 5</button>
                        <button class="pill-btn" onclick="s1SetHeron(5,12,13, this)">5, 12, 13</button>
                        <button class="pill-btn" onclick="s1SetHeron(13,14,15, this)">13, 14, 15</button>
                        <button class="pill-btn" onclick="s1SetHeron(6,8,10, this)">6, 8, 10</button>
                    </div>
                    <div class="slider-row">
                        <span>a:</span><input type="range" id="s1HA" min="3" max="20" value="13" oninput="s1UpdateHeron()">
                        <span class="val-chip" id="s1HAVal">13</span>
                        <span>b:</span><input type="range" id="s1HB" min="3" max="20" value="14" oninput="s1UpdateHeron()">
                        <span class="val-chip" id="s1HBVal">14</span>
                        <span>c:</span><input type="range" id="s1HC" min="3" max="20" value="15" oninput="s1UpdateHeron()">
                        <span class="val-chip" id="s1HCVal">15</span>
                    </div>
                    <div class="formula-box" id="s1HeronInfo"></div>
                    <div class="tet-tip">
                        <i class="fa-solid fa-lightbulb" style="color:#f59e0b;"></i> <strong>યાદ રાખો:</strong> ત્રિકોણ ત્યારે જ બને જ્યારે કોઈ પણ બે બાજુનો સરવાળો ત્રીજી બાજુ કરતાં મોટો હોય (a + b &gt; c).
                    </div>
                </article>

                <!-- ૮.૪ પાયથાગોરસ લાઈવ કેલ્ક્યુલેટર -->
                <article class="shape-card">
                    <h3><i class="fa-solid fa-ruler-combined" style="color:#f59e0b;"></i> ૪. પાયથાગોરસ લાઈવ કર્ણ શોધક</h3>
                    <div class="slider-row">
                        <span>પાયો (a):</span>
                        <input type="range" id="s1PyA" min="3" max="20" value="6" oninput="s1UpdatePyCalc()">
                        <span class="val-chip" id="s1PyAVal">6</span>
                        <span>વેધ (b):</span>
                        <input type="range" id="s1PyB" min="3" max="20" value="8" oninput="s1UpdatePyCalc()">
                        <span class="val-chip" id="s1PyBVal">8</span>
                    </div>
                    <div class="stage">
                        <svg id="s1PyCalcSvg" viewBox="0 0 360 180"></svg>
                    </div>
                    <div class="formula-box" id="s1PyCalcInfo"></div>
                </article>
            </div>
        `,
        init: function () {
            s1UpdateCoord();
            s1ShowCenter("centroid", document.querySelector("#centerBtns .pill-btn"));
            s1SetHeron(3, 4, 5, document.querySelector("#heronPresets .pill-btn"));
            s1UpdatePyCalc();
        }
    });

    /* ==================== ફંક્શન્સ: ટેબ ૭ ==================== */
    window.s1ShowSym = function (type, btn) {
        setLocalPill("symBtns", btn);
        const svg = document.getElementById("s1SymSvg");
        const info = document.getElementById("s1SymInfo");
        const symMap = {
            square: {
                svg: `<rect x="125" y="40" width="110" height="110" fill="rgba(124,58,237,0.18)" stroke="#7c3aed" stroke-width="3"/>
                      <line x1="180" y1="22" x2="180" y2="168" stroke="#ef4444" stroke-width="2.5" class="dash-anim"/>
                      <line x1="105" y1="95" x2="255" y2="95" stroke="#ef4444" stroke-width="2.5" class="dash-anim"/>
                      <line x1="112" y1="27" x2="248" y2="163" stroke="#10b981" stroke-width="2.5" class="dash-anim"/>
                      <line x1="248" y1="27" x2="112" y2="163" stroke="#10b981" stroke-width="2.5" class="dash-anim"/>`,
                text: `<strong>ચોરસ:</strong> કુલ <strong>૪ સમમિતિની રેખાઓ</strong> (૧ ઊભી, ૧ આડી અને ૨ વિકર્ણો).`
            },
            rect: {
                svg: `<rect x="95" y="50" width="170" height="90" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="3"/>
                      <line x1="180" y1="30" x2="180" y2="160" stroke="#ef4444" stroke-width="2.5" class="dash-anim"/>
                      <line x1="75" y1="95" x2="285" y2="95" stroke="#ef4444" stroke-width="2.5" class="dash-anim"/>`,
                text: `<strong>લંબચોરસ:</strong> માત્ર <strong>૨ સમમિતિની રેખાઓ</strong> (ઊભી અને આડી). <span style="color:#ef4444;">વિકર્ણ પર વાળતા બંને ભાગ બંધબેસતા નથી!</span>`
            },
            equi: {
                svg: `<polygon points="180,30 112,148 248,148" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="3"/>
                      <line x1="180" y1="18" x2="180" y2="162" stroke="#ef4444" stroke-width="2.3" class="dash-anim"/>
                      <line x1="102" y1="154" x2="225" y2="82" stroke="#ef4444" stroke-width="2.3" class="dash-anim"/>
                      <line x1="258" y1="154" x2="135" y2="82" stroke="#ef4444" stroke-width="2.3" class="dash-anim"/>`,
                text: `<strong>સમબાજુ ત્રિકોણ:</strong> કુલ <strong>૩ સમમિતિની રેખાઓ</strong>. (ટ્રિક: નિયમિત બહુકોણમાં જેટલી બાજુ, તેટલી સમમિતિની રેખા!).`
            },
            iso: {
                svg: `<polygon points="180,28 130,152 230,152" fill="rgba(245,158,11,0.2)" stroke="#d97706" stroke-width="3"/>
                      <line x1="180" y1="16" x2="180" y2="166" stroke="#ef4444" stroke-width="2.5" class="dash-anim"/>`,
                text: `<strong>સમદ્વિબાજુ ત્રિકોણ:</strong> માત્ર <strong>૧ સમમિતિની રેખા</strong>. (જ્યારે વિષમબાજુ ત્રિકોણમાં <strong>0</strong> હોય).`
            },
            para: {
                svg: `<polygon points="120,48 265,48 235,142 90,142" fill="rgba(239,68,68,0.16)" stroke="#ef4444" stroke-width="3"/>
                      <text x="115" y="102" fill="#ef4444" font-size="15">0 સમમિતિની રેખા!</text>`,
                text: `<strong>સમાંતરબાજુ ચતુષ્કોણ (TET ખાસ!):</strong> આમાં <strong>એક પણ (0)</strong> રેખીય સમમિતિની રેખા હોતી નથી!`
            },
            circle: {
                svg: `<circle cx="180" cy="95" r="64" fill="rgba(124,58,237,0.14)" stroke="#7c3aed" stroke-width="3"/>
                      <line x1="180" y1="20" x2="180" y2="170" stroke="#ef4444" stroke-width="2" class="dash-anim"/>
                      <line x1="105" y1="95" x2="255" y2="95" stroke="#ef4444" stroke-width="2" class="dash-anim"/>
                      <line x1="126" y1="41" x2="234" y2="149" stroke="#10b981" stroke-width="2" class="dash-anim"/>
                      <line x1="234" y1="41" x2="126" y2="149" stroke="#10b981" stroke-width="2" class="dash-anim"/>`,
                text: `<strong>વર્તુળ:</strong> વર્તુળનો દરેક વ્યાસ સમમિતિની રેખા છે, એટલે કુલ <strong>અસંખ્ય (∞)</strong> રેખાઓ હોય!`
            },
            letterA: {
                svg: `<text x="142" y="138" fill="#2563eb" font-size="115" font-family="Arial, sans-serif">A</text>
                      <line x1="180" y1="22" x2="180" y2="168" stroke="#ef4444" stroke-width="3" class="dash-anim"/>`,
                text: `<strong>અંગ્રેજી અક્ષર A:</strong> માત્ર <strong>૧ ઊભી</strong> સમમિતિની રેખા. (આ જ રીતે M, T, U, V, W, Y માં ૧ ઊભી રેખા હોય).`
            },
            letterH: {
                svg: `<text x="139" y="138" fill="#10b981" font-size="115" font-family="Arial, sans-serif">H</text>
                      <line x1="180" y1="22" x2="180" y2="168" stroke="#ef4444" stroke-width="2.8" class="dash-anim"/>
                      <line x1="115" y1="96" x2="245" y2="96" stroke="#ef4444" stroke-width="2.8" class="dash-anim"/>`,
                text: `<strong>અંગ્રેજી અક્ષર H:</strong> <strong>૨ સમમિતિની રેખાઓ</strong> (ઊભી અને આડી). આ જ રીતે <strong>I, O, X</strong> માં પણ ૨ રેખાઓ હોય!`
            },
            letterS: {
                svg: `<text x="144" y="138" fill="#ef4444" font-size="115" font-family="Arial, sans-serif">S</text>
                      <text x="235" y="102" fill="#ef4444" font-size="14">0 રેખા</text>`,
                text: `<strong>અંગ્રેજી અક્ષર S:</strong> <strong>૦ રેખીય સમમિતિ</strong> (પણ તેને ૧૮૦° ફેરવતા સરખો દેખાય, એટલે પરિભ્રમણીય સમમિતિ ક્રમ ૨ છે!).`
            }
        };
        svg.innerHTML = symMap[type].svg;
        info.innerHTML = symMap[type].text;
    };

    let s1RotType = "square";
    window.s1SetRotShape = function (type, btn) {
        s1RotType = type;
        setLocalPill("rotBtns", btn);
        document.getElementById("s1RotSlider").value = 0;
        s1UpdateRot(0);
    };

    window.s1UpdateRot = function (deg) {
        deg = parseInt(deg, 10);
        document.getElementById("s1RotVal").innerText = deg + "°";
        const svg = document.getElementById("s1RotSvg");
        const info = document.getElementById("s1RotInfo");
        let ghost = "", shape = "", order = 4, angleStep = 90, title = "";

        if (s1RotType === "square") {
            ghost = `<rect x="135" y="50" width="90" height="90" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,4"/>`;
            shape = `<rect x="135" y="50" width="90" height="90" fill="rgba(124,58,237,0.28)" stroke="#7c3aed" stroke-width="3"/><circle cx="135" cy="50" r="6" fill="#ef4444"/>`;
            order = 4; angleStep = 90; title = "ચોરસ";
        } else if (s1RotType === "equi") {
            ghost = `<polygon points="180,35 128,125 232,125" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,4"/>`;
            shape = `<polygon points="180,35 128,125 232,125" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="3"/><circle cx="180" cy="35" r="6" fill="#ef4444"/>`;
            order = 3; angleStep = 120; title = "સમબાજુ ત્રિકોણ";
        } else if (s1RotType === "rect") {
            ghost = `<rect x="115" y="65" width="130" height="60" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,4"/>`;
            shape = `<rect x="115" y="65" width="130" height="60" fill="rgba(37,99,235,0.28)" stroke="#2563eb" stroke-width="3"/><circle cx="115" cy="65" r="6" fill="#ef4444"/>`;
            order = 2; angleStep = 180; title = "લંબચોરસ";
        } else {
            ghost = `<text x="148" y="128" fill="#cbd5e1" font-size="95" font-family="Arial, sans-serif">H</text>`;
            shape = `<text x="148" y="128" fill="#ec4899" font-size="95" font-family="Arial, sans-serif">H</text><circle cx="155" cy="62" r="5" fill="#2563eb"/>`;
            order = 2; angleStep = 180; title = "અક્ષર H";
        }

        const matched = (deg % angleStep === 0);
        svg.innerHTML = `
            ${ghost}
            <g transform="rotate(${deg} 180 95)">${shape}</g>
            <circle cx="180" cy="95" r="4" fill="#0f172a"/>
            ${matched ? `<text x="115" y="178" fill="#10b981" font-size="13.5">✨ બરાબર મૂળ આકાર પર બંધબેસી ગયું!</text>` : `<text x="128" y="178" fill="#64748b" font-size="13">ફેરવતા રહો (${angleStep}° એ મેચ થશે)</text>`}
        `;
        info.innerHTML = `<strong>${title}:</strong> 360° ફેરવતા કુલ <strong>${order} વાર</strong> મૂળ જેવું દેખાય.<br><span class="formula-highlight">પરિભ્રમણ ક્રમ = ${order} | પરિભ્રમણ કોણ = 360° ÷ ${order} = ${angleStep}°</span>`;
    };

    window.s1ShowCong = function (mode, btn) {
        setLocalPill("congBtns", btn);
        const svg = document.getElementById("s1CongSvg");
        const info = document.getElementById("s1CongInfo");
        const m = {
            diff: {
                svg: `<polygon points="45,145 85,55 125,145" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="3"/>
                      <text x="135" y="110" fill="#10b981" font-size="22">≅</text>
                      <polygon points="160,145 200,55 240,145" fill="rgba(16,185,129,0.28)" stroke="#10b981" stroke-width="3"/>
                      <text x="255" y="110" fill="#f59e0b" font-size="24">~</text>
                      <polygon points="285,145 308,95 331,145" fill="rgba(245,158,11,0.3)" stroke="#d97706" stroke-width="3"/>
                      <text x="85" y="170" fill="#059669" font-size="12.5">એકરૂપ (માપ+આકાર સરખા)</text>
                      <text x="258" y="170" fill="#d97706" font-size="12.5">સમરૂપ (નાનો-મોટો)</text>`,
                text: `<strong>એકરૂપતા (≅):</strong> ઝેરોક્ષ કોપી! આકાર અને માપ બંને <strong>૧૦૦% સરખા</strong>.<br><strong>સમરૂપતા (~):</strong> પાસપોર્ટ ફોટો અને મોટો ફોટો! આકાર સરખો, માપ નાનું-મોટું.`
            },
            sss: {
                svg: `<polygon points="45,145 95,45 155,145" fill="rgba(37,99,235,0.2)" stroke="#2563eb" stroke-width="3.5"/>
                      <polygon points="205,145 255,45 315,145" fill="rgba(37,99,235,0.2)" stroke="#2563eb" stroke-width="3.5"/>
                      <text x="58" y="95" fill="#ef4444" font-size="12">5</text><text x="132" y="95" fill="#10b981" font-size="12">6</text><text x="95" y="162" fill="#7c3aed" font-size="12">7</text>
                      <text x="218" y="95" fill="#ef4444" font-size="12">5</text><text x="292" y="95" fill="#10b981" font-size="12">6</text><text x="255" y="162" fill="#7c3aed" font-size="12">7</text>`,
                text: `<strong>બાબાબા (SSS) શરત:</strong> એક ત્રિકોણની <strong>ત્રણેય બાજુઓ</strong> બીજા ત્રિકોણની ત્રણેય બાજુઓ જેટલી સરખી હોય.`
            },
            sas: {
                svg: `<polygon points="45,145 95,45 155,145" fill="rgba(236,72,153,0.18)" stroke="#ec4899" stroke-width="3"/>
                      <polygon points="205,145 255,45 315,145" fill="rgba(236,72,153,0.18)" stroke="#ec4899" stroke-width="3"/>
                      <text x="58" y="95" fill="#2563eb" font-size="12">બાજુ</text><text x="68" y="138" fill="#ef4444" font-size="13">60°</text><text x="90" y="162" fill="#2563eb" font-size="12">બાજુ</text>
                      <text x="218" y="95" fill="#2563eb" font-size="12">બાજુ</text><text x="228" y="138" fill="#ef4444" font-size="13">60°</text><text x="250" y="162" fill="#2563eb" font-size="12">બાજુ</text>`,
                text: `<strong>બાખૂબા (SAS) શરત:</strong> બે બાજુઓ અને તેમની <strong>વચ્ચેનો અંતર્ગત ખૂણો</strong> સરખો હોય.`
            },
            asa: {
                svg: `<polygon points="45,145 95,45 155,145" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="3"/>
                      <polygon points="205,145 255,45 315,145" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="3"/>
                      <text x="62" y="138" fill="#ef4444" font-size="12">50°</text><text x="120" y="138" fill="#ef4444" font-size="12">70°</text><text x="86" y="162" fill="#2563eb" font-size="12">વચ્ચેની બાજુ</text>
                      <text x="222" y="138" fill="#ef4444" font-size="12">50°</text><text x="280" y="138" fill="#ef4444" font-size="12">70°</text><text x="246" y="162" fill="#2563eb" font-size="12">વચ્ચેની બાજુ</text>`,
                text: `<strong>ખૂબાખૂ (ASA) શરત:</strong> બે ખૂણા અને તેમની <strong>વચ્ચેની બાજુ</strong> સરખી હોય.`
            },
            rhs: {
                svg: `<polygon points="60,45 60,145 145,145" fill="rgba(245,158,11,0.22)" stroke="#d97706" stroke-width="3"/>
                      <rect x="60" y="131" width="14" height="14" fill="none" stroke="#ef4444" stroke-width="2"/>
                      <polygon points="215,45 215,145 300,145" fill="rgba(245,158,11,0.22)" stroke="#d97706" stroke-width="3"/>
                      <rect x="215" y="131" width="14" height="14" fill="none" stroke="#ef4444" stroke-width="2"/>
                      <text x="108" y="92" fill="#7c3aed" font-size="12">કર્ણ</text><text x="263" y="92" fill="#7c3aed" font-size="12">કર્ણ</text>`,
                text: `<strong>કાકબા (RHS) શરત (માત્ર કાટકોણ △ માટે):</strong> એક ખૂણો <strong>90°</strong>, <strong>કર્ણ</strong> અને કોઈ પણ <strong>૧ બાજુ</strong> સરખી હોય.`
            }
        };
        svg.innerHTML = m[mode].svg;
        info.innerHTML = m[mode].text;
    };

    window.s1UpdateDiag = function (n) {
        n = parseInt(n, 10);
        const names = {3:"ત્રિકોણ",4:"ચતુષ્કોણ",5:"પંચકોણ",6:"ષટ્કોણ",7:"સપ્તકોણ",8:"અષ્ટકોણ",9:"નવકોણ",10:"દશકોણ"};
        document.getElementById("s1DiagVal").innerText = `${n} (${names[n]})`;
        const cx = 180, cy = 98, r = 74;
        const pts = [];
        for (let i = 0; i < n; i++) {
            const a = (-90 + (360 / n) * i) * Math.PI / 180;
            pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
        }
        let lines = "";
        for (let i = 0; i < n; i++) {
            for (let j = i + 2; j < n; j++) {
                if (i === 0 && j === n - 1) continue;
                lines += `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[j][0]}" y2="${pts[j][1]}" stroke="#ec4899" stroke-width="1.8" opacity="0.8"/>`;
            }
        }
        document.getElementById("s1DiagSvg").innerHTML = `
            <polygon points="${pts.map(p => p.join(",")).join(" ")}" fill="rgba(245,158,11,0.16)" stroke="#d97706" stroke-width="3"/>
            ${lines}
            ${pts.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#2563eb"/>`).join("")}
        `;
        const totalDiag = (n * (n - 3)) / 2;
        const extEach = (360 / n).toFixed(1);
        document.getElementById("s1DiagInfo").innerHTML = `<strong>કુલ વિકર્ણો = n(n-3)/2 = ${n}×${n-3}/2 = ${totalDiag}</strong><br><span class="formula-highlight">બધા બહિષ્કોણનો સરવાળો = હંમેશા 360° (દરેક બહિષ્કોણ = ${extEach}°)</span>`;
    };

    /* ==================== ફંક્શન્સ: ટેબ ૮ ==================== */
    window.s1UpdateCoord = function () {
        const x = parseInt(document.getElementById("s1CoordX").value, 10);
        const y = parseInt(document.getElementById("s1CoordY").value, 10);
        document.getElementById("s1CoordXVal").innerText = x;
        document.getElementById("s1CoordYVal").innerText = y;

        const cx = 180, cy = 115, step = 18;
        const px = cx + x * step, py = cy - y * step;

        let grid = "";
        for (let i = -5; i <= 5; i++) {
            grid += `<line x1="${cx + i*step}" y1="${cy - 95}" x2="${cx + i*step}" y2="${cy + 95}" stroke="#cbd5e1" stroke-width="0.9"/>`;
            grid += `<line x1="${cx - 95}" y1="${cy + i*step}" x2="${cx + 95}" y2="${cy + i*step}" stroke="#cbd5e1" stroke-width="0.9"/>`;
        }
        document.getElementById("s1CoordSvg").innerHTML = `
            ${grid}
            <line x1="${cx - 105}" y1="${cy}" x2="${cx + 105}" y2="${cy}" stroke="#0f172a" stroke-width="2.5"/>
            <line x1="${cx}" y1="${cy - 105}" x2="${cx}" y2="${cy + 105}" stroke="#0f172a" stroke-width="2.5"/>
            <text x="${cx + 108}" y="${cy + 4}" fill="#2563eb" font-size="12">X</text>
            <text x="${cx - 122}" y="${cy + 4}" fill="#2563eb" font-size="12">X'</text>
            <text x="${cx - 4}" y="${cy - 107}" fill="#ec4899" font-size="12">Y</text>
            <text x="${cx - 5}" y="${cy + 115}" fill="#ec4899" font-size="12">Y'</text>
            <text x="${cx + 42}" y="${cy - 68}" fill="#94a3b8" font-size="11">I (+,+)</text>
            <text x="${cx - 88}" y="${cy - 68}" fill="#94a3b8" font-size="11">II (-,+)</text>
            <text x="${cx - 88}" y="${cy + 78}" fill="#94a3b8" font-size="11">III (-,-)</text>
            <text x="${cx + 42}" y="${cy + 78}" fill="#94a3b8" font-size="11">IV (+,-)</text>
            <line x1="${px}" y1="${py}" x2="${px}" y2="${cy}" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="4,3"/>
            <line x1="${px}" y1="${py}" x2="${cx}" y2="${py}" stroke="#10b981" stroke-width="1.8" stroke-dasharray="4,3"/>
            <circle cx="${px}" cy="${py}" r="6.5" fill="#7c3aed" stroke="#fff" stroke-width="2"/>
            <text x="${px + 8}" y="${py - 8}" fill="#7c3aed" font-size="13">P(${x}, ${y})</text>
        `;

        let loc = "";
        if (x === 0 && y === 0) loc = "ઊગમબિંદુ (0, 0)";
        else if (y === 0) loc = "X-અક્ષ પર";
        else if (x === 0) loc = "Y-અક્ષ પર";
        else if (x > 0 && y > 0) loc = "પ્રથમ ચરણ (+, +)";
        else if (x < 0 && y > 0) loc = "દ્વિતીય ચરણ (-, +)";
        else if (x < 0 && y < 0) loc = "તૃતીય ચરણ (-, -)";
        else loc = "ચતુર્થ ચરણ (+, -)";

        const distOrigin = Math.sqrt(x*x + y*y).toFixed(2);
        document.getElementById("s1CoordInfo").innerHTML = `<strong>સ્થાન:</strong> <span class="formula-highlight">${loc}</span><br>X-અક્ષથી અંતર = <strong>${Math.abs(y)}</strong> | Y-અક્ષથી અંતર = <strong>${Math.abs(x)}</strong> | ઊગમબિંદુથી અંતર = <strong>${distOrigin}</strong>`;
    };

    window.s1ShowCenter = function (type, btn) {
        setLocalPill("centerBtns", btn);
        const svg = document.getElementById("s1CenterSvg");
        const info = document.getElementById("s1CenterInfo");
        const tri = `<polygon points="180,35 90,185 270,185" fill="rgba(59,130,246,0.12)" stroke="#2563eb" stroke-width="3"/>`;

        const map = {
            centroid: {
                svg: `${tri}
                      <line x1="180" y1="35" x2="180" y2="185" stroke="#10b981" stroke-width="2.5" stroke-dasharray="5,4"/>
                      <line x1="90" y1="185" x2="225" y2="110" stroke="#10b981" stroke-width="2.5" stroke-dasharray="5,4"/>
                      <line x1="270" y1="185" x2="135" y2="110" stroke="#10b981" stroke-width="2.5" stroke-dasharray="5,4"/>
                      <circle cx="180" cy="135" r="7" fill="#ef4444"/><text x="190" y="132" fill="#ef4444" font-size="14">G (2 : 1)</text>`,
                text: `<strong>મધ્યકેન્દ્ર (Centroid - G):</strong> ત્રિકોણની <strong>ત્રણેય મધ્યગાઓનું</strong> છેદબિંદુ.<br><span class="formula-highlight">TET ખાસ: મધ્યકેન્દ્ર દરેક મધ્યગાને 2 : 1 ના ગુણોત્તરમાં વિભાજિત કરે છે!</span>`
            },
            ortho: {
                svg: `<polygon points="150,35 80,185 280,185" fill="rgba(236,72,153,0.12)" stroke="#ec4899" stroke-width="3"/>
                      <line x1="150" y1="35" x2="150" y2="185" stroke="#ef4444" stroke-width="2.5"/>
                      <line x1="80" y1="185" x2="215" y2="110" stroke="#ef4444" stroke-width="2.5"/>
                      <line x1="280" y1="185" x2="118" y2="104" stroke="#ef4444" stroke-width="2.5"/>
                      <circle cx="150" cy="126" r="7" fill="#7c3aed"/><text x="160" y="122" fill="#7c3aed" font-size="14">લંબકેન્દ્ર H</text>`,
                text: `<strong>લંબકેન્દ્ર (Orthocenter - H):</strong> ત્રિકોણના <strong>ત્રણેય વેધ (90°)</strong> નું છેદબિંદુ.<br><span class="formula-highlight">કાટકોણ ત્રિકોણમાં લંબકેન્દ્ર કાટખૂણાના શિરોબિંદુ પર જ હોય!</span>`
            },
            circum: {
                svg: `<circle cx="180" cy="126" r="91" fill="none" stroke="#f59e0b" stroke-width="2.5" class="dash-anim"/>
                      ${tri}
                      <circle cx="180" cy="126" r="7" fill="#d97706"/><text x="190" y="124" fill="#d97706" font-size="14">પરિકેન્દ્ર O</text>`,
                text: `<strong>પરિકેન્દ્ર (Circumcenter - O):</strong> બાજુઓના <strong>લંબદ્વિભાજકોનું</strong> છેદબિંદુ. આ કેન્દ્રથી ત્રણેય શિરોબિંદુ સરખા અંતરે (પરિવર્તુળ) હોય!`
            },
            in: {
                svg: `${tri}
                      <circle cx="180" cy="141" r="44" fill="rgba(16,185,129,0.22)" stroke="#10b981" stroke-width="2.5"/>
                      <circle cx="180" cy="141" r="6" fill="#059669"/><text x="190" y="144" fill="#059669" font-size="14">અંતઃકેન્દ્ર I</text>`,
                text: `<strong>અંતઃકેન્દ્ર (Incenter - I):</strong> ત્રણેય <strong>ખૂણાના દ્વિભાજકોનું</strong> છેદબિંદુ. આ કેન્દ્રથી ત્રિકોણની અંદર સ્પર્શતું વર્તુળ (અંતઃવર્તુળ) બને!`
            }
        };
        svg.innerHTML = map[type].svg;
        info.innerHTML = map[type].text;
    };

    window.s1SetHeron = function (a, b, c, btn) {
        setLocalPill("heronPresets", btn);
        document.getElementById("s1HA").value = a;
        document.getElementById("s1HB").value = b;
        document.getElementById("s1HC").value = c;
        s1UpdateHeron();
    };

    window.s1UpdateHeron = function () {
        const a = parseInt(document.getElementById("s1HA").value, 10);
        const b = parseInt(document.getElementById("s1HB").value, 10);
        const c = parseInt(document.getElementById("s1HC").value, 10);
        document.getElementById("s1HAVal").innerText = a;
        document.getElementById("s1HBVal").innerText = b;
        document.getElementById("s1HCVal").innerText = c;
        const info = document.getElementById("s1HeronInfo");

        if (a + b <= c || b + c <= a || a + c <= b) {
            info.innerHTML = `<span style="color:#ef4444; font-weight:900;">⚠️ આ માપથી ત્રિકોણ બની શકે નહીં!</span><br>કારણ કે બે બાજુનો સરવાળો ત્રીજી બાજુ કરતાં મોટો હોવો જોઈએ.`;
            return;
        }
        const s = (a + b + c) / 2;
        const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
        const areaText = Number.isInteger(area) ? area : area.toFixed(2);
        info.innerHTML = `અર્ધપરિમિતિ <strong>s = (${a}+${b}+${c}) ÷ 2 = ${s}</strong><br>ક્ષેત્રફળ = √[${s} × (${s}-${a}) × (${s}-${b}) × (${s}-${c})]<br><span class="formula-highlight">ત્રિકોણનું ક્ષેત્રફળ = ${areaText} ચો.એકમ</span>`;
    };

    window.s1UpdatePyCalc = function () {
        const a = parseInt(document.getElementById("s1PyA").value, 10);
        const b = parseInt(document.getElementById("s1PyB").value, 10);
        document.getElementById("s1PyAVal").innerText = a;
        document.getElementById("s1PyBVal").innerText = b;
        const c = Math.sqrt(a*a + b*b);
        const isTriplet = Number.isInteger(c);
        const cText = isTriplet ? c : c.toFixed(2);

        const w = Math.min(180, 60 + a * 6);
        const h = Math.min(115, 45 + b * 3.5);
        const x0 = 90, y0 = 148;
        document.getElementById("s1PyCalcSvg").innerHTML = `
            <polygon points="${x0},${y0} ${x0+w},${y0} ${x0},${y0-h}" fill="rgba(245,158,11,0.22)" stroke="#d97706" stroke-width="3.5"/>
            <rect x="${x0}" y="${y0-16}" width="16" height="16" fill="none" stroke="#10b981" stroke-width="2.5"/>
            <text x="${x0 + w/2 - 14}" y="${y0 + 20}" fill="#2563eb" font-size="13">પાયો = ${a}</text>
            <text x="${x0 - 52}" y="${y0 - h/2}" fill="#10b981" font-size="13">વેધ = ${b}</text>
            <text x="${x0 + w/2 + 8}" y="${y0 - h/2 - 6}" fill="#ef4444" font-size="14">કર્ણ = ${cText}</text>
        `;
        document.getElementById("s1PyCalcInfo").innerHTML = `કર્ણ = √(${a}² + ${b}²) = √(${a*a} + ${b*b}) = √${a*a+b*b} = <strong>${cText}</strong> ${isTriplet ? '<br><span class="formula-highlight">✨ આ પરફેક્ટ પાયથાગોરસ ત્રિપુટી છે!</span>' : ''}`;
    };
})();
