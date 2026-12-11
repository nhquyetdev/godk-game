/* ============================================================
 * HUYỀN VIỆT — GIAO DIỆN · ui-fight.js
 * Màn hình đánh boss + ghi chú phiên bản
 * Giao diện tách thành 9 file ui-*.js (v2.2.1). Các file KHÔNG bọc IIFE: biến/hàm cấp cao
 * dùng chung qua phạm vi toàn cục của trang → nạp đúng thứ tự trong index.html,
 * ui-core.js đầu tiên, ui-sys.js cuối cùng. Không đặt trùng tên giữa các file.
 * ============================================================ */
/* ---------- màn hình đánh boss ---------- */
const BF = { endAt: 0, seenFx: 0 };
function openBossFight() {
  const F = S._bf, b = F.boss;
  const tier = HV.BOSS_TIER[b.tier];
  const ticks = (b.phases || []).map((p) => `<i class="tick" style="left:${p.at * 100}%"></i>`).join('');
  const acts = C.activesOf(S);
  F.auto = !!S.autoDef;
  const dgTxt = F.hell ? `<span class="chip bad">${HV.HELL.icon} ${t('hell_floor', { f: F.hell, n: HV.HELL.floors })}</span>` : F.tower ? '' : S._dg ? `<span class="chip gold">${HV.DUNGEON.icon} ${t('dg_floor', { f: S._dg.floor, n: HV.DUNGEON.floors, i: S._dg.idx + 1, m: HV.Dungeon.fightsPer })}</span>` : '';
  modal(`<div class="bf">
    <div class="bf-top">${dgTxt}<span class="tier-tag" style="--c:${tier.color}">${HV.nm(tier)}</span><b>${HV.nm(b)}</b><span id="bfPhase" class="chip"></span><span id="bfTime" class="muted"></span></div>
    <div class="bf-arena" id="bfArena">
      <div class="bf-row">${bossIcon(b, true)}<div class="bf-st" id="bfEst"></div></div>
      <div class="bar boss"><div class="fill" id="bfEhp"></div>${ticks}<span id="bfEhpT"></span></div>
      ${F.P.poiseMul ? `<div class="bar thin poise"><div class="fill" id="bfPoise"></div><span>${t('poise')}</span></div>` : ''}
      <div class="castbar" id="bfCast"><div class="fill" id="bfCastF"></div><span id="bfCastT"></span></div>
      <div class="bf-floats" id="bfFloats"></div>
      <div class="bf-row me"><div class="bicon" style="--c:${primaryColor()}">${HV.CLASSES[S.cls].icon}</div>${F.P.pet ? `<div class="pet"><span>${F.P.pet.icon}</span><div class="bar thin"><div class="fill" id="bfPet"></div></div></div>` : ''}<div class="bf-st" id="bfPst"></div><div class="mu">${matchup(F.P.el, F.E.el)}</div></div>
      <div class="bar hp"><div class="fill" id="bfPhp"></div><div class="shield" id="bfPsh"></div><span id="bfPhpT"></span></div>
    </div>
    <div class="bf-skills">${acts.map((id) => `<span class="bsk" data-sk="${id}">${HV.nm(HV.SKILLS[id])}<i class="cdv"></i></span>`).join('')}</div>
    <div class="bf-acts">
      <button class="bact dodge" data-act="dodge">🌀 ${t('act_dodge')}<small>Q</small><i class="cdv"></i></button>
      <button class="bact block" data-act="block">🛡 ${t('act_block')}<small>W</small><i class="cdv"></i></button>
      <button class="bact intr" data-act="intr">✋ ${t('act_intr')}<small>E</small><i class="cdv"></i></button>
    </div>
    <div class="row between"><label class="auto"><input type="checkbox" id="bfAuto" ${F.auto ? 'checked' : ''}> ${t('fight_auto')}</label></div>
    <small class="muted">${t('fight_hint')}</small>
    <div id="bfResult"></div>
  </div>`, { dismiss: false, cls: 'bf-modal' });
  $$('.bact').forEach((btn) => (btn.onpointerdown = (e) => { e.preventDefault(); HV.Combat.act(S._bf, btn.dataset.act); }));
  $('#bfAuto').onchange = (e) => { S.autoDef = e.target.checked; if (S._bf) S._bf.auto = S.autoDef; };
  BF.endAt = 0; BF.seenFx = 0; F.fx.length = 0;
}
window.addEventListener('keydown', (e) => {
  if (!S || !S._bf || S._bf.done) return;
  const k = e.key.toLowerCase();
  const a = k === 'q' || k === ' ' ? 'dodge' : k === 'w' ? 'block' : k === 'e' ? 'intr' : null;
  if (a) { e.preventDefault(); HV.Combat.act(S._bf, a); }
});

