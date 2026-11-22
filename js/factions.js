/* ============================================================
 * HUYỀN VIỆT — SƠN TINH ⛰ THỦY TINH 🌊: chiến tranh phe phái (v1.3)
 * - Mở từ Kim Tiên. Chọn phe (đổi phe tốn 10% Đạo Quả). Phe, Công Trạng và Truyền Thừa giữ qua Trùng Sinh.
 * - Nhiệm vụ phe hằng ngày → Công Trạng. Công Trạng mua Truyền Thừa (chỉ số vĩnh viễn của phe).
 * - Chiến dịch: đánh thần của phe địch (Mythic boss 4 phase, hồi sinh 1 giờ).
 * - Trạng thái thế giới (Firebase /world/players): tổng Công Trạng 2 phe → Núi Cao / Lũ Dâng cho cả server.
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;
  const sk = (vi, en, kind, m, cast, x) => Object.assign({ vi, en, kind, m, cast }, x || {});

  HV.FACTION_REALM = 17; // Kim Tiên
  HV.FACTIONS = {
    son: {
      icon: '⛰', color: '#c9a26b', vi: 'Sơn Tinh', en: 'Sơn Tinh', el: 'tho',
      dVi: 'Thần núi Tản Viên. Phe Sơn Tinh vững như núi: truyền thừa tăng sinh lực và phòng ngự.', dEn: 'God of Mount Tản Viên. Solid as a mountain: legacy ranks grant HP and defense.',
      rank: { hp: 0.03, def: 0.03 }, regions: ['taybac', 'truongson', 'dongbac'], rival: 'thuy', npcVi: 'Sơn Tinh truyền thừa', npcEn: "Sơn Tinh's legacy",
    },
    thuy: {
      icon: '🌊', color: '#5cb6f0', vi: 'Thủy Tinh', en: 'Thủy Tinh', el: 'thuy',
      dVi: 'Thần nước, chúa tể bão lũ. Phe Thủy Tinh cuồn cuộn như sóng: truyền thừa tăng công kích và tốc độ.', dEn: 'God of waters and floods. Relentless as the tide: legacy ranks grant attack and speed.',
      rank: { atk: 0.03, spd: 0.02 }, regions: ['cuulong', 'biendong', 'namtrung'], rival: 'son', npcVi: 'Thủy Tinh truyền thừa', npcEn: "Thủy Tinh's legacy",
    },
  };

  /* ---------- Mythic boss chiến dịch (đánh thần phe địch) ---------- */
  HV.BOSSES.push(
    { id: 'thuytinh', tier: 'mythic', faction: 'son', icon: '🌊', el: 'thuy', hVi: 'Thủy / Phong', hEn: 'Water / Wind', vi: 'Thủy Tinh · Nộ Hải Thần Uy', en: 'Thủy Tinh · Wrath of the Sea',
      aVi: 'Chiến trường Tản Viên', aEn: 'Tản Viên Battlefield', dVi: 'Thủy Tinh dâng nước đánh Sơn Tinh. Chiến dịch của phe Sơn Tinh: đẩy lùi cơn lũ.', dEn: 'Thủy Tinh raises the waters against Sơn Tinh. A Sơn Tinh campaign: push back the flood.',
      hpM: 5.5, atkM: 0.55, castEvery: 4.2,
      skills: [sk('Hô Mưa Gọi Gió', 'Summon Storm', 'dot', 1.2, 1.3, { v: 0.5, dur: 5 }), sk('Sóng Thần', 'Tsunami', 'hit', 3.0, 1.5), sk('Thủy Quái Vây Thành', 'Sea Beast Siege', 'bind', 1.4, 1.4, { dur: 1.6 }), sk('Nước Dâng', 'Rising Water', 'buff', 0, 1.4, { v: 0.5, dur: 6 })],
      phases: [{ at: 0.75, vi: 'Nước dâng ngập núi', en: 'The water floods the mountain', env: { slow: 0.3 } }, { at: 0.5, vi: 'Thủy Tinh nổi giận', en: 'Thủy Tinh rages', power: { atk: 1.5, cast: 1.35 } }, { at: 0.25, vi: 'Đại Hồng Thủy', en: 'The Great Flood', ult: sk('Hồng Thủy Diệt Thế', 'World Flood', 'ult', 5.0, 2.0, { unint: true }) }],
      reward: { perm: { def: 0.05 }, stones: 800, merit: 300 }, items: { vi: 'Công Trạng phe Sơn Tinh', en: 'Sơn Tinh merit' } },
    { id: 'sontinh', tier: 'mythic', faction: 'thuy', icon: '⛰', el: 'tho', hVi: 'Sơn / Thổ', hEn: 'Mountain / Earth', vi: 'Sơn Tinh · Trấn Sơn Thần Uy', en: 'Sơn Tinh · Might of the Mountain',
      aVi: 'Núi Tản Viên', aEn: 'Mount Tản Viên', dVi: 'Sơn Tinh dời non chặn nước. Chiến dịch của phe Thủy Tinh: phá vỡ bức tường núi.', dEn: 'Sơn Tinh moves mountains to stop the water. A Thủy Tinh campaign: break the mountain wall.',
      hpM: 6.0, atkM: 0.5, defM: 1.3, castEvery: 4.4,
      skills: [sk('Dời Non Lấp Biển', 'Move Mountains', 'hit', 3.2, 1.6), sk('Địa Chấn Tản Viên', 'Tản Viên Quake', 'bind', 1.6, 1.4, { dur: 1.8 }), sk('Sơn Giáp', 'Mountain Armor', 'reflect', 0, 1.4, { dur: 4 }), sk('Bốc Đồi', 'Raise Hills', 'heal', 0, 1.7, { v: 0.07 })],
      phases: [{ at: 0.75, vi: 'Núi mọc cao — đá rơi', en: 'Mountains rise: falling rocks', env: { dot: 0.005 } }, { at: 0.5, vi: 'Sơn Tinh hiện thân', en: 'Sơn Tinh manifests', power: { atk: 1.5, cast: 1.3 } }, { at: 0.25, vi: 'Vạn Sơn Áp Đỉnh', en: 'Ten Thousand Peaks', ult: sk('Vạn Sơn', 'Myriad Peaks', 'ult', 5.0, 2.2, { unint: true }) }],
      reward: { perm: { atk: 0.05 }, stones: 800, merit: 300 }, items: { vi: 'Công Trạng phe Thủy Tinh', en: 'Thủy Tinh merit' } }
  );
  HV.BOSSES.forEach((b) => { if (b.tier === 'mythic') HV.Combat.BOSS[b.id] = b; });
  HV.BOSS_TIER.mythic = { vi: 'Mythic · Chiến Dịch', en: 'Mythic · Campaign', color: '#ff9c5a', respawn: 3600 };

  /* ---------- nhiệm vụ hằng ngày ---------- */
  const QUESTS = {
    hunt: { vi: 'Diệt {n} yêu thú ở lãnh địa phe ({r})', en: 'Slay {n} monsters in faction lands ({r})', n: 40, merit: 100 },
    danger: { vi: 'Diệt {n} yêu thú ở Hiểm Địa trở lên', en: 'Slay {n} monsters on Perilous ground or worse', n: 25, merit: 120 },
    boss: { vi: 'Đánh bại {n} boss (khu vực, mini, chiến dịch)', en: 'Defeat {n} bosses (regional, mini or campaign)', n: 1, merit: 150 },
    donate: { vi: 'Cống hiến linh thạch (10 phút thu nhập)', en: 'Donate spirit stones (10 min of income)', n: 1, merit: 80 },
  };
  HV.FACTION_QUESTS = QUESTS;
  const today = () => new Date().toISOString().slice(0, 10);
  function rollQuests(state) {
    if (state.fq && state.fq.day === today()) return;
    state.fq = { day: today(), list: ['hunt', 'danger', 'boss', 'donate'].map((k) => ({ k, p: 0, done: false, claimed: false })), bonus: false };
  }
  function bump(state, k, n) {
    if (!state.faction) return;
    rollQuests(state);
    const q = state.fq.list.find((x) => x.k === k);
    if (!q || q.done) return;
    q.p = Math.min(QUESTS[k].n, q.p + (n || 1));
    if (q.p >= QUESTS[k].n) { q.done = true; C.emit(state, 'questDone', { k }); }
  }
  const donateCost = (state) => Math.ceil(C.stoneRate(state) * 600);
  function donate(state) {
    rollQuests(state);
    const q = state.fq.list.find((x) => x.k === 'donate');
    if (!q || q.done) return false;
    const c = donateCost(state);
    if (state.stones < c) return false;
    state.stones -= c; q.p = 1; q.done = true;
    return true;
  }
  function claim(state, i) {
    const q = state.fq && state.fq.list[i];
    if (!q || !q.done || q.claimed) return 0;
    q.claimed = true;
    let m = QUESTS[q.k].merit;
    if (state.fq.list.every((x) => x.claimed) && !state.fq.bonus) { state.fq.bonus = true; m += 150; }
    addMerit(state, m);
    HV.Events.apply(state, { stones: 120 });
    return m;
  }
  function addMerit(state, m) {
    state.merit = (state.merit || 0) + m;
    state.meritTotal = (state.meritTotal || 0) + m;
    state._worldDirty = true;
  }

  /* ---------- truyền thừa ---------- */
  const rankCost = (r) => Math.floor(150 * Math.pow(r + 1, 1.5));
  function buyRank(state) {
    if (!state.faction) return false;
    const r = state.fRank[state.faction] || 0, c = rankCost(r);
    if ((state.merit || 0) < c) return false;
    state.merit -= c;
    state.fRank[state.faction] = r + 1;
    return true;
  }

  /* ---------- chọn / đổi phe ---------- */
  const canJoin = (state) => C.realmOf(state.maxLevel || state.level) >= HV.FACTION_REALM;
  const switchCost = (state) => Math.floor((state.dq || 0) * 0.1);
  function join(state, f) {
    if (!HV.FACTIONS[f] || !canJoin(state) || state.faction === f) return false;
    if (state.faction) state.dq = Math.max(0, (state.dq || 0) - switchCost(state));
    state.faction = f;
    rollQuests(state);
    state._worldDirty = true;
    return true;
  }

  /* ---------- trạng thái thế giới ---------- */
  HV.World = { son: 0, thuy: 0, n: 0, ts: 0, online: false };
  function balance() { const W = HV.World, t = W.son + W.thuy; return t > 0 ? (W.son - W.thuy) / t : 0; }
  // > 0.1: Sơn thịnh (Núi Cao) · < -0.1: Thủy thịnh (Lũ Dâng)
  function worldState() { const b = balance(); return b > 0.1 ? 'son' : b < -0.1 ? 'thuy' : null; }
  async function refreshWorld(force) {
    if (!HV.Cloud || !HV.Cloud.enabled()) return;
    if (!force && Date.now() - HV.World.ts < 5 * 60 * 1000) return;
    try {
      const d = await HV.Cloud.worldGet();
      let son = 0, thuy = 0, n = 0;
      Object.values(d || {}).forEach((p) => { if (p && p.f === 'son') son += +p.m || 0; else if (p && p.f === 'thuy') thuy += +p.m || 0; n++; });
      Object.assign(HV.World, { son, thuy, n, ts: Date.now(), online: true });
    } catch (e) { /* giữ số cũ */ }
  }
  async function pushWorld(state) {
    if (!state._worldDirty || !state.faction || !HV.Cloud || !HV.Cloud.enabled()) return;
    state._worldDirty = false;
    try { await HV.Cloud.worldPut(state); } catch (e) { state._worldDirty = true; }
  }

  /* ---------- hook ---------- */
  HV.MODS.push((s) => {
    const o = {};
    if (s.faction) {
      const F = HV.FACTIONS[s.faction], r = (s.fRank && s.fRank[s.faction]) || 0;
      for (const k in F.rank) o[k] = F.rank[k] * r;
      if (worldState() === s.faction) o.cult = (o.cult || 0) + 0.05; // phe đang thắng thế
    }
    return o;
  });
  HV.ON_NEW.push((s) => {
    if (s.faction === undefined) s.faction = null;
    if (s.merit === undefined) s.merit = 0;
    if (!s.fRank) s.fRank = { son: 0, thuy: 0 };
  });
  // kích hoạt từ combat
  HV.KILL_HOOKS = HV.KILL_HOOKS || [];
  HV.KILL_HOOKS.push((state, kind, info) => {
    if (!state.faction) return;
    if (kind === 'mob') {
      if (HV.FACTIONS[state.faction].regions.includes(state.loc)) bump(state, 'hunt');
      if ((state.danger || 0) >= 1) bump(state, 'danger');
    } else if (kind === 'boss' && ['regional', 'mini', 'mythic'].includes(info.tier)) {
      bump(state, 'boss');
      if (info.reward && info.reward.merit) addMerit(state, info.reward.merit);
    }
  });
  // thế giới tác động lên quái: phe thắng thế → lãnh địa phe đó quái mạnh ×1.2, thưởng ×1.3
  HV.worldMobMod = function (state) {
    const w = worldState();
    if (!w) return { pow: 1, rew: 1 };
    return HV.FACTIONS[w].regions.includes(state.loc) ? { pow: 1.2, rew: 1.3 } : { pow: 1, rew: 1 };
  };

  HV.Faction = { canJoin, join, switchCost, rollQuests, bump, claim, donate, donateCost, buyRank, rankCost, addMerit, balance, worldState, refreshWorld, pushWorld, QUESTS };
})(typeof window !== 'undefined' ? window : globalThis);
