/* ============================================================
 * HUYỀN VIỆT — GIAO DIỆN · ui-hunt.js
 * Tab Săn Yêu: bảng boss, tháp, địa ngục, giới thiệu boss
 * Giao diện tách thành 9 file ui-*.js (v2.2.1). Các file KHÔNG bọc IIFE: biến/hàm cấp cao
 * dùng chung qua phạm vi toàn cục của trang → nạp đúng thứ tự trong index.html,
 * ui-core.js đầu tiên, ui-sys.js cuối cùng. Không đặt trùng tên giữa các file.
 * ============================================================ */
/* ================= SĂN YÊU / BOSS / CHIẾN ĐẤU ================= */
function elBadge(el) {
  if (!el) return `<span class="elb">◯ ${t('neutral')}</span>`;
  const W = HV.WUXING[el];
  return `<span class="elb" style="--c:${W.color}">${HV.nm(W)}</span>`;
}
function matchup(pe, ee) {
  const a = HV.elemMult(pe, ee), d = HV.elemMult(ee, pe);
  if (a > 1) return `<span class="chip good">${t('eff_vs')} +30%</span>`;
  if (d > 1) return `<span class="chip bad">${t('eff_weak')} -25%</span>`;
  if (a < 1) return `<span class="chip">-10%</span>`;
  return '';
}
function bossIcon(b, big) {
  const col = b.el && HV.WUXING[b.el] ? HV.WUXING[b.el].color : '#d8b56a';
  return `<div class="bicon ${big ? 'big' : ''}" style="--c:${col}">${b.img ? `<img src="${esc(b.img)}" alt=""${b.imgHue ? ` style="filter:hue-rotate(${b.imgHue}deg)"` : ''}>` : b.icon}</div>`;
}
function crippledHtml() {
  if (!S.crippled) return '';
  const b = HV.Combat.BOSS[S.crippled];
  return `<div class="panel crippled"><h3>✕ ${t('crippled_title')}</h3><p>${t('crippled_desc', { n: HV.nm(b) })}</p><button class="btn gold" data-reborn="1">${t('rebirth_now')}</button></div>`;
}
const predictCache = {};
function gatePanelHtml() {
  const r = C.realmOf(S.level);
  const gates = HV.BOSSES.filter((b) => (b.tier === 'gate' || b.tier === 'final') && b.gate === r);
  if (!gates.length) return `<h3>👹 ${t('gate_title')}</h3><p class="muted">${t('gate_none')}</p>`;
  return `<h3>👹 ${t('gate_title')}</h3>` + gates.map((b) => {
    const done = S.gates[b.id];
    const avail = HV.Combat.bossAvailable(S, b);
    const pk = b.id + ':' + S.level;
    const pr = predictCache[pk];
    const L = HV.Combat.bossLevel(b, S);
    return `<div class="bossrow gate">${bossIcon(b)}<div class="bi"><b>${HV.nm(b)}</b><small>${t('boss_lv', { l: L })} · ${HV.lang === 'en' ? b.hEn : b.hVi} · ${HV.lang === 'en' ? b.aEn : b.aVi}</small>${affixChips(b.affixes)}
      ${done ? `<small class="good-t">${t('gate_done')}</small>` : avail ? `<small class="bad-t">${t('gate_warn')}</small>` : `<small class="muted">${t('gate_wait', { s: realmName(r) + ' · ' + stageName(r, 99) })}</small>`}
      ${pr != null && !done ? `<small class="gold-s">${t('predict_res', { p: Math.round(pr * 100) })}</small>` : ''}
      ${!done && S.gateEver[b.id] ? `<small class="jade-t">⏭ ${t('gate_ever')}</small>` : ''}</div>
      <div class="ba">${done ? '✓' : `<button class="btn xs" data-predict="${b.id}" ${S.crippled ? 'disabled' : ''}>${t('predict')}</button><button class="btn gold xs" data-boss="${b.id}" ${avail ? '' : 'disabled'}>${t('challenge')}</button>${S.gateEver[b.id] ? `<button class="btn jade xs" data-skipgate="1" ${HV.Combat.canSkipGate(S) ? '' : 'disabled'}>⏭ ${t('gate_skip')}</button>` : ''}`}</div></div>`;
  }).join('');
}
function localBossesHtml() {
  const list = HV.Combat.localBosses(S);
  if (!list.length) return `<p class="muted">${t('no_local')}</p>`;
  return list.map((b) => {
    const tier = HV.BOSS_TIER[b.tier];
    const left = HV.Combat.respawnLeft(S, b);
    const avail = HV.Combat.bossAvailable(S, b);
    const kills = S.bossKills[b.id] || 0;
    return `<div class="bossrow">${bossIcon(b)}<div class="bi"><b>${HV.nm(b)}</b> <span class="tier-tag" style="--c:${tier.color}">${HV.nm(tier)}</span>
      <small>${t('boss_lv', { l: HV.Combat.bossLevel(b, S) })} · ${HV.lang === 'en' ? b.hEn : b.hVi}${b.tier === 'legend' ? ' · ' + t('yt_eq', { f: HV.VanLy.eqFloor(S, b) }) : ''}${kills ? ` · ⚔×${kills}` : ''}</small>${affixChips(b.affixes)}
      ${!S.firstKill[b.id] && b.reward.perm ? `<small class="good-t">${t('first_kill')}: ${effPreview(b.reward)}</small>` : ''}
      ${left > 0 ? `<small class="muted">${t('respawn', { t: fmtTime(left) })}</small>` : ''}
      ${b.spot && S.spot !== b.spot ? `<small class="gold-s">📍 ${t('go_spot', { n: HV.nm(HV.Map.spot(b.spot)) })}</small>` : ''}</div>
      <div class="ba"><button class="btn gold xs" data-boss="${b.id}" ${avail ? '' : 'disabled'}>${t('challenge')}</button></div></div>`;
  }).join('');
}
function effPreview(rw) {
  const parts = [];
  if (rw.perm) for (const k in rw.perm) parts.push(`${STAT_NAME(k)} +${Math.round(rw.perm[k] * 100)}%`);
  return parts.join(', ');
}
function huntLiveHtml() {
  const F = S._hf;
  if (!S.hunt) return `<p class="muted">${t('hunt_desc')}</p>`;
  const L = S._hlast;
  if (!F && !L) return `<p class="muted center">${t('hunt_idle')}</p>`;
  // v2.2.8: giữa hai con quái vẫn hiện con vừa diệt (trước đây người mạnh diệt quá nhanh nên chỉ thấy "Đang tìm con mồi…")
  const m = F ? F.mob : L.mob, E = F ? F.E : { hp: 0, max: 1 }, P = F ? F.P : { hp: L.ph, max: 1, el: L.el };
  const col = m.el && HV.WUXING[m.el] ? HV.WUXING[m.el].color : '#ccc';
  return `<div class="hl ${F ? '' : 'done'}"><div class="bicon" style="--c:${col}">${m.icon}</div><div class="hb">
    <div class="row between"><b>${HV.nm(m)}${m.tier === 'elite' ? ` <span class="tier-tag" style="--c:#9fe3d0">${t('hunt_title') && HV.nm(HV.BOSS_TIER.elite)}</span>` : ''}</b>${elBadge(m.el)}</div>
    <div class="bar thin boss"><div class="fill" style="width:${(E.hp / E.max) * 100}%"></div></div>
    <div class="bar thin hp"><div class="fill" style="width:${(P.hp / P.max) * 100}%"></div></div>
    ${F ? matchup(P.el, m.el) : `<small class="muted">✓ ${t('hunt_killed')} · ${t('hunt_idle')} · ⚔ ${fmt(S.hk || 0)}</small>`}</div></div>`;
}
function viewHunt() {
  const pool = HV.MOBS[S.loc] || HV.MOBS.bacbo;
  const pe = HV.Combat.playerEl(S);
  return `<section class="hunt">
    <div data-h="crippled"></div>
    <div class="panel" data-h="gatePanel"></div>
    <div class="panel huntbox">
      <div class="row between"><h3>🗡 ${t('hunt_title')}</h3><button class="btn jade sm" id="huntBtn"><span data-b="huntLbl"></span></button></div>
      <div class="locline" data-h="locTxt"></div>
      <div class="danger">${HV.DANGER.map((d, i) => `<button data-danger="${i}" class="${(S.danger || 0) === i ? 'on' : ''} d${i}"><b>${d.icon} ${HV.nm(d)}</b><small>${t('danger_rew', { x: (1 + 1.6 * d.rew).toFixed(1) })}</small></button>`).join('')}</div>
      <small class="muted">${t('danger_info', { p: Math.round(HV.Combat.dangerOf(S).lose * 100), t: HV.Combat.dangerOf(S).inj })}</small>
      <div data-h="huntLive"></div>
      <small class="muted">${t('hunt_kills')}: <b data-b="hk"></b></small>
    </div>
    ${HV.YeuTo.open(S) ? `<div class="panel ytbox"><div class="row between"><h3>☠ ${t('yt_title')}</h3></div><small class="muted">${t('yt_desc')}</small>
      ${HV.YeuTo.LIST.map((b) => { const ok = HV.YeuTo.unlocked(S, b), left = HV.Combat.respawnLeft(S, b), av = HV.Combat.bossAvailable(S, b);
        return `<div class="bossrow">${bossIcon(ok ? b : { icon: '？', tier: 'forbidden' })}<div class="bi"><b>${ok ? HV.nm(b) : '？？？'}</b><small>${ok ? t('yt_eq', { f: HV.YeuTo.towerEq(S, b.k) }) + ' · ⚔×' + ((S.bossKills || {})[b.id] || 0) : t('yt_locked')}</small>${ok ? affixChips(b.affixes) : ''}</div>
        <div class="ba">${ok ? `<button class="btn gold xs" data-boss="${b.id}" ${av ? '' : 'disabled'}>${left > 0 ? fmtTime(left) : t('challenge')}</button>` : ''}</div></div>`; }).join('')}</div>` : ''}
    ${vlHuntHtml()}
    <div class="panel hellbox"><div class="row between"><h3>${HV.HELL.icon} ${HV.nm(HV.HELL)}</h3><span class="chip bad">${t('hell_best', { n: S.hellBest || 0 })}</span></div>
      <small class="muted">${HV.ds(HV.HELL)}</small><div data-h="hellStatus"></div>
      ${HV.Hell.open(S) && HV.Hell.maxSkip(S) > 1 ? `<label class="check sm">${t('q_hell_from')} <select class="input sm" id="hellFrom">${Array.from({ length: HV.Hell.maxSkip(S) }, (_, i) => `<option value="${i + 1}" ${i + 1 === Math.min(hellFrom, HV.Hell.maxSkip(S)) ? 'selected' : ''}>${t('hell_floor', { f: i + 1, n: HV.HELL.floors })}</option>`).join('')}</select></label>` : ''}</div>
    <div class="panel towerbox"><div class="row between"><h3>🗼 ${t('tw_title')}</h3><span class="chip gold">${t('tw_best', { n: S.towerBest || 0 })}</span></div>
      <small class="muted">${t('tw_desc')}</small><div data-h="towerStatus"></div>
      ${HV.Tower.open(S) && (S.towerBest || 0) > 0 ? `<div class="row between"><small class="muted">${t('q_sweep_desc', { n: HV.QoL.SWEEP_N })}</small><span data-h="sweepBtn"></span></div>` : ''}</div>
    <div class="panel dgbox"><div class="row between"><h3>${HV.DUNGEON.icon} ${HV.nm(HV.DUNGEON)}</h3><span class="chip">${t('dg_best', { n: S.dgBest || 0 })}</span></div>
      <small class="muted">${HV.ds(HV.DUNGEON)}</small><div data-h="dgStatus"></div></div>
    <div class="panel"><h3>🐉 ${t('local_bosses')}</h3><div data-h="localBosses"></div></div>
    <div class="panel"><h3>☯ ${t('element')}</h3><p>${t('your_el', { e: '' })}${elBadge(pe)}</p><small class="muted">${t('wuxing_cycle')}<br>${t('wuxing_note')}</small>
      <div class="lbl">${t('mob_bestiary')}</div>
      <div class="mobs">${pool.list.concat([pool.elite]).map((m, i) => `<span class="mobchip">${m.icon} ${HV.nm(m)} ${elBadge(m.el)} ${i === 3 ? `<span class="tier-tag" style="--c:#9fe3d0">${HV.nm(HV.BOSS_TIER.elite)}</span>` : ''} ${matchup(pe, m.el)}</span>`).join('')}</div>
    </div>
  </section>`;
}
let hellFrom = +(localStorage.getItem('hv_hellFrom') || 1);
function wireHunt() {
  const hf = $('#hellFrom'); if (hf) hf.onchange = () => { hellFrom = +hf.value; localStorage.setItem('hv_hellFrom', hellFrom); };
  $('#huntBtn').onclick = () => { if (S.crippled && !S.hunt) { S.hunt = true; } else S.hunt = !S.hunt; if (!S.hunt) S._hf = null; refresh(); };
  $('#view').onclick = async (e) => {
    const rb = e.target.closest('[data-reborn]');
    if (rb) { showCreate('rebirth'); return; }
    const hlb = e.target.closest('[data-hell]');
    if (hlb && !hlb.disabled) { if (HV.Hell.start(S, hellFrom)) { saveLocal(); openBossFight(); } return; }
    const swb = e.target.closest('[data-sweep]');
    if (swb && !swb.disabled) { const r = HV.QoL.sweepTower(S); if (r) { saveLocal(); toast(t('q_swept', { a: r.from, b: r.to, s: fmt(r.stones) }), 'gold'); refresh(true); } return; }
    const twb = e.target.closest('[data-tw]');
    if (twb && !twb.disabled) { if (HV.Tower.start(S)) openBossFight(); return; }
    const dgb = e.target.closest('[data-dg]');
    if (dgb && !dgb.disabled) { if (HV.Dungeon.start(S)) { saveLocal(); openBossFight(); } return; }
    const db = e.target.closest('[data-danger]');
    if (db) { S.danger = +db.dataset.danger; S._hf = null; renderTab(); return; }
    const sgb = e.target.closest('[data-skipgate]');
    if (sgb && !sgb.disabled) { HV.Combat.skipGate(S); saveLocal(); refresh(true); return; }
    const pb = e.target.closest('[data-predict]');
    if (pb && !pb.disabled) {
      pb.disabled = true;
      await new Promise((r) => setTimeout(r, 30));
      predictCache[pb.dataset.predict + ':' + S.level] = HV.Combat.predict(S, pb.dataset.predict, 24);
      refresh(true);
      return;
    }
    const vg = e.target.closest('[data-vlgo]');
    if (vg && !vg.disabled) { const w = HV.VanLy.curW(S); if (w && HV.Map.travel(S, S.vl.w.region, null)) { saveLocal(); renderTab(); openBossIntro(w.id); } return; }
    const bb = e.target.closest('[data-boss]');
    if (bb && !bb.disabled) openBossIntro(bb.dataset.boss);
  };
}

