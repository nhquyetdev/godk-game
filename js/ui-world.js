/* ============================================================
 * HUYỀN VIỆT — GIAO DIỆN · ui-world.js
 * Tab Thế Giới (bản đồ, phe phái…) + Xếp Hạng
 * Giao diện tách thành 9 file ui-*.js (v2.2.1). Các file KHÔNG bọc IIFE: biến/hàm cấp cao
 * dùng chung qua phạm vi toàn cục của trang → nạp đúng thứ tự trong index.html,
 * ui-core.js đầu tiên, ui-sys.js cuối cùng. Không đặt trùng tên giữa các file.
 * ============================================================ */
/* ---------------- TAB: BẢN ĐỒ / THẾ GIỚI ---------------- */
function viewWorld() {
  const seg = ['map', 'phe', 'tong', 'realms', 'lore'].map((k) => `<button data-seg="${k}" class="${worldSeg === k ? 'on' : ''}">${t('w_' + k)}</button>`).join('');
  let body = '';
  if (worldSeg === 'map') body = viewMap();
  else if (worldSeg === 'phe') body = viewFaction();
  else if (worldSeg === 'tong') body = typeof viewSect === 'function' ? viewSect() : '';
  else if (worldSeg === 'realms') body = viewRealms();
  else body = `<div class="panel lore"><h3>${t('world_lore')}</h3>${HV.LORE[HV.lang].map((p) => `<p>${p}</p>`).join('')}</div>`;
  return `<section class="world"><div class="seg">${seg}</div>${body}</section>`;
}

/* ---------- Sơn Tinh – Thủy Tinh ---------- */
function viewFaction() {
  const Fa = HV.Faction, W = HV.World;
  if (!Fa.canJoin(S)) return `<div class="panel center"><h3>⛰ ${t('fac_title')} 🌊</h3><p>${t('fac_lore')}</p><p class="muted">🔒 ${t('req', { r: realmName(HV.FACTION_REALM) })}</p></div>`;
  const tot = W.son + W.thuy, sp = tot ? (W.son / tot) * 100 : 50;
  const ws = Fa.worldState();
  const worldTxt = !HV.Cloud.enabled() ? t('fac_offline') : ws === 'son' ? t('fac_son_lead') : ws === 'thuy' ? t('fac_thuy_lead') : t('fac_even');
  let html = `<div class="panel"><h3>⛰ ${t('fac_title')} 🌊</h3><p class="muted">${t('fac_lore')}</p>
    <div class="warbar"><div class="son" style="width:${sp}%">⛰ ${fmt(W.son)}</div><div class="thuy" style="width:${100 - sp}%">${fmt(W.thuy)} 🌊</div></div>
    <small>${worldTxt}${W.n ? ' · ' + t('fac_players', { n: W.n }) : ''}</small></div>`;
  html += `<div class="facpick">${Object.keys(HV.FACTIONS).map((f) => { const D = HV.FACTIONS[f], me = S.faction === f;
    return `<div class="panel fac ${me ? 'on' : ''}" style="--c:${D.color}"><div class="row between"><b>${D.icon} ${HV.nm(D)}</b>${me ? `<span class="chip gold">${t('fac_yours')}</span>` : `<button class="btn xs gold" data-join="${f}">${S.faction ? t('fac_switch', { n: fmt(Fa.switchCost(S)) }) : t('fac_join')}</button>`}</div><small class="muted">${HV.ds(D)}</small></div>`; }).join('')}</div>`;
  if (!S.faction) return html;
  Fa.rollQuests(S);
  const D = HV.FACTIONS[S.faction], r = S.fRank[S.faction] || 0;
  html += `<div class="panel"><div class="row between"><h3>📜 ${t('fac_quests')}</h3><span class="chip gold">${t('merit')}: ${fmt(S.merit || 0)}</span></div>
    ${S.fq.list.map((q, i) => { const Q = HV.FACTION_QUESTS[q.k]; const txt = (HV.lang === 'en' ? Q.en : Q.vi).replace('{n}', Q.n).replace('{r}', D.regions.map((x) => HV.nm(HV.Map.region(x))).join(', '));
      return `<div class="quest ${q.claimed ? 'done' : ''}"><div><b>${txt}</b><small>${q.p}/${Q.n} · +${Q.merit} ${t('merit')}</small></div>
        ${q.claimed ? '✓' : q.done ? `<button class="btn xs gold" data-claim="${i}">${t('claim')}</button>` : q.k === 'donate' ? `<button class="btn xs" data-donate="1">💎 ${fmt(Fa.donateCost(S))}</button>` : ''}</div>`; }).join('')}
    <small class="muted">${t('fac_bonus')}</small></div>`;
  html += `<div class="panel"><h3>${D.icon} ${HV.lang === 'en' ? D.npcEn : D.npcVi}</h3><p>${t('fac_rank', { r })} — ${Object.keys(D.rank).map((k) => `${STAT_NAME(k)} +${Math.round(D.rank[k] * r * 100)}%`).join(' · ') || '—'}</p>
    <button class="btn gold sm" data-rank="1" ${(S.merit || 0) >= Fa.rankCost(r) ? '' : 'disabled'}>${t('fac_buy_rank', { c: fmt(Fa.rankCost(r)) })}</button></div>`;
  const mb = HV.BOSSES.find((b) => b.tier === 'mythic' && b.faction === S.faction);
  const left = HV.Combat.respawnLeft(S, mb);
  html += `<div class="panel"><h3>⚔ ${t('fac_campaign')}</h3><div class="bossrow">${bossIcon(mb)}<div class="bi"><b>${HV.nm(mb)}</b><small>${HV.ds(mb)}</small><small class="good-t">+${mb.reward.merit} ${t('merit')}${!S.firstKill[mb.id] ? ' · ' + t('first_kill') + ': ' + effPreview(mb.reward) : ''}</small>${left > 0 ? `<small class="muted">${t('respawn', { t: fmtTime(left) })}</small>` : ''}</div>
    <div class="ba"><button class="btn gold xs" data-boss="${mb.id}" ${HV.Combat.bossAvailable(S, mb) ? '' : 'disabled'}>${t('challenge')}</button></div></div></div>`;
  return html;
}

