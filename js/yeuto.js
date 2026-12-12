/* ============================================================
 * HUYỀN VIỆT — CẤM KỴ: TAM ĐẠI YÊU TỔ (v1.8)
 * Ba yêu tinh mà Lạc Long Quân từng trấn áp — Ngư Tinh, Hồ Tinh, Mộc Tinh — nay là Yêu Tổ thức tỉnh.
 * Boss dành cho người chơi đỉnh cao: mở từ Hồng Hoang, sức mạnh ≈ tháp tầng 130 / 150 / 170 (máu ×1.5)
 * + 5 Ác Tính + 4 phase. Hồi sinh 8 giờ.
 * Diệt được: Đạo Quả, vật liệu, Kỳ Bảo (40%), Trứng Yêu Tổ (25%, tối thiểu Dị Chủng).
 * Diệt cả ba → mở Lạc Long Chân Thân (≈ tầng 200).
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;
  const sk = (vi, en, kind, m, cast, x) => Object.assign({ vi, en, kind, m, cast }, x || {});
  const REALM = HV.HH_START; // Hồng Hoang · Khai Thiên

  HV.BOSS_TIER.forbidden = { vi: 'Cấm Kỵ', en: 'Forbidden', color: '#ff3df0', respawn: 8 * 3600 };

  const ph = (ult) => [
    { at: 0.8, vi: 'Yêu khí ngập trời', en: 'Demon qi fills the sky', env: { dot: 0.008, fog: 1 } },
    { at: 0.55, vi: 'Yêu Tổ hiện chân thân', en: 'The Ancestor reveals its true form', power: { atk: 1.8, cast: 1.5 } },
    { at: 0.3, vi: 'Thượng cổ yêu thuật', en: 'Ancient demon arts', power: { atk: 1.25, cast: 1.2 }, env: { slow: 0.3 } },
    { at: 0.12, vi: 'Tuyệt Mệnh', en: 'Last Stand', ult },
  ];
  const DEF = [
    { id: 'ngutinh', k: 130, icon: '🐟', el: 'thuy', vi: 'Ngư Tinh · Yêu Tổ Biển Đông', en: 'Fish Demon, Ancestor of the East Sea',
      dVi: 'Con cá khổng lồ hóa tinh ở Biển Đông, nuốt thuyền bè. Lạc Long Quân từng nung đá đỏ ném vào miệng nó.', dEn: 'The giant fish demon of the East Sea that swallowed ships, once killed by Lạc Long Quân with red-hot stones.',
      skills: [sk('Nuốt Thuyền', 'Swallow Ships', 'hit', 3.8, 1.3), sk('Sóng Thần', 'Tsunami', 'bind', 2.0, 1.4, { dur: 2 }), sk('Vảy Cứng', 'Hard Scales', 'buff', 0, 1.4, { v: 0.6, dur: 6 }), sk('Nước Xoáy', 'Whirlpool', 'dot', 1.6, 1.3, { v: 0.7, dur: 5 })],
      ult: sk('Biển Đông Cuồng Nộ', 'Wrath of the East Sea', 'ult', 7.0, 1.9, { unint: true }), sp: { ch: 0.25, min: 4 } },
    { id: 'hotinh', k: 150, icon: '🦊', el: 'hoa', vi: 'Hồ Tinh · Cửu Vĩ Yêu Tổ', en: 'Fox Demon, Nine-Tailed Ancestor',
      dVi: 'Hồ ly chín đuôi nghìn năm ở vùng Tây Hồ. Hang của nó sụp xuống thành hồ sau khi bị Lạc Long Quân diệt.', dEn: 'The thousand-year nine-tailed fox of West Lake; its den collapsed into the lake when Lạc Long Quân slew it.',
      skills: [sk('Mê Hồn', 'Bewitch', 'seal', 2.0, 1.3, { dur: 6 }), sk('Cửu Vĩ Hỏa', 'Nine-Tail Fire', 'dot', 1.8, 1.3, { v: 0.75, dur: 5 }), sk('Hồ Trảo', 'Fox Claw', 'hit', 4.0, 1.3), sk('Phân Thân', 'Split', 'buff', 0, 1.3, { v: 0.6, dur: 6 })],
      ult: sk('Cửu Vĩ Thiên Hỏa', 'Nine-Tailed Heaven Fire', 'ult', 7.4, 1.9, { unint: true }), sp: { ch: 0.25, min: 4 } },
    { id: 'moctinh', k: 170, icon: '🌳', el: 'moc', defM: 1.5, vi: 'Mộc Tinh · Thụ Yêu Thủy Tổ', en: 'Tree Demon, First Ancestor of Tree Spirits',
      dVi: 'Cây chiên đàn vạn năm thành tinh ở vùng núi phía Tây, hút máu người qua rễ. Lạc Long Quân đã giao chiến ba ngày ba đêm.', dEn: 'A ten-thousand-year sandalwood turned demon that drank blood through its roots. Lạc Long Quân fought it three days and nights.',
      skills: [sk('Rễ Hút Máu', 'Blood Roots', 'dot', 1.8, 1.4, { v: 0.8, dur: 6 }), sk('Cành Trói', 'Binding Branches', 'bind', 2.2, 1.4, { dur: 2.2 }), sk('Vạn Niên Tái Sinh', 'Myriad-Year Renewal', 'heal', 0, 1.8, { v: 0.06 }), sk('Đại Thụ Đè', 'Falling Giant', 'hit', 4.2, 1.6)],
      ult: sk('Thiên Niên Mộc Ngục', 'Thousand-Year Wood Prison', 'ult', 7.8, 2.0, { unint: true }), sp: { ch: 0.25, min: 4 } },
    // v2.2.6: id cũ 'laclong' trùng với boss cuối Lạc Long Quân → người chơi mới không đánh được boss cuối. Đổi id, giữ id loài Ma Thú cũ.
    { id: 'laclongto', spId: 'yt_laclong', k: 200, icon: '🐉', el: null, need: ['ngutinh', 'hotinh', 'moctinh'], vi: 'Lạc Long Chân Thân', en: 'True Form of Lạc Long',
      dVi: 'Khi cả ba Yêu Tổ bị diệt, long hồn của Lạc Long Quân hiện ra thử thách người kế thừa. Chưa từng có ai thắng.', dEn: 'When all three Ancestors fall, the dragon soul of Lạc Long Quân appears to test his heir. No one has ever won.',
      skills: [sk('Long Ngâm', 'Dragon Roar', 'seal', 2.0, 1.3, { dur: 6 }), sk('Long Trảo', 'Dragon Claw', 'hit', 4.4, 1.3), sk('Biển Động', 'Sea Quake', 'bind', 2.2, 1.4, { dur: 2 }), sk('Long Khí', 'Dragon Qi', 'dot', 1.8, 1.3, { v: 0.8, dur: 5 }), sk('Long Hồn Bất Diệt', 'Undying Soul', 'heal', 0, 1.8, { v: 0.05 })],
      ult: sk('Bách Việt Long Thần', 'Dragon God of the Hundred Việt', 'ult', 8.4, 1.9, { unint: true }), sp: { ch: 0.35, min: 5 } },
  ];

  const towerEq = (s, k) => k; // sức mạnh ≈ tầng tháp cố định (tháp vốn đã theo cấp người chơi)
  DEF.forEach((d, i) => {
    const b = { id: d.id, tier: 'forbidden', realm: REALM, icon: d.icon, el: d.el, defM: d.defM, hVi: 'Cấm Kỵ', hEn: 'Forbidden', vi: d.vi, en: d.en, dVi: d.dVi, dEn: d.dEn,
      affixes: HV.pickAffixes(9100 + i * 13, 5), castEvery: 3.0, skills: d.skills, phases: ph(d.ult), k: d.k, need: d.need, hpM: 1, atkM: 1,
      reward: { stones: 30000, sxp: 1500, perm: { hp: 0.2, atk: 0.2, def: 0.2 } }, items: { vi: 'Yêu Tổ Tinh Phách', en: 'Ancestor Soul Crystal' },
      mtEgg: { ch: d.sp.ch, min: d.sp.min, sp: d.spId || 'yt_' + d.id, reg: 'honmang' } };
    HV.BOSSES.push(b); HV.Combat.BOSS[b.id] = b;
    if (HV.MT_SPECIES) HV.MT_SPECIES[d.spId || 'yt_' + d.id] = { id: d.spId || 'yt_' + d.id, region: 'honmang', boss: d.id, icon: d.icon, vi: d.vi.split(' · ')[0], en: d.en.split(',')[0], el: d.el, base: 3.0 + i * 0.3, w: 0 };
  });
  const LIST = DEF.map((d) => HV.Combat.BOSS[d.id]);
  // v2.2.6: trả lại boss cuối 'laclong' cho Combat (bị Yêu Tổ ghi đè từ v2.0) + chuyển hồi chiêu / lần hạ đầu đời này sang id mới
  { const fin = HV.BOSSES.find((b) => b.id === 'laclong' && b.tier === 'final'); if (fin) HV.Combat.BOSS.laclong = fin; }
  HV.ON_LOAD.push((s) => {
    if (s.ytMig) return; s.ytMig = 1;
    if (s.bossCd && s.bossCd.laclong) s.bossCd.laclongto = s.bossCd.laclong;
    if (s.firstKill && s.firstKill.laclong && C.realmOf(s.maxLevel || s.level) >= REALM) s.firstKill.laclongto = true;
  });
  // chỉ số cập nhật theo kỷ lục tháp mỗi lần khiêu chiến
  HV.BOSS_PREP = HV.BOSS_PREP || [];
  HV.BOSS_PREP.push((b, s) => {
    if (b.tier !== 'forbidden') return;
    const T = HV.Tower.floorDef(towerEq(s, b.k));
    b.hpM = T.hpM * 1.5; b.atkM = T.atkM * 1.1; b.eqFloor = towerEq(s, b.k);
  });
  // Lạc Long Chân Thân cần diệt đủ 3 Yêu Tổ (tính trọn đời)
  const unlocked = (s, b) => !b.need || b.need.every((id) => (s.bossKills || {})[id] > 0);
  const avail0 = HV.Combat.bossAvailable;
  HV.Combat.bossAvailable = (s, b) => (b.tier === 'forbidden' && !unlocked(s, b) ? false : avail0(s, b));
  const open = (s) => C.realmOf(s.maxLevel || s.level) >= REALM;

  // phần thưởng thêm: vật liệu + Kỳ Bảo
  HV.KILL_HOOKS.push((s, kind, info) => {
    if (kind !== 'boss' || !info || info.tier !== 'forbidden') return;
    HV.Equip.addMat(s, 'dh', 20); HV.Equip.addMat(s, 'hd', 4); HV.Equip.addMat(s, 'th', 30);
    if (HV.KyBao) HV.KyBao.roll(s, info.id === 'laclongto' ? 1 : 0.4, 2, 'lord');
    const gain = Math.floor((s.dq || 0) * 0.01);
    s.dq = (s.dq || 0) + gain;
  });

  HV.YeuTo = { LIST, open, unlocked, towerEq, REALM };
})(typeof window !== 'undefined' ? window : globalThis);
