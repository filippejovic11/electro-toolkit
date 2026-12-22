const E24 = [
  1.0, 1.1, 1.2, 1.3, 1.5, 1.6, 1.8, 2.0,
  2.2, 2.4, 2.7, 3.0, 3.3, 3.6, 3.9, 4.3,
  4.7, 5.1, 5.6, 6.2, 6.8, 7.5, 8.2, 9.1
];

function nextE24(value) {
  if (value <= 0) return 0;
  const exp = Math.floor(Math.log10(value));
  const mult = Math.pow(10, exp);
  const norm = value / mult;
  for (const base of E24) {
    if (base >= norm - 1e-9) return +(base * mult).toPrecision(3);
  }
  return +(10 * mult).toPrecision(3);
}

function fmt(val, unit = "") {
  if (!isFinite(val)) return "—";
  const abs = Math.abs(val);
  if (abs === 0) return `0 ${unit}`.trim();
  if (abs >= 1e6) return `${(val / 1e6).toFixed(3)} M${unit}`.trim();
  if (abs >= 1e3) return `${(val / 1e3).toFixed(3)} k${unit}`.trim();
  if (abs < 1e-3) return `${(val * 1e6).toFixed(2)} µ${unit}`.trim();
  if (abs < 1) return `${(val * 1e3).toFixed(2)} m${unit}`.trim();
  return `${val.toFixed(3)} ${unit}`.trim();
}

function num(id) {
  const raw = document.getElementById(id).value.trim();
  if (raw === "") return null;
  const v = Number(raw);
  return isFinite(v) ? v : null;
}

function setRes(id, html, cls = "") {
  const el = document.getElementById(id);
  el.innerHTML = html;
  el.className = `result ${cls}`.trim();
}

// Tab switching
document.querySelectorAll("#tabs .tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#tabs .tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`panel-${btn.dataset.tab}`).classList.add("active");
  });
});

// 1. Ohm's law
function calcOhm() {
  let u = num("ohm-u");
  let i = num("ohm-i");
  let r = num("ohm-r");
  let p = num("ohm-p");

  const provided = [u, i, r, p].filter((v) => v !== null).length;
  if (provided !== 2) {
    setRes("ohm-result", "Molimo unesite tačno <strong>dva</strong> parametra.", "err");
    return;
  }

  if (u !== null && i !== null) {
    r = u / i; p = u * i;
  } else if (u !== null && r !== null) {
    i = u / r; p = (u * u) / r;
  } else if (u !== null && p !== null) {
    i = p / u; r = (u * u) / p;
  } else if (i !== null && r !== null) {
    u = i * r; p = i * i * r;
  } else if (i !== null && p !== null) {
    u = p / i; r = p / (i * i);
  } else if (r !== null && p !== null) {
    u = Math.sqrt(p * r); i = Math.sqrt(p / r);
  }

  setRes(
    "ohm-result",
    `<strong>U</strong> = ${fmt(u, "V")}<br>` +
    `<strong>I</strong> = ${fmt(i, "A")}<br>` +
    `<strong>R</strong> = ${fmt(r, "Ω")}<br>` +
    `<strong>P</strong> = ${fmt(p, "W")}`,
    "ok"
  );
}

document.getElementById("ohm-calc").addEventListener("click", calcOhm);
document.getElementById("ohm-clear").addEventListener("click", () => {
  ["ohm-u", "ohm-i", "ohm-r", "ohm-p"].forEach((id) => (document.getElementById(id).value = ""));
  setRes("ohm-result", "Unesite dva parametra i kliknite na „Izračunaj“.");
});

// 2. Voltage divider
function calcDivider() {
  const vin = num("div-vin");
  const r1 = num("div-r1");
  const r2 = num("div-r2");
  if (vin === null || r1 === null || r2 === null || r1 < 0 || r2 < 0 || r1 + r2 === 0) {
    setRes("div-result", "Unesite ispravne pozitivne vrednosti.", "err");
    return;
  }
  const vout = vin * (r2 / (r1 + r2));
  const i = vin / (r1 + r2);
  const p1 = i * i * r1;
  const p2 = i * i * r2;
  setRes(
    "div-result",
    `<strong>U<sub>out</sub></strong> = ${fmt(vout, "V")} (${((vout / vin) * 100).toFixed(2)}%)<br>` +
    `<strong>Struja I</strong> = ${fmt(i, "A")}<br>` +
    `<strong>Snaga na R₁ / R₂</strong> = ${fmt(p1, "W")} / ${fmt(p2, "W")}`,
    "ok"
  );
}
document.getElementById("div-calc").addEventListener("click", calcDivider);

