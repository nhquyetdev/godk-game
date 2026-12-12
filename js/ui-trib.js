/* ============================================================
 * HUYỀN VIỆT — GIAO DIỆN · ui-trib.js
 * Đột phá, Thiên Kiếp (mini-game), Cơ duyên
 * Giao diện tách thành 9 file ui-*.js (v2.2.1). Các file KHÔNG bọc IIFE: biến/hàm cấp cao
 * dùng chung qua phạm vi toàn cục của trang → nạp đúng thứ tự trong index.html,
 * ui-core.js đầu tiên, ui-sys.js cuối cùng. Không đặt trùng tên giữa các file.
 * ============================================================ */
/* ---------------- ĐỘT PHÁ ---------------- */
async function doBreak() {
  const gb = HV.Combat.gateBossFor(S);
  if (gb) { if (HV.Combat.bossAvailable(S, gb)) openBossIntro(gb.id); return; }
  const canSkip = !!(C.canSkipTrib && C.canSkipTrib(S));
  if (!C.canBreak(S) && !canSkip) return;
  if (C.breakKind(S) === 'tam') {
    const ch = C.breakChance(S);
    modal(`<div class="tam"><h3>${t('tam_title')}</h3><div class="tam-swirl"></div><p>${t('tam_running')}</p><p class="muted">${t('chance')}: ${pct(ch, 0)}</p></div>`, { dismiss: false, cls: 'dark' });
    await new Promise((r) => setTimeout(r, 1600));
    const res = C.attemptTam(S);
    const ok = res && res.ok;
    await modal(`<div class="tam ${ok ? 'ok' : 'fail'}"><h3>${ok ? '✦' : '✕'} ${t('tam_title')}</h3><p>${ok ? t('tam_ok') : t('tam_fail')}</p>${ok ? `<p class="gold-t">${fullRealm(S.level)}</p>` : ''}<button class="btn gold" data-res="1">${t('ok')}</button></div>`, { cls: 'dark' });
    saveLocal(); renderTab();
    return;
  }
  const info = C.tribInfo(S);
  if (canSkip) {
    const ch = await modal(`<div class="clm"><h3>⚡ ${t('trib_title')} → ${realmName(info.r)}</h3><p>${t('trib_skip_desc')}</p>
      <div class="row end"><button class="btn ghost" data-res="0">${t('cancel')}</button><button class="btn" data-res="fight">⚔ ${t('trib_fight')}</button><button class="btn gold" data-res="skip">⏭ ${t('trib_skip')}</button></div></div>`);
    if (ch === 'skip') { C.skipTrib(S); saveLocal(); renderTab(); return; }
    if (ch !== 'fight') return;
    if (!C.canBreak(S)) { toast(t('injured') + ' · ' + fmtTime(S.injury), 'warn'); return; } // đang thương: chỉ bỏ qua được
  }
  const ok = await confirmBox(`⚡ <b>${t('trib_title')}</b> → ${realmName(info.r)}<br>${t('trib_confirm', { n: info.n })}<br><small class="muted">${t('pill_phacanh_note', { n: S.pills.phacanh })}</small>`);
  if (!ok || !C.canBreak(S)) return;
  C.startTrib(S);
  saveLocal();
  openTrib();
}

/* ---------------- THIÊN KIẾP (mini-game) ---------------- */
const TR = { fx: [], flash: 0, shake: 0, endAt: 0, clouds: [] };
function openTrib() {
  const acts = C.activesOf(S).filter((id) => HV.TRIB_KINDS.includes(HV.SKILLS[id].kind));
  modal(`
    <div class="trib">
      <div class="trib-top"><h3>⚡ ${t('trib_title')} → ${realmName(S.trib.r)}</h3><span id="tbCount"></span></div>
      <canvas id="tribCanvas"></canvas>
      <div class="bar hp"><div class="fill" id="tbHp"></div><div class="shield" id="tbSh"></div><span id="tbHpT"></span></div>
      <div class="trib-skills">${acts.map((id) => `<button class="tsk" data-sk="${id}"><b>${HV.nm(HV.SKILLS[id])}</b><small>${skillDesc(id)}</small><i class="cdv"></i><em class="cdt"></em></button>`).join('')}</div>
      <div class="row between"><label class="auto"><input type="checkbox" id="tbAuto" ${S.autoTrib ? 'checked' : ''}> ${t('trib_auto')}</label><small class="muted">${t('trib_hint')}</small></div>
      <div id="tbResult"></div>
    </div>`, { dismiss: false, cls: 'trib-modal' });
  $$('.tsk').forEach((b) => (b.onclick = () => C.tribUse(S, b.dataset.sk)));
  $('#tbAuto').onchange = (e) => { S.autoTrib = e.target.checked; };
  TR.fx = []; TR.flash = 0; TR.shake = 0; TR.endAt = 0;
  TR.clouds = Array.from({ length: 9 }, (_, i) => ({ x: i / 8, y: Math.random() * 0.08, r: 0.12 + Math.random() * 0.1 }));
}

