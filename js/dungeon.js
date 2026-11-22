/* ============================================================
 * HUYỀN VIỆT — BÍ CẢNH: HANG MÃNG XÀ (Thạch Sanh) (v1.3)
 * 10 tầng · mỗi tầng 3 yêu thú + 1 boss tầng · KHÔNG hồi máu giữa các trận.
 * Tầng 10: Mãng Xà Tinh hoàn chỉnh (4 phase). Mở từ Trúc Cơ, hồi lại sau 1 giờ.
 * Lần đầu phá đảo: CUNG THẦN (bảo vật, giữ qua Trùng Sinh).
 * Thua giữa chừng: dừng, thụ thương, vẫn giữ phần thưởng các tầng đã qua.
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;
  const sk = (vi, en, kind, m, cast, x) => Object.assign({ vi, en, kind, m, cast }, x || {});

  const D = {
    id: 'mangxa', icon: '🕳', vi: 'Hang Mãng Xà', en: "Python's Lair", floors: 10, realm: 6, cd: 3600,
    dVi: 'Hang động nơi Thạch Sanh diệt Mãng Xà Tinh năm xưa. Mười tầng sâu dần, máu không hồi giữa các trận.',
    dEn: 'The cave where Thạch Sanh slew the Python Demon. Ten ever-deeper floors; HP does not recover between fights.',
    mobs: [
      { icon: '🐍', vi: 'Rắn Hang', en: 'Cave Snake', el: 'moc' },
      { icon: '🦇', vi: 'Dơi Máu', en: 'Blood Bat', el: 'hoa' },
      { icon: '🐛', vi: 'Rết Độc', en: 'Venom Centipede', el: 'tho' },
      { icon: '🐍', vi: 'Mãng Xà Con', en: 'Python Spawn', el: 'moc' },
    ],
  };
  HV.DUNGEON = D;
  HV.BOSS_TIER.dungeon = { vi: 'Bí Cảnh', en: 'Dungeon', color: '#9fe3d0' };
  HV.BOSS_TIER.mob = HV.BOSS_TIER.mob || { vi: 'Yêu Thú', en: 'Monster', color: '#9aa4b2' };

  // tầng 1–9: boss tầng · tầng 10: Mãng Xà Tinh hoàn chỉnh
  function floorBoss(f) {
    if (f === D.floors) {
      return { id: 'mangxa_full', tier: 'dungeon', icon: '🐲', el: 'moc', hVi: 'Mộc / Độc', hEn: 'Wood / Poison', vi: 'Mãng Xà Tinh (hoàn chỉnh)', en: 'Python Demon (true form)',
        dVi: 'Cự xà ăn thịt người hằng năm. Thạch Sanh đã chém nó bằng búa thần — giờ đến lượt bạn.', dEn: 'The man-eating serpent. Thạch Sanh slew it with a divine axe; now it is your turn.',
        hpM: 5.5, atkM: 0.55, castEvery: 4.2,
        skills: [sk('Quấn Siết Ngàn Năm', 'Ancient Coil', 'bind', 1.6, 1.4, { dur: 1.8 }), sk('Nọc Tử Thần', 'Death Venom', 'dot', 1.2, 1.3, { v: 0.55, dur: 5 }), sk('Nuốt Chửng', 'Devour', 'hit', 3.2, 1.6), sk('Lột Xác', 'Shed Skin', 'heal', 0, 1.8, { v: 0.07 })],
        phases: [{ at: 0.75, vi: 'Khí độc tràn ngập hang', en: 'Poison fills the cave', env: { dot: 0.005 } }, { at: 0.5, vi: 'Mãng Xà hiện nguyên hình', en: 'The python reveals its true form', power: { atk: 1.5, cast: 1.35 } }, { at: 0.25, vi: 'Huyết Mãng Thôn Thiên', en: 'Blood Python Swallows the Sky', ult: sk('Thôn Thiên', 'Sky Swallow', 'ult', 4.8, 2.1, { unint: true }) }],
        reward: {}, items: { vi: 'Cung Thần', en: 'Divine Bow' } };
    }
    const m = D.mobs[f % D.mobs.length];
    return { id: 'mx_floor' + f, tier: 'dungeon', icon: m.icon, el: m.el, hVi: 'Hang Mãng Xà', hEn: "Python's Lair", vi: m.vi + ' Chúa · Tầng ' + f, en: m.en + ' Lord · Floor ' + f,
      dVi: 'Kẻ canh giữ tầng ' + f + '.', dEn: 'Guardian of floor ' + f + '.',
      hpM: 2 + 0.15 * f, atkM: 0.4 + 0.01 * f, castEvery: 5.5 - 0.1 * f,
      skills: [sk('Cắn Xé', 'Maul', 'hit', 2.2, 1.4), sk('Nọc Độc', 'Venom', 'dot', 1.0, 1.3, { v: 0.4, dur: 4 })],
      phases: f >= 5 ? [{ at: 0.5, vi: 'Cuồng nộ', en: 'Frenzy', power: { atk: 1.3, cast: 1.2 } }] : [],
      reward: {}, items: { vi: '', en: '' } };
  }
  function mobOf(f, i) {
    const m = D.mobs[(f + i) % D.mobs.length];
    return Object.assign({ tier: 'mob', id: 'mx_mob', hVi: 'Hang Mãng Xà', hEn: "Python's Lair", reward: {}, items: { vi: '', en: '' } }, m, { hpM: 0.6 + 0.04 * f, atkM: 0.14 + 0.012 * f, aspd: 1.8, skills: f >= 4 ? [sk('Phun Độc', 'Spit', 'hit', 1.8, 1.2)] : [], castEvery: 6 });
  }
  const fightsPer = 4; // 3 quái + 1 boss

  const available = (state) => C.realmOf(state.maxLevel || state.level) >= D.realm && !state.crippled && !state.trib && !state._bf;
  const cdLeft = (state) => Math.max(0, ((state.dgCd || 0) - Date.now()) / 1000);

  function makeFight(state) {
    const g = state._dg;
    const def = g.idx < 3 ? mobOf(g.floor, g.idx) : floorBoss(g.floor);
    const L = state.level;
    const F = HV.Combat.newFight(state, def, L, g.idx < 3 ? 'mob' : 'dungeon');
    F.boss = def; F.dg = true; F.limit = g.idx < 3 ? 60 : 150;
    F.P.hp = F.P.max * g.hpR; // máu mang theo
    return F;
  }
  function start(state) {
    if (!available(state) || cdLeft(state) > 0) return null;
    state._dg = { floor: 1, idx: 0, hpR: 1, gained: [], cleared: 0 };
    state.dgCd = Date.now() + D.cd * 1000;
    state._bf = makeFight(state);
    return state._bf;
  }
  // gọi khi một trận trong bí cảnh kết thúc → { next: F } | { end: summary }
  function advance(state) {
    const F = state._bf, g = state._dg;
    if (!F || !g) return null;
    Object.keys(F.uses).forEach((id) => C.addSkillXp(state, id, F.uses[id] * 0.5));
    if (!F.win) return end(state, false);
    g.hpR = Math.max(0.01, F.P.hp / F.P.max);
    g.idx++;
    if (g.idx >= fightsPer) {
      // qua tầng → thưởng
      const res = HV.Events.apply(state, { tuvi: 30 + 10 * g.floor, stones: 40 + 20 * g.floor });
      g.gained.push(...res);
      g.cleared = g.floor;
      if (g.floor >= D.floors) return end(state, true);
      g.floor++; g.idx = 0;
      C.emit(state, 'dgFloor', { floor: g.floor });
    }
    state._bf = makeFight(state);
    return { next: state._bf };
  }
  function end(state, win) {
    const g = state._dg;
    state._bf = null; state._dg = null;
    const out = { win, cleared: g.cleared, res: g.gained.slice(), first: false };
    if (win) {
      state.dgClears = (state.dgClears || 0) + 1;
      if (!state.relics.cungthan) { state.relics.cungthan = true; out.first = true; }
      out.res.push(...HV.Events.apply(state, { pill: { phacanh: 1 }, sxp: 60 }));
      (HV.KILL_HOOKS || []).forEach((f) => f(state, 'boss', { tier: 'mini', reward: {} }));
    } else {
      state.injury = Math.max(state.injury, 60);
    }
    state.dgBest = Math.max(state.dgBest || 0, g.cleared);
    return { end: out };
  }

  /* ---------- Bảo vật (giữ qua Trùng Sinh) ---------- */
  HV.RELICS = {
    cungthan: { icon: '🏹', vi: 'Cung Thần', en: 'Divine Bow', dVi: 'Cung thần Thạch Sanh: +10% công kích, +5% bạo kích. Giữ qua Trùng Sinh.', dEn: "Thạch Sanh's divine bow: +10% attack, +5% crit. Kept through Rebirth.", mods: { atk: 0.1, crit: 0.05 } },
  };
  HV.MODS.push((s) => {
    const o = {};
    Object.keys(s.relics || {}).forEach((id) => { if (s.relics[id] && HV.RELICS[id]) for (const k in HV.RELICS[id].mods) o[k] = (o[k] || 0) + HV.RELICS[id].mods[k]; });
    return o;
  });
  HV.ON_NEW.push((s) => { if (!s.relics) s.relics = {}; });
  HV.ON_REBIRTH.push((s) => { s._dg = null; });

  HV.Dungeon = { available, cdLeft, start, advance, floorBoss, fightsPer };
})(typeof window !== 'undefined' ? window : globalThis);