/* ---------- giới thiệu boss ---------- */
const KIND_ICON = { hit: '⚔', dot: '☠', bind: '⛓', seal: '🔒', heal: '✚', buff: '▲', reflect: '⟲', ult: '⚠' };
async function openBossIntro(id) {
  const b = HV.Combat.BOSS[id];
  const tier = HV.BOSS_TIER[b.tier];
  const pe = HV.Combat.playerEl(S);
  const gate = b.tier === 'gate' || b.tier === 'final';
  const skills = b.skills.map((x) => `<li>${KIND_ICON[x.kind] || '•'} ${HV.nm(x)}</li>`).join('');
  const phases = (b.phases || []).map((p, i) => `<li><b>P${i + 2}</b> ${HV.nm(p)}${p.ult ? ` — ⚠ ${HV.nm(p.ult)}` : ''}</li>`).join('');
  const r = await modal(`<div class="bintro">
    ${bossIcon(b, true)}
    <span class="tier-tag" style="--c:${tier.color}">${HV.nm(tier)}</span>
    <h3>${HV.nm(b)}</h3>
    <small>${t('boss_lv', { l: HV.Combat.bossLevel(b, S) })} · ${HV.lang === 'en' ? b.hEn : b.hVi}${b.aVi ? ' · ' + (HV.lang === 'en' ? b.aEn : b.aVi) : ''}</small>
    <p>${HV.ds(b)}</p>
    <div class="row center-row">${elBadge(pe)} vs ${elBadge(b.el)} ${matchup(pe, b.el)}</div>
    ${b.affixes && b.affixes.length ? `<div class="lbl">${t('affixes')}</div><div class="affixes">${b.affixes.map((a) => { const A = HV.AFFIXES[a], im = (HV.affixImmune ? HV.affixImmune(S) : {})[a]; return `<div class="${im ? 'immune' : ''}"><b>${A.icon} ${HV.nm(A)}</b> <small class="muted">${HV.ds(A)}</small>${im ? ` <small class="jade-t inl">🛡 ${t('kb_immune')}</small>` : ''}</div>`; }).join('')}</div>` : ''}
    <div class="cols"><div><div class="lbl">Skills</div><ul>${skills}</ul></div>${phases ? `<div><div class="lbl">Phases</div><ul><li><b>P1</b> —</li>${phases}</ul></div>` : ''}</div>
    <small class="muted">${t('boss_items', { i: HV.lang === 'en' ? b.items.en : b.items.vi })}${b.reward.perm ? ' · ' + effPreview(b.reward) : ''}</small>
    ${gate ? `<p class="bad-t">${t('gate_warn')}</p>` : ''}
    <div class="row end"><button class="btn ghost" data-res="0">${t('cancel')}</button><button class="btn gold" data-res="1">⚔ ${t('challenge')}</button></div>
  </div>`);
  if (r !== '1') return;
  if (!HV.Combat.startBoss(S, id)) return;
  saveLocal();
  openBossFight();
}
