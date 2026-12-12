/* ============================================================
 * HUYỀN VIỆT — GIAO DIỆN · ui-tong.js (v2.3)
 * Tông Môn (tab Thế Giới → Tông Môn). Nạp TRƯỚC ui-sys.js. Không bọc IIFE (xem ui-core.js).
 * ============================================================ */
let tgList = null, tgBusy = false, tgIcon = '🏯';
const ROLE = (r) => t('tg_r_' + r);
function viewSect() {
  const T = HV.Tong; if (!T) return '';
  HV._tongFast = true;
  if (!T.online()) return `<div class="panel"><h3>🏯 ${t('tg_title')}</h3><p class="muted">${t('tg_offline')}</p></div>`;
  const G = S.tong, en = HV.lang === 'en';
  const ptsLine = `<small class="muted">${t('tg_pts', { p: fmt(Math.floor(G.pts)), t: fmt(Math.floor(G.total)) })}</small>`;
  if (!G.id) {
    let h = `<div class="panel"><h3>🏯 ${t('tg_title')}</h3><p class="muted">${t('tg_intro', { n: T.MAX })}</p>${ptsLine}</div>`;
    if (G.app) return h + `<div class="panel"><p>⏳ ${t('tg_pending')}</p><button class="btn ghost sm" data-tgcancel="1">${t('cancel')}</button> <button class="btn sm" data-tgsync="1">↻</button></div>`;
    if (!T.canJoin(S)) return h + `<div class="panel"><p class="muted">🔒 ${t('tg_need_join', { r: realmName(T.JOIN_REALM) })}</p></div>`;
    if (T.canCreate(S)) h += `<div class="panel"><h3>✚ ${t('tg_create')}</h3>
      <div class="row wrap tgform"><input class="input" id="tgName" maxlength="20" placeholder="${t('tg_name')}">
      <div class="tgicons">${T.ICONS.map((i) => `<button class="btn xs ${i === tgIcon ? 'gold' : 'ghost'}" data-tgicon="${i}">${i}</button>`).join('')}</div>
      <button class="btn gold sm" data-tgcreate="1" ${S.stones >= T.createCost(S) ? '' : 'disabled'}>${t('tg_create')} · 💎 ${fmt(T.createCost(S))}</button></div></div>`;
    else h += `<div class="panel"><small class="muted">${t('tg_need_create', { r: realmName(T.CREATE_REALM) })}</small></div>`;
    h += `<div class="panel"><div class="row between"><h3>📜 ${t('tg_list')}</h3><button class="btn sm" data-tgload="1" ${tgBusy ? 'disabled' : ''}>↻</button></div>
      ${tgList == null ? `<p class="muted">${t('loading')}</p>` : !tgList.length ? `<p class="muted">${t('tg_none')}</p>`
      : tgList.map((x) => `<div class="tgrow"><span class="tgi">${esc(x.icon || '🏯')}</span><div class="tgb"><b>${esc(x.name)}</b> <span class="chip">Lv ${x.lv}</span><small class="muted">👥 ${x.n}/${T.MAX}${x.notice ? ' · ' + esc(x.notice.slice(0, 60)) : ''}</small></div>
        <button class="btn jade xs" data-tgapply="${x.id}" ${x.n >= T.MAX ? 'disabled' : ''}>${x.n >= T.MAX ? t('tg_full') : t('tg_apply')}</button></div>`).join('')}</div>`;
    if (tgList == null && !tgBusy) setTimeout(tgLoad, 0);
    return h;
  }
  // ---- đã ở trong tông ----
  const lv = G.lv, nx = T.LV[lv + 1], cur = T.LV[lv], mgr = T.isMgr(S), chu = G.role === 'chu';
  const pct = nx ? Math.min(100, ((G.fund - cur) / (nx - cur)) * 100) : 100;
  const mem = Object.entries(G.members || {}).sort((a, b) => (G.contrib[b[0]] || 0) - (G.contrib[a[0]] || 0));
  const apps = Object.entries(G.apps || {});
  const tasks = T.taskState(S);
  return `<div class="panel tghead"><div class="row between"><h3>${esc(G.icon)} ${esc(G.name)}</h3><span class="chip gold">Lv ${lv}</span></div>
      <div class="bar thin"><div class="fill" style="width:${pct}%"></div></div>
      <small class="muted">${t('tg_fund')}: ${fmt(Math.floor(G.fund))}${nx ? ' / ' + fmt(nx) : ''} · 👥 ${mem.length}/${T.MAX} · ${ROLE(G.role)}</small>
      <small class="gold-s">${lv ? t('tg_buff', { c: 2 * lv, s: lv }) + (lv >= 5 ? ' · ' + t('tg_buff_exp') : '') : t('tg_buff0')}</small>
      ${ptsLine}${G.pend > 0 ? `<small class="muted"> · ${t('tg_pend', { n: fmt(Math.floor(G.pend)) })}</small>` : ''}
      <div class="row end"><button class="btn sm" data-tgsync="1" ${tgBusy ? 'disabled' : ''}>↻ ${t('tg_sync')}</button></div></div>
    <div class="panel"><h3>📢 ${t('tg_notice')}</h3>${chu ? `<textarea class="input" id="tgNotice" maxlength="200" rows="3">${esc(G.notice)}</textarea><button class="btn sm" data-tgnotice="1">${t('save')}</button>` : `<p>${G.notice ? esc(G.notice) : `<span class="muted">—</span>`}</p>`}</div>
    <div class="panel"><h3>👥 ${t('tg_members')}</h3>${mem.map(([u, m]) => `<div class="tgrow"><div class="tgb"><b>${esc(m.n)}</b>${u === S.uid ? ` <span class="chip gold">${t('rank_you')}</span>` : ''} <span class="chip">${ROLE(m.r)}</span><small class="muted">${t('tg_contrib')}: ${fmt(Math.floor(G.contrib[u] || 0))}</small></div>
      ${chu && u !== S.uid ? `<button class="btn xs ghost" data-tgrole="${u}" data-r="${m.r === 'lao' ? 'de' : 'lao'}">${m.r === 'lao' ? t('tg_demote') : t('tg_promote')}</button>` : ''}
      ${mgr && u !== S.uid && m.r !== 'chu' && (chu || m.r === 'de') ? `<button class="btn xs ghost" data-tgkick="${u}">${t('tg_kick')}</button>` : ''}</div>`).join('')}
      ${mgr && apps.length ? `<div class="lbl">${t('tg_apps')}</div>${apps.map(([u, a]) => `<div class="tgrow"><div class="tgb"><b>${esc(a.n)}</b><small class="muted">${t('lv_n', { n: a.l })}</small></div><button class="btn xs jade" data-tgok="${u}">✓</button><button class="btn xs ghost" data-tgno="${u}">✕</button></div>`).join('')}` : ''}</div>
    <div class="panel"><h3>🪙 ${t('tg_donate')}</h3><small class="muted">${t('tg_donate_hint')}</small>
      <div class="row wrap">${T.STONE_OPT.map((sec) => `<button class="btn gold xs" data-tgdon="${sec}" ${S.stones >= C.stoneRate(S) * sec ? '' : 'disabled'}>💎 ${fmtTime(sec)} · +${fmt(sec)}</button>`).join('')}</div>
      <div class="row wrap">${Object.keys(T.MAT_PTS).map((k) => `<button class="btn xs" data-tgmat="${k}" ${(S.mats[k] || 0) >= 10 ? '' : 'disabled'}>${HV.MATS[k].icon} ×10 · +${fmt(T.MAT_PTS[k] * 10)}</button>`).join('')}</div></div>
    <div class="panel"><h3>📋 ${t('tg_tasks')}</h3><small class="muted">${t('tg_task_hint', { p: T.TASK_PTS, f: T.TASK_FUND })}</small>
      ${tasks.map((q) => `<div class="tgrow"><span class="tgi">${q.x.icon}</span><div class="tgb"><b>${en ? q.x.en : q.x.vi}</b><small class="muted">${Math.min(q.v, q.x.need)} / ${q.x.need}</small></div>
        <button class="btn xs ${q.done && !q.claimed ? 'gold' : 'ghost'}" data-tgtask="${q.x.id}" ${q.done && !q.claimed ? '' : 'disabled'}>${q.claimed ? '✓' : t('claim')}</button></div>`).join('')}</div>
    <div class="panel"><h3>📚 ${t('tg_shop')}</h3>${T.SHOP.map((it) => `<div class="tgrow"><span class="tgi">${it.icon}</span><div class="tgb"><b>${en ? it.en : it.vi}</b><small class="muted">${fmt(it.cost)} ${t('tg_ptsu')}</small></div>
      <button class="btn xs jade" data-tgbuy="${it.id}" ${G.pts >= it.cost ? '' : 'disabled'}>${t('buy')}</button></div>`).join('')}</div>
    <div class="panel"><button class="btn ghost sm" data-tgleave="1">🚪 ${chu && mem.length <= 1 ? t('tg_disband') : t('tg_leave')}</button><small class="muted"> ${t('tg_leave_hint')}</small></div>`;
}
async function tgLoad() { if (tgBusy) return; tgBusy = true; try { tgList = await HV.Tong.list(); } catch (e) { tgList = []; toast(t('tg_err'), 'warn'); } tgBusy = false; if (tab === 'world' && worldSeg === 'tong') renderTab(); }
async function tgDo(fn, okMsg) {
  if (tgBusy) return; tgBusy = true;
  try { const r = await fn(); if (r && r.err) toast(t('tg_e_' + r.err) || t('tg_err'), 'warn'); else if (okMsg) toast(okMsg, 'jade'); }
  catch (e) { toast(t('tg_err'), 'warn'); }
  tgBusy = false; saveLocal(); if (tab === 'world' && worldSeg === 'tong') renderTab();
}
document.addEventListener('click', async (e) => {
  const el = e.target.closest && e.target.closest('[data-tgload],[data-tgsync],[data-tgicon],[data-tgcreate],[data-tgapply],[data-tgcancel],[data-tgok],[data-tgno],[data-tgkick],[data-tgrole],[data-tgnotice],[data-tgdon],[data-tgmat],[data-tgtask],[data-tgbuy],[data-tgleave]');
  if (!el || el.disabled || !S) return;
  const T = HV.Tong, d = el.dataset;
  if (d.tgload) { tgList = null; return tgLoad(); }
  if (d.tgsync) return tgDo(() => T.sync(S));
  if (d.tgicon) { tgIcon = d.tgicon; return renderTab(); }
  if (d.tgcreate) return tgDo(() => T.create(S, ($('#tgName') || {}).value, tgIcon), t('tg_created'));
  if (d.tgapply) return tgDo(() => T.apply(S, d.tgapply), t('tg_applied'));
  if (d.tgcancel) return tgDo(() => T.cancelApply(S));
  if (d.tgok) return tgDo(() => T.approve(S, d.tgok, true));
  if (d.tgno) return tgDo(() => T.approve(S, d.tgno, false));
  if (d.tgkick) { if (!(await confirmBox(t('tg_kick_q')))) return; return tgDo(() => T.kick(S, d.tgkick)); }
  if (d.tgrole) return tgDo(() => T.setRole(S, d.tgrole, d.r));
  if (d.tgnotice) return tgDo(() => T.setNotice(S, ($('#tgNotice') || {}).value), t('saved'));
  if (d.tgdon) { const p = T.donateStones(S, +d.tgdon); if (p) { toast(t('tg_donated', { n: fmt(p) }), 'jade'); saveLocal(); T.sync(S).catch(() => {}); } return renderTab(); }
  if (d.tgmat) { const p = T.donateMat(S, d.tgmat, 10); if (p) { toast(t('tg_donated', { n: fmt(p) }), 'jade'); saveLocal(); T.sync(S).catch(() => {}); } return renderTab(); }
  if (d.tgtask) { if (T.claimTask(S, d.tgtask)) { toast(t('tg_task_ok', { p: T.TASK_PTS }), 'gold'); saveLocal(); T.sync(S).catch(() => {}); } return renderTab(); }
  if (d.tgbuy) { if (T.buy(S, d.tgbuy)) { toast(t('tg_bought'), 'jade'); saveLocal(); } return renderTab(); }
  if (d.tgleave) { if (!(await confirmBox(t('tg_leave_q')))) return; return tgDo(() => T.leave(S), t('tg_left')); }
});