function affixChips(list) {
  const imm = HV.affixImmune ? HV.affixImmune(S) : {};
  return (list || []).map((a) => { const A = HV.AFFIXES[a]; return A ? `<span class="chip affix ${imm[a] ? 'immune' : ''}" title="${esc(HV.ds(A))}${imm[a] ? ' · ' + t('kb_immune') : ''}">${A.icon} ${HV.nm(A)}</span>` : ''; }).join('');
}
function viewMap() {
  const maps = HV.MAPS;
  let w = mapWorld || HV.Map.mapOf(S.loc);
  const M = maps.find((m) => m.id === w && m.open(S)) || maps[0];
  w = M.id;
  const sel0 = mapSel && HV.Map.mapOf(mapSel) === w ? mapSel : (HV.Map.mapOf(S.loc) === w ? S.loc : M.def);
  const tog = `<div class="seg mapsw">${maps.map((m) => { const op = m.open(S); return `<button data-mw="${m.id}" class="${w === m.id ? 'on' : ''}" ${op ? '' : 'disabled'}><span>${HV.nm(m)}</span></button>`; }).join('')}</div>`;
  const nextLock = maps.find((m) => !m.open(S));
  const hint = nextLock && nextLock.lock ? `<small class="muted center-block">${nextLock.lock(S)}</small>` : nextLock ? `<small class="muted center-block">${nextLock.realm <= C.realmOf(S.level) + 1 ? t('map_lock', { m: HV.nm(nextLock), r: realmName(nextLock.realm) }) : t('map_lock_hi', { m: HV.nm(nextLock) })}</small>` : '';
  if (w === 1) return tog + hint + viewMap1();
  return `${tog}${hint}<div class="map-wrap">${M.svg(S, sel0)}</div><div id="mapDetail">${regionDetail(sel0)}</div>`;
}
function viewMap1() {
  const sel = mapSel || S.loc;
  return `<div class="map-wrap">${HV.Map.svg(S, sel, t)}</div><div id="mapDetail">${regionDetail(sel)}</div>`;
}
function reqText(realm) {
  // chỉ lộ tên cảnh giới kế tiếp, còn lại ẩn (tránh spoil)
  return realm <= C.realmOf(S.level) + 1 ? t('req', { r: realmName(realm) }) : t('req_high');
}
function regionDetail(id) {
  const r = HV.Map.region(id);
  if (!r) return `<p class="muted center">${t('tap_region')}</p>`;
  const open = HV.Map.regionOpen(S, r);
  if (!open) return `<div class="panel region locked"><h3>🔒 ???</h3><p class="muted">${r.open && C.realmOf(S.level) >= r.realm ? t('vl_need_prev') : reqText(r.realm)}</p></div>`;
  const here = S.loc === r.id && !S.spot;
  const match = HV.Map.matches(S, r);
  const spots = HV.SPOTS.filter((sp) => sp.region === r.id);
  return `<div class="panel region">
    <div class="row between"><h3>📍 ${HV.nm(r)}</h3>${here ? `<span class="chip gold">${t('here')}</span>` : `<button class="btn jade sm" data-travel="${r.id}">${t('travel')}</button>`}</div>
    <table class="stats">
      <tr><td>${t('feature')}</td><td class="num">${HV.lang === 'en' ? r.fEn : r.fVi}</td></tr>
      <tr><td>${t('resources')}</td><td class="num">${HV.lang === 'en' ? r.rEn : r.rVi}</td></tr>
      <tr><td>${t('cult_x')}</td><td class="num">×${r.cultX.toFixed(2)}${match ? ` <span class="good-t">(+${match * 15}%)</span>` : ''}</td></tr>
      <tr><td>${t('stone_x')}</td><td class="num">×${r.stoneX.toFixed(2)}</td></tr>
    </table>
    <div class="lbl">${t('affinity')} <small>· ${t('affinity_hint')}</small></div>
    <div class="roots left">${r.el.map((e) => { const R = HV.ROOTS[e]; const m = S.roots.includes(e); return `<span class="root ${m ? 'match' : 'dim'}" style="--c:${R.color}"><b>${R.han}</b>${HV.nm(R)}${m ? ' ✓' : ''}</span>`; }).join('')}</div>
    ${spots.length ? `<div class="lbl">${t('spots')}</div>${spots.map((sp) => {
      const so = HV.Map.spotOpen(S, sp);
      if (!so) return `<div class="spot locked"><span class="si">🔒</span><div><b>???</b><small>${reqText(sp.realm)}</small></div></div>`;
      const sh = S.loc === r.id && S.spot === sp.id;
      return `<div class="spot ${mapSpot === sp.id ? 'sel' : ''}"><span class="si">${sp.icon}</span><div><b>${HV.nm(sp)}</b><small>${HV.ds(sp)}</small><small class="good-t">${HV.lang === 'en' ? sp.bEn : sp.bVi}</small></div>${sh ? `<span class="chip gold">${t('here')}</span>` : `<button class="btn jade xs" data-travel="${r.id}" data-tspot="${sp.id}">${t('travel')}</button>`}</div>`;
    }).join('')}` : ''}
  </div>`;
}