const FX_TXT = { perfect: ['fx_perfect', 'gold'], parry: ['fx_parry', 'gold'], dodge: ['fx_dodge', 'jade'], block: ['fx_block', ''], intr: ['fx_intr', 'gold'], enrage: ['enrage', 'bad'],
  poise: ['fx_poise', 'gold'], trap: ['fx_trap', 'gold'], qi: ['fx_qi', 'jade'], petDown: ['fx_petdown', 'bad'], mtIgnore: ['fx_mtignore', ''], mtBetray: ['fx_mtbetray', 'bad'], mtSkill: ['fx_mtskill', 'gold'],
  miss: ['fx_miss', ''], summon: ['fx_summon', 'bad'], revive: ['fx_revive', 'bad'] };
function floatTxt(txt, cls, who) {
  const box = $('#bfFloats'); if (!box) return;
  const d = document.createElement('div');
  d.className = 'flt ' + (cls || '') + ' ' + (who || '');
  d.style.left = 30 + Math.random() * 40 + '%';
  d.textContent = txt;
  box.appendChild(d);
  setTimeout(() => d.remove(), 1100);
}
function bossFrame(dt) {
  const F = S._bf;
  if (!F || !$('#bfArena')) return;
  if (!F.done) { let left = dt; while (left > 0) { HV.Combat.step(F, Math.min(left, 0.05), S); left -= 0.05; } }
  // hiệu ứng
  F.fx.splice(0).forEach((f) => {
    if (f.t === 'hitE' || f.t === 'crit' || f.t === 'counter') floatTxt((f.t === 'counter' ? t('fx_counter') + ' ' : f.t === 'crit' ? '✦' : '') + fmt(f.v), f.t, 'e');
    else if (f.t === 'hitP' && f.v >= 1) floatTxt('-' + fmt(f.v), 'hurt', 'p');
    else if (f.t === 'healP') floatTxt('+' + fmt(f.v), 'heal', 'p');
    else if (f.t === 'healE') floatTxt('+' + fmt(f.v), 'heal', 'e');
    else if (FX_TXT[f.t]) floatTxt(t(FX_TXT[f.t][0]), FX_TXT[f.t][1], 'p');
    else if (f.t === 'phase') { floatTxt(t('phase', { n: f.n }) + ': ' + HV.nm(f.ph), 'phase', 'e'); $('#bfArena').classList.add('shake'); setTimeout(() => $('#bfArena') && $('#bfArena').classList.remove('shake'), 500); }
  });
  const P = F.P, E = F.E;
  $('#bfEhp').style.width = (E.hp / E.max) * 100 + '%';
  $('#bfEhpT').textContent = `${fmt(E.hp)} / ${fmt(E.max)}`;
  $('#bfPhp').style.width = (P.hp / P.max) * 100 + '%';
  $('#bfPsh').style.width = Math.min(100, (P.shield / P.max) * 100) + '%';
  $('#bfPhpT').textContent = `${fmt(P.hp)} / ${fmt(P.max)}${P.shield > 1 ? ' · 🛡' + fmt(P.shield) : ''}`;
  $('#bfPhase').textContent = t('phase', { n: E.phase + 1 });
  if ($('#bfPoise')) $('#bfPoise').style.width = Math.min(100, ((E.poise || 0) / (E.poiseMax || 100)) * 100) + '%';
  if ($('#bfPet') && P.pet) { $('#bfPet').style.width = (P.pet.dead > 0 ? 0 : (P.pet.hp / P.pet.max) * 100) + '%'; }
  $('#bfTime').textContent = Math.max(0, Math.ceil(F.limit - F.t)) + 's';
  const cb = $('#bfCast');
  if (E.cast) {
    cb.classList.add('on'); cb.classList.toggle('unint', !!E.cast.s.unint);
    $('#bfCastF').style.width = (1 - E.cast.t / E.cast.T) * 100 + '%';
    $('#bfCastT').textContent = `${t('casting')}: ${HV.nm(E.cast.s)}${E.cast.s.unint ? ' ' + t('unint') : ''}`;
  } else { cb.classList.remove('on', 'unint'); $('#bfCastF').style.width = '0%'; $('#bfCastT').textContent = ''; }
  const est = [], pst = [];
  if (E.staggerT > 0) est.push(t('st_stagger'));
  if (E.burnT > 0) est.push('🔥 ' + t('st_hoa'));
  if (E.frozenT > 0) est.push('❄ ' + t('st_thuy'));
  if (E.shredT > 0) est.push('⚔ ' + t('st_kim'));
  if (E.sealT > 0) est.push('🔒 ' + t('st_seal'));
  if (F.traps > 0) est.push('🕸 ×' + F.traps);
  (E.affixes || []).forEach((a) => { if (a === 'batkhuat' && !E.revive) return; est.push(HV.AFFIXES[a].icon); });
  if (F.immuned && F.immuned.length) est.push('🛡' + F.immuned.map((a) => HV.AFFIXES[a].icon).join(''));
  if (P.combo > 1) pst.push('🗡 ×' + P.combo);
  if (E.reflectT > 0) est.push('⟲ ' + t('st_reflect'));
  if (E.buffT > 0) est.push('▲ ' + t('st_buff'));
  if (F.enraged) est.push('🔥');
  if (P.dotT > 0) pst.push('☠ ' + t('st_poison'));
  if (P.stunT > 0) pst.push('⛓ ' + t('st_stun'));
  if (P.sealT > 0) pst.push('🔒 ' + t('st_seal'));
  $('#bfEst').innerHTML = est.map((x) => `<span class="chip">${x}</span>`).join('');
  $('#bfPst').innerHTML = pst.map((x) => `<span class="chip bad">${x}</span>`).join('');
  $$('.bact').forEach((btn) => {
    const a = btn.dataset.act, cd = P.acd[a], full = HV.COMBAT_ACT[a].cd;
    btn.querySelector('.cdv').style.height = (cd / full) * 100 + '%';
    btn.disabled = F.done || P.stunT > 0 || (a === 'intr' && (!E.cast || E.cast.s.unint));
    btn.classList.toggle('ready', a === 'intr' && !!E.cast && !E.cast.s.unint && cd <= 0);
  });
  $$('.bsk').forEach((x) => {
    const id = x.dataset.sk, cd = P.skCd[id] || 0, full = HV.SKILLS[id].cd * (1 - P.cdr);
    x.querySelector('.cdv').style.height = (cd / full) * 100 + '%';
    x.classList.toggle('sealed', P.sealT > 0);
  });
  if (F.done && !BF.endAt) BF.endAt = performance.now() + 900;
  if (F.done && F.dg && BF.endAt && performance.now() > BF.endAt - 500 && !$('#bfResult').innerHTML) {
    const r = HV.Dungeon.advance(S);
    if (r && r.next) { openBossFight(); return; }
    const o = r.end; saveLocal();
    $('#bfResult').innerHTML = `<div class="trib-res ${o.win ? 'ok' : 'fail'}"><h3>${HV.DUNGEON.icon} ${o.win ? t('dg_win') : t('dg_lose', { f: o.cleared })}</h3>
      ${o.first ? `<p class="gold-t">🏹 ${HV.nm(HV.RELICS.cungthan)} — ${HV.ds(HV.RELICS.cungthan)}</p>` : ''}<p class="eff good-t">${effText(o.res)}</p><button class="btn gold" id="bfClose">${t('ok')}</button></div>`;
    $('#bfClose').onclick = () => { closeModal(); renderTab(); };
    return;
  }
  if (F.done && F.tower && BF.endAt && performance.now() > BF.endAt && !$('#bfResult').innerHTML) {
    const o = HV.Tower.finish(S); saveLocal(); scheduleSubmit(true);
    $('#bfResult').innerHTML = `<div class="trib-res ${o.win ? 'ok' : 'fail'}"><h3>🗼 ${o.win ? t('tw_win', { f: o.floor }) : t('tw_lose', { f: o.floor })}</h3>
      ${o.first ? `<p class="gold-t">☯ +${fmt(o.dq)} ${t('dq')}</p>` : ''}<p class="eff good-t">${o.win ? effText(o.res) : t('eff_injury', { t: fmtTime(60) })}</p>
      <div class="row center-row"><button class="btn ghost" id="bfClose">${t('close')}</button>${o.win ? `<button class="btn gold" id="bfNext">${t('tw_next')} ▲</button>` : ''}</div></div>`;
    $('#bfClose').onclick = () => { closeModal(); renderTab(); };
    if ($('#bfNext')) $('#bfNext').onclick = () => { if (HV.Tower.start(S)) openBossFight(); else { closeModal(); renderTab(); } };
    return;
  }
  if (F.done && F.hell && BF.endAt && performance.now() > BF.endAt && !$('#bfResult').innerHTML) {
    const o = HV.Hell.finish(S); saveLocal();
    $('#bfResult').innerHTML = `<div class="trib-res ${o.win ? 'ok' : 'fail'}"><h3>${HV.HELL.icon} ${o.win ? (o.last ? t('hell_clear') : t('hell_win', { f: o.floor })) : t('hell_lose', { f: o.floor })}</h3>
      <p class="eff good-t">${o.win ? effText(o.res) : t('eff_injury', { t: fmtTime(60) })}</p>${o.win && !o.last ? `<small class="muted">${t('hell_hp', { p: Math.round(S._hell.hpR * 100) })}</small>` : ''}
      <div class="row center-row"><button class="btn ghost" id="bfClose">${o.win && !o.last ? t('hell_leave') : t('close')}</button>${o.win && !o.last ? `<button class="btn gold" id="bfNext">${t('tw_next')} ▼</button>` : ''}</div></div>`;
    $('#bfClose').onclick = async () => { if (S._hell && !(await confirmBox(t('hell_leave_confirm')))) return; HV.Hell.abandon(S); saveLocal(); closeModal(); renderTab(); };
    if ($('#bfNext')) $('#bfNext').onclick = () => { if (HV.Hell.next(S)) openBossFight(); else { closeModal(); renderTab(); } };
    return;
  }
  if (F.done && !F.dg && !F.tower && !F.hell && BF.endAt && performance.now() > BF.endAt && !$('#bfResult').innerHTML) {
    const b = F.boss;
    const out = HV.Combat.finishBoss(S);
    saveLocal();
    const gate = b.tier === 'gate' || b.tier === 'final';
    let html;
    if (out.win) {
      html = `<div class="trib-res ok"><h3>${b.trial ? t('trial_win', { n: HV.nm(b) }) : t('boss_win', { n: HV.nm(b) })}</h3>
        <p>${t('boss_items', { i: HV.lang === 'en' ? b.items.en : b.items.vi })}</p><p class="eff good-t">${effText(out.res)}</p>
        ${b.tier === 'final' ? `<p class="gold-t">${t('ascended')}</p>` : ''}<button class="btn gold" id="bfClose">${t('ok')}</button></div>`;
    } else if (gate) {
      html = `<div class="trib-res fail"><h3>✕ ${t('crippled_title')}</h3><p>${t('crippled_desc', { n: HV.nm(b) })}</p>
        <div class="row center-row"><button class="btn ghost" id="bfClose">${t('close')}</button><button class="btn gold" id="bfReborn">${t('rebirth_now')}</button></div></div>`;
    } else {
      html = `<div class="trib-res fail"><h3>${t('boss_lose', { n: HV.nm(b) })}</h3><p>${t('eff_injury', { t: fmtTime(120) })}</p><button class="btn gold" id="bfClose">${t('ok')}</button></div>`;
    }
    $('#bfResult').innerHTML = html;
    $('#bfClose').onclick = () => { closeModal(); renderTab(); };
    if ($('#bfReborn')) $('#bfReborn').onclick = () => { closeModal(); showCreate('rebirth'); };
  }
}

/* ---------- ghi chú phiên bản ---------- */
function changelogHtml(n) {
  return HV.CHANGELOG.slice(0, n || 99).map((c) => `<div class="cl"><b>v${c.v}</b> <small class="muted">${c.date}</small><ul>${(HV.lang === 'en' ? c.en : c.vi).map((x) => `<li>${x}</li>`).join('')}</ul></div>`).join('');
}
function openChangelog() {
  modal(`<div class="clm"><h3>📜 ${t('whats_new')} · v${HV.VERSION}</h3>${changelogHtml()}<div class="row end"><button class="btn gold" data-res="1">${t('ok')}</button></div></div>`);
}
