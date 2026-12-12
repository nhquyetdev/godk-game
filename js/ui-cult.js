/* ============================================================
 * HUYỀN VIỆT — GIAO DIỆN · ui-cult.js
 * Tab Tu Luyện + canvas trống đồng + hào quang theo đại tầng
 * Giao diện tách thành 9 file ui-*.js (v2.2.1). Các file KHÔNG bọc IIFE: biến/hàm cấp cao
 * dùng chung qua phạm vi toàn cục của trang → nạp đúng thứ tự trong index.html,
 * ui-core.js đầu tiên, ui-sys.js cuối cùng. Không đặt trùng tên giữa các file.
 * ============================================================ */
/* ---------------- TAB: TU LUYỆN ---------------- */
function viewCult() {
  return `
  <section class="cult">
    <div data-h="crippled"></div>
    <details class="panel today" ${localStorage.getItem('hv_today') === '0' ? '' : 'open'}><summary>📅 ${t('today_title')}</summary><div data-h="today"></div></details>
    <div class="realm-head">
      <div class="tier" data-b="tier"></div>
      <div class="realm-line"><span class="han" data-b="han"></span><h2 data-b="realm"></h2></div>
      <div class="stage" data-b="stage"></div>
      <div class="dots" data-h="dots"></div>
    </div>
    <div class="stage-art"><canvas id="cultCanvas"></canvas></div>
    <div class="bar tuvi"><div class="fill" data-w="tuviPct"></div><span data-b="tuviTxt"></span></div>
    <div class="rates"><span>${t('tuvi')} <b data-b="rate"></b></span><span>💎 <b data-b="stones"></b> <small data-b="srate"></small></span></div>
    <div class="locline" data-h="locTxt"></div>
    <div class="chips" data-h="chips"></div>
    <p class="status" data-b="status"></p>
    <div class="actions">
      <button class="btn jade big" id="btnCult">🌀 ${t('cultivate')}</button>
      <button class="btn gold big" id="btnBreak" data-dis="canBreakBtn"><span data-b="breakLbl"></span></button>
    </div>
    <div class="quick">
      <button class="btn ghost sm" id="qTukhi" data-dis="canuse:tukhi">💊 ${HV.nm(HV.PILLS.tukhi)} (<span data-b="pown:tukhi"></span>)</button>
      <button class="btn ghost sm" id="qHeal" data-dis="canuse:hoithuong">🌿 ${HV.nm(HV.PILLS.hoithuong)} (<span data-b="pown:hoithuong"></span>)</button>
    </div>
    <div class="explore-row">
      <button class="btn sm" id="btnExplore" data-dis="canExplore"><span data-b="exploreLbl"></span></button><small class="muted exsp" data-b="exSpecial"></small>
      <button class="btn gold sm glowing" id="btnPend" data-show="hasPend">✦ <span data-b="pendLbl"></span></button>
    </div>
    <div class="evlog-box"><small>${t('ev_log')}</small><div data-h="evlog"></div></div>
    <div class="loop"><small>${t('loop_title')}</small><div data-h="loop"></div></div>
  </section>`;
}
function wireCult() {
  $('#btnCult').onclick = (e) => {
    const g = C.clickCultivate(S);
    const r = $('#cultCanvas').getBoundingClientRect();
    fx.bursts.push({ x: r.width / 2, y: r.height * 0.55, t: 0, txt: '+' + fmt(g) });
    for (let i = 0; i < 14; i++) spawnParticle(true);
    refresh();
  };
  $('#btnBreak').onclick = doBreak;
  $('#view').onclick = (e) => { if (e.target.closest('[data-reborn]')) showCreate('rebirth'); };
  $('#btnExplore').onclick = () => {
    const r = HV.Events.explore(S);
    if (!r) return;
    if (r.auto) showEventResult(r.auto);
    else openPending();
    refresh();
  };
  $('#btnPend').onclick = openPending;
  holdRepeat($('#qTukhi'), () => { const k = C.usePill(S, 'tukhi'); refresh(); return !!k && S.pills.tukhi > 0; }); // v2.2.6: giữ để dùng liên tục
  $('#qHeal').onclick = () => { C.usePill(S, 'hoithuong'); refresh(); };
  fx.particles = [];
}