function viewRealms() {
  // Ẩn spoiler: chỉ hiện các cảnh giới đã qua, hiện tại và 1 cảnh giới kế tiếp
  const cur = C.realmOf(S.level);
  const reveal = cur + 1;
  let html = '';
  HV.TIERS.forEach((tier, ti) => {
    const tierShown = HV.REALMS.some((r, ri) => r.tier === ti && ri <= reveal);
    if (!tierShown) { html += `<div class="tier-block hidden-tier"><div class="tier-h"><b>${ti}. ???</b><small>${t('hidden_tier')}</small></div></div>`; return; }
    html += `<div class="tier-block"><div class="tier-h"><b>${ti}. ${HV.nm(tier)} <small class="tn">${t('tier_n', { n: tier.n })}</small></b><small>${HV.lang === 'en' ? tier.subEn : tier.subVi}</small></div>`;
    HV.REALMS.forEach((r, ri) => {
      if (r.tier !== ti) return;
      if (ri > reveal) {
        if (r.endless && ri > reveal + 2) return;
        html += `<div class="realm-row lock"><span class="idx">${ri + 1}</span><span class="han">？？</span><div class="rb"><b>???</b><small>${t('hidden_desc')}</small></div><span class="mark"></span></div>`;
        return;
      }
      const st = ri < cur ? 'done' : ri === cur ? 'cur' : 'lock';
      const trib = HV.TRIB_REALMS.includes(ri);
      const unl = HV.UNLOCKS.filter((u) => u.realm === ri);
      html += `<div class="realm-row ${st}">
        <span class="idx">${ri + 1}</span><span class="han">${r.han}</span>
        <div class="rb"><b>${HV.nm(r)}</b>${st === 'cur' ? ` <span class="chip gold">${t('you_here')}</span>` : ''}<small>${HV.ds(r)}</small>
        ${unl.length && ri <= cur ? `<small class="unl">🔓 ${unl.map((u) => HV.nm(u)).join(' · ')}</small>` : ''}</div>
        <span class="mark ${trib ? 'trib' : ''}">${ri === 0 ? '' : trib ? '⚡ ' + t('trib_mark') : '✦ ' + t('tam_mark')}</span>
      </div>`;
    });
    html += `</div>`;
  });
  return html;
}

