/* ============================================================
 * HUYỀN VIỆT — TÔNG MÔN (v2.3, bản 1)
 * Online qua Firebase (REST, dùng chung HV.Cloud.req). Tối đa 5 người / tông.
 * Gia nhập từ Kim Tiên (cảnh giới 17), lập tông từ Đạo Tổ (24) — tính theo cấp cao nhất nên Trùng Sinh không bị đá.
 *
 * /sects/{sid}: { name, icon, owner, notice, created,
 *                 members: { uid: { n, r: chu|lao|de, t } },
 *                 apps:    { uid: { n, l, t } },          // đơn xin vào
 *                 contrib: { uid: số } }                   // cống hiến từng người — Ở LẠI tông khi người đó rời
 * Quỹ tông = tổng contrib → cấp tông 0..10 → buff cho thành viên hiện tại.
 * Điểm cống hiến tính bằng "giây thu nhập linh thạch" → người cấp thấp và cấp cao góp công bằng nhau.
 * Rời tông: giữ điểm cá nhân (pts, total), mất buff; phần đã góp vẫn ở lại tông cũ.
 * Bảo mật: game không có đăng nhập → dựa trên tin cậy (mỗi máy chỉ tự ghi phần của mình); rules chặn giảm contrib.
 * ============================================================ */
