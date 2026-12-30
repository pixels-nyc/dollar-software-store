// Dollar Software Co. — 8 Free Client-Side SEO Calculators + Dynamic Checkout Config
const APPS = [
  { slug: "tier1LinuxGuide", name: "Linux & Git Pocket Guide", price: "$0.99", kind: "Android APK", desc: "Offline Linux CLI, Bash, Systemd, Git, Docker & Vim reference with search & bookmarks." },
  { slug: "tier1Exif", name: "Zero-Net EXIF Cleaner", price: "$0.99", kind: "Android APK", desc: "Batch scrub GPS & camera metadata from up to 25 photos with verified 0 sensitive tags." },
  { slug: "tier2Receipt", name: "Offline Receipt Snapper", price: "$1.99", kind: "Android APK", desc: "On-device Schedule-C receipt vault with IRS $75+ flags and 1-tap CSV + images ZIP export." },
  { slug: "tier3LocalKit", name: "LocalKit Dev Pocket", price: "$2.99", kind: "Android APK", desc: "Air-gapped JSON, JWT decode/expiry, Base64/URL, Regex, SHA-256 & UUID/ULID workbench." },
  { slug: "tier1HamRadio", name: "Ham Radio Reference Guide", price: "$0.99", kind: "Android APK", desc: "40 offline band plans, Q-codes, ITU phonetics + Dipole, SWR & dBm/Watts calculator." },
  { slug: "tier1Electrical", name: "Electrical Wiring Pocket Guide", price: "$0.99", kind: "Android APK", desc: "40 offline NEC AWG ampacity, colors, conduit fill + Ohm's Law & Voltage Drop calculator." },
  { slug: "tier1FirstAid", name: "Wilderness First Aid Guide", price: "$0.99", kind: "Android APK", desc: "40 offline backcountry triage & trauma cards + Rule of Nines & Parkland burn calculator." },
  { slug: "tier1Excel", name: "Excel Formulas Pocket Guide", price: "$0.99", kind: "Android APK", desc: "Offline XLOOKUP, SUMIFS, INDEX/MATCH & dynamic arrays + live PMT loan formula builder." },
  { slug: "tier1Morse", name: "Morse Code Cheat Sheet", price: "$0.99", kind: "Android APK", desc: "Offline ITU Morse chart, prosigns & Koch method + live Text-to-Morse & WPM timing." },
  { slug: "tier1Guitar", name: "Guitar Chords Pocket Chart", price: "$0.99", kind: "Android APK", desc: "Offline open, barre & 7th chord shapes + interactive Capo & I-IV-V-vi Key Transposer." },
  { slug: "tier1Knots", name: "Essential Knots Pocket Guide", price: "$0.99", kind: "Android APK", desc: "Offline Bowline, Figure-8, Trucker's Hitch & Prusik steps + Rope WLL Strength calculator." },
  { slug: "tier1Cooking", name: "Cooking Substitutions Guide", price: "$0.99", kind: "Android APK", desc: "Offline baking/dairy swaps & USDA meat temps + Recipe Servings Scaler & °F/°C converter." },
  { slug: "cws_localkit_pro", name: "LocalKit Dev (Chrome Extension)", price: "Free / $1.99 Pro", kind: "Chrome MV3", desc: "Zero-host-permission offline JSON, JWT, Base64, Regex & Hash popup with PIX1 Ed25519 unlock." },
  { slug: "cws_exif_pro", name: "Zero-Net EXIF Cleaner (Chrome)", price: "Free / $1.99 Pro", kind: "Chrome MV3", desc: "Strip JPEG EXIF/XMP/IPTC locally in Chrome with zero uploads + $1.99 25-photo batch unlock." },
];

let CFG = { suite_pass_url: "#catalog", checkout_links: {} };