function boltPath(x0, y0, x1, y1) {
  const pts = [[x0, y0]];
  const n = 9;
  for (let i = 1; i < n; i++) {
    const k = i / n;
    pts.push([x0 + (x1 - x0) * k + (Math.random() - 0.5) * 50, y0 + (y1 - y0) * k]);
  }
  pts.push([x1, y1]);
  return pts;
}

function onBolt(info) {
  const cv = $('#tribCanvas'); if (!cv) return;
  const w = cv.clientWidth, h = cv.clientHeight;
  const tx = w / 2 + (info.dodged ? (Math.random() < 0.5 ? -60 : 60) : 0);
  TR.fx.push({ kind: 'bolt', pts: boltPath(w / 2 + (Math.random() - 0.5) * w * 0.5, 0, tx, h * 0.72), t: 0, big: info.last, cut: info.cut });
  TR.flash = info.last ? 1 : 0.6;
  TR.shake = info.dodged ? 0 : Math.min(14, 4 + (info.dmg / S.trib.max) * 40);
  const txt = info.dodged ? t('trib_dodge') : '-' + fmt(info.dmg) + (info.cut ? ' · ' + t('trib_cut', { p: Math.round(info.cut * 100) }) : '');
  if (info.dodged || info.dmg >= 1) TR.fx.push({ kind: 'txt', txt, x: w / 2, y: h * 0.5, t: 0, c: info.dodged ? '#9fe3d0' : '#ff8a7a' });
  if (info.absorbed > 0) TR.fx.push({ kind: 'txt', txt: '🛡 ' + fmt(info.absorbed), x: w / 2 + 70, y: h * 0.6, t: 0, c: '#ffd76a' });
}