(function (G) {
  const HV = G.HV, C = HV.Core;
  const MAX = 5, JOIN_REALM = 17, CREATE_REALM = 24;
  const LV = [0, 1800, 9000, 30000, 80000, 180000, 380000, 750000, 1.4e6, 2.5e6, 4.5e6]; // quỹ cần cho cấp 0..10
  const lvOf = (fund) => { let l = 0; LV.forEach((x, i) => { if (fund >= x) l = i; }); return l; };
  const ICONS = ['🏯', '⛩', '🐉', '🦅', '🐅', '🌙', '☀', '⚔', '🪷', '🌋', '❄', '🍃'];
  const STONE_OPT = [600, 3600, 14400]; // góp linh thạch = 10 phút / 1 giờ / 4 giờ thu nhập
  const MAT_PTS = { th: 20, dh: 60, hd: 240 };
  const TASKS = [
    { id: 'hunt', icon: '🗡', vi: 'Săn 300 yêu thú', en: 'Hunt 300 monsters', need: 300, val: (s) => (s.hk || 0) - s.tong.d0.hk },
    { id: 'ex', icon: '🧭', vi: 'Thám Hiểm 5 lần', en: 'Explore 5 times', need: 5, val: (s) => ((s.ach && s.ach.ex) || 0) - s.tong.d0.ex },
    { id: 'boss', icon: '👹', vi: 'Hạ 3 boss', en: 'Defeat 3 bosses', need: 3, val: (s) => sumKills(s) - s.tong.d0.boss },
  ];
  const TASK_PTS = 600, TASK_FUND = 300;
  const SHOP = [
    { id: 'tukhi', icon: '💊', vi: '30 Tụ Khí Đan', en: '30 Qi Gathering Pills', cost: 900, give: (s) => (s.pills.tukhi = (s.pills.tukhi || 0) + 30) },
    { id: 'phacanh', icon: '🔮', vi: '1 Phá Cảnh Đan', en: '1 Realm-Breaking Pill', cost: 2400, ok: (s) => (s.pills.phacanh || 0) < (HV.PILLS.phacanh.max || 3), give: (s) => (s.pills.phacanh = Math.min((HV.PILLS.phacanh.max || 3), (s.pills.phacanh || 0) + 1)) },
    { id: 'dh', icon: '🔱', vi: '10 Đế Hồn', en: '10 Emperor Souls', cost: 900, give: (s) => HV.Equip.addMat(s, 'dh', 10) },
    { id: 'hd', icon: '🌑', vi: '2 Hỗn Độn Thạch', en: '2 Chaos Stones', cost: 900, give: (s) => HV.Equip.addMat(s, 'hd', 2) },
    { id: 'egg', icon: '🥚', vi: 'Trứng Ma Thú (≥ Tinh Chủng)', en: 'Beast Egg (≥ Elite)', cost: 3000, ok: (s) => !!HV.MaThu && s.mt && s.mt.eggs.length < 30, give: (s) => HV.MaThu && HV.MaThu.addEgg(s, { reg: s.loc, min: 3 }) },
    { id: 'tkt', icon: '⏳', vi: '1 giờ Tụ Khí ×2', en: '1 hour of Qi Gathering ×2', cost: 1500, give: (s) => (s.buff.tukhi = (s.buff.tukhi || 0) + 3600) },
  ];
  const sumKills = (s) => Object.values(s.bossKills || {}).reduce((a, b) => a + (+b || 0), 0);
  const realmMax = (s) => C.realmOf(s.maxLevel || s.level);
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const genId = () => Array.from({ length: 8 }, () => 'abcdefghjkmnpqrstuvwxyz23456789'[Math.floor(Math.random() * 31)]).join('');
  const req = (...a) => HV.Cloud.req(...a);
  const online = () => !!(HV.Cloud && HV.Cloud.enabled() && HV.Cloud.req);

  /* ---------- trạng thái cục bộ ---------- */
  function init(s) {
    if (!s.tong) s.tong = { id: '', app: '', name: '', icon: '', role: '', lv: 0, fund: 0, pts: 0, total: 0, pend: 0, notice: '', members: {}, apps: {}, last: 0, day: '', d0: { hk: 0, ex: 0, boss: 0 }, dc: {} };
    dayRoll(s);
  }
  function dayRoll(s) {
    const d = today(); if (s.tong.day === d) return;
    s.tong.day = d; s.tong.dc = {}; s.tong.d0 = { hk: s.hk || 0, ex: (s.ach && s.ach.ex) || 0, boss: sumKills(s) };
  }
  HV.ON_NEW.push(init); HV.ON_LOAD.push(init);
  const inSect = (s) => !!(s.tong && s.tong.id);
  const buff = (s) => (inSect(s) ? s.tong.lv : 0);
  HV.MODS.push((s) => { const l = buff(s); return l ? { cult: 0.02 * l, hp: 0.01 * l, atk: 0.01 * l, def: 0.01 * l } : {}; });
  const slotBonus = (s) => (buff(s) >= 5 ? 1 : 0);
  const canJoin = (s) => realmMax(s) >= JOIN_REALM;
  const canCreate = (s) => realmMax(s) >= CREATE_REALM;
  const createCost = (s) => Math.ceil(C.stoneRate(s) * 3600);

  /* ---------- cống hiến (cục bộ, đẩy lên khi đồng bộ) ---------- */
  function addPts(s, personal, fund) { s.tong.pts += personal; s.tong.total += personal; if (inSect(s)) s.tong.pend += fund; }
  function donateStones(s, sec) {
    if (!inSect(s) || !STONE_OPT.includes(sec)) return false;
    const cost = Math.ceil(C.stoneRate(s) * sec); if (s.stones < cost) return false;
    s.stones -= cost; addPts(s, sec, sec); return sec;
  }
  function donateMat(s, k, n) {
    if (!inSect(s) || !MAT_PTS[k]) return false;
    n = Math.min(n, Math.floor(s.mats[k] || 0)); if (n <= 0) return false;
    s.mats[k] -= n; const p = n * MAT_PTS[k]; addPts(s, p, p); return p;
  }
  function taskState(s) { dayRoll(s); return TASKS.map((x) => ({ x, v: Math.max(0, x.val(s)), done: x.val(s) >= x.need, claimed: !!s.tong.dc[x.id] })); }
  function claimTask(s, id) {
    if (!inSect(s)) return false; dayRoll(s);
    const x = TASKS.find((q) => q.id === id); if (!x || s.tong.dc[id] || x.val(s) < x.need) return false;
    s.tong.dc[id] = 1; addPts(s, TASK_PTS, TASK_FUND); return true;
  }
  function buy(s, id) {
    const it = SHOP.find((q) => q.id === id); if (!it || s.tong.pts < it.cost || !inSect(s)) return false;
    if (it.ok && !it.ok(s)) return false;
    s.tong.pts -= it.cost; it.give(s); return true;
  }

  /* ---------- online ---------- */
  function applySect(s, sid, d) {
    const T = s.tong, uid = s.uid;
    const fund = Object.values(d.contrib || {}).reduce((a, b) => a + (+b || 0), 0);
    Object.assign(T, { id: sid, app: '', name: d.name || '?', icon: d.icon || '🏯', notice: d.notice || '', members: d.members || {}, apps: d.apps || {}, fund, lv: lvOf(fund), owner: d.owner, role: (d.members[uid] || {}).r || 'de', contrib: d.contrib || {} });
  }
  function clearSect(s, why) {
    const T = s.tong; Object.assign(T, { id: '', name: '', icon: '', role: '', lv: 0, fund: 0, notice: '', members: {}, apps: {}, pend: 0, contrib: {} });
    if (why) C.emit(s, 'tongOut', { why });
  }
  async function pushContrib(s) {
    const T = s.tong; if (!T.id || T.pend <= 0) return;
    const add = T.pend; T.pend = 0;
    try { const cur = (await req('GET', `sects/${T.id}/contrib/${s.uid}`)) || 0; await req('PUT', `sects/${T.id}/contrib/${s.uid}`, cur + add); }
    catch (e) { T.pend += add; throw e; }
  }
  let busy = false;
  async function sync(s) {
    if (!online() || busy) return false; busy = true;
    try {
      const T = s.tong;
      if (T.id) {
        await pushContrib(s);
        const d = await req('GET', `sects/${T.id}`);
        if (!d || !d.members) { clearSect(s, 'gone'); return true; }
        if (!d.members[s.uid]) { clearSect(s, 'kicked'); return true; }
        // tên đổi thì cập nhật
        if (d.members[s.uid].n !== s.name) req('PATCH', `sects/${T.id}/members/${s.uid}`, { n: String(s.name).slice(0, 20) }).catch(() => {});
        applySect(s, T.id, d);
      } else if (T.app) {
        const d = await req('GET', `sects/${T.app}`);
        if (!d) T.app = '';
        else if (d.members && d.members[s.uid]) { applySect(s, T.app, d); C.emit(s, 'tongIn', { name: d.name }); }
        else if (!d.apps || !d.apps[s.uid]) { T.app = ''; C.emit(s, 'tongOut', { why: 'rejected' }); }
      }
      T.last = Date.now(); return true;
    } finally { busy = false; }
  }
  let tAcc = 0;
  HV.TICKS.push((s, dt) => {
    if (!s.tong) return; tAcc += dt;
    const every = HV._tongFast ? 20 : 120;
    if (tAcc < every) return; tAcc = 0;
    if (s.tong.id || s.tong.app) sync(s).catch(() => {});
  });

  async function list() {
    const all = (await req('GET', 'sects')) || {};
    return Object.keys(all).map((id) => {
      const d = all[id] || {}; const fund = Object.values(d.contrib || {}).reduce((a, b) => a + (+b || 0), 0);
      return { id, name: d.name, icon: d.icon, n: Object.keys(d.members || {}).length, fund, lv: lvOf(fund), notice: d.notice || '' };
    }).filter((x) => x.name).sort((a, b) => b.fund - a.fund).slice(0, 40);
  }
  async function create(s, name, icon) {
    name = String(name || '').trim().slice(0, 20);
    if (!online() || inSect(s) || !canCreate(s) || !name) return { err: 'cant' };
    const cost = createCost(s); if (s.stones < cost) return { err: 'stones' };
    const sid = genId();
    await req('PUT', `sects/${sid}`, { name, icon: ICONS.includes(icon) ? icon : '🏯', owner: s.uid, notice: '', created: { '.sv': 'timestamp' },
      members: { [s.uid]: { n: String(s.name).slice(0, 20), r: 'chu', t: Date.now() } }, contrib: { [s.uid]: 0 } });
    s.stones -= cost; s.tong.app = '';
    s.tong.id = sid; s.tong.role = 'chu';
    await sync(s);
    return { ok: sid };
  }
  async function apply(s, sid) {
    if (!online() || inSect(s) || !canJoin(s)) return { err: 'cant' };
    const d = await req('GET', `sects/${sid}`); if (!d) return { err: 'gone' };
    if (Object.keys(d.members || {}).length >= MAX) return { err: 'full' };
    await req('PUT', `sects/${sid}/apps/${s.uid}`, { n: String(s.name).slice(0, 20), l: s.maxLevel || s.level, t: Date.now() });
    s.tong.app = sid; return { ok: 1 };
  }
  async function cancelApply(s) { if (!s.tong.app) return; await req('DELETE', `sects/${s.tong.app}/apps/${s.uid}`).catch(() => {}); s.tong.app = ''; }
  const isMgr = (s) => inSect(s) && (s.tong.role === 'chu' || s.tong.role === 'lao');
  async function approve(s, uid, yes) {
    if (!isMgr(s)) return { err: 'cant' };
    const T = s.tong;
    if (yes) {
      const d = await req('GET', `sects/${T.id}`); const app = d && d.apps && d.apps[uid];
      if (!app) return { err: 'gone' };
      if (Object.keys(d.members || {}).length >= MAX) return { err: 'full' };
      await req('PUT', `sects/${T.id}/members/${uid}`, { n: app.n, r: 'de', t: Date.now() });
    }
    await req('DELETE', `sects/${T.id}/apps/${uid}`);
    await sync(s); return { ok: 1 };
  }
  async function kick(s, uid) {
    if (!isMgr(s) || uid === s.uid || uid === s.tong.owner) return { err: 'cant' };
    if (s.tong.role === 'lao' && (s.tong.members[uid] || {}).r === 'lao') return { err: 'cant' };
    await req('DELETE', `sects/${s.tong.id}/members/${uid}`); await sync(s); return { ok: 1 };
  }
  async function setRole(s, uid, r) {
    if (s.tong.role !== 'chu' || uid === s.uid || !['lao', 'de'].includes(r)) return { err: 'cant' };
    await req('PATCH', `sects/${s.tong.id}/members/${uid}`, { r }); await sync(s); return { ok: 1 };
  }
  async function setNotice(s, text) {
    if (s.tong.role !== 'chu') return { err: 'cant' };
    await req('PUT', `sects/${s.tong.id}/notice`, String(text || '').slice(0, 200)); await sync(s); return { ok: 1 };
  }
  // rời tông: phần đã góp ở lại tông; Tông Chủ rời → nhường cho người góp nhiều nhất, tông chỉ còn mình thì giải tán
  async function leave(s) {
    const T = s.tong; if (!inSect(s)) return { err: 'cant' };
    await pushContrib(s).catch(() => {});
    const d = await req('GET', `sects/${T.id}`);
    const others = Object.keys((d && d.members) || {}).filter((u) => u !== s.uid);
    if (T.role === 'chu') {
      if (!others.length) { await req('DELETE', `sects/${T.id}`); clearSect(s); return { ok: 'disband' }; }
      const c = d.contrib || {}; const heir = others.sort((a, b) => (c[b] || 0) - (c[a] || 0))[0];
      await req('PATCH', `sects/${T.id}`, { owner: heir }); await req('PATCH', `sects/${T.id}/members/${heir}`, { r: 'chu' });
    }
    await req('DELETE', `sects/${T.id}/members/${s.uid}`);
    clearSect(s); return { ok: 1 };
  }

  HV.Tong = { MAX, JOIN_REALM, CREATE_REALM, LV, lvOf, ICONS, STONE_OPT, MAT_PTS, TASKS, TASK_PTS, TASK_FUND, SHOP, inSect, isMgr, canJoin, canCreate, createCost, slotBonus,
    donateStones, donateMat, taskState, claimTask, buy, sync, list, create, apply, cancelApply, approve, kick, setRole, setNotice, leave, online };
})(typeof window !== 'undefined' ? window : globalThis);