/* ---------- canvas tu luyện: trống đồng + linh khí ---------- */
function spawnParticle(burst) {
  const cv = $('#cultCanvas');
  if (!cv) return;
  const w = cv.clientWidth, h = cv.clientHeight;
  const a = Math.random() * Math.PI * 2, R = Math.max(w, h) * (0.45 + Math.random() * 0.25);
  const roots = S.roots;
  fx.particles.push({
    x: w / 2 + Math.cos(a) * R, y: h * 0.55 + Math.sin(a) * R, a, R,
    s: burst ? 2.2 : 1 + Math.random() * 1.5, sp: burst ? 0.9 : 0.25 + Math.random() * 0.3,
    c: HV.ROOTS[roots[Math.floor(Math.random() * roots.length)]].color, life: 1,
  });
}

function drawDrum(ctx, cx, cy, R, rot, col) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.strokeStyle = col;
  ctx.fillStyle = col;
  const rings = [0.18, 0.28, 0.42, 0.55, 0.72, 0.86, 1];
  ctx.globalAlpha = 0.22;
  rings.forEach((k) => { ctx.beginPath(); ctx.arc(0, 0, R * k, 0, Math.PI * 2); ctx.lineWidth = 1; ctx.stroke(); });
  // ngôi sao 14 cánh trung tâm (trống đồng Đông Sơn)
  ctx.globalAlpha = 0.3;
  ctx.beginPath();
  for (let i = 0; i < 28; i++) {
    const rr = i % 2 === 0 ? R * 0.18 : R * 0.07;
    const an = (i / 28) * Math.PI * 2;
    ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr);
  }
  ctx.closePath(); ctx.fill();
  // vạch răng lược
  ctx.globalAlpha = 0.2;
  for (let i = 0; i < 72; i++) {
    const an = (i / 72) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(Math.cos(an) * R * 0.42, Math.sin(an) * R * 0.42); ctx.lineTo(Math.cos(an) * R * 0.55, Math.sin(an) * R * 0.55); ctx.stroke();
  }
  // chim Lạc cách điệu bay quanh vành
  ctx.globalAlpha = 0.28;
  for (let i = 0; i < 6; i++) {
    const an = (i / 6) * Math.PI * 2;
    ctx.save(); ctx.rotate(an); ctx.translate(R * 0.79, 0); ctx.rotate(Math.PI / 2);
    ctx.beginPath(); ctx.moveTo(-R * 0.07, 0); ctx.quadraticCurveTo(0, -R * 0.05, R * 0.09, -R * 0.02);
    ctx.lineTo(R * 0.03, R * 0.01); ctx.quadraticCurveTo(-R * 0.02, R * 0.04, -R * 0.07, 0); ctx.fill();
    ctx.beginPath(); ctx.moveTo(R * 0.06, -R * 0.02); ctx.lineTo(R * 0.12, -R * 0.06); ctx.stroke();
    ctx.restore();
  }
  // chấm tròn đồng tâm
  ctx.globalAlpha = 0.22;
  for (let i = 0; i < 36; i++) {
    const an = (i / 36) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(Math.cos(an) * R * 0.635, Math.sin(an) * R * 0.635, R * 0.018, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.restore();
}

function drawMeditator(ctx, cx, cy, s, col, glow) {
  ctx.save();
  ctx.translate(cx, cy);
  const g = ctx.createRadialGradient(0, -s * 0.2, s * 0.1, 0, -s * 0.2, s * 1.4);
  g.addColorStop(0, col + 'aa'); g.addColorStop(0.5, col + '22'); g.addColorStop(1, col + '00');
  ctx.fillStyle = g; ctx.globalAlpha = 0.6 + glow * 0.4;
  ctx.beginPath(); ctx.arc(0, -s * 0.2, s * 1.4, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#0c0f16';
  ctx.strokeStyle = col; ctx.lineWidth = 1.5;
  // chân xếp bằng
  ctx.beginPath(); ctx.ellipse(0, s * 0.42, s * 0.62, s * 0.18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // thân
  ctx.beginPath(); ctx.moveTo(-s * 0.34, s * 0.36); ctx.quadraticCurveTo(-s * 0.36, -s * 0.2, -s * 0.12, -s * 0.38);
  ctx.lineTo(s * 0.12, -s * 0.38); ctx.quadraticCurveTo(s * 0.36, -s * 0.2, s * 0.34, s * 0.36); ctx.closePath(); ctx.fill(); ctx.stroke();
  // tay kết ấn
  ctx.beginPath(); ctx.ellipse(0, s * 0.22, s * 0.16, s * 0.07, 0, 0, Math.PI * 2); ctx.stroke();
  // đầu + búi tóc
  ctx.beginPath(); ctx.arc(0, -s * 0.55, s * 0.17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -s * 0.76, s * 0.06, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // đan điền phát sáng
  ctx.fillStyle = col; ctx.globalAlpha = 0.5 + glow * 0.5;
  ctx.beginPath(); ctx.arc(0, s * 0.08, s * 0.05 + glow * s * 0.03, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/* ---------- AURA theo đại tầng: càng lên cao càng "ngầu" ----------
 * T0 hào quang nhẹ · T1 vòng linh khí · T2 vòng phù văn + cột sáng · T3 lôi điện
 * T4 thần quang, quầng sau đầu, đôi cánh ánh sáng · T5 tinh hà, hành tinh quay · T6 Thái Cực cầu vồng */
const AU = { a: 0, sparks: [], pulses: [] };
function hslHex(h, sat, l) {
  const f = (n) => { const k = (n + h / 30) % 12, a = sat * Math.min(l, 1 - l); const c = l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(c * 255).toString(16).padStart(2, '0'); };
  return '#' + f(0) + f(8) + f(4);
}
function drawAura(ctx, cx, cy, s, tier, frac, dt, front) {
  const now = performance.now() / 1000;
  const T = HV.TIERS[tier];
  let col = T.aura;
  if (tier >= 6) col = hslHex((now * 60) % 360, 0.9, 0.7);
  AU.a += dt;
  ctx.save();
  ctx.translate(cx, cy - s * 0.2);
  if (!front) {
    // hào quang nền
    const g = ctx.createRadialGradient(0, 0, s * 0.2, 0, 0, s * (1.6 + tier * 0.25));
    g.addColorStop(0, tier >= 6 ? 'rgba(255,255,255,0.35)' : col + '55');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 0.55 * frac + 0.15 * Math.sin(now * 2);
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, s * (1.6 + tier * 0.25), 0, Math.PI * 2); ctx.fill();
    // T2+: cột sáng
    if (tier >= 2) {
      const lg = ctx.createLinearGradient(0, -s * 4, 0, s);
      lg.addColorStop(0, 'rgba(0,0,0,0)'); lg.addColorStop(0.6, tier >= 6 ? 'rgba(255,255,255,0.25)' : col + '40'); lg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalAlpha = 0.5 * frac;
      ctx.fillStyle = lg;
      const wd = s * (0.35 + 0.08 * Math.sin(now * 3));
      ctx.fillRect(-wd, -s * 4, wd * 2, s * 5);
    }
    // T4+: tia thần quang xoay + đôi cánh
    if (tier >= 4) {
      ctx.save(); ctx.rotate(now * 0.3);
      for (let i = 0; i < 12; i++) {
        ctx.rotate(Math.PI / 6);
        ctx.globalAlpha = 0.18 * frac;
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-s * 0.08, -s * 2.6); ctx.lineTo(s * 0.08, -s * 2.6); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      const flap = Math.sin(now * 1.6) * 0.12;
      [-1, 1].forEach((d) => {
        ctx.save(); ctx.scale(d, 1); ctx.rotate(flap);
        ctx.globalAlpha = 0.35 * frac;
        const wg = ctx.createLinearGradient(0, 0, s * 1.9, -s * 0.6);
        wg.addColorStop(0, col + 'cc'); wg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = wg;
        ctx.beginPath(); ctx.moveTo(s * 0.15, 0);
        ctx.bezierCurveTo(s * 0.9, -s * 1.3, s * 1.8, -s * 1.1, s * 2.1, -s * 0.5);
        ctx.bezierCurveTo(s * 1.5, -s * 0.4, s * 1.4, s * 0.1, s * 1.7, s * 0.35);
        ctx.bezierCurveTo(s * 1.1, s * 0.2, s * 0.6, s * 0.4, s * 0.15, s * 0.2);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      });
    }
    // T5+: tinh hà
    if (tier >= 5) {
      for (let i = 0; i < 5; i++) {
        const a = now * (0.4 + i * 0.12) + i * 1.3, R = s * (1.3 + i * 0.22);
        ctx.globalAlpha = 0.8 * frac;
        ctx.fillStyle = ['#ff7d8a', '#ffd76a', '#5cb6f0', '#b59cff', '#9fe3d0'][i];
        ctx.beginPath(); ctx.arc(Math.cos(a) * R, Math.sin(a) * R * 0.35, s * (0.05 + i * 0.01), 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 0.12; ctx.strokeStyle = '#fff';
        ctx.beginPath(); ctx.ellipse(0, 0, R, R * 0.35, 0, 0, Math.PI * 2); ctx.stroke();
      }
    }
    // T6: Thái Cực
    if (tier >= 6) {
      ctx.save(); ctx.rotate(now * 0.5); ctx.globalAlpha = 0.25;
      const R = s * 1.4;
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, R, -Math.PI / 2, Math.PI / 2); ctx.arc(0, R / 2, R / 2, Math.PI / 2, -Math.PI / 2, true); ctx.arc(0, -R / 2, R / 2, Math.PI / 2, -Math.PI / 2); ctx.fill();
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(0, 0, R, Math.PI / 2, -Math.PI / 2); ctx.arc(0, -R / 2, R / 2, -Math.PI / 2, Math.PI / 2, true); ctx.arc(0, R / 2, R / 2, -Math.PI / 2, Math.PI / 2); ctx.fill();
      ctx.restore();
    }
  } else {
    // T1+: vòng linh khí xoay quanh
    if (tier >= 1) {
      ctx.save(); ctx.rotate(now * 0.8);
      ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.globalAlpha = 0.7 * frac;
      ctx.setLineDash([s * 0.25, s * 0.12]);
      ctx.beginPath(); ctx.ellipse(0, s * 0.45, s * 1.15, s * 0.32, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    // T2+: phù văn xoay ngược
    if (tier >= 2) {
      ctx.save(); ctx.rotate(-now * 0.5);
      ctx.fillStyle = col; ctx.globalAlpha = 0.75 * frac;
      ctx.font = `${Math.round(s * 0.22)}px "Noto Serif TC", serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const runes = '道玄越靈氣神仙天地心';
      for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; ctx.fillText(runes[i], Math.cos(a) * s * 1.45, Math.sin(a) * s * 1.45); }
      ctx.restore();
    }
    // T3+: lôi điện
    if (tier >= 3) {
      if (Math.random() < dt * (4 + tier * 2)) {
        const a = Math.random() * Math.PI * 2, R1 = s * 0.6, R2 = s * (1.2 + Math.random() * 0.6);
        const pts = [[Math.cos(a) * R1, Math.sin(a) * R1]];
        for (let k = 1; k <= 5; k++) { const rr = R1 + ((R2 - R1) * k) / 5; pts.push([Math.cos(a) * rr + (Math.random() - 0.5) * s * 0.3, Math.sin(a) * rr + (Math.random() - 0.5) * s * 0.3]); }
        AU.sparks.push({ pts, t: 0 });
      }
      AU.sparks = AU.sparks.filter((sp) => {
        sp.t += dt;
        ctx.globalAlpha = Math.max(0, 1 - sp.t / 0.2);
        ctx.strokeStyle = tier >= 6 ? '#fff' : tier >= 4 ? '#fff5c0' : '#d9ccff';
        ctx.shadowColor = col; ctx.shadowBlur = 12; ctx.lineWidth = 1.6;
        ctx.beginPath(); sp.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
        return sp.t < 0.2;
      });
      ctx.shadowBlur = 0;
    }
    // T4+: quầng sau đầu
    if (tier >= 4) {
      ctx.globalAlpha = 0.8 * frac; ctx.strokeStyle = col; ctx.lineWidth = 3;
      ctx.shadowColor = col; ctx.shadowBlur = 16;
      ctx.beginPath(); ctx.arc(0, -s * 0.38, s * (0.32 + 0.02 * Math.sin(now * 4)), 0, Math.PI * 2); ctx.stroke();
      ctx.shadowBlur = 0;
    }
  }
  ctx.restore();
}
function drawPulses(ctx, cx, cy, s, dt, col) {
  AU.pulses = AU.pulses.filter((p) => {
    p.t += dt;
    const k = p.t / p.d;
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - k);
    ctx.strokeStyle = p.big ? '#fff5c0' : col; ctx.lineWidth = p.big ? 6 * (1 - k) + 1 : 3 * (1 - k) + 1;
    ctx.shadowColor = col; ctx.shadowBlur = 20;
    ctx.beginPath(); ctx.arc(cx, cy - s * 0.2, s * (0.4 + k * (p.big ? 5 : 2.5)), 0, Math.PI * 2); ctx.stroke();
    if (p.big && k < 0.3) { ctx.globalAlpha = 0.4 * (1 - k / 0.3); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height); }
    ctx.restore();
    return k < 1;
  });
}
// Hiệu ứng đột phá cảnh giới (toàn màn hình)
function realmFx(r) {
  const R = HV.REALMS[r], T = HV.TIERS[R.tier];
  const d = document.createElement('div');
  d.className = 'realmfx tier' + R.tier;
  d.style.setProperty('--c', T.aura);
  d.innerHTML = `<div class="rfx-pillar"></div><div class="rfx-ring"></div><div class="rfx-ring r2"></div>
    <div class="rfx-text"><div class="rfx-sub">${t('realm_break')}</div><div class="rfx-han">${R.han}</div><div class="rfx-name">${HV.nm(R)}</div><div class="rfx-tier">${HV.nm(T)}</div></div>`;
  document.body.appendChild(d);
  setTimeout(() => d.classList.add('out'), 2400);
  setTimeout(() => d.remove(), 3000);
  AU.pulses.push({ t: 0, d: 1.6, big: true });
}

function drawCult(dt) {
  const cv = $('#cultCanvas');
  if (!cv) return;
  const dpr = window.devicePixelRatio || 1;
  const w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const col = primaryColor();
  const cx = w / 2, cy = h * 0.55;
  fx.rot += dt * (S.buff.tukhi > 0 ? 0.25 : 0.08);
  drawDrum(ctx, cx, cy, Math.min(w, h) * 0.48, fx.rot, col);
  if (Math.random() < dt * (S.buff.tukhi > 0 ? 40 : 18) && fx.particles.length < 160) spawnParticle(false);
  ctx.save();
  fx.particles = fx.particles.filter((p) => {
    p.R -= p.R * p.sp * dt * 1.4 + 6 * dt;
    p.a += dt * 0.6;
    p.x = cx + Math.cos(p.a) * p.R; p.y = cy + Math.sin(p.a) * p.R * 0.8;
    if (p.R < 12) return false;
    ctx.globalAlpha = Math.min(1, p.R / 60);
    ctx.fillStyle = p.c;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2); ctx.fill();
    return true;
  });
  ctx.restore();
  const glow = (Math.sin(performance.now() / 600) + 1) / 2;
  const sz = Math.min(w, h) * 0.2;
  const r = C.realmOf(S.level), tier = HV.REALMS[r].tier;
  const frac = 0.45 + 0.55 * (C.stageOf(S.level) / Math.max(1, HV.stagesOf(r) - 1));
  drawAura(ctx, cx, cy, sz, tier, frac, dt, false);
  drawMeditator(ctx, cx, cy, sz, tier >= 4 ? HV.TIERS[tier].aura : col, glow);
  drawAura(ctx, cx, cy, sz, tier, frac, dt, true);
  drawPulses(ctx, cx, cy, sz, dt, HV.TIERS[tier].aura);
  ctx.save();
  ctx.font = 'bold 15px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
  fx.bursts = fx.bursts.filter((b) => {
    b.t += dt;
    ctx.globalAlpha = Math.max(0, 1 - b.t);
    ctx.fillStyle = col;
    ctx.fillText(b.txt, b.x, b.y - 40 - b.t * 50);
    return b.t < 1;
  });
  ctx.restore();
}
