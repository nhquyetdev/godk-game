/* ============================================================
 * HUYỀN VIỆT — YÊU THÚ & BOSS (dữ liệu)
 * tier: mob | elite | mini | regional | gate | final
 *   gate  = Boss chặn đường: phải diệt mới đột phá được. THUA = Đạo cơ tổn hại → buộc Trùng Sinh.
 *   final = Boss cuối (Thái Sơ). regional/mini = boss khu vực, hồi sinh theo chu kỳ.
 * el: ngũ hành dùng tính tương khắc (kim | moc | thuy | hoa | tho | null)
 * hpM/atkM/defM: hệ số so với chỉ số chuẩn ở cấp của boss.
 * Kỹ năng (kind): hit | dot | bind (choáng) | seal (phong ấn kỹ năng) | heal | buff | reflect | ult
 *   cast: thời gian niệm (giây). unint: không thể ngắt (phải Né / Đỡ).
 * Phase: at = % máu kích hoạt. env: môi trường (dot: mất %HP/giây, slow: chậm đánh, regen: boss hồi máu, fog: mất bạo kích)
 *        power: boss mạnh lên (atk ×, cast nhanh ×). ult: tuyệt kỹ định kỳ.
 * img: (tùy chọn) đường dẫn ảnh, ví dụ 'img/son-xa.png' — để trống dùng emoji.
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const sk = (vi, en, kind, m, cast, x) => Object.assign({ vi, en, kind, m, cast }, x || {});

  /* ---------- Ngũ hành ---------- */
  HV.WUXING = {
    kim: { vi: 'Kim', en: 'Metal', color: '#e9d48a' },
    moc: { vi: 'Mộc', en: 'Wood', color: '#6fcf7a' },
    thuy: { vi: 'Thủy', en: 'Water', color: '#5cb6f0' },
    hoa: { vi: 'Hỏa', en: 'Fire', color: '#f07a4a' },
    tho: { vi: 'Thổ', en: 'Earth', color: '#c9a26b' },
  };
  // linh căn → ngũ hành (Phong/Lôi/Âm/Dương quy về hành gần nhất; Long trung tính nhưng áp chế)
  HV.ROOT_EL = { kim: 'kim', moc: 'moc', thuy: 'thuy', hoa: 'hoa', tho: 'tho', phong: 'moc', loi: 'hoa', am: 'thuy', duong: 'hoa', long: null };
  HV.SINH = { moc: 'hoa', hoa: 'tho', tho: 'kim', kim: 'thuy', thuy: 'moc' }; // A sinh B
  HV.KHAC = { moc: 'tho', tho: 'thuy', thuy: 'hoa', hoa: 'kim', kim: 'moc' }; // A khắc B
  HV.elemMult = function (a, d) {
    if (!a || !d) return 1;
    if (HV.KHAC[a] === d) return 1.3;   // khắc chế: +30%
    if (HV.KHAC[d] === a) return 0.75;  // bị khắc: -25%
    if (HV.SINH[a] === d) return 0.9;   // sinh cho địch: -10%
    return 1;
  };

  /* ---------- Quái thường theo khu vực ---------- */
  const mob = (icon, vi, en, el, skill) => ({ icon, vi, en, el, skill });
  HV.MOBS = {
    bacbo: { list: [mob('🐊', 'Thủy Quái Sông Hồng', 'Red River Lurker', 'thuy'), mob('🔥', 'Ma Trơi', 'Will-o-Wisp', 'hoa'), mob('🐍', 'Rắn Hổ Mây', 'Cloud Cobra', 'moc')],
      elite: mob('🐉', 'Thuồng Luồng', 'Thuồng Luồng Serpent', 'thuy', sk('Cuộn Sóng', 'Rolling Wave', 'hit', 2.2, 1.4)) },
    coloa: { list: [mob('👻', 'Âm Binh Cổ Thành', 'Citadel Ghost Soldier', 'kim'), mob('🦁', 'Thạch Sư Gác Cổng', 'Stone Lion Guard', 'tho'), mob('🐦‍⬛', 'Quạ Đen Thành Cổ', 'Citadel Crow', 'moc')],
      elite: mob('⚔', 'Cổ Tướng Âm Hồn', 'Ancient General Wraith', 'kim', sk('Trảm Mã Đao', 'Horse-Cleaving Blade', 'hit', 2.4, 1.5)) },
    dongbac: { list: [mob('🐅', 'Hổ Xám', 'Grey Tiger', 'moc'), mob('🐻', 'Gấu Ngựa', 'Moon Bear', 'tho'), mob('🐒', 'Khỉ Đá', 'Stone Monkey', 'tho')],
      elite: mob('🐯', 'Hổ Tinh', 'Tiger Spirit', 'moc', sk('Hổ Gầm', 'Tiger Roar', 'bind', 1.6, 1.4, { dur: 1.2 })) },
    thanhnghe: { list: [mob('👤', 'Ma Lai', 'Ma Lai Ghoul', 'thuy'), mob('🌳', 'Mộc Tinh', 'Tree Sprite', 'moc'), mob('🐗', 'Lợn Rừng Lửa', 'Fire Boar', 'hoa')],
      elite: mob('💀', 'Ma Lai Vương', 'Ma Lai King', 'thuy', sk('Hút Hồn', 'Soul Drain', 'dot', 1.2, 1.5, { v: 0.35, dur: 4 })) },
    taybac: { list: [mob('🐺', 'Tuyết Lang', 'Snow Wolf', 'thuy'), mob('👹', 'Sơn Quỷ', 'Mountain Demon', 'tho'), mob('🦅', 'Ưng Núi', 'Mountain Hawk', 'moc')],
      elite: mob('👺', 'Sơn Quỷ Vương', 'Mountain Demon King', 'tho', sk('Lở Núi', 'Landslide', 'hit', 2.6, 1.6)) },
    truongson: { list: [mob('🐅', 'Mãnh Hổ Trường Sơn', 'Trường Sơn Tiger', 'moc'), mob('🐘', 'Voi Rừng', 'Forest Elephant', 'tho'), mob('🐍', 'Rắn Lục', 'Green Viper', 'moc')],
      elite: mob('🦍', 'Đười Ươi Tinh', 'Ape Spirit', 'tho', sk('Đấm Đá', 'Rock Fist', 'hit', 2.5, 1.4)) },
    taynguyen: { list: [mob('🐘', 'Voi Lửa', 'Fire Elephant', 'hoa'), mob('🐃', 'Bò Tót', 'Gaur', 'tho'), mob('🌲', 'Cổ Mộc Yêu', 'Old Tree Fiend', 'moc')],
      elite: mob('🐘', 'Bạch Tượng', 'White Elephant', 'tho', sk('Giẫm Đạp', 'Stampede', 'bind', 1.8, 1.6, { dur: 1.2 })) },
    namtrung: { list: [mob('🦂', 'Bọ Cạp Cát', 'Sand Scorpion', 'hoa'), mob('🗿', 'Hồn Tháp Cổ', 'Tower Spirit', 'kim'), mob('🕊', 'Hải Âu Quỷ', 'Ghost Gull', 'moc')],
      elite: mob('🏜', 'Cát Yêu Vương', 'Sand Fiend King', 'hoa', sk('Bão Cát', 'Sandstorm', 'dot', 1.2, 1.6, { v: 0.4, dur: 4 })) },
    cuulong: { list: [mob('🐊', 'Cá Sấu Tinh', 'Crocodile Spirit', 'thuy'), mob('🐍', 'Rắn Nước', 'Water Snake', 'thuy'), mob('🫧', 'Ma Da', 'Drowned Spirit', 'thuy')],
      elite: mob('🐊', 'Cá Sấu Vương', 'Crocodile King', 'thuy', sk('Cú Lăn Tử Thần', 'Death Roll', 'hit', 2.8, 1.5)) },
    biendong: { list: [mob('🦈', 'Cá Mập Yêu', 'Demon Shark', 'thuy'), mob('🐙', 'Bạch Tuộc Khổng Lồ', 'Giant Octopus', 'thuy'), mob('🔱', 'Hải Tộc Chiến Binh', 'Sea Clan Warrior', 'kim')],
      elite: mob('🐲', 'Hải Long Non', 'Young Sea Dragon', 'thuy', sk('Long Tức', 'Dragon Breath', 'hit', 3.0, 1.6)) },
  };

  /* ---------- Boss ---------- */
  const P2 = (vi, en, env) => ({ at: 0.75, vi, en, env });
  const P3 = (vi, en, atk, cast) => ({ at: 0.5, vi, en, power: { atk: atk || 1.35, cast: cast || 1.25 } });
  const P4 = (vi, en, ult) => ({ at: 0.25, vi, en, ult });

  HV.BOSSES = [
    /* ===== BOSS CHẶN ĐƯỜNG (gate) ===== */
    { id: 'sonxa', tier: 'gate', gate: 1, icon: '🐍', el: 'tho', hVi: 'Thổ / Độc', hEn: 'Earth / Poison', vi: 'Sơn Xà Cổ Thú', en: 'Ancient Mountain Serpent',
      aVi: 'Hắc Phong Lâm', aEn: 'Black Wind Forest', dVi: 'Cự xà ngàn năm cuộn quanh rừng Hắc Phong, nuốt chửng mọi kẻ dám vượt Luyện Thể.', dEn: 'A thousand-year serpent coiled around Black Wind Forest, devouring all who try to pass Body Tempering.',
      hpM: 3.2, atkM: 0.55, castEvery: 5.5,
      skills: [sk('Địa Chấn', 'Earthquake', 'hit', 2.2, 1.6), sk('Độc Vụ', 'Poison Mist', 'dot', 0.8, 1.4, { v: 0.35, dur: 5 }), sk('Quấn Siết', 'Constrict', 'bind', 1.4, 1.5, { dur: 1.5 })],
      phases: [P2('Độc vụ bao phủ rừng', 'Poison mist covers the forest', { dot: 0.004 }), P3('Lột xác — sức mạnh thật', 'Sheds its skin: true power'), P4('Xà Vương Thôn Thiên', 'Heaven-Swallowing Serpent', sk('Thôn Thiên', 'Heaven Swallow', 'ult', 3.6, 2.4, { unint: true }))],
      reward: { perm: { hp: 0.05 }, stones: 300, sxp: 30 }, items: { vi: 'Xà Đảm, Thổ Linh Thạch', en: 'Serpent Gall, Earth Spirit Stone' } },
    { id: 'giaolong', tier: 'gate', gate: 2, icon: '🐉', el: 'thuy', hVi: 'Thủy / Long', hEn: 'Water / Dragon', vi: 'Giao Long Hắc Thủy', en: 'Black Water Flood Dragon',
      aVi: 'Hắc Thủy Đàm', aEn: 'Black Water Pool', dVi: 'Giao long ẩn dưới đầm đen, khuấy động thủy mạch để chặn đường kẻ khai mạch.', dEn: 'A flood dragon hiding in the black pool, stirring the water veins to stop those opening their meridians.',
      hpM: 3.4, atkM: 0.52, castEvery: 5.2,
      skills: [sk('Thủy Long Quyển', 'Water Dragon Spiral', 'hit', 2.3, 1.6), sk('Thủy Tiễn', 'Water Arrows', 'hit', 1.6, 1.0), sk('Cuồng Triều', 'Raging Tide', 'buff', 0, 1.6, { v: 0.4, dur: 6 })],
      phases: [P2('Nước đầm dâng cao — động tác chậm lại', 'The pool rises: you move slower', { slow: 0.3 }), P3('Long uy bộc phát', 'Dragon might erupts'), P4('Hắc Thủy Diệt Thế', 'Black Water Apocalypse', sk('Diệt Thế Triều', 'World-Ending Tide', 'ult', 3.8, 2.4, { unint: true }))],
      reward: { perm: { atk: 0.05, def: 0.03 }, stones: 400, sxp: 35 }, items: { vi: 'Giao Long Giác, Thủy Linh Châu', en: 'Flood Dragon Horn, Water Spirit Pearl' } },
    { id: 'hoadieu', tier: 'gate', gate: 5, icon: '🦅', el: 'hoa', hVi: 'Hỏa / Phong', hEn: 'Fire / Wind', vi: 'Kim Sí Hỏa Điểu', en: 'Golden-Winged Fire Bird',
      aVi: 'Hỏa Vân Sơn', aEn: 'Fire Cloud Mountain', dVi: 'Thần điểu cánh vàng làm tổ trên núi lửa, thiêu rụi những ai tụ linh quá mức.', dEn: 'A golden-winged bird nesting on a volcano, burning anyone who gathers too much spirit power.',
      hpM: 3.4, atkM: 0.42, castEvery: 5,
      skills: [sk('Liệt Diễm', 'Blazing Flame', 'dot', 1.2, 1.4, { v: 0.4, dur: 4 }), sk('Hỏa Vũ', 'Fire Rain', 'hit', 2.0, 1.3), sk('Không Kích', 'Air Strike', 'hit', 2.8, 1.8)],
      phases: [P2('Bầu trời bốc cháy', 'The sky is on fire', { dot: 0.005 }), P3('Kim sí dang rộng', 'Golden wings unfurl', 1.4, 1.3), P4('Phượng Hoàng Niết Bàn', 'Phoenix Nirvana', sk('Niết Bàn Hỏa', 'Nirvana Fire', 'ult', 4.0, 2.2, { unint: true }))],
      reward: { perm: { atk: 0.06, spd: 0.04 }, stones: 450, sxp: 40 }, items: { vi: 'Hỏa Điểu Vũ, Hỏa Linh Tinh', en: 'Fire Bird Feather, Fire Spirit Crystal' } },
    { id: 'huyenquy', tier: 'gate', gate: 6, icon: '🐢', el: 'thuy', hVi: 'Thủy / Thổ', hEn: 'Water / Earth', vi: 'Huyền Quy Trấn Mộ', en: 'Tomb-Guarding Black Tortoise',
      aVi: 'Cổ Mộ Hồng Bàng', aEn: 'Hồng Bàng Ancient Tomb', dVi: 'Huyền quy canh giữ lăng mộ Hồng Bàng, phong ấn mọi kẻ muốn xây nền Trúc Cơ.', dEn: 'A black tortoise guarding the Hồng Bàng tomb, sealing anyone who tries to lay a Foundation.',
      hpM: 4.2, atkM: 0.42, defM: 1.4, castEvery: 5.5,
      skills: [sk('Quy Giáp Phản Chấn', 'Shell Reflection', 'reflect', 0, 1.5, { dur: 4 }), sk('Địa Mạch Phong Ấn', 'Ley Line Seal', 'seal', 1.6, 1.6, { dur: 5 }), sk('Huyền Thủy Trọng Kích', 'Black Water Slam', 'hit', 2.4, 1.6)],
      phases: [P2('Địa mạch hồi sinh cho Huyền Quy', 'The ley lines heal the tortoise', { regen: 0.004 }), P3('Mai rùa nứt ra — Huyền Quy nổi giận', 'The shell cracks: it is enraged'), P4('Trấn Mộ Thiên Ấn', 'Tomb-Sealing Heaven Seal', sk('Thiên Ấn', 'Heaven Seal', 'ult', 4.0, 2.6, { unint: true }))],
      reward: { perm: { def: 0.08, hp: 0.05 }, stones: 500, sxp: 45 }, items: { vi: 'Huyền Quy Giáp, Trấn Hồn Ngọc', en: 'Black Tortoise Shell, Soul-Suppressing Jade' } },
    { id: 'hondon', tier: 'gate', gate: 14, icon: '🌀', el: 'tho', hVi: 'Hỗn Độn', hEn: 'Chaos', vi: 'Hỗn Độn Cổ Thú', en: 'Primordial Chaos Beast',
      aVi: 'Hư Không Hỗn Độn', aEn: 'Chaotic Void', dVi: 'Sinh vật có từ trước khi thiên địa hình thành, nuốt mọi con đường Đại Thừa.', dEn: 'A creature older than heaven and earth that swallows every path to Great Ascension.',
      hpM: 4.6, atkM: 0.5, castEvery: 4.8,
      skills: [sk('Hỗn Độn Khí', 'Chaos Qi', 'dot', 1.0, 1.4, { v: 0.45, dur: 5 }), sk('Thôn Phệ', 'Devour', 'hit', 2.8, 1.6), sk('Vô Tướng', 'Formless', 'buff', 0, 1.5, { v: 0.5, dur: 6 }), sk('Loạn Tâm', 'Mind Chaos', 'seal', 1.4, 1.4, { dur: 5 })],
      phases: [P2('Thiên địa đảo lộn — mất bạo kích', 'Heaven and earth invert: no crits', { fog: 1 }), P3('Hỗn độn bùng nổ', 'Chaos erupts', 1.45, 1.3), P4('Khai Thiên Tịch Địa', 'Splitting Heaven and Earth', sk('Khai Thiên', 'Sky Splitter', 'ult', 4.4, 2.2, { unint: true }))],
      reward: { perm: { hp: 0.08, atk: 0.08, def: 0.08 }, stones: 600, sxp: 60 }, items: { vi: 'Hỗn Độn Tinh Hạch', en: 'Chaos Star Core' } },
    { id: 'longto', tier: 'gate', gate: 16, icon: '🐲', el: 'thuy', hVi: 'Long / Thủy', hEn: 'Dragon / Water', vi: 'Vạn Cổ Long Tổ', en: 'Eternal Dragon Ancestor',
      aVi: 'Long Tổ Thánh Địa', aEn: 'Dragon Ancestor Holy Land', dVi: 'Tổ tiên của Long tộc thử thách kẻ muốn thành Chân Tiên.', dEn: 'The ancestor of the Dragon Clan tests whoever seeks to become a True Immortal.',
      hpM: 4.8, atkM: 0.52, castEvery: 4.6,
      skills: [sk('Long Ngâm', 'Dragon Roar', 'bind', 1.6, 1.4, { dur: 1.5 }), sk('Long Trảo', 'Dragon Claw', 'hit', 2.6, 1.3), sk('Long Huyết Hồi Sinh', 'Dragon Blood Revival', 'heal', 0, 1.8, { v: 0.08 }), sk('Long Tức', 'Dragon Breath', 'dot', 1.4, 1.5, { v: 0.45, dur: 4 })],
      phases: [P2('Mưa rồng — Long Tổ hồi máu', 'Dragon rain: the Ancestor regenerates', { regen: 0.004 }), P3('Chân Long hiện thân', 'True Dragon form', 1.5, 1.3), P4('Vạn Long Triều Tông', 'Ten Thousand Dragons Return', sk('Vạn Long', 'Myriad Dragons', 'ult', 4.6, 2.2, { unint: true }))],
      reward: { perm: { hp: 0.1, cult: 0.05 }, stones: 700, sxp: 70 }, items: { vi: 'Long Tổ Nghịch Lân', en: "Ancestor's Reverse Scale" } },
    { id: 'cuuu', tier: 'gate', gate: 20, icon: '💀', el: 'thuy', hVi: 'Âm / Minh', hEn: 'Yin / Underworld', vi: 'Cửu U Minh Chủ', en: 'Lord of the Nine Netherworlds',
      aVi: 'Cửu U Minh Giới', aEn: 'Nine Netherworlds', dVi: 'Chủ nhân của U Minh không cho phép phàm hồn được thần đạo công nhận.', dEn: 'The ruler of the Netherworld forbids any mortal soul from becoming a god.',
      hpM: 5.0, atkM: 0.54, castEvery: 4.4,
      skills: [sk('Câu Hồn', 'Soul Hook', 'bind', 1.6, 1.3, { dur: 1.6 }), sk('Minh Hỏa', 'Nether Fire', 'dot', 1.2, 1.4, { v: 0.5, dur: 5 }), sk('Phong Hồn Ấn', 'Soul Seal', 'seal', 1.6, 1.5, { dur: 6 }), sk('Âm Binh Hộ Giá', 'Ghost Guard', 'reflect', 0, 1.6, { dur: 4 })],
      phases: [P2('Âm khí ngập trời', 'Yin qi floods the sky', { dot: 0.005, fog: 1 }), P3('Minh Chủ giáng thế', 'The Nether Lord descends', 1.5, 1.35), P4('Cửu U Luân Hồi', 'Nine Nether Cycle', sk('Luân Hồi', 'Reincarnation', 'ult', 4.8, 2.1, { unint: true }))],
      reward: { perm: { spi: 0.1, def: 0.08 }, stones: 800, sxp: 80 }, items: { vi: 'Minh Chủ Ấn', en: 'Nether Lord Seal' } },
    { id: 'mator', tier: 'gate', gate: 21, icon: '😈', el: 'hoa', hVi: 'Thiên Ngoại / Ma', hEn: 'Outer Heaven / Demon', vi: 'Thiên Ngoại Ma Tôn', en: 'Demon Lord Beyond Heaven',
      aVi: 'Thiên Ngoại Thiên', aEn: 'Heaven Beyond Heaven', dVi: 'Kẻ xâm nhập từ ngoài thiên giới, muốn cướp quyền năng của các vị Thiên Thần.', dEn: 'An invader from beyond the heavens seeking to steal the power of the Heaven Gods.',
      hpM: 5.0, atkM: 0.46, castEvery: 4.4,
      skills: [sk('Ma Diễm', 'Demon Flame', 'dot', 1.4, 1.3, { v: 0.5, dur: 5 }), sk('Thiên Ma Trảm', 'Heaven Demon Slash', 'hit', 3.0, 1.4), sk('Ma Hóa', 'Demonize', 'buff', 0, 1.5, { v: 0.6, dur: 6 }), sk('Huyết Tế', 'Blood Sacrifice', 'heal', 0, 1.8, { v: 0.08 })],
      phases: [P2('Ma khí xâm thực', 'Demonic corruption', { dot: 0.006 }), P3('Ma Tôn chân thân', 'True demon form', 1.55, 1.35), P4('Thiên Ma Giải Thể', 'Heaven Demon Dissolution', sk('Giải Thể', 'Dissolution', 'ult', 5.0, 2.0, { unint: true }))],
      reward: { perm: { atk: 0.12, spd: 0.06 }, stones: 900, sxp: 90 }, items: { vi: 'Ma Tôn Huyết Tinh', en: 'Demon Lord Blood Crystal' } },
    { id: 'vodanh', tier: 'gate', gate: 23, icon: '👁', el: null, hVi: 'Vô Danh', hEn: 'Nameless', vi: 'Vô Danh Cổ Thần', en: 'Nameless Ancient God',
      aVi: 'Thái Sơ Chi Địa', aEn: 'Land of the Primordial', dVi: 'Thực thể tồn tại trước cả quy luật, canh giữ ngưỡng cửa cuối cùng.', dEn: 'An entity that existed before all laws, guarding the final threshold.',
      hpM: 5.6, atkM: 0.58, castEvery: 4,
      skills: [sk('Vô Tướng Ấn', 'Formless Seal', 'seal', 1.6, 1.3, { dur: 6 }), sk('Quy Tắc Băng Hoại', 'Law Collapse', 'hit', 3.2, 1.5), sk('Thời Gian Ngưng Đọng', 'Time Stop', 'bind', 1.4, 1.4, { dur: 2 }), sk('Vạn Pháp Quy Nhất', 'All Laws Return', 'heal', 0, 1.8, { v: 0.08 })],
      phases: [P2('Quy luật tan rã', 'The laws dissolve', { fog: 1, slow: 0.25 }), P3('Cổ Thần thức tỉnh', 'The Ancient God awakens', 1.6, 1.4), P4('Hư Vô Chi Nhãn', 'Eye of the Void', sk('Hư Vô', 'Void', 'ult', 5.2, 2.0, { unint: true }))],
      reward: { perm: { hp: 0.15, atk: 0.15, def: 0.15 }, stones: 1000, sxp: 100 }, items: { vi: 'Thái Sơ Chi Tâm', en: 'Heart of the Primordial' } },
    { id: 'thiendao', tier: 'final', gate: 24, icon: '☯', el: null, hVi: 'Thiên Đạo', hEn: 'Heavenly Dao', vi: 'Thiên Đạo Huyền Việt', en: 'Heavenly Dao of Huyền Việt',
      aVi: 'Thiên Môn', aEn: 'The Heavenly Gate', dVi: 'Không phải sinh vật ác độc, mà là ý chí của cả thế giới. Hãy chứng minh ngươi đủ tư cách vượt khỏi thiên mệnh.', dEn: 'Not an evil creature, but the will of the whole world. Prove you are worthy to transcend fate.',
      hpM: 6.5, atkM: 0.62, castEvery: 3.8,
      skills: [sk('Thiên Phạt', 'Heavenly Punishment', 'hit', 3.2, 1.4), sk('Thiên Mệnh Phong Ấn', 'Fate Seal', 'seal', 1.6, 1.4, { dur: 6 }), sk('Luân Hồi Chi Lực', 'Power of Samsara', 'heal', 0, 1.8, { v: 0.07 }), sk('Thiên Uy', 'Heavenly Might', 'buff', 0, 1.4, { v: 0.6, dur: 6 }), sk('Cửu Thiên Lôi', 'Nine Heavens Thunder', 'dot', 1.4, 1.3, { v: 0.55, dur: 5 })],
      phases: [P2('Thiên địa đồng loạt áp chế', 'All of heaven and earth press down', { dot: 0.006, slow: 0.2 }), P3('Ý chí thế giới thức tỉnh', 'The world will awakens', 1.65, 1.45), P4('Thiên Đạo Vô Tình', 'The Heartless Dao', sk('Vô Tình', 'Heartless', 'ult', 5.6, 1.9, { unint: true }))],
      reward: { perm: { hp: 0.2, atk: 0.2, def: 0.2, spi: 0.2 }, stones: 2000, sxp: 200 }, items: { vi: 'Danh hiệu: Siêu Thoát Thiên Mệnh', en: 'Title: Beyond Fate' } },


    /* ===== v1.2: boss chặn đường mới ===== */
    { id: 'thanhgiong', tier: 'gate', gate: 9, trial: true, icon: '🐎', el: 'kim', hVi: 'Kim / Hỏa', hEn: 'Metal / Fire', vi: 'Thánh Gióng Thiết Mã', en: 'Saint Gióng on the Iron Horse',
      aVi: 'Núi Sóc Sơn', aEn: 'Sóc Sơn Mountain', dVi: 'Thánh Gióng không phải kẻ thù: ngài thử thách ý chí của kẻ muốn Hóa Thần. Đánh bại ngài để được công nhận.', dEn: 'Saint Gióng is no enemy: he tests the will of anyone seeking Spirit Transformation. Defeat him to be recognised.',
      hpM: 4.4, atkM: 0.5, defM: 1.3, castEvery: 5,
      skills: [sk('Roi Sắt', 'Iron Whip', 'hit', 2.6, 1.3), sk('Thiết Mã Phun Lửa', 'Fire-Breathing Horse', 'dot', 1.2, 1.4, { v: 0.5, dur: 4 }), sk('Nhổ Tre Đánh Giặc', 'Bamboo Sweep', 'bind', 1.6, 1.5, { dur: 1.5 })],
      phases: [P2('Tre ngà mọc khắp chiến trường', 'Ivory bamboo sprouts everywhere', { slow: 0.2 }), P3('Gióng vươn mình thành người khổng lồ', 'Gióng grows into a giant', 1.45, 1.3), P4('Phù Đổng Thiên Vương', 'Heavenly King Phù Đổng', sk('Thiên Mã Xung Phong', 'Heavenly Charge', 'ult', 4.2, 2.2, { unint: true }))],
      reward: { perm: { atk: 0.08, hp: 0.06 }, stones: 500, sxp: 50 }, items: { vi: 'Roi Sắt Phù Đổng (truyền thừa)', en: "Phù Đổng's Iron Whip (legacy)" } },
    { id: 'tamma', tier: 'gate', gate: 12, icon: '🪞', el: 'thuy', hVi: 'Tâm / Ảo', hEn: 'Heart / Illusion', vi: 'Tâm Ma Chi Vương', en: 'King of Heart Demons',
      aVi: 'Kính Tâm Hồ', aEn: 'Heart Mirror Lake', dVi: 'Hình bóng của chính bạn trong gương — mọi tham sân si hóa thành một kẻ địch.', dEn: 'Your own reflection: every desire and fear made into a foe.',
      hpM: 4.4, atkM: 0.5, castEvery: 4.8,
      skills: [sk('Phản Chiếu', 'Mirror', 'reflect', 0, 1.3, { dur: 4 }), sk('Tâm Kiếm', 'Heart Sword', 'hit', 2.8, 1.4), sk('Mê Vọng', 'Delusion', 'seal', 1.4, 1.4, { dur: 5 })],
      phases: [P2('Gương vỡ — ảo ảnh khắp nơi', 'The mirror shatters: illusions everywhere', { fog: 1 }), P3('Tâm ma nuốt chửng ánh sáng', 'The demon swallows the light', 1.45, 1.3), P4('Ngã Chấp', 'Attachment to Self', sk('Ngã Chấp', 'Self-Attachment', 'ult', 4.4, 2.2, { unint: true }))],
      reward: { perm: { spi: 0.1, bt: 0.04 }, stones: 550, sxp: 55 }, items: { vi: 'Tâm Kính', en: 'Heart Mirror' } },
    { id: 'thienloi', tier: 'gate', gate: 17, icon: '⚡', el: 'hoa', hVi: 'Lôi / Kim', hEn: 'Thunder / Metal', vi: 'Thiên Lôi Thần Tướng', en: 'Thunder God General',
      aVi: 'Lôi Đình Thiên Cung', aEn: 'Thunder Palace', dVi: 'Thần tướng giữ cửa Tiên giới, phán xét kẻ muốn thành Kim Tiên.', dEn: 'The general guarding the Immortal Realm, judging those who would become Golden Immortals.',
      hpM: 4.8, atkM: 0.54, castEvery: 4.4,
      skills: [sk('Ngũ Lôi Oanh Đỉnh', 'Five Thunders', 'hit', 3.0, 1.3), sk('Lôi Ngục', 'Thunder Prison', 'bind', 1.6, 1.4, { dur: 1.8 }), sk('Lôi Thần Giáp', 'Thunder Armor', 'reflect', 0, 1.4, { dur: 4 })],
      phases: [P2('Bão sét bao trùm', 'A lightning storm engulfs all', { dot: 0.005 }), P3('Thần tướng nổi giận', 'The general is enraged', 1.5, 1.35), P4('Cửu Tiêu Thần Lôi', 'Nine Heavens Divine Thunder', sk('Thần Lôi', 'Divine Thunder', 'ult', 4.6, 2.1, { unint: true }))],
      reward: { perm: { atk: 0.1, def: 0.06 }, stones: 700, sxp: 70 }, items: { vi: 'Lôi Thần Chùy', en: 'Thunder Hammer' } },
    { id: 'daila', tier: 'gate', gate: 19, icon: '🕳', el: 'tho', hVi: 'Nhân Quả / Thời Gian', hEn: 'Karma / Time', vi: 'Đại La Kiếp Ma', en: 'Daluo Calamity Demon',
      aVi: 'Dòng Sông Thời Gian', aEn: 'River of Time', dVi: 'Hiện thân của mọi nhân quả bạn từng gây ra, chặn đường siêu thoát thời gian.', dEn: 'The embodiment of all your karma, blocking escape from time.',
      hpM: 5.0, atkM: 0.55, castEvery: 4.2,
      skills: [sk('Nhân Quả Luân', 'Karma Wheel', 'dot', 1.2, 1.3, { v: 0.55, dur: 5 }), sk('Đảo Ngược Thời Gian', 'Time Reversal', 'heal', 0, 1.7, { v: 0.08 }), sk('Kiếp Số', 'Calamity', 'hit', 3.2, 1.5), sk('Định Thân', 'Time Lock', 'bind', 1.4, 1.3, { dur: 2 })],
      phases: [P2('Thời gian chậm lại', 'Time slows', { slow: 0.3 }), P3('Vạn kiếp quy nhất', 'All calamities become one', 1.55, 1.35), P4('Đại La Diệt Kiếp', 'Daluo Annihilation', sk('Diệt Kiếp', 'Annihilation', 'ult', 4.8, 2.0, { unint: true }))],
      reward: { perm: { hp: 0.1, spi: 0.08 }, stones: 800, sxp: 80 }, items: { vi: 'Nhân Quả Châu', en: 'Karma Pearl' } },
    { id: 'laclong', tier: 'final', gate: 24, after: 'thiendao', trial: true, icon: '🐉', el: 'thuy', hVi: 'Long / Thủy', hEn: 'Dragon / Water', vi: 'Lạc Long Quân', en: 'Lạc Long Quân, the Dragon Lord',
      aVi: 'Long Cung Biển Đông', aEn: 'East Sea Dragon Palace', dVi: 'Tổ tiên của Bách Việt hiện thân ở cuối con đường. Ngài thử thách kẻ đã vượt Thiên Đạo trước khi mở cánh cửa Vô Cực.', dEn: 'The ancestor of the Hundred Việt appears at the end of the road, testing whoever passed the Heavenly Dao before opening the gate to the Limitless.',
      hpM: 7.0, atkM: 0.64, castEvery: 3.8,
      skills: [sk('Long Quân Thần Thủy', 'Divine Water', 'hit', 3.2, 1.3), sk('Bách Việt Hộ Hồn', 'Hundred Việt Guard', 'heal', 0, 1.8, { v: 0.06 }), sk('Long Uy Trấn Hải', 'Sea-Suppressing Might', 'bind', 1.6, 1.4, { dur: 1.8 }), sk('Cửu Long Triều', 'Nine Dragon Tide', 'dot', 1.4, 1.3, { v: 0.55, dur: 5 })],
      phases: [P2('Biển Đông nổi sóng thần', 'The East Sea raises a tsunami', { dot: 0.006, slow: 0.2 }), P3('Long Quân hiện chân long', 'The Dragon Lord takes true form', 1.65, 1.45), P4('Long Tiên Hợp Nhất', 'Dragon and Fairy United', sk('Trăm Trứng Trăm Con', 'Hundred Eggs', 'ult', 5.6, 1.9, { unint: true }))],
      reward: { perm: { hp: 0.25, atk: 0.25, def: 0.25, cult: 0.1 }, stones: 3000, sxp: 250 }, items: { vi: 'Danh hiệu: Con Rồng Cháu Tiên — mở Vô Cực', en: 'Title: Child of Dragon and Fairy — opens the Limitless' } },

    /* ===== BOSS KHU VỰC (regional) — tùy chọn, hồi sinh 30 phút ===== */
    { id: 'kimquy', tier: 'regional', trial: true, region: 'coloa', icon: '🐢', el: 'kim', hVi: 'Kim / Thủy', hEn: 'Metal / Water', vi: 'Kim Quy Cổ Linh', en: 'Ancient Golden Turtle',
      dVi: 'Kim Quy không phải kẻ thù — ngài thử thách để trao lại cổ vật thành Cổ Loa.', dEn: 'The Golden Turtle is no enemy: it tests you before entrusting the relics of Cổ Loa.',
      hpM: 3.0, atkM: 0.4, defM: 1.3, castEvery: 6,
      skills: [sk('Kim Quang Giáp', 'Golden Shell', 'reflect', 0, 1.5, { dur: 3 }), sk('Thần Thủy Trảm', 'Divine Water Slash', 'hit', 2.2, 1.5)],
      phases: [P2('Mặt hồ dậy sóng', 'The lake surges', { slow: 0.2 }), P3('Kim Quy hiện chân thân', 'The Turtle reveals its true form')],
      reward: { perm: { def: 0.05, atk: 0.03 }, stones: 300, pill: { phacanh: 1 } }, items: { vi: 'Lẫy Nỏ Thần (cổ vật)', en: 'Divine Crossbow Trigger (relic)' } },
    { id: 'cuuvi', tier: 'regional', spot: 'hotay', icon: '🦊', el: 'thuy', hVi: 'Ảo / Âm', hEn: 'Illusion / Yin', vi: 'Cửu Vĩ Hồ', en: 'Nine-Tailed Fox',
      dVi: 'Yêu hồ chín đuôi ẩn dưới Hồ Tây, tạo ảo cảnh và thao túng tâm trí.', dEn: 'A nine-tailed fox hiding beneath West Lake, weaving illusions and twisting minds.',
      hpM: 3.4, atkM: 0.45, castEvery: 5,
      skills: [sk('Mê Hồn Thuật', 'Bewitch', 'seal', 1.4, 1.3, { dur: 5 }), sk('Hồ Hỏa', 'Fox Fire', 'dot', 1.2, 1.3, { v: 0.4, dur: 4 }), sk('Cửu Vĩ Quét', 'Nine-Tail Sweep', 'hit', 2.4, 1.5)],
      phases: [P2('Ảo cảnh Hồ Tây — mất bạo kích', 'West Lake illusion: no crits', { fog: 1 }), P3('Chín đuôi xòe ra', 'Nine tails unfold', 1.4, 1.3)],
      reward: { perm: { spi: 0.08 }, stones: 400 }, items: { vi: 'Hồ Vĩ, Mị Châu', en: 'Fox Tail, Charm Pearl' } },
    { id: 'thienma', tier: 'regional', spot: 'yentu', icon: '🧘', el: 'thuy', hVi: 'Âm / Phật', hEn: 'Yin / Buddhist', vi: 'U Minh Thiền Ma', en: 'Netherworld Zen Demon',
      dVi: 'Tâm ma của một thiền sư sa ngã, ẩn trong sương núi Yên Tử.', dEn: 'The heart demon of a fallen monk, hiding in the mist of Yên Tử.',
      hpM: 3.5, atkM: 0.46, castEvery: 5,
      skills: [sk('Ma Âm Quán Nhĩ', 'Demonic Chant', 'bind', 1.4, 1.4, { dur: 1.5 }), sk('Hắc Liên', 'Black Lotus', 'dot', 1.0, 1.4, { v: 0.45, dur: 5 }), sk('Thiền Ma Chưởng', 'Zen Demon Palm', 'hit', 2.6, 1.6)],
      phases: [P2('Sương mù u minh', 'Netherworld fog', { dot: 0.004 }), P3('Ma tâm bộc phát', 'The demon heart erupts', 1.4, 1.3)],
      reward: { perm: { spi: 0.06, bt: 0.03 }, stones: 450 }, items: { vi: 'Hắc Liên Tử', en: 'Black Lotus Seed' } },
    { id: 'longtrung', tier: 'regional', spot: 'phongnha', icon: '🐛', el: 'tho', hVi: 'Độc / Thổ', hEn: 'Poison / Earth', vi: 'Địa Uyên Long Trùng', en: 'Abyss Dragon Worm',
      dVi: 'Long trùng khổng lồ đào xuyên hang động Phong Nha từ thời tiền sử.', dEn: 'A giant dragon worm that has burrowed through Phong Nha since prehistory.',
      hpM: 3.8, atkM: 0.47, castEvery: 5,
      skills: [sk('Độc Dịch', 'Venom Spit', 'dot', 1.2, 1.3, { v: 0.5, dur: 5 }), sk('Địa Động', 'Burrow Strike', 'hit', 2.6, 1.6), sk('Lột Vỏ', 'Molt', 'heal', 0, 1.8, { v: 0.08 })],
      phases: [P2('Hang động sụp — đá rơi', 'The cave collapses: falling rocks', { dot: 0.005 }), P3('Long trùng hóa rồng', 'The worm becomes a dragon', 1.45, 1.3)],
      reward: { perm: { hp: 0.06, def: 0.04 }, stones: 500 }, items: { vi: 'Long Trùng Độc Nang', en: 'Dragon Worm Venom Sac' } },
    { id: 'bachthu', tier: 'regional', region: 'truongson', icon: '🦁', el: 'moc', hVi: 'Mộc / Thú', hEn: 'Wood / Beast', vi: 'Bách Thú Chi Vương', en: 'King of a Hundred Beasts',
      dVi: 'Vua của muôn thú Trường Sơn, một tiếng gầm khiến rừng già câm lặng.', dEn: 'King of all beasts of Trường Sơn: one roar silences the ancient forest.',
      hpM: 3.8, atkM: 0.48, castEvery: 5,
      skills: [sk('Vạn Thú Hống', 'Beast Roar', 'bind', 1.4, 1.3, { dur: 1.6 }), sk('Thú Vương Trảo', 'King Claw', 'hit', 2.6, 1.4), sk('Triệu Bầy', 'Call the Pack', 'buff', 0, 1.6, { v: 0.4, dur: 6 })],
      phases: [P2('Bầy thú vây quanh', 'The pack surrounds you', { dot: 0.004 }), P3('Thú vương cuồng nộ', 'The king goes berserk', 1.5, 1.3)],
      reward: { perm: { atk: 0.07, hp: 0.04 }, stones: 550 }, items: { vi: 'Thú Vương Nanh', en: "Beast King's Fang" } },
    { id: 'hoason', tier: 'regional', region: 'taynguyen', icon: '🌋', el: 'hoa', hVi: 'Hỏa / Thổ', hEn: 'Fire / Earth', vi: 'Hỏa Sơn Cự Linh', en: 'Volcano Colossus',
      dVi: 'Cự linh ngủ trong núi lửa cổ của cao nguyên đất đỏ.', dEn: 'A colossus sleeping in an ancient volcano of the red highlands.',
      hpM: 4.2, atkM: 0.48, defM: 1.3, castEvery: 5.5,
      skills: [sk('Dung Nham Phún', 'Lava Burst', 'dot', 1.2, 1.4, { v: 0.5, dur: 5 }), sk('Cự Thạch Quyền', 'Boulder Fist', 'hit', 2.8, 1.6), sk('Nham Giáp', 'Rock Armor', 'reflect', 0, 1.4, { dur: 4 })],
      phases: [P2('Mặt đất phun lửa', 'The ground erupts', { dot: 0.005 }), P3('Núi lửa thức tỉnh', 'The volcano awakens', 1.45, 1.3)],
      reward: { perm: { atk: 0.06, def: 0.06 }, stones: 600 }, items: { vi: 'Hỏa Sơn Tâm', en: 'Volcano Heart' } },
    { id: 'haolong', tier: 'regional', spot: 'halong', icon: '🐲', el: 'thuy', hVi: 'Thủy / Long', hEn: 'Water / Dragon', vi: 'Vạn Đảo Hải Long', en: 'Sea Dragon of Ten Thousand Isles',
      dVi: 'Rồng biển nằm giữa vạn hòn đảo vịnh Hạ Long — nơi rồng hạ xuống.', dEn: 'A sea dragon lying among the countless islands of Hạ Long Bay, where the dragon descended.',
      hpM: 4.2, atkM: 0.5, castEvery: 5,
      skills: [sk('Hải Long Phún Thủy', 'Water Jet', 'hit', 2.4, 1.3), sk('Vạn Đảo Trấn', 'Island Crush', 'bind', 1.6, 1.5, { dur: 1.6 }), sk('Long Châu Hồi Phục', 'Dragon Pearl', 'heal', 0, 1.8, { v: 0.07 })],
      phases: [P2('Thủy triều dâng', 'High tide', { slow: 0.25 }), P3('Rồng hạ thế', 'The dragon descends', 1.5, 1.35)],
      reward: { perm: { hp: 0.07, cult: 0.03 }, stones: 650 }, items: { vi: 'Hải Long Châu', en: 'Sea Dragon Pearl' } },
    { id: 'cuudau', tier: 'regional', region: 'cuulong', icon: '🐍', el: 'thuy', hVi: 'Thủy / Độc', hEn: 'Water / Poison', vi: 'Cửu Đầu Thủy Xà', en: 'Nine-Headed Water Serpent',
      dVi: 'Thủy xà chín đầu trấn giữ chín nhánh sông Cửu Long.', dEn: 'A nine-headed serpent guarding the nine branches of the Mekong.',
      hpM: 4.4, atkM: 0.52, castEvery: 4.6,
      skills: [sk('Cửu Đầu Phún Độc', 'Nine-Head Venom', 'dot', 1.4, 1.3, { v: 0.55, dur: 5 }), sk('Xà Vương Cắn', 'Serpent Bite', 'hit', 2.6, 1.2), sk('Tái Sinh Đầu', 'Regrow Head', 'heal', 0, 1.7, { v: 0.08 })],
      phases: [P2('Lũ độc tràn đồng', 'A toxic flood', { dot: 0.005 }), P3('Chín đầu cùng gầm', 'Nine heads roar together', 1.5, 1.35)],
      reward: { perm: { hp: 0.06, spi: 0.06 }, stones: 700 }, items: { vi: 'Cửu Đầu Xà Đảm', en: 'Nine-Head Serpent Gall' } },
    { id: 'tuyetvien', tier: 'regional', spot: 'fansipan', icon: '🦍', el: 'thuy', hVi: 'Băng / Thổ', hEn: 'Ice / Earth', vi: 'Thiên Sơn Tuyết Viên', en: 'Heaven Mountain Snow Ape',
      dVi: 'Vượn tuyết khổng lồ canh giữ con đường lên thiên môn trên đỉnh Fansipan.', dEn: 'A giant snow ape guarding the path to the Heavenly Gate atop Fansipan.',
      hpM: 4.4, atkM: 0.52, castEvery: 4.8,
      skills: [sk('Băng Phong', 'Ice Gale', 'bind', 1.4, 1.3, { dur: 1.8 }), sk('Tuyết Lở', 'Avalanche', 'hit', 2.9, 1.6), sk('Hàn Khí', 'Frost Aura', 'dot', 1.0, 1.4, { v: 0.5, dur: 5 })],
      phases: [P2('Bão tuyết — chậm chạp', 'Blizzard: you slow down', { slow: 0.3 }), P3('Tuyết Viên cuồng bạo', 'The ape rampages', 1.5, 1.35)],
      reward: { perm: { def: 0.07, bt: 0.03 }, stones: 750 }, items: { vi: 'Tuyết Viên Tâm', en: 'Snow Ape Heart' } },
    { id: 'longquan', tier: 'regional', region: 'biendong', icon: '🔱', el: 'thuy', hVi: 'Long / Thủy', hEn: 'Dragon / Water', vi: 'Đông Hải Long Quân', en: 'Dragon Lord of the East Sea',
      dVi: 'Long Quân trấn giữ Long Cung dưới đáy Biển Đông.', dEn: 'The Dragon Lord guarding the Dragon Palace beneath the East Sea.',
      hpM: 4.8, atkM: 0.55, castEvery: 4.4,
      skills: [sk('Hải Thần Kích', 'Sea God Halberd', 'hit', 3.0, 1.4), sk('Long Cung Kết Giới', 'Palace Barrier', 'reflect', 0, 1.4, { dur: 4 }), sk('Đại Hồng Thủy', 'Great Flood', 'dot', 1.2, 1.5, { v: 0.6, dur: 5 }), sk('Long Uy', 'Dragon Might', 'bind', 1.4, 1.3, { dur: 1.6 })],
      phases: [P2('Biển cả cuồng nộ', 'The sea rages', { slow: 0.25, dot: 0.004 }), P3('Long Quân xuất thủ', 'The Dragon Lord strikes', 1.55, 1.35)],
      reward: { perm: { hp: 0.08, atk: 0.08 }, stones: 900 }, items: { vi: 'Đông Hải Long Ấn', en: 'East Sea Dragon Seal' } },

    /* ===== MINI BOSS — hồi sinh 10 phút ===== */
    { id: 'mangxa', tier: 'mini', region: 'bacbo', icon: '🐍', el: 'moc', hVi: 'Mộc / Độc', hEn: 'Wood / Poison', vi: 'Mãng Xà Tinh', en: 'Python Demon',
      dVi: 'Cự xà trong truyền thuyết Thạch Sanh, đòi người cống nạp hằng năm.', dEn: 'The giant python from the Thạch Sanh legend, demanding yearly sacrifices.',
      hpM: 2.4, atkM: 0.4, castEvery: 6,
      skills: [sk('Quấn Mồi', 'Coil', 'bind', 1.2, 1.4, { dur: 1.4 }), sk('Nọc Mãng', 'Python Venom', 'dot', 0.8, 1.4, { v: 0.35, dur: 4 })],
      phases: [P3('Mãng xà nổi điên', 'The python goes wild', 1.35, 1.25)],
      reward: { perm: { hp: 0.03 }, stones: 200 }, items: { vi: 'Mãng Xà Đảm', en: 'Python Gall' } },
    { id: 'chantinh', tier: 'mini', region: 'thanhnghe', icon: '👹', el: 'tho', hVi: 'Thổ / Yêu', hEn: 'Earth / Demon', vi: 'Chằn Tinh', en: 'Chằn Tinh Ogre',
      dVi: 'Yêu vật cổ đại săn người, thân thể cường tráng và có thể tái sinh.', dEn: 'An ancient man-hunting ogre with a mighty body that regenerates.',
      hpM: 2.8, atkM: 0.44, castEvery: 5.5,
      skills: [sk('Chùy Đá', 'Stone Club', 'hit', 2.4, 1.5), sk('Tái Sinh', 'Regenerate', 'heal', 0, 1.6, { v: 0.1 })],
      phases: [P3('Chằn Tinh cuồng nộ', 'The ogre rages', 1.4, 1.25)],
      reward: { perm: { atk: 0.04, hp: 0.03 }, stones: 300 }, items: { vi: 'Chằn Tinh Cốt', en: 'Ogre Bone' } },
    { id: 'daibang', tier: 'mini', region: 'namtrung', icon: '🦅', el: 'moc', hVi: 'Phong / Không', hEn: 'Wind / Sky', vi: 'Đại Bàng Tinh', en: 'Giant Eagle Demon',
      dVi: 'Hung điểu khổng lồ chuyên bắt người và linh thú, bá chủ bầu trời.', dEn: 'A monstrous bird that snatches people and spirit beasts, master of the sky.',
      hpM: 3.0, atkM: 0.48, castEvery: 4.8,
      skills: [sk('Bổ Nhào', 'Dive', 'hit', 2.6, 1.3), sk('Cuồng Phong', 'Gale', 'bind', 1.2, 1.4, { dur: 1.5 })],
      phases: [P3('Không chiến', 'Aerial assault', 1.45, 1.3)],
      reward: { perm: { spd: 0.06, atk: 0.04 }, stones: 400 }, items: { vi: 'Đại Bàng Vũ', en: 'Giant Eagle Feather' } },
  ];

  /* ===== Vô Cực: boss chặn đường sinh tự động cho mỗi cảnh giới vô tận ===== */
  const VC = [
    ['👤', 'Hư Không Ma Ảnh', 'Void Phantom', 'thuy'], ['😈', 'Vạn Kiếp Tâm Ma', 'Myriad Calamity Demon', 'hoa'],
    ['🦣', 'Cổ Hoang Cự Thú', 'Ancient Wild Behemoth', 'tho'], ['🗡', 'Thiên Ngoại Thần Tướng', 'Outer-Heaven General', 'kim'], ['🐉', 'Diệt Thế Ma Long', 'World-Ending Dragon', 'moc'],
  ];
  // v1.5: Đạo Cảnh Chủ — boss cuối mỗi Đạo Cảnh (tầng 5, 10, … 40), mạnh hơn và có thêm 1 Ác Tính
  const LORDS = {
    1: ['🐲', 'Vô Cực Ma Long Chi Tổ', 'Ancestral Dragon of the Limitless', 'moc', 'Tổ của mọi ma long, canh giữ cửa ra của Vô Cực.', 'Ancestor of all demon dragons, guarding the exit of the Limitless.'],
    2: ['🧙', 'Hỗn Nguyên Lão Tổ', 'Elder of Primal Unity', 'tho', 'Lão tổ đã hợp nhất âm dương từ trước khi có Huyền Việt.', 'An elder who merged yin and yang before Huyền Việt existed.'],
    3: ['🦄', 'Hồng Mông Kỳ Lân', 'Qilin of the Primordial Mist', 'hoa', 'Thánh thú sinh ra từ màn sương đầu tiên của trời đất.', 'A holy beast born from the first mist of the world.'],
    4: ['⚔', 'Thái Hư Kiếm Đế', 'Sword Emperor of the Great Void', 'kim', 'Một kiếm chém đứt thời gian.', 'One stroke of his sword cuts time.'],
    5: ['🌺', 'Tạo Hóa Ảnh Mẫu', 'Shadow Mother of Creation', 'moc', 'Cái bóng của đấng tạo hóa, sinh ra vạn vật rồi nuốt lại.', 'The shadow of creation, birthing all things and devouring them again.'],
    6: ['☸', 'Luân Hồi Chuyển Thế Vương', 'King of the Turning Wheel', 'thuy', 'Kẻ xoay bánh xe luân hồi, phán ai được tái sinh.', 'He turns the wheel of rebirth and judges who returns.'],
    7: ['⏳', 'Vĩnh Hằng Thời Thần', 'Eternal Lord of Time', 'tho', 'Thần thời gian — đánh bại ngài nghĩa là vượt khỏi năm tháng.', 'The god of time: to defeat him is to step beyond the years.'],
    8: ['👿', 'Chí Tôn Thiên Ma', 'Supreme Heavenly Demon', 'hoa', 'Ma đầu ngồi trên đỉnh Vô Cực, chờ kẻ đến thay thế mình.', 'The demon on the summit of the Limitless, waiting for a successor.'],
  };
  HV.REALMS.forEach((r, i) => {
    if (!r.endless) return;
    const n = r.endless, lord = LORDS[n / 5];
    const v = lord || VC[(n - 1) % VC.length];
    const ln = HV.VC_LINES[r.line] || HV.VC_LINES[0];
    HV.BOSSES.push({ id: 'vocuc' + n, tier: 'gate', gate: i, icon: v[0], el: v[3], hVi: lord ? 'Đạo Cảnh Chủ' : 'Vô Cực', hEn: lord ? 'Stage Lord' : 'Limitless', lord: !!lord,
      vi: lord ? '👑 ' + v[1] : v[1] + ' · ' + r.vi, en: lord ? '👑 ' + v[2] : v[2] + ' · ' + r.en, aVi: r.vi, aEn: r.en,
      dVi: lord ? v[4] : 'Kẻ canh giữ ' + r.vi + ' (Vô Cực tầng ' + n + ').', dEn: lord ? v[5] : 'Guardian of ' + r.en + ' (Limitless layer ' + n + ').',
      hpM: 6.5 + 0.1 * n, atkM: 0.62 + 0.004 * n, castEvery: 3.8,
      skills: [sk('Hư Không Trảm', 'Void Slash', 'hit', 3.2, 1.3), sk('Vô Cực Phong Ấn', 'Limitless Seal', 'seal', 1.6, 1.4, { dur: 5 }), sk('Hỗn Độn Hồi Nguyên', 'Chaos Restore', 'heal', 0, 1.8, { v: 0.06 }), sk('Diệt Thế Khí', 'Doom Qi', 'dot', 1.4, 1.3, { v: 0.55, dur: 5 })],
      phases: [P2('Hư không sụp đổ', 'The void collapses', { dot: 0.006, fog: 1 }), P3('Vô Cực chi lực', 'Power of the Limitless', 1.65, 1.45), P4('Tận Thế', 'The End', sk('Tận Thế', 'Apocalypse', 'ult', 5.6, 1.9, { unint: true }))],
      reward: { perm: { hp: 0.05, atk: 0.05, def: 0.05 }, stones: 2000, sxp: 150 }, items: { vi: 'Vô Cực Tinh Thạch', en: 'Limitless Star Stone' } });
  });

  HV.BOSS_TIER = {
    elite: { vi: 'Tinh Anh', en: 'Elite', color: '#9fe3d0' },
    mini: { vi: 'Mini Boss', en: 'Mini Boss', color: '#5cb6f0', respawn: 600 },
    regional: { vi: 'Boss Khu Vực', en: 'Regional Boss', color: '#b59cff', respawn: 1800 },
    gate: { vi: 'Boss Chặn Đường', en: 'Gate Boss', color: '#ff7d6a' },
    final: { vi: 'Boss Cuối', en: 'Final Boss', color: '#ffd76a' },
  };
})(typeof window !== 'undefined' ? window : globalThis);