function drawTrib(dt) {
  const T = S.trib;
  const cv = $('#tribCanvas');
  if (!T || !cv) return;
  const dpr = window.devicePixelRatio || 1;
  const w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  const ctx = cv.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  TR.shake = Math.max(0, TR.shake - dt * 30);
  ctx.save();
  ctx.translate((Math.random() - 0.5) * TR.shake, (Math.random() - 0.5) * TR.shake);
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#0b0820'); sky.addColorStop(1, '#151b2b');
  ctx.fillStyle = sky; ctx.fillRect(-20, -20, w + 40, h + 40);
  // mây kiếp: lóe sáng khi sắp đánh
  const warn = T.done ? 0 : Math.max(0, 1 - (T.next - T.t) / 0.8);
  TR.clouds.forEach((c, i) => {
    const x = c.x * w, y = c.y * h + 10, r = c.r * w;
    ctx.fillStyle = `rgba(${60 + warn * 120},${50 + warn * 90},${110 + warn * 140},${0.65 + 0.1 * Math.sin(performance.now() / 300 + i)})`;
    ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.45, 0, 0, Math.PI * 2); ctx.fill();
  });
  // mặt đất / bồ đoàn
  ctx.fillStyle = '#1d2433';
  ctx.beginPath(); ctx.ellipse(w / 2, h * 0.86, w * 0.3, h * 0.05, 0, 0, Math.PI * 2); ctx.fill();
  // nhân vật
  const col = primaryColor();
  drawMeditator(ctx, w / 2, h * 0.76, Math.min(w, h) * 0.17, col, warn);
  // khiên
  if (T.shield > 0) {
    ctx.strokeStyle = '#ffd76a'; ctx.lineWidth = 2;
    ctx.globalAlpha = 0.35 + Math.min(0.5, T.shield / T.max);
    ctx.beginPath(); ctx.arc(w / 2, h * 0.7, Math.min(w, h) * 0.26, Math.PI, 0); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // ấn giảm sát thương
  if (T.drT > 0) {
    ctx.save(); ctx.translate(w / 2, h * 0.86); ctx.rotate(performance.now() / 800);
    ctx.strokeStyle = '#c9a26b'; ctx.globalAlpha = 0.7; ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); ctx.strokeRect(w * 0.18, -4, 10, 8); }
    ctx.beginPath(); ctx.ellipse(0, 0, w * 0.2, h * 0.04, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  if (T.dodge) { ctx.fillStyle = '#9fe3d0'; ctx.globalAlpha = 0.25; drawMeditator(ctx, w / 2 - 40, h * 0.76, Math.min(w, h) * 0.17, '#9fe3d0', 0); drawMeditator(ctx, w / 2 + 40, h * 0.76, Math.min(w, h) * 0.17, '#9fe3d0', 0); ctx.globalAlpha = 1; }
  if (T.intercept > 0) { ctx.strokeStyle = '#5cb6f0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(w / 2 + 20, h * 0.65); ctx.lineTo(w / 2 + 20 + 40 * Math.sin(performance.now() / 200), h * 0.35); ctx.stroke(); }
  // hiệu ứng
  TR.fx = TR.fx.filter((f) => {
    f.t += dt;
    if (f.kind === 'bolt') {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - f.t / 0.35);
      ctx.strokeStyle = f.big ? '#ffffff' : '#d9ccff';
      ctx.shadowColor = '#b59cff'; ctx.shadowBlur = 20;
      ctx.lineWidth = f.big ? 6 : 3;
      ctx.beginPath(); f.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
      ctx.restore();
      return f.t < 0.35;
    }
    ctx.save();
    ctx.globalAlpha = Math.max(0, 1 - f.t / 1.2);
    ctx.fillStyle = f.c; ctx.font = 'bold 18px "Be Vietnam Pro", sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(f.txt, f.x, f.y - f.t * 40);
    ctx.restore();
    return f.t < 1.2;
  });
  ctx.restore();
  if (TR.flash > 0) { ctx.fillStyle = `rgba(230,220,255,${TR.flash * 0.5})`; ctx.fillRect(0, 0, w, h); TR.flash = Math.max(0, TR.flash - dt * 3); }

  // HUD
  $('#tbCount').textContent = t('trib_bolt', { i: Math.min(T.i + (T.done ? 0 : 1), T.n), n: T.n });
  $('#tbHp').style.width = (T.hp / T.max) * 100 + '%';
  $('#tbSh').style.width = Math.min(100, (T.shield / T.max) * 100) + '%';
  $('#tbHpT').textContent = `${fmt(T.hp)} / ${fmt(T.max)}${T.shield > 0 ? ` · ${t('shield')} ${fmt(T.shield)}` : ''}`;
  $$('.tsk').forEach((b) => {
    const id = b.dataset.sk, cd = T.cds[id] || 0, full = HV.SKILLS[id].cd * (1 - T.cdr);
    b.disabled = cd > 0 || T.done;
    b.querySelector('.cdv').style.height = (cd / full) * 100 + '%';
    b.querySelector('.cdt').textContent = cd > 0 ? cd.toFixed(1) : '';
  });
}

function tribFrame(dt) {
  const T = S.trib;
  if (!T) return;
  if (!T.done) {
    // tick nhỏ để ổn định
    let left = dt;
    while (left > 0) { const s = Math.min(left, 0.05); if (S.autoTrib) C.tribAuto(S); C.tribTick(S, s); left -= s; }
  } else if (!TR.endAt) {
    TR.endAt = performance.now() + 1100;
  } else if (performance.now() > TR.endAt && !$('#tbResult').innerHTML) {
    const win = T.win;
    $('#tbResult').innerHTML = `<div class="trib-res ${win ? 'ok' : 'fail'}"><h3>${win ? '⚡ ' + t('trib_win') : '✕ ' + t('trib_lose')}</h3>${win ? `<p class="gold-t">${realmName(T.r)} · ${stageName(T.r, 0)}</p>` : ''}<button class="btn gold" id="tbClose">${t('ok')}</button></div>`;
    $('#tbClose').onclick = () => { C.finishTrib(S); closeModal(); saveLocal(); renderTab(); };
  }
  drawTrib(dt);
}