const CALCS = [
  {
    id: "ham", label: "Ham Radio Dipole & SWR", slug: "tier1HamRadio",
    html: `<div class="calc-grid">
      <div><label>Frequency (MHz)</label><input id="c_freq" type="number" step="0.001" value="14.200"></div>
      <div><label>VSWR</label><input id="c_swr" type="number" step="0.1" value="1.5"></div>
      <div><label>Power (dBm)</label><input id="c_dbm" type="number" step="1" value="37"></div>
    </div><pre class="calc-out" id="c_out"></pre>`,
    run() {
      const f = Math.max(0.001, parseFloat(document.getElementById("c_freq").value) || 14.2);
      const swr = Math.max(1.0, parseFloat(document.getElementById("c_swr").value) || 1.5);
      const dbm = parseFloat(document.getElementById("c_dbm").value) || 37;
      const wl = 299.792 / f, dip = 468 / f, g = (swr - 1) / (swr + 1);
      const rl = g <= 0.0001 ? 99.9 : -20 * Math.log10(g), w = Math.pow(10, (dbm - 30) / 10);
      document.getElementById("c_out").textContent =
        `Wavelength (λ):     ${wl.toFixed(2)} m\nHalf-Wave Dipole:   ${dip.toFixed(2)} ft total (${(dip/2).toFixed(2)} ft / leg)\nSWR Return Loss:    ${rl.toFixed(2)} dB (${(g*g*100).toFixed(2)}% reflected)\nRF Power:           ${w.toFixed(3)} W (${(w*1000).toFixed(1)} mW)`;
    },
  },
  {
    id: "elec", label: "NEC Voltage Drop", slug: "tier1Electrical",
    html: `<div class="calc-grid">
      <div><label>Volts (V)</label><input id="e_v" type="number" value="120"></div>
      <div><label>Amps (A)</label><input id="e_a" type="number" value="15"></div>
      <div><label>One-Way Run (ft)</label><input id="e_l" type="number" value="75"></div>
      <div><label>Copper AWG</label><select id="e_cm"><option value="4110">14 AWG (15A)</option><option value="6530" selected>12 AWG (20A)</option><option value="10380">10 AWG (30A)</option><option value="16510">8 AWG (40A)</option><option value="26240">6 AWG (55A)</option></select></div>
    </div><pre class="calc-out" id="c_out"></pre>`,
    run() {
      const v = +document.getElementById("e_v").value || 120, a = +document.getElementById("e_a").value || 15;
      const l = +document.getElementById("e_l").value || 75, cm = +document.getElementById("e_cm").value || 6530;
      const vd = (2 * 12.9 * a * l) / cm, pct = (vd / v) * 100;
      const status = pct <= 3 ? "PASS (<=3% NEC Branch)" : pct <= 5 ? "WARN (3–5% Feeder max)" : "FAIL (>5% — upsize AWG!)";
      document.getElementById("c_out").textContent =
        `Load Power:         ${(v*a).toFixed(1)} W\nVoltage Drop:       ${vd.toFixed(2)} V (${pct.toFixed(2)}%)\nDelivered Voltage:  ${(v-vd).toFixed(2)} V\nNEC Check:          ${status}`;
    },
  },
  {
    id: "burn", label: "Burn Rule of Nines", slug: "tier1FirstAid",
    html: `<div class="calc-grid">
      <div><label>Patient Weight (kg)</label><input id="b_kg" type="number" value="75"></div>
      <div><label>Burn Area (% TBSA)</label><input id="b_pct" type="number" value="18"></div>
    </div><pre class="calc-out" id="c_out"></pre>`,
    run() {
      const kg = +document.getElementById("b_kg").value || 75, pct = +document.getElementById("b_pct").value || 18;
      const tot = 4 * kg * pct;
      document.getElementById("c_out").textContent =
        `Parkland 24h Fluid: ${tot.toFixed(0)} mL (4 × ${kg}kg × ${pct}%)\nFirst 8h (half):    ${(tot/2).toFixed(0)} mL (${(tot/16).toFixed(0)} mL/hr)\nNext 16h (half):    ${(tot/2).toFixed(0)} mL (${(tot/32).toFixed(0)} mL/hr)\n(Educational field reference — not a substitute for medical care.)`;
    },
  },
  {
    id: "excel", label: "Excel PMT Loan", slug: "tier1Excel",
    html: `<div class="calc-grid">
      <div><label>Loan ($)</label><input id="x_p" type="number" value="25000"></div>
      <div><label>APR (%)</label><input id="x_r" type="number" step="0.1" value="6.5"></div>
      <div><label>Months</label><input id="x_n" type="number" value="60"></div>
    </div><pre class="calc-out" id="c_out"></pre>`,
    run() {
      const p = +document.getElementById("x_p").value || 25000, apr = +document.getElementById("x_r").value || 6.5, n = Math.max(1, +document.getElementById("x_n").value || 60);
      const r = (apr / 100) / 12, pmt = r > 0 ? p * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : p / n;
      document.getElementById("c_out").textContent =
        `Excel Formula:      =PMT(${apr}%/12, ${n}, -${p})\nMonthly Payment:    $${pmt.toFixed(2)} / mo\nTotal Paid:         $${(pmt*n).toFixed(2)}`;
    },
  },
  {
    id: "morse", label: "Morse Code Encoder", slug: "tier1Morse",
    html: `<div class="calc-grid">
      <div><label>Text</label><input id="m_txt" type="text" value="CQ DE K1ABC SOS"></div>
      <div><label>Speed (WPM)</label><input id="m_wpm" type="number" value="20"></div>
    </div><pre class="calc-out" id="c_out"></pre>`,
    run() {
      const map = {A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----."};
      const t = (document.getElementById("m_txt").value || "").toUpperCase();
      const enc = t.split(/\s+/).map(w => [...w].map(c => map[c] || "").filter(Boolean).join(" ")).join(" / ");
      const wpm = Math.max(5, +document.getElementById("m_wpm").value || 20), dot = 1200 / wpm;
      document.getElementById("c_out").textContent = `Morse:\n${enc}\n\nTiming @ ${wpm} WPM: Dot ${dot.toFixed(0)}ms | Dash ${(dot*3).toFixed(0)}ms | Word Gap ${(dot*7).toFixed(0)}ms`;
    },
  },
  {
    id: "guitar", label: "Guitar Capo Transposer", slug: "tier1Guitar",
    html: `<div class="calc-grid">
      <div><label>Played Shape Key</label><select id="g_key"><option value="0">C</option><option value="2">D</option><option value="4">E</option><option value="7" selected>G</option><option value="9">A</option></select></div>
      <div><label>Capo Fret</label><input id="g_capo" type="number" min="0" max="11" value="2"></div>
    </div><pre class="calc-out" id="c_out"></pre>`,
    run() {
      const notes = ["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];
      const k = +document.getElementById("g_key").value || 0, c = +document.getElementById("g_capo").value || 0;
      const s = (k + c) % 12;
      document.getElementById("c_out").textContent =
        `Sounding Key:       ${notes[s]} Major (Capo ${c})\nSounding I-IV-V-vi: ${notes[s]} – ${notes[(s+5)%12]} – ${notes[(s+7)%12]} – ${notes[(s+9)%12]}m`;
    },
  },
  {
    id: "knots", label: "Rope Knot WLL", slug: "tier1Knots",
    html: `<div class="calc-grid">
      <div><label>Rope Breaking Strength (lbs)</label><input id="k_mbs" type="number" value="4500"></div>
      <div><label>Knot Efficiency</label><select id="k_eff"><option value="0.75">Figure-8 Loop (75%)</option><option value="0.70">Bowline (70%)</option><option value="0.65">Clove Hitch (65%)</option><option value="0.45">Square Knot (45%)</option></select></div>
      <div><label>Safety Factor</label><input id="k_sf" type="number" value="10"></div>
    </div><pre class="calc-out" id="c_out"></pre>`,
    run() {
      const mbs = +document.getElementById("k_mbs").value || 4500, eff = +document.getElementById("k_eff").value || 0.75, sf = Math.max(1, +document.getElementById("k_sf").value || 10);
      document.getElementById("c_out").textContent =
        `Knotted Break Load: ${(mbs*eff).toFixed(0)} lbs (${(eff*100).toFixed(0)}%)\nSafe Working Load:  ${((mbs*eff)/sf).toFixed(0)} lbs (${sf}:1 SF)`;
    },
  },
  {
    id: "cook", label: "Recipe Scaler & °F/°C", slug: "tier1Cooking",
    html: `<div class="calc-grid">
      <div><label>Orig Servings</label><input id="ck_o" type="number" value="4"></div>
      <div><label>Target Servings</label><input id="ck_t" type="number" value="6"></div>
      <div><label>Cups</label><input id="ck_c" type="number" step="0.25" value="1.5"></div>
      <div><label>Oven °F</label><input id="ck_f" type="number" value="375"></div>
    </div><pre class="calc-out" id="c_out"></pre>`,
    run() {
      const o = Math.max(0.1, +document.getElementById("ck_o").value || 4), t = +document.getElementById("ck_t").value || 6;
      const sc = (+document.getElementById("ck_c").value || 1) * (t / o), f = +document.getElementById("ck_f").value || 375;
      document.getElementById("c_out").textContent =
        `Scale Factor:       ${(t/o).toFixed(2)}x\nScaled Volume:      ${sc.toFixed(2)} cups (${(sc*16).toFixed(1)} tbsp / ${(sc*236.588).toFixed(0)} mL)\nOven Temp:          ${f}°F = ${((f-32)*5/9).toFixed(0)}°C`;
    },
  },
  {
    id: "hvac", label: "HVAC Superheat & CFM", slug: "tier1Hvac",
    html: `<div class="calc-grid">
      <div><label>Suction Line Temp (°F)</label><input id="hv_sl" type="number" value="54"></div>
      <div><label>Evap Sat Temp (°F)</label><input id="hv_sat" type="number" value="42"></div>
      <div><label>Cooling Tons</label><input id="hv_ton" type="number" step="0.5" value="3"></div>
    </div><pre class="calc-out" id="c_out"></pre>`,
    run() {
      const sl = +document.getElementById("hv_sl").value || 54, sat = +document.getElementById("hv_sat").value || 42, ton = +document.getElementById("hv_ton").value || 3;
      const sh = sl - sat, btu = ton * 12000, cfm = ton * 400;
      const st = sh < 8 ? "LOW (floodback risk)" : sh <= 15 ? "OPTIMAL (fixed orifice/TXV target)" : "HIGH (undercharged / restricted)";
      document.getElementById("c_out").textContent =
        `Superheat:          ${sh.toFixed(1)} °F — ${st}\nCooling Capacity:   ${btu.toLocaleString()} BTU/hr\nTarget Airflow:     ${cfm.toFixed(0)} CFM (400 CFM/ton rule)`;
    },
  },
  {
    id: "regex", label: "Live Regex Tester", slug: "tier1Regex",
    html: `<div class="calc-grid">
      <div><label>Pattern</label><input id="rx_p" type="text" value="\\b[0-9]+\\.[0-9]{2}\\b"></div>
      <div><label>Sample Text</label><input id="rx_t" type="text" value="Plans: $0.99, $1.99, $4.99 once"></div>
    </div><pre class="calc-out" id="c_out"></pre>`,
    run() {
      try {
        const rx = new RegExp(document.getElementById("rx_p").value || "", "g");
        const m = [...(document.getElementById("rx_t").value || "").matchAll(rx)].map((x, i) => `#${i+1} @${x.index}: ${x[0]}`);
        document.getElementById("c_out").textContent = m.length ? `Matches (${m.length}):\n` + m.join("\n") : "0 matches.";
      } catch (e) { document.getElementById("c_out").textContent = "Regex Error: " + e.message; }
    },
  },
  {
    id: "obd2", label: "OBD-II Code Lookup", slug: "tier1Obd2",
    html: `<div class="calc-grid">
      <div><label>OBD-II Code</label><select id="ob_c"><option value="P0420">P0420 — Catalyst Efficiency Below Threshold</option><option value="P0171">P0171 — System Too Lean (Bank 1)</option><option value="P0300">P0300 — Random/Multiple Cylinder Misfire</option><option value="P0442">P0442 — EVAP Small Leak Detected</option><option value="P0128">P0128 — Coolant Thermostat Below Reg Temp</option></select></div>
    </div><pre class="calc-out" id="c_out"></pre>`,
    run() {
      const db = {
        P0420: "Likely: Aging catalytic converter, rear O2 sensor, or exhaust leak.\nSafe to drive short-term? Yes, unless flashing CEL.",
        P0171: "Likely: Vacuum leak, dirty MAF sensor, weak fuel pump/filter.\nCheck: Short/Long Term Fuel Trim > +15% at idle.",
        P0300: "Likely: Worn spark plugs/coils, vacuum leak, fuel injector.\nWARNING: Flashing CEL = stop driving to protect catalytic converter.",
        P0442: "Likely: Loose/cracked gas cap, purge valve, or EVAP hose pinhole.\nFirst check: Tighten or replace gas cap, clear & re-drive.",
        P0128: "Likely: Thermostat stuck open or faulty coolant temp sensor.\nSymptom: Slow cabin heat & temp gauge stays below midpoint."
      };
      const code = document.getElementById("ob_c").value;
      document.getElementById("c_out").textContent = `${code}\n${db[code] || ""}`;
    },
  },
  {
    id: "sql", label: "SQL Index & Pagination", slug: "tier1Sql",
    html: `<div class="calc-grid">
      <div><label>Table</label><input id="sq_t" type="text" value="orders"></div>
      <div><label>Page #</label><input id="sq_p" type="number" min="1" value="3"></div>
      <div><label>Page Size</label><input id="sq_s" type="number" min="1" value="25"></div>
    </div><pre class="calc-out" id="c_out"></pre>`,
    run() {
      const t = (document.getElementById("sq_t").value || "orders").replace(/[^a-zA-Z0-9_]/g, "");
      const p = Math.max(1, +document.getElementById("sq_p").value || 1), s = Math.max(1, +document.getElementById("sq_s").value || 25);
      document.getElementById("c_out").textContent =
        `-- Keyset pagination (fast O(log n) vs OFFSET ${(p-1)*s}):\nSELECT * FROM ${t} WHERE id > :last_seen_id ORDER BY id ASC LIMIT ${s};\n-- Composite covering index:\nCREATE INDEX CONCURRENTLY idx_${t}_created_id ON ${t} (created_at DESC, id);`;
    },
  },
  {
    id: "docker", label: "Docker Compose Memory", slug: "tier1Docker",
    html: `<div class="calc-grid">
      <div><label>Host RAM (GB)</label><input id="dk_r" type="number" value="8"></div>
      <div><label>App Replicas</label><input id="dk_n" type="number" min="1" value="3"></div>
    </div><pre class="calc-out" id="c_out"></pre>`,
    run() {
      const ram = Math.max(1, +document.getElementById("dk_r").value || 8), n = Math.max(1, +document.getElementById("dk_n").value || 3);
      const avail = Math.max(0.5, ram * 0.75), per = Math.floor((avail * 1024) / n);
      document.getElementById("c_out").textContent =
        `OS Reserve (25%):   ${(ram*0.25).toFixed(1)} GB\nPer-Replica Limit:  ${per}M (${n} replicas)\ncompose.yaml:\n  deploy:\n    resources:\n      limits:\n        memory: ${per}M`;
    },
  },
];

function renderCalc(id) {
  const c = CALCS.find(x => x.id === id) || CALCS[0];
  document.querySelectorAll(".calc-tab").forEach(b => b.classList.toggle("active", b.dataset.id === c.id));
  const panel = document.getElementById("calcPanel");
  const buyUrl = (CFG.checkout_links && CFG.checkout_links[c.slug]) || "#catalog";
  panel.innerHTML = c.html + `<div class="cta-row" style="justify-content:flex-start"><a class="btn primary" href="${buyUrl}" target="_blank" rel="noopener">Get Offline Android App ($0.99 Once)</a><a class="btn ghost" href="${CFG.suite_pass_url || '#catalog'}" target="_blank" rel="noopener">All-12 Suite Pass ($4.99)</a></div>`;
  panel.querySelectorAll("input,select").forEach(el => el.addEventListener("input", () => c.run()));
  c.run();
}

function renderCatalog() {
  document.getElementById("btnSuitePass").href = CFG.suite_pass_url || "#catalog";
  const grid = document.getElementById("appGrid");
  grid.innerHTML = APPS.map(a => {
    const url = (CFG.checkout_links && CFG.checkout_links[a.slug]) || CFG.suite_pass_url || "#";
    return `<div class="app-card">
      <div>
        <div class="app-top"><div class="app-title">${a.name}</div><span class="price">${a.price}</span></div>
        <div class="sub" style="margin-bottom:6px">${a.kind} · 0 Network Permissions</div>
        <p class="app-desc">${a.desc}</p>
      </div>
      <div class="app-actions">
        <a class="btn primary" href="${url}" target="_blank" rel="noopener">Get App</a>
        <a class="btn ghost" href="${CFG.suite_pass_url || '#'}" target="_blank" rel="noopener">Suite Pass ($4.99)</a>
      </div>
    </div>`;
  }).join("");
}

fetch("checkout_config.json").then(r => r.json()).then(d => { CFG = d; }).catch(() => {}).finally(() => {
  const tabs = document.getElementById("calcTabs");
  tabs.innerHTML = CALCS.map(c => `<button class="calc-tab" data-id="${c.id}">${c.label}</button>`).join("");
  tabs.querySelectorAll(".calc-tab").forEach(b => b.addEventListener("click", () => renderCalc(b.dataset.id)));
  renderCalc(CALCS[0].id);
  renderCatalog();
});
