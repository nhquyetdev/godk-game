/* ============================================================
 * HUYỀN VIỆT — THÀNH TỰU & DANH HIỆU (v2.3)
 * Mỗi thành tựu có 5 bậc. Mỗi bậc đạt được = 1 điểm Thành Tựu (TT) → cộng vĩnh viễn (KHÔNG mất khi Trùng Sinh):
 *   tu luyện +0.4%/điểm, sinh lực/công/thủ +0.2%/điểm (giảm dần, tối đa ~+40% / +20%).
 * Đạt bậc 5 → mở Danh Hiệu; chọn 1 danh hiệu để đeo (hiện trên thanh tiêu đề và Bảng Xếp Hạng, trường `tt`).
 * Giá trị đọc thẳng từ save (tính lùi cho người chơi cũ), riêng thời gian online dùng st.playSec (đã đếm từ v1.x),
 * số ngày chơi bắt đầu đếm từ v2.3.
 * Thêm thành tựu: thêm vào cuối LIST (id không đổi). Nạp SAU qol.js, TRƯỚC ui-*.js.
 * ============================================================ */
(function (G) {
  const HV = G.HV, C = HV.Core;
  const sum = (o) => Object.values(o || {}).reduce((a, b) => a + (+b || 0), 0);
  const cnt = (o) => Object.values(o || {}).filter(Boolean).length;
  const H = 3600;
  const A = (id, icon, vi, en, tiers, val, tVi, tEn, fmt) => ({ id, icon, vi, en, tiers, val, tVi, tEn, fmt });
  const LIST = [
    A('online', '⏳', 'Bế quan khổ tu', 'Secluded Training', [1 * H, 10 * H, 50 * H, 200 * H, 1000 * H], (s) => s.st.playSec || 0, 'Lão Tổ Bế Quan', 'Secluded Patriarch', 'time'),
    A('days', '📅', 'Ngày ngày tu luyện', 'Daily Devotion', [3, 7, 30, 100, 365], (s) => (s.ach && s.ach.days) || 0, 'Đạo Tâm Bất Biến', 'Unwavering Heart'),
    A('level', '📈', 'Cảnh giới cao vời', 'Soaring Realm', [100, 500, 1000, 2000, 3378], (s) => s.maxLevel || s.level, 'Thái Cổ Hành Giả', 'Ancient Wayfarer'),
    A('rebirth', '♻', 'Luân hồi chuyển thế', 'Wheel of Rebirth', [1, 5, 15, 30, 50], (s) => s.rebirths || 0, 'Vạn Kiếp Bất Diệt', 'Undying Through Ages'),
    A('trib', '⚡', 'Vượt Thiên Kiếp', 'Tribulation Survivor', [5, 20, 60, 150, 400], (s) => s.st.tribWin || 0, 'Lôi Kiếp Bất Xâm', 'Lightning-Proof'),
    A('gate', '🚪', 'Phá quan trảm tướng', 'Gatebreaker', [5, 15, 30, 60, 100], (s) => cnt(s.gateEver), 'Phá Thiên Môn', 'Breaker of Heaven\'s Gate'),
    A('boss', '👹', 'Trảm yêu trừ ma', 'Demon Slayer', [10, 100, 500, 2000, 10000], (s) => sum(s.bossKills), 'Trảm Ma Chân Quân', 'True Lord Demon-Slayer'),
    A('hunt', '🗡', 'Săn yêu khắp chốn', 'Monster Hunter', [1e3, 1e4, 1e5, 1e6, 1e7], (s) => s.hk || 0, 'Bách Thú Kinh Hồn', 'Terror of Beasts'),
    A('tower', '🗼', 'Leo Thông Thiên Tháp', 'Tower Climber', [10, 50, 100, 150, 200], (s) => s.towerBest || 0, 'Đăng Đỉnh Thông Thiên', 'Summit of Heaven'),
    A('hell', '🔥', 'Xuống Địa Ngục', 'Into the Hells', [3, 6, 10, 14, 18], (s) => s.hellBest || 0, 'Diêm Vương Kiêng Nể', 'Feared by the Underworld'),
    A('beast', '🥚', 'Nuôi Ma Thú', 'Beast Keeper', [10, 100, 500, 2000, 10000], (s) => (s.mt && s.mt.stat && s.mt.stat.hatched) || 0, 'Vạn Thú Chi Chủ', 'Lord of Myriad Beasts'),
    A('grade', '🐲', 'Ma Thú cao giai', 'Beast Ascension', [10, 30, 60, 90, 99], (s) => Math.max(0, ...((s.mt && s.mt.list) || []).map((b) => b.g || 0)), 'Ngự Thú Tông Sư', 'Beastmaster Grandmaster'),
    A('shiny', '✨', 'Dị Sắc hiếm thấy', 'Rare Colours', [1, 2, 5, 10, 25], (s) => (s.mt && s.mt.stat && s.mt.stat.shiny + s.mt.stat.virus) || 0, 'Thiên Mệnh Chi Tử', 'Child of Fate'),
    A('arena', '⚔', 'Đấu Trường Ma Thú', 'Beast Arena', [10, 50, 200, 1000, 3000], (s) => (s.ar && s.ar.w) || 0, 'Đấu Trường Bá Chủ', 'Arena Overlord'),
    A('kybao', '🏺', 'Sưu tầm Kỳ Bảo', 'Treasure Collector', [1, 5, 10, 20, 30], (s) => (s.kb ? cnt(s.kb.own) : 0), 'Bảo Khố Vô Tận', 'Endless Vault'),
    A('forge', '⚒', 'Rèn binh khí', 'Smith', [5, 10, 15, 20, 25], (s) => Math.max(0, ...Object.values(s.equip || {}).map((it) => (it && it.g) || 0)), 'Thần Tượng Luyện Khí', 'Divine Smith'),
    A('myth', '🏮', 'Vạn Lý Hành', 'The Long Journey', [1, 3, 6, 9, 12], (s) => (HV.VanLy ? HV.VanLy.GUARD.filter((b) => (s.bossKills[b.id] || 0) > 0).length : 0), 'Lạc Hồng Lữ Khách', 'Wanderer of Lạc Hồng'),
    A('wander', '🌫', 'Săn Thần Thú', 'Myth Hunter', [1, 5, 20, 50, 150], (s) => (s.vl && s.vl.wk) || 0, 'Thần Thoại Liệp Nhân', 'Hunter of Myths'),
    A('explore', '🧭', 'Thám hiểm', 'Explorer', [20, 100, 400, 1500, 5000], (s) => (s.ach && s.ach.ex) || 0, 'Thiên Hạ Hành Tẩu', 'Walker of All Lands'),
    A('fortune', '✦', 'Đại Cơ Duyên', 'Great Fortunes', [1, 3, 10, 30, 80], (s) => (s.ach && s.ach.sp) || 0, 'Khí Vận Chi Tử', 'Child of Fortune'),
    A('thaico', '🌌', 'Thái Cổ Thần Vực', 'Ancient Divine Realm', [1, 3, 5, 8, 10], (s) => (HV.ThaiCo ? HV.ThaiCo.BOSSES.filter((b) => (s.bossKills[b.id] || 0) > 0).length : 0), 'Thần Vực Chinh Phục Giả', 'Conqueror of the Divine Realm'),
    A('tong', '🏯', 'Cống hiến Tông Môn', 'Sect Contributor', [1800, 18000, 90000, 360000, 1500000], (s) => (s.tong && s.tong.total) || 0, 'Trụ Cột Tông Môn', 'Pillar of the Sect'), // v2.3
    A('world', '🌍', 'Vạn Giới Hành', 'World Journey', [1, 3, 6, 10, 13], (s) => (HV.VanGioi ? HV.VanGioi.GUARD.filter((b) => (s.bossKills || {})[b.id]).length : 0), 'Người Đi Khắp Thế Gian', 'Walker of the World'),
  ];
  const BY = {}; LIST.forEach((a) => (BY[a.id] = a));

  const tierOf = (s, a) => { const v = a.val(s); let t = 0; a.tiers.forEach((x, i) => { if (v >= x) t = i + 1; }); return t; };
  const points = (s) => LIST.reduce((n, a) => n + tierOf(s, a), 0);
  const MAXP = LIST.length * 5;
  const soft = (x, cap) => (x > 0 ? (cap * x) / (cap + x) : 0);
  const bonus = (p) => ({ cult: soft(p * 0.004, 0.4), stat: soft(p * 0.002, 0.2) });
  HV.MODS.push((s) => { if (!s.ach) return {}; const b = bonus(s.ach.p || 0); return { cult: b.cult, hp: b.stat, atk: b.stat, def: b.stat }; });

  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  function init(s) {
    if (!s.ach) s.ach = { days: 0, last: '', ex: 0, sp: 0, title: '', got: {}, p: 0 };
    if (s.ach.got == null) s.ach.got = {};
    check(s, true);
  }
  // so bậc mới đạt → báo (lần đầu khởi tạo thì im lặng để người chơi cũ không bị dội 60 thông báo)
  function check(s, silent) {
    const d = today();
    if (s.ach.last !== d) { s.ach.last = d; s.ach.days++; }
    let p = 0;
    LIST.forEach((a) => {
      const t = tierOf(s, a); p += t;
      const old = s.ach.got[a.id] || 0;
      if (t > old) { s.ach.got[a.id] = t; if (!silent) C.emit(s, 'ach', { id: a.id, t }); }
    });
    s.ach.p = p;
  }
  HV.ON_NEW.push(init); HV.ON_LOAD.push(init);
  let acc = 0;
  HV.TICKS.push((s, dt) => { if (!s.ach) return; acc += dt; if (acc >= 5) { acc = 0; check(s); } });
  // đếm Thám Hiểm / Đại Cơ Duyên (bọc hàm của events.js)
  const ex0 = HV.Events.explore;
  HV.Events.explore = (s) => { const r = ex0(s); if (r && s.ach) { s.ach.ex++; const e = r.auto ? r.auto.e : r.pending; if (e && e.special) s.ach.sp++; } return r; };

  const titles = (s) => LIST.filter((a) => (s.ach.got[a.id] || 0) >= 5);
  function setTitle(s, id) { if (id && !(BY[id] && (s.ach.got[id] || 0) >= 5)) return false; s.ach.title = id || ''; return true; }
  const titleName = (id, lang) => (BY[id] ? (lang === 'en' ? BY[id].tEn : BY[id].tVi) : '');

  HV.Ach = { LIST, BY, tierOf, points, MAXP, bonus, titles, setTitle, titleName, check };
})(typeof window !== 'undefined' ? window : globalThis);
