/* ============================================================
 * HUYỀN VIỆT — HẬU KỲ (v1.4): Ác Tính · Vô Cực khó hơn · Thông Thiên Tháp
 * Chỉ ảnh hưởng người chơi đã vào Vô Cực → không làm chậm tiến trình người chơi khác.
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;

  /* ---------- Ác Tính (affix). Cơ chế nằm trong combat.js → applyAffixes ---------- */
  HV.AFFIXES = {
    cuongbao: { icon: '🔥', vi: 'Cuồng Bạo', en: 'Frenzied', dVi: '+40% công kích, đánh nhanh hơn', dEn: '+40% attack, faster attacks' },
    hutmau: { icon: '🩸', vi: 'Hút Huyết', en: 'Vampiric', dVi: 'Hồi 15% sát thương gây ra', dEn: 'Heals 15% of damage dealt' },
    phandon: { icon: '🪞', vi: 'Phản Đòn', en: 'Thorns', dVi: 'Phản lại 20% sát thương nhận vào', dEn: 'Reflects 20% of damage taken' },
    kientri: { icon: '🛡', vi: 'Kiên Trì', en: 'Fortified', dVi: '+50% sinh lực', dEn: '+50% HP' },
    thantoc: { icon: '⚡', vi: 'Thần Tốc', en: 'Swift', dVi: 'Niệm chiêu nhanh hơn 30%', dEn: 'Casts 30% faster' },
    aoanh: { icon: '👥', vi: 'Ảo Ảnh', en: 'Illusory', dVi: 'Né 20% đòn đánh', dEn: 'Evades 20% of hits' },
    trieuhoi: { icon: '👹', vi: 'Triệu Hồi', en: 'Summoner', dVi: 'Mỗi 15 giây gọi thêm tay sai (+8% sức mạnh)', dEn: 'Every 15s calls minions (+8% power)' },
    nguyenkhien: { icon: '☯', vi: 'Ngũ Hành Khiên', en: 'Elemental Ward', dVi: '-40% sát thương trừ khi dùng hành khắc chế', dEn: '-40% damage unless your element counters it' },
    hondon: { icon: '🌀', vi: 'Hỗn Độn', en: 'Chaotic', dVi: 'Môi trường độc, mất bạo kích', dEn: 'Toxic environment, no crits' },
    batkhuat: { icon: '💀', vi: 'Bất Khuất', en: 'Undying', dVi: 'Hồi sinh 1 lần với 30% sinh lực', dEn: 'Revives once at 30% HP' },
  };
  HV.AFFIX_IDS = Object.keys(HV.AFFIXES);
  // bộ sinh ngẫu nhiên cố định theo hạt giống (mỗi tầng/boss luôn ra cùng ác tính)
  function seeded(seed) { let x = seed * 9301 + 49297; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; }
  function pickAffixes(seed, n) {
    const r = seeded(seed), pool = HV.AFFIX_IDS.slice(), out = [];
    while (out.length < n && pool.length) out.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
    return out;
  }
  HV.pickAffixes = pickAffixes;

  /* ---------- Vô Cực khó hơn: boss canh giữ có 1–4 ác tính + mạnh hơn theo tầng ---------- */
  HV.BOSSES.forEach((b) => {
    if (!/^vocuc\d+$/.test(b.id)) return;
    const n = +b.id.slice(5);
    b.affixes = pickAffixes(1000 + n, Math.min(4, 1 + Math.floor((n + 1) / 4)) + (b.lord ? 1 : 0));
    b.hpM *= (1 + 0.03 * n) * (b.lord ? 1.25 : 1);
    b.atkM *= (1 + 0.015 * n) * (b.lord ? 1.08 : 1);
    if (b.lord) b.reward = { perm: { hp: 0.1, atk: 0.1, def: 0.1 }, stones: 5000, sxp: 400 };
  });

  /* ---------- v1.5 · Hồng Hoang: boss chặn đường mỗi cảnh giới (4–5 Ác Tính) ---------- */
  const sk5 = (vi, en, kind, m, cast, x) => Object.assign({ vi, en, kind, m, cast }, x || {});
  const HH = [
    ['🪓', 'Khai Thiên Cự Thần', 'Sky-Cleaving Titan', 'kim'], ['🌋', 'Tịch Địa Hỏa Mẫu', 'Earth-Parting Fire Mother', 'hoa'], ['🗿', 'Trụ Thiên Cổ Thần', 'Ancient Sky-Pillar God', 'tho'],
    ['🐋', 'Định Hải Cự Kình', 'Sea-Calming Leviathan', 'thuy'], ['☀', 'Kim Ô Thập Nhật', 'Ten Golden Sun-Crows', 'hoa'], ['🌌', 'Tinh Hà Thôn Phệ Thú', 'Star-Devouring Beast', 'thuy'],
    ['🌀', 'Vạn Giới Lữ Khách', 'Wanderer of Myriad Worlds', 'moc'], ['📜', 'Thánh Nhân Ảnh Thân', 'Shadow of the Sage', 'kim'], ['💀', 'Bất Hủ Cốt Vương', 'Undying Bone King', 'tho'],
    ['🌑', 'Hỗn Độn Thần Ma', 'Chaos God-Demon', null], ['🌠', 'Siêu Thoát Tâm Ma', 'Heart Demon of Transcendence', 'hoa'], ['☯', 'Huyền Việt Thủy Tổ Chi Ảnh', 'Shadow of the First Ancestor', null],
  ];
  HV.REALMS.forEach((r, i) => {
    if (!r.primeval) return;
    const k = r.primeval, v = HH[k - 1];
    const b = { id: 'hh' + k, tier: 'gate', gate: i, icon: v[0], el: v[3], hVi: 'Hồng Hoang', hEn: 'Primeval', lord: k % 4 === 0,
      vi: v[1], en: v[2], aVi: r.vi, aEn: r.en, dVi: 'Kẻ canh giữ cảnh giới ' + r.vi + ' của Hồng Hoang.', dEn: 'Guardian of the ' + r.en + ' realm of the Primeval.',
      hpM: (24 + 1.6 * k) * (k % 4 === 0 ? 1.25 : 1), atkM: 1.3 + 0.035 * k, castEvery: 3.4, affixes: pickAffixes(5000 + k, Math.min(5, 4 + Math.floor(k / 6))),
      skills: [sk5('Khai Thiên Trảm', 'Sky-Cleave', 'hit', 3.4, 1.3), sk5('Hồng Hoang Ấn', 'Primeval Seal', 'seal', 1.6, 1.4, { dur: 5 }), sk5('Định Thân', 'Bind', 'bind', 1.6, 1.3, { dur: 1.8 }), sk5('Hỗn Mang Khí', 'Chaos Qi', 'dot', 1.4, 1.3, { v: 0.6, dur: 5 }), sk5('Tự Lành', 'Mend', 'heal', 0, 1.8, { v: 0.05 })],
      phases: [{ at: 0.75, vi: 'Trời đất rung chuyển', en: 'Heaven and earth shake', env: { dot: 0.006, fog: 1 } }, { at: 0.5, vi: 'Hồng hoang chi lực', en: 'Power of the Primeval', power: { atk: 1.7, cast: 1.5 } },
        { at: 0.25, vi: 'Diệt Thế', en: 'World End', ult: sk5('Diệt Thế', 'World End', 'ult', 6.0, 1.9, { unint: true }) }],
      reward: { perm: { hp: 0.12, atk: 0.12, def: 0.12 }, stones: 8000, sxp: 600 }, items: { vi: 'Hồng Hoang Tinh Phách', en: 'Primeval Soul Crystal' } };
    HV.BOSSES.push(b); HV.Combat.BOSS[b.id] = b;
  });

  /* ---------- v1.8 · Thái Cổ Thần Vực: boss chặn đường (5 Ác Tính) ---------- */
  const TC = [
    ['🦖', 'Thái Cổ Hung Thú', 'Primordial Beast', 'tho'], ['👁', 'Thần Vực Chi Nhãn', 'Eye of the Domain', null], ['⚖', 'Đạo Quân Phán Quyết', 'Dao Lord\'s Verdict', 'kim'],
    ['👑', 'Thiên Đế Ảnh Tử', 'Shadow of the Heaven Emperor', 'hoa'], ['📿', 'Thánh Tổ Tàn Niệm', 'Lingering Will of the Sage Ancestor', 'moc'], ['♾', 'Vô Lượng Kiếp Thú', 'Immeasurable Calamity Beast', 'thuy'],
    ['🕯', 'Tịch Diệt Ma Tôn', 'Lord of Extinction', 'hoa'], ['🔥', 'Niết Bàn Hỏa Phượng', 'Nirvana Fire Phoenix', 'hoa'], ['⏳', 'Vĩnh Kiếp Thời Long', 'Eternal Time Dragon', 'tho'],
    ['🌌', 'Vạn Giới Chi Chủ Chi Ảnh', 'Shadow of the Lord of Myriad Worlds', null],
  ];
  const sk8 = (vi, en, kind, m, cast, x) => Object.assign({ vi, en, kind, m, cast }, x || {});
  HV.REALMS.forEach((r, i) => {
    if (!r.taico) return;
    const k = r.taico, v = TC[k - 1];
    const b = { id: 'tc' + k, tier: 'gate', gate: i, icon: v[0], el: v[3], hVi: 'Thái Cổ', hEn: 'Primordial', lord: k % 5 === 0,
      vi: v[1], en: v[2], aVi: r.vi, aEn: r.en, dVi: 'Kẻ canh giữ ' + r.vi + ' của Thái Cổ Thần Vực.', dEn: 'Guardian of the ' + r.en + ' realm of the Primordial Domain.',
      hpM: (60 + 5 * k) * (k % 5 === 0 ? 1.3 : 1), atkM: 1.8 + 0.05 * k, castEvery: 3.1, affixes: pickAffixes(7000 + k, 5),
      skills: [sk8('Thái Cổ Trảm', 'Primordial Cleave', 'hit', 3.6, 1.3), sk8('Thần Vực Phong Tỏa', 'Domain Lock', 'seal', 1.8, 1.4, { dur: 5 }), sk8('Định Thân', 'Bind', 'bind', 1.8, 1.3, { dur: 2 }), sk8('Kiếp Hỏa', 'Calamity Fire', 'dot', 1.6, 1.3, { v: 0.7, dur: 5 }), sk8('Tự Lành', 'Mend', 'heal', 0, 1.8, { v: 0.05 })],
      phases: [{ at: 0.75, vi: 'Thần vực sụp đổ', en: 'The domain collapses', env: { dot: 0.007, fog: 1 } }, { at: 0.5, vi: 'Thái cổ chi lực', en: 'Primordial power', power: { atk: 1.8, cast: 1.55 } },
        { at: 0.25, vi: 'Vạn Giới Diệt', en: 'End of All Worlds', ult: sk8('Vạn Giới Diệt', 'End of Worlds', 'ult', 6.6, 1.9, { unint: true }) }],
      reward: { perm: { hp: 0.15, atk: 0.15, def: 0.15 }, stones: 15000, sxp: 900 }, items: { vi: 'Thái Cổ Thần Cốt', en: 'Primordial God Bone' } };
    HV.BOSSES.push(b); HV.Combat.BOSS[b.id] = b;
  });

  /* ---------- Thông Thiên Tháp: tháp vô tận ----------
   * Mở khi vào Vô Cực. Mỗi tầng 1 trận boss có ác tính, mạnh dần.
   * Lần đầu qua tầng: linh thạch + Đạo Quả (+0,4% ĐQ hiện có). Mỗi 5 tầng cao nhất: +2% sinh lực/công/thủ vĩnh viễn (giữ qua Trùng Sinh).
   * Thua: thụ thương 60 giây. */
  const T = {
    realm: 25,
    NAMES: [
      ['🗿', 'Thạch Linh Hộ Tháp', 'Tower Stone Guardian', 'tho'], ['🔥', 'Hỏa Ma Tầng Tháp', 'Tower Fire Demon', 'hoa'], ['🌊', 'Thủy Yêu Tầng Tháp', 'Tower Water Fiend', 'thuy'],
      ['⚔', 'Kim Giáp Thiên Binh', 'Golden Heaven Soldier', 'kim'], ['🌳', 'Mộc Tinh Cổ Thụ', 'Ancient Tree Spirit', 'moc'], ['👁', 'Hư Không Chi Nhãn', 'Eye of the Void', null],
      ['🐉', 'Long Hồn Tháp Chủ', 'Dragon Soul Warden', 'thuy'], ['😈', 'Ma Tướng Thông Thiên', 'Heaven-Piercing Demon General', 'hoa'],
    ],
  };
  const sk = (vi, en, kind, m, cast, x) => Object.assign({ vi, en, kind, m, cast }, x || {});
  function floorDef(f) {
    const N = T.NAMES[(f - 1) % T.NAMES.length];
    const boss = f % 10 === 0;
    const nAff = Math.min(5, 1 + Math.floor(f / 10));
    return {
      id: 'tower' + f, tier: 'tower', icon: N[0], el: N[3], hVi: 'Thông Thiên Tháp', hEn: 'Heaven Tower',
      vi: (boss ? '★ ' : '') + N[1] + ' · Tầng ' + f, en: (boss ? '★ ' : '') + N[2] + ' · Floor ' + f,
      dVi: boss ? 'Tầng chủ — cứ 10 tầng một vị.' : 'Kẻ trấn giữ tầng ' + f + '.', dEn: boss ? 'A floor lord, one every 10 floors.' : 'Guardian of floor ' + f + '.',
      hpM: 3.2 * Math.pow(1.065, f - 1) * (boss ? 1.5 : 1), atkM: 0.42 * Math.pow(1.04, f - 1) * (boss ? 1.15 : 1), castEvery: Math.max(3.2, 5 - f * 0.03),
      affixes: pickAffixes(f * 7 + 3, nAff),
      skills: [sk('Trấn Tháp Kích', 'Tower Strike', 'hit', 2.8, 1.4), sk('Phong Tháp Ấn', 'Tower Seal', 'seal', 1.4, 1.4, { dur: 4 }), sk('Tháp Khí', 'Tower Qi', 'dot', 1.2, 1.3, { v: 0.5, dur: 4 }), sk('Định Thân', 'Bind', 'bind', 1.4, 1.3, { dur: 1.5 })],
      phases: boss ? [{ at: 0.75, vi: 'Tháp rung chuyển', en: 'The tower shakes', env: { dot: 0.004 } }, { at: 0.5, vi: 'Tầng chủ nổi giận', en: 'The lord rages', power: { atk: 1.5, cast: 1.35 } }, { at: 0.25, vi: 'Thông Thiên Nhất Kích', en: 'Heaven-Piercing Blow', ult: sk('Thông Thiên', 'Pierce Heaven', 'ult', 5.0, 2.0, { unint: true }) }]
        : [{ at: 0.5, vi: 'Cuồng nộ', en: 'Frenzy', power: { atk: 1.35, cast: 1.25 } }],
      reward: {}, items: { vi: '', en: '' },
    };
  }
  const open = (s) => C.realmOf(s.maxLevel || s.level) >= T.realm;
  const next = (s) => (s.towerBest || 0) + 1;
  function start(state, f) {
    f = f || next(state);
    if (!open(state) || state._bf || state.trib || state.crippled || f > next(state)) return null;
    const def = floorDef(f);
    const F = HV.Combat.newFight(state, def, Math.max(state.level, HV.REALM_START[T.realm] + 1), 'tower');
    F.boss = def; F.tower = f;
    state._bf = F;
    return F;
  }
  function finish(state) {
    const F = state._bf;
    if (!F || !F.tower || !F.done) return null;
    state._bf = null;
    Object.keys(F.uses).forEach((id) => C.addSkillXp(state, id, F.uses[id]));
    const f = F.tower, out = { win: F.win, floor: f, res: [], first: false };
    if (F.win) {
      if (f > (state.towerBest || 0)) {
        out.first = true;
        state.towerBest = f;
        const gain = Math.floor((state.dq || 0) * 0.004) + 10 * f;
        state.dq = (state.dq || 0) + gain;
        out.dq = gain;
        out.res = HV.Events.apply(state, { stones: 200 + 30 * f, sxp: 20 + f });
      } else out.res = HV.Events.apply(state, { stones: 60 + 10 * f });
      (HV.KILL_HOOKS || []).forEach((h) => h(state, 'boss', { tier: 'mini', reward: {} }));
      (HV.KILL_HOOKS || []).forEach((h) => h(state, 'tower', { floor: f, first: out.first }));
    } else {
      state.injury = Math.max(state.injury, 60);
    }
    return out;
  }
  // Tháp Ấn: mỗi 5 tầng cao nhất → +2% sinh lực/công/thủ (vĩnh viễn)
  const sealBonus = (s) => 0.02 * Math.floor((s.towerBest || 0) / 5);
  HV.MODS.push((s) => { const b = sealBonus(s); return b ? { hp: b, atk: b, def: b } : {}; });
  HV.ON_NEW.push((s) => { if (s.towerBest === undefined) s.towerBest = 0; });
  HV.BOSS_TIER.tower = { vi: 'Thông Thiên Tháp', en: 'Heaven Tower', color: '#ffd76a' };

  HV.Tower = { open, next, start, finish, floorDef, sealBonus, realm: T.realm };
})(typeof window !== 'undefined' ? window : globalThis);