/* ---------------- CƠ DUYÊN ---------------- */
const STAT_NAME = (k) => ({ hp: t('hp'), atk: t('atk'), def: t('def'), spd: t('spd'), spi: t('spi'), cult: t('cult'), bt: t('bt') }[k] || k);
function effText(res) {
  if (!res || !res.length) return t('eff_none');
  return res.map((x) => {
    switch (x.k) {
      case 'tuvi': return t('eff_tuvi', { n: fmt(x.v) });
      case 'stones': return t('eff_stones', { n: fmt(x.v) });
      case 'loseT': return t('eff_loseT', { n: fmt(x.v) });
      case 'loseS': return t('eff_loseS', { n: fmt(x.v) });
      case 'pill': return t('eff_pill', { n: x.v, p: HV.nm(HV.PILLS[x.id]) });
      case 'buff': return t('eff_buff', { t: fmtTime(x.v) });
      case 'injury': return t('eff_injury', { t: fmtTime(x.v) });
      case 'sxp': return t('eff_sxp', { n: x.v });
      case 'perm': return t('eff_perm', { s: STAT_NAME(x.id), p: Math.round(x.v * 100) });
      case 'mat': return `${HV.MATS[x.id].icon} ${HV.nm(HV.MATS[x.id])} +${fmt(x.v)}`;
      case 'egg': return `🥚 ×${x.v}`;
      case 'kb': return '✦ ' + t('eff_kb');
      case 'kbMiss': return '';
      case 'dq': return `☯ ${t('dq')} +${fmt(x.v)}`;
      case 'tukhiT': return `💊 ${t('buff_tukhi')} ×2 +${fmtTime(x.v)}`;
      default: return '';
    }
  }).filter(Boolean).join(' · ');
}
const isBad = (res) => res && res.some((x) => x.k === 'injury' || x.k === 'loseT' || x.k === 'loseS');
function evLogHtml(n) {
  const L = (S.evLog || []).slice(0, n);
  if (!L.length) return `<p class="muted">${t('ev_none')}</p>`;
  return L.map((l) => {
    const e = HV.Events.byId(l.id); if (!e) return '';
    const outs = l.c >= 0 ? e.ch[l.c].out : e.out;
    return `<div class="evl ${isBad(l.r) ? 'bad' : ''}"><b>${HV.nm(e)}</b> — ${HV.nm(outs[l.o])} <small>${effText(l.r)}</small></div>`;
  }).join('');
}
function showEventResult(r) {
  if (!r) return;
  const bad = isBad(r.res);
  toast(`<b>✦ ${HV.nm(r.e)}</b><br>${HV.nm(r.text)}<br><small>${effText(r.res)}</small>`, bad ? 'bad' : 'jade');
}
async function openPending() {
  if (!S.pend) return;
  const e = HV.Events.byId(S.pend.id);
  const btns = e.ch.map((c, i) => {
    const cost = HV.Events.costOf(S, c.cost);
    const ok = HV.Events.canPay(S, c);
    return `<button class="btn ${i === 0 ? 'gold' : ''} evc" data-res="${i}" ${ok ? '' : 'disabled'}>${HV.nm(c)}${cost ? `<small>💎 ${fmt(cost)}</small>` : ''}</button>`;
  }).join('');
  const pick = await modal(`<div class="evm"><div class="evm-ic">✦</div><h3>${HV.nm(e)}</h3><p>${HV.ds(e)}</p><small class="muted">${t('ttl', { t: fmtTime(S.pend.ttl) })}</small><div class="evc-list">${btns}</div></div>`);
  if (pick === null || pick === undefined || !S.pend) return;
  const r = HV.Events.choose(S, +pick);
  if (!r) return;
  await modal(`<div class="evm ${isBad(r.res) ? 'bad' : 'good'}"><h3>${HV.nm(e)}</h3><p>${HV.nm(r.text)}</p><p class="eff">${effText(r.res)}</p><button class="btn gold" data-res="1">${t('ok')}</button></div>`);
  saveLocal();
  refresh(true);
}