function wireWorld() {
  $$('.seg button').forEach((b) => (b.onclick = () => { worldSeg = b.dataset.seg; HV._tongFast = worldSeg === 'tong'; if (worldSeg === 'tong' && S.tong && (S.tong.id || S.tong.app)) HV.Tong.sync(S).then(() => tab === 'world' && worldSeg === 'tong' && renderTab()).catch(() => {}); if (worldSeg === 'phe') HV.Faction.refreshWorld(true).then(() => tab === 'world' && worldSeg === 'phe' && renderTab()); renderTab(); }));
  if (worldSeg === 'phe') {
    $('#view').onclick = async (e) => {
      const Fa = HV.Faction;
      const j = e.target.closest('[data-join]');
      if (j) { if (!S.faction || (await confirmBox(t('fac_switch_confirm', { n: fmt(Fa.switchCost(S)) })))) { Fa.join(S, j.dataset.join); saveLocal(); renderTab(); } return; }
      const c = e.target.closest('[data-claim]'); if (c) { const m = Fa.claim(S, +c.dataset.claim); if (m) toast(`+${m} ${t('merit')}`, 'gold'); saveLocal(); renderTab(); return; }
      if (e.target.closest('[data-donate]')) { if (!Fa.donate(S)) toast(t('not_enough'), 'warn'); renderTab(); return; }
      if (e.target.closest('[data-rank]')) { Fa.buyRank(S); saveLocal(); renderTab(); return; }
      const bb = e.target.closest('[data-boss]'); if (bb && !bb.disabled) openBossIntro(bb.dataset.boss);
    };
    return;
  }
  if (worldSeg !== 'map') return;
  $$('.vnmap [data-region]').forEach((g) => (g.onclick = () => { mapSel = g.dataset.region; mapSpot = g.dataset.spot || null; renderTab(); }));
  $$('[data-mw]').forEach((b) => (b.onclick = () => { if (b.disabled) return; mapWorld = +b.dataset.mw; mapSel = null; renderTab(); }));
  $$('[data-travel]').forEach((b) => (b.onclick = () => {
    if (HV.Map.travel(S, b.dataset.travel, b.dataset.tspot || null)) { mapSel = b.dataset.travel; saveLocal(); renderTab(); }
  }));
}

/* ---------------- TAB: XẾP HẠNG ---------------- */
function viewRank() {
  return `<section class="rank"><div class="row between"><h3>🏆 ${t('rank_title')}</h3><button class="btn sm" id="rkRefresh">${t('rank_refresh')}</button></div><div id="rkList" class="panel"></div></section>`;
}
function rankRow(i, e, me) {
  const cls = HV.CLASSES[e.cls] || HV.CLASSES.buffer;
  const lv = e.lv || e.maxLevel;
  const extra = `${e.asc ? ' · ☯' : ''}${e.boss ? ` · ⚔${+e.boss}` : ''}${e.tw ? ` · 🗼${+e.tw}` : ''}${e.mt ? ` · 🐲${(+e.mt >= 2000 ? '🦠' : '') + (+e.mt % 2000 >= 1000 ? '✨' : '')}G${+e.mt % 100 || 99}` : ''}${e.dq ? ` · ${t('dq')} ${fmt(+e.dq)}` : ''}`;
  const medal = ['🥇', '🥈', '🥉'][i] || i + 1;
  return `<div class="rk ${me ? 'me' : ''}"><span class="pos">${medal}</span><div class="rn"><b>${esc(e.name || '?')}</b>${e.tt && HV.Ach && HV.Ach.BY[e.tt] ? ` <small class="ttl">「${esc(HV.Ach.titleName(e.tt, HV.lang))}」</small>` : ''}${me ? ` <span class="chip gold">${t('rank_you')}</span>` : ''}<small>${cls.icon} ${HV.nm(cls).split('·')[0]} · ${t('rank_rebirth')}: ${+e.rebirths || 0}${extra}</small></div><div class="rl"><b>${t('level')} ${+lv}</b><small>${fullRealm(Math.max(1, Math.min(HV.MAX_LEVEL, +lv)))}</small></div></div>`;
}
const totalBoss = () => Object.values(S.bossKills || {}).reduce((a, b) => a + b, 0);
HV.totalBoss = totalBoss;
async function wireRank() {
  $('#rkRefresh').onclick = wireRank;
  const box = $('#rkList');
  if (!HV.Cloud.enabled()) {
    box.innerHTML = `<p class="muted">${t('rank_offline')}</p>` + rankRow(0, Object.assign({}, S, { asc: S.ascended, boss: totalBoss(), dq: S.dq, tw: S.towerBest, mt: HV.MaThu.lbCode(S) }), true);
    return;
  }
  box.innerHTML = `<p class="muted">${t('rank_loading')}</p>`;
  try {
    const list = await HV.Cloud.top();
    if (tab !== 'rank') return;
    box.innerHTML = list.length ? list.map((e, i) => rankRow(i, e, e.uid === S.uid)).join('') : `<p class="muted">${t('rank_none')}</p>`;
  } catch (e) {
    box.innerHTML = `<p class="muted">${t('rank_err')}</p>`;
  }
}