// 3. LED resistor
function calcLed() {
  const vs = num("led-vs");
  const vf = num("led-vf");
  const iMa = num("led-if");
  const n = Math.max(1, Math.floor(num("led-n") || 1));
  if (vs === null || vf === null || iMa === null || iMa <= 0) {
    setRes("led-result", "Unesite ispravne vrednosti.", "err");
    return;
  }
  const vDrop = vs - n * vf;
  if (vDrop <= 0) {
    setRes("led-result", `Napon napajanja (${vs} V) je prenizak za ${n} LED dioda (${(n * vf).toFixed(2)} V).`, "err");
    return;
  }
  const i = iMa / 1000;
  const rExact = vDrop / i;
  const rStd = nextE24(rExact);
  const iActual = vDrop / rStd;
  const pR = vDrop * iActual;
  const cls = pR > 0.25 ? "warn" : "ok";
  setRes(
    "led-result",
    `<strong>Tačan otpornik R</strong> = ${fmt(rExact, "Ω")}<br>` +
    `<strong>Preporučeni E24</strong> = ${fmt(rStd, "Ω")} (stvarna struja: ${(iActual * 1000).toFixed(2)} mA)<br>` +
    `<strong>Disipacija na otporniku</strong> = ${fmt(pR, "W")} ${pR > 0.25 ? "(koristite otpornik jači od 0.25 W)" : "(0.25 W je dovoljno)"}`,
    cls
  );
}
document.getElementById("led-calc").addEventListener("click", calcLed);

// 4. RC / RLC
function calcRlc() {
  const r = num("rlc-r");
  const cUf = num("rlc-c");
  const lMh = num("rlc-l");
  if (r === null || cUf === null || r <= 0 || cUf <= 0) {
    setRes("rlc-result", "Unesite pozitivne vrednosti za R i C.", "err");
    return;
  }
  const c = cUf * 1e-6;
  const fc = 1 / (2 * Math.PI * r * c);
  const tau = r * c;
  let html =
    `<strong>RC granična frekvencija f<sub>c</sub></strong> = ${fmt(fc, "Hz")}<br>` +
    `<strong>Vremenska konstanta τ</strong> = ${fmt(tau, "s")}`;

  if (lMh !== null && lMh > 0) {
    const l = lMh * 1e-3;
    const f0 = 1 / (2 * Math.PI * Math.sqrt(l * c));
    const q = (1 / r) * Math.sqrt(l / c);
    html +=
      `<hr style="border:0;border-top:1px solid #334155;margin:0.6rem 0;">` +
      `<strong>RLC rezonantna frekvencija f<sub>0</sub></strong> = ${fmt(f0, "Hz")}<br>` +
      `<strong>Faktor dobrote Q</strong> = ${q.toFixed(3)}`;
  }
  setRes("rlc-result", html, "ok");
}
document.getElementById("rlc-calc").addEventListener("click", calcRlc);

// 5. Cable voltage drop
function calcCable() {
  const rho = num("cab-mat");
  const u = num("cab-u");
  const i = num("cab-i");
  const l = num("cab-l");
  const s = num("cab-s");
  if (!rho || !u || !i || !l || !s || s <= 0 || u <= 0) {
    setRes("cab-result", "Unesite ispravne pozitivne vrednosti.", "err");
    return;
  }
  const rWire = (rho * 2 * l) / s;
  const du = i * rWire;
  const pct = (du / u) * 100;
  const pLoss = i * i * rWire;
  const cls = pct > 5 ? "err" : pct > 3 ? "warn" : "ok";
  setRes(
    "cab-result",
    `<strong>Otpor provodnika (2×L)</strong> = ${rWire.toFixed(3)} Ω<br>` +
    `<strong>Pad napona ΔU</strong> = ${du.toFixed(2)} V (${pct.toFixed(2)}%)<br>` +
    `<strong>Gubitak snage u kablu</strong> = ${pLoss.toFixed(2)} W<br>` +
    `<strong>Preporuka:</strong> ${pct <= 3 ? "U granicama (≤ 3%)." : pct <= 5 ? "Prihvatljivo za većinu potrošača (3–5%)." : "Prevelik pad napona (> 5%) — povećajte presek kabla!"}`,
    cls
  );
}
document.getElementById("cab-calc").addEventListener("click", calcCable);

// Initial render
calcDivider();
calcLed();
calcRlc();
calcCable();
