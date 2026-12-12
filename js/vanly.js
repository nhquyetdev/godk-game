/* ============================================================
 * HUYỀN VIỆT — BẢN ĐỒ 5: VẠN LÝ HÀNH (v2.2)
 * Con cháu Lạc Hồng bôn ba khắp châu Á. Mở ở Vô Cực · Tứ Cảnh (cảnh giới 28),
 * nhưng sức mạnh & phần thưởng TỰ THEO người chơi → vẫn đáng đi kể cả khi đã ở Hồng Hoang.
 *  - 12 khu vực, mở LẦN LƯỢT: diệt Thủ Hộ Thần Thoại khu trước mới qua được khu sau (tính trọn đời).
 *  - Boss tier 'legend' (Thần Thoại): sức mạnh ≈ tầng tháp = kỷ lục tháp × hệ số (≤ 0.93) + sàn tối thiểu.
 *  - Thần Thú Du Hành: thỉnh thoảng một boss thần thoại xuất hiện ngẫu nhiên ở một khu đã mở, ~15 phút.
 *  - Viễn Chinh: gửi Ma Thú (không mang theo / không cưỡi) đi 1/4/8 giờ, về mang Yêu Đan, vật liệu, trứng.
 * Nạp SAU diangu.js, TRƯỚC mathu.js (để loài Ma Thú tự sinh từ quái khu vực).
 * Thêm khu vực: thêm vào cuối REG + GUARD (cùng thứ tự), không chèn giữa (mở lần lượt theo chỉ số).
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;
  const sk = (vi, en, kind, m, cast, x) => Object.assign({ vi, en, kind, m, cast }, x || {});
  HV.MAP5_REALM = 28; // Vô Cực · Tứ Cảnh
  const now = () => Date.now();

  HV.BOSS_TIER.legend = { vi: 'Thần Thoại', en: 'Myth', color: '#ff9f43', respawn: 2 * 3600 };

  /* ---------- khu vực ---------- */
  const R = (id, short, shortEn, vi, en, fVi, fEn, rVi, rEn, el, pos, lbl) => ({ id, short, shortEn, vi, en, fVi, fEn, rVi, rEn, el, pos, lbl: lbl || [0, 24], realm: HV.MAP5_REALM, stoneX: 1, map: 5 });
  const REG = [
    R('vl_ainam', 'Ải Nam', 'Southern Pass', 'Ải Nam Quan', 'Southern Pass', 'Cửa ải đầu tiên khi rời đất Việt', 'The first pass when leaving the land of Việt', 'Đá biên ải', 'Frontier stone', ['tho', 'moc'], [430, 410]),
    R('vl_truonggiang', 'Trường Giang', 'Long River', 'Trường Giang · Tam Hiệp', 'Long River · Three Gorges', 'Sông dài vạn dặm, ba hẻm núi dựng đứng', 'A river ten thousand li long through three sheer gorges', 'Thủy tinh hẻm núi', 'Gorge water crystals', ['thuy', 'moc'], [455, 325]),
    R('vl_thaison', 'Thái Sơn', 'Mount Tai', 'Thái Sơn · Đông Nhạc', 'Mount Tai · Eastern Peak', 'Ngọn núi nơi vua chúa xưa tế trời', 'The mountain where ancient kings offered to heaven', 'Thái Sơn thạch', 'Taishan stone', ['tho', 'hoa'], [495, 240]),
    R('vl_caoly', 'Cao Ly', 'Goryeo', 'Cao Ly · Bạch Đầu Sơn', 'Goryeo · White-Head Mountain', 'Núi lửa tuyết phủ với hồ trời trên đỉnh', 'A snow-capped volcano with a heavenly lake at its top', 'Thiên Trì thủy', 'Heaven Lake water', ['thuy', 'kim'], [552, 180], [10, 4]),
    R('vl_phutang', 'Phù Tang', 'Fusang', 'Phù Tang · Xuất Vân', 'Fusang · Izumo', 'Đảo nơi mặt trời mọc, mây không bao giờ tan', 'Isles of the rising sun where the clouds never part', 'Ngọc ngọc thần', 'Magatama jade', ['thuy', 'hoa'], [588, 268], [-12, 4]),
    R('vl_mongco', 'Mông Cổ', 'Mongolia', 'Thảo Nguyên Mông Cổ', 'Mongolian Steppe', 'Cỏ xanh tới chân trời, gió không ngừng thổi', 'Grass to the horizon and a wind that never stops', 'Phong thạch thảo nguyên', 'Steppe wind stones', ['moc', 'kim'], [430, 118]),
    R('vl_tayvuc', 'Tây Vực', 'Western Regions', 'Tây Vực · Lâu Lan Cổ Thành', 'Western Regions · Ruins of Loulan', 'Thành cổ bị cát vùi trên con đường tơ lụa', 'A buried city on the Silk Road', 'Hoàng sa cổ', 'Ancient golden sand', ['tho', 'hoa'], [270, 150]),
    R('vl_conlon', 'Côn Lôn', 'Kunlun', 'Côn Lôn Sơn', 'Kunlun Mountains', 'Dãy núi tổ của vạn núi', 'The ancestor of all mountains', 'Côn Lôn ngọc', 'Kunlun jade', ['kim', 'thuy'], [262, 240]),
    R('vl_tuyetvuc', 'Tuyết Vực', 'Snow Realm', 'Tuyết Vực · Nóc Nhà Thế Giới', 'Snow Realm · Roof of the World', 'Băng tuyết quanh năm, không khí loãng tới nghẹt thở', 'Eternal snow and air thin enough to choke', 'Tuyết liên', 'Snow lotus', ['thuy'], [190, 305]),
    R('vl_hangha', 'Hằng Hà', 'Ganges', 'Hằng Hà Sa Số', 'The Ganges', 'Dòng sông có cát nhiều như sao trời', 'A river with as many grains of sand as stars', 'Hằng sa', 'Ganges sand', ['thuy', 'hoa'], [160, 395]),
    R('vl_batu', 'Ba Tư', 'Persia', 'Ba Tư · Lửa Cổ', 'Persia · Ancient Fire', 'Vùng đất của những ngọn lửa cháy ngàn năm', 'A land of fires that have burned for a thousand years', 'Hỏa tinh Ba Tư', 'Persian fire crystals', ['hoa', 'kim'], [62, 250], [0, 24]),
    R('vl_batchu', 'Bất Chu', 'Buzhou', 'Bất Chu Sơn Tàn Tích', 'Ruins of Mount Buzhou', 'Cột chống trời đã gãy, trời nghiêng từ đó', 'The broken pillar of heaven; the sky has tilted ever since', 'Hỗn độn khí', 'Chaos qi', ['thuy', 'hoa', 'moc'], [330, 62]),
  ];
  // thứ tự mở: khu i cần diệt Thủ Hộ khu i-1
  REG.forEach((r, i) => {
    r.idx = i;
    r.open = (s) => i === 0 || ((s.bossKills || {})['vg_' + REG[i - 1].id.slice(3)] || 0) > 0;
    r.mobP = 1.15 + 0.025 * i; // quái mạnh hơn bản đồ thường một chút, tăng theo khu
    r.tierOf = () => (LS ? bestTier(LS) : 2); // thưởng Ma Thú/vật liệu theo bản đồ cao nhất đã mở
  });
  HV.REGIONS.push(...REG);
  HV.UNLOCKS.push({ realm: HV.MAP5_REALM, vi: '🏮 Vạn Lý Hành', en: '🏮 The Long Journey' });

  /* tu luyện ở Vạn Lý Hành theo khu tốt nhất bạn đã mở ở các bản đồ khác (×0.85 → ×1.07) */
  let LS = null;
  const bestTier = (s) => Math.min(5, Math.max(2, ...HV.MAPS.filter((m) => m.id !== 5 && m.id !== 7 && m.open(s)).map((m) => m.id))); // mapM chỉ có tới 5
  const bestOpen = (s) => {
    let b = 1;
    HV.REGIONS.forEach((r) => { if (r.map !== 5 && r.map !== 7 && r.cultX > b && HV.Map.regionOpen(s, r)) b = r.cultX; });
    return b;
  };
  REG.forEach((r, i) => {
    Object.defineProperty(r, 'cultX', { get: () => (LS ? bestOpen(LS) : 3) * (0.85 + 0.02 * i), enumerable: true });
    Object.defineProperty(r, 'stoneX', { get: () => (LS ? bestOpen(LS) : 3) * (0.85 + 0.02 * i), enumerable: true });
  });

  /* ---------- yêu thú (→ loài Ma Thú) ---------- */
  const mob = (icon, vi, en, el, skill) => ({ icon, vi, en, el, skill });
  Object.assign(HV.MOBS, {
    vl_ainam: { list: [mob('🐗', 'Sơn Trư Biên Ải', 'Frontier Boar', 'tho'), mob('🦅', 'Ưng Ải', 'Pass Hawk', 'kim'), mob('🐒', 'Hầu Đá', 'Stone Monkey', 'tho')], elite: mob('🐅', 'Hổ Biên Cương', 'Border Tiger', 'kim', sk('Hổ Vồ', 'Tiger Pounce', 'hit', 3.2, 1.3)) },
    vl_truonggiang: { list: [mob('🐊', 'Ngạc Giang', 'River Croc', 'thuy'), mob('🐟', 'Tầm Ngư Cổ', 'Ancient Sturgeon', 'thuy'), mob('🐒', 'Viên Tam Hiệp', 'Gorge Gibbon', 'moc')], elite: mob('🐉', 'Giao Long Tam Hiệp', 'Gorge Jiao', 'thuy', sk('Cuộn Sóng', 'Rolling Wave', 'bind', 1.8, 1.3, { dur: 2 })) },
    vl_thaison: { list: [mob('🐐', 'Sơn Dương Đá', 'Rock Goat', 'tho'), mob('🦚', 'Cẩm Kê', 'Golden Pheasant', 'hoa'), mob('🐍', 'Thạch Mãng', 'Stone Python', 'tho')], elite: mob('🦁', 'Thạch Sư Đông Nhạc', 'Eastern Peak Lion', 'tho', sk('Sư Hống', 'Lion Roar', 'seal', 1.6, 1.3, { dur: 4 })) },
    vl_caoly: { list: [mob('🐻', 'Hắc Hùng Bạch Đầu', 'White-Head Bear', 'tho'), mob('🦌', 'Mai Hoa Lộc', 'Sika Deer', 'moc'), mob('🦊', 'Hồ Tuyết', 'Snow Fox', 'thuy')], elite: mob('🐯', 'Bạch Hổ Bắc Sơn', 'Northern White Tiger', 'kim', sk('Bạch Hổ Trảo', 'White Claw', 'hit', 3.4, 1.3)) },
    vl_phutang: { list: [mob('🦝', 'Hóa Ly', 'Shapeshift Tanuki', 'moc'), mob('🐸', 'Thiềm Thừ Thần', 'Spirit Toad', 'thuy'), mob('👺', 'Tiểu Quỷ Mặt Đỏ', 'Red-Faced Imp', 'hoa')], elite: mob('🦊', 'Hồ Tiên Bạch', 'White Fox Spirit', 'hoa', sk('Hồ Hỏa', 'Foxfire', 'dot', 1.5, 1.3, { v: 0.6, dur: 5 })) },
    vl_mongco: { list: [mob('🐺', 'Thảo Nguyên Lang', 'Steppe Wolf', 'kim'), mob('🐎', 'Hãn Huyết Mã', 'Blood-Sweat Horse', 'hoa'), mob('🦅', 'Kim Điêu', 'Golden Eagle', 'kim')], elite: mob('🐺', 'Thương Lang Vương', 'Grey Wolf King', 'kim', sk('Lang Quần', 'Wolf Pack', 'hit', 3.4, 1.3)) },
    vl_tayvuc: { list: [mob('🐫', 'Lạc Đà Sa Mạc', 'Desert Camel', 'tho'), mob('🦂', 'Hạt Tử Lâu Lan', 'Loulan Scorpion', 'tho'), mob('🧟', 'Cương Thi Cổ Thành', 'Ruin Jiangshi', 'thuy')], elite: mob('🌪', 'Sa Ma Bão Cát', 'Sandstorm Demon', 'tho', sk('Bão Cát', 'Sandstorm', 'seal', 1.6, 1.3, { dur: 4 })) },
    vl_conlon: { list: [mob('🐆', 'Tuyết Báo Côn Lôn', 'Kunlun Leopard', 'kim'), mob('🦄', 'Lục Giác Lộc', 'Six-Horned Deer', 'moc'), mob('🪶', 'Thanh Điểu', 'Azure Bird', 'kim')], elite: mob('🐲', 'Lục Ngô', 'Luwu Guardian', 'kim', sk('Hổ Thân Cửu Vĩ', 'Nine-Tailed Strike', 'hit', 3.6, 1.3)) },
    vl_tuyetvuc: { list: [mob('🐐', 'Lam Dương', 'Blue Sheep', 'thuy'), mob('🦬', 'Mao Ngưu', 'Wild Yak', 'tho'), mob('🦅', 'Thứu Tuyết Sơn', 'Snow Vulture', 'kim')], elite: mob('🐻‍❄️', 'Tuyết Sơn Hùng', 'Snow Mountain Bear', 'thuy', sk('Lở Tuyết', 'Avalanche', 'bind', 2.0, 1.4, { dur: 2 })) },
    vl_hangha: { list: [mob('🐘', 'Bạch Tượng', 'White Elephant', 'tho'), mob('🐍', 'Hổ Mang Chúa', 'King Cobra', 'thuy'), mob('🐒', 'Hầu Vương Rừng', 'Langur Lord', 'moc')], elite: mob('🐍', 'Xà Thần Bảy Đầu', 'Seven-Hooded Serpent', 'thuy', sk('Thất Độc', 'Sevenfold Venom', 'dot', 1.6, 1.3, { v: 0.7, dur: 5 })) },
    vl_batu: { list: [mob('🦁', 'Sư Tử Ba Tư', 'Persian Lion', 'hoa'), mob('🧞', 'Hỏa Linh', 'Fire Djinn', 'hoa'), mob('🦂', 'Nhân Hạt', 'Scorpion Man', 'kim')], elite: mob('🦅', 'Thần Điểu Lửa', 'Fire Bird', 'hoa', sk('Lửa Cổ', 'Ancient Flame', 'dot', 1.7, 1.3, { v: 0.7, dur: 5 })) },
    vl_batchu: { list: [mob('🌀', 'Hỗn Độn Linh', 'Chaos Wisp', 'thuy'), mob('🗿', 'Cự Nhân Thiên Trụ', 'Pillar Giant', 'tho'), mob('🐉', 'Long Tàn', 'Broken Dragon', 'moc')], elite: mob('⚡', 'Thiên Khuyết Thú', 'Sky-Rift Beast', 'moc', sk('Trời Nghiêng', 'Sky Tilts', 'hit', 3.8, 1.4)) },
  });

  /* ---------- 12 Thủ Hộ Thần Thoại ---------- */
  const ph = (ult) => [
    { at: 0.78, vi: 'Thần thoại thức tỉnh', en: 'The myth awakens', env: { dot: 0.006 } },
    { at: 0.52, vi: 'Hiện nguyên hình', en: 'True form revealed', power: { atk: 1.7, cast: 1.45 } },
    { at: 0.3, vi: 'Thượng cổ thần lực', en: 'Ancient power', power: { atk: 1.2, cast: 1.15 }, env: { slow: 0.25 } },
    { at: 0.12, vi: 'Tuyệt Kỹ', en: 'Ultimate', ult },
  ];
  const GUARD = [
    { icon: '🐗', el: 'tho', vi: 'Đào Ngột', en: 'Taowu', hVi: 'Hung Thú', hEn: 'Fiend',
      dVi: 'Một trong Tứ Hung thời thượng cổ: thân hổ, mặt người, nanh heo rừng, ngang bướng không chịu khuất phục.', dEn: 'One of the Four Fiends: tiger body, human face, boar tusks, stubborn beyond reason.',
      skills: [sk('Ngang Ngược', 'Unruly Charge', 'hit', 3.6, 1.3), sk('Nanh Độc', 'Tusk Gore', 'dot', 1.5, 1.3, { v: 0.6, dur: 5 }), sk('Bất Khuất', 'Unyielding', 'buff', 0, 1.4, { v: 0.5, dur: 6 })], ult: sk('Tứ Hung Nhất Kích', 'Fiend Strike', 'ult', 6.0, 1.9, { unint: true }) },
    { icon: '🐍', el: 'thuy', vi: 'Tương Liễu Cửu Đầu', en: 'Xiangliu, the Nine-Headed', hVi: 'Hồng Thủy', hEn: 'Flood',
      dVi: 'Mãng xà chín đầu, nơi nó đi qua đất hóa đầm lầy, nước độc không ai uống được.', dEn: 'A nine-headed serpent; where it passes the land becomes poisoned marsh.',
      skills: [sk('Cửu Đầu Phun Độc', 'Nine-Head Venom', 'dot', 1.7, 1.3, { v: 0.7, dur: 5 }), sk('Hồng Thủy', 'Great Flood', 'bind', 2.0, 1.4, { dur: 2 }), sk('Cắn Xé', 'Rend', 'hit', 3.8, 1.3)], ult: sk('Cửu Đầu Hợp Kích', 'Nine Heads As One', 'ult', 6.4, 1.9, { unint: true }) },
    { icon: '👹', el: 'tho', vi: 'Thao Thiết', en: 'Taotie', hVi: 'Hung Thú', hEn: 'Fiend',
      dVi: 'Kẻ tham ăn nhất trong Tứ Hung — ăn đến mức nuốt luôn cả thân mình, chỉ còn cái đầu khổng lồ.', dEn: 'The greediest of the Four Fiends — it ate so much it devoured its own body.',
      skills: [sk('Nuốt Chửng', 'Devour', 'hit', 3.8, 1.3), sk('Tham Lam', 'Greed', 'heal', 0, 1.8, { v: 0.05 }), sk('Miệng Vực', 'Abyss Maw', 'seal', 1.7, 1.3, { dur: 5 })], ult: sk('Thôn Thiên', 'Swallow Heaven', 'ult', 6.6, 1.9, { unint: true }) },
    { icon: '🐂', el: 'kim', defM: 1.4, vi: 'Bulgasari · Thực Thiết Thú', en: 'Bulgasari, the Iron-Eater', hVi: 'Bất Tử', hEn: 'Undying',
      dVi: 'Quái thú ăn sắt, càng ăn càng lớn; tên nó nghĩa là "không thể giết".', dEn: 'A beast that eats iron and grows with every bite; its name means "cannot be killed".',
      skills: [sk('Nhai Sắt', 'Iron Chew', 'hit', 3.8, 1.3), sk('Giáp Sắt', 'Iron Hide', 'buff', 0, 1.4, { v: 0.6, dur: 6 }), sk('Giẫm Nát', 'Trample', 'bind', 2.0, 1.4, { dur: 2 })], ult: sk('Bất Khả Sát', 'Unkillable', 'ult', 6.6, 1.9, { unint: true }) },
    { icon: '🐉', el: 'thuy', vi: 'Bát Kỳ Đại Xà', en: 'Yamata no Orochi', hVi: 'Bát Đầu', hEn: 'Eight Heads',
      dVi: 'Rắn tám đầu tám đuôi, thân dài phủ tám thung lũng tám ngọn đồi, mắt đỏ như anh đào chín.', dEn: 'Eight heads and eight tails, spanning eight valleys and eight hills, eyes red as ripe cherries.',
      skills: [sk('Bát Đầu Cắn', 'Eight Bites', 'hit', 4.0, 1.3), sk('Rượu Độc', 'Poisoned Sake', 'dot', 1.7, 1.3, { v: 0.7, dur: 5 }), sk('Bát Vĩ Quấn', 'Eight-Tail Coil', 'bind', 2.2, 1.4, { dur: 2.2 })], ult: sk('Bát Kỳ Diệt', 'Eightfold Ruin', 'ult', 6.8, 1.9, { unint: true }) },
    { icon: '👿', el: 'kim', vi: 'Mangus · Đa Đầu Ma', en: 'Mangus, the Many-Headed', hVi: 'Ma Vương', hEn: 'Ogre King',
      dVi: 'Ác ma nhiều đầu của thảo nguyên trong sử thi du mục, mỗi đầu một giọng nói.', dEn: 'The many-headed ogre of steppe epics; every head speaks with its own voice.',
      skills: [sk('Đa Đầu Hống', 'Many-Voiced Roar', 'seal', 1.8, 1.3, { dur: 5 }), sk('Chùy Thảo Nguyên', 'Steppe Mace', 'hit', 4.0, 1.3), sk('Gió Bấc', 'North Wind', 'dot', 1.6, 1.3, { v: 0.65, dur: 5 })], ult: sk('Vạn Đầu Loạn', 'Thousand-Head Chaos', 'ult', 6.8, 1.9, { unint: true }) },
    { icon: '☀', el: 'hoa', vi: 'Hạn Bạt', en: 'Hanba, Drought Demon', hVi: 'Hạn Hán', hEn: 'Drought',
      dVi: 'Nơi Hạn Bạt xuất hiện, ngàn dặm không một giọt mưa. Lâu Lan bị chôn vì nó.', dEn: 'Where the Hanba walks, no rain falls for a thousand li. Loulan was buried because of it.',
      skills: [sk('Khô Kiệt', 'Wither', 'dot', 1.8, 1.3, { v: 0.75, dur: 6 }), sk('Nắng Thiêu', 'Searing Sun', 'hit', 4.0, 1.3), sk('Cát Chôn', 'Sand Burial', 'bind', 2.0, 1.4, { dur: 2 })], ult: sk('Xích Địa Thiên Lý', 'Thousand-Li Scorched Earth', 'ult', 7.0, 1.9, { unint: true }) },
    { icon: '🐅', el: 'kim', vi: 'Cùng Kỳ', en: 'Qiongqi', hVi: 'Hung Thú', hEn: 'Fiend',
      dVi: 'Hổ có cánh trong Tứ Hung, bảo vệ kẻ ác và ăn thịt người ngay thẳng.', dEn: 'The winged tiger of the Four Fiends that protects the wicked and devours the honest.',
      skills: [sk('Dực Hổ Kích', 'Winged Strike', 'hit', 4.2, 1.3), sk('Đảo Thị Phi', 'Twist Right and Wrong', 'seal', 1.8, 1.3, { dur: 6 }), sk('Gió Côn Lôn', 'Kunlun Gale', 'bind', 2.0, 1.3, { dur: 2 })], ult: sk('Cùng Kỳ Thiên Phạt', 'Qiongqi Judgement', 'ult', 7.2, 1.9, { unint: true }) },
    { icon: '🦍', el: 'thuy', vi: 'Tuyết Nhân Vương', en: 'Yeti King', hVi: 'Tuyết Sơn', hEn: 'Snow Peak',
      dVi: 'Bóng khổng lồ trong bão tuyết mà người leo núi chỉ kịp thấy dấu chân.', dEn: 'A giant shadow in the blizzard; climbers only ever see its footprints.',
      skills: [sk('Lở Tuyết', 'Avalanche', 'bind', 2.2, 1.4, { dur: 2.2 }), sk('Băng Quyền', 'Ice Fist', 'hit', 4.2, 1.3), sk('Bão Tuyết', 'Blizzard', 'seal', 1.8, 1.4, { dur: 6 })], ult: sk('Nóc Nhà Sụp Đổ', 'Roof of the World Falls', 'ult', 7.2, 1.9, { unint: true }) },
    { icon: '🐲', el: 'thuy', vi: 'Vritra · Hạn Long', en: 'Vritra, the Withholder', hVi: 'A Tu La', hEn: 'Asura',
      dVi: 'Cự long cuộn quanh núi, giam hết nước của thế gian trong thân mình.', dEn: 'The great serpent coiled around the mountain, holding all the world\'s waters captive.',
      skills: [sk('Giam Nước', 'Hold the Waters', 'seal', 2.0, 1.4, { dur: 6 }), sk('Cuộn Núi', 'Mountain Coil', 'bind', 2.2, 1.4, { dur: 2.2 }), sk('Long Vĩ', 'Dragon Tail', 'hit', 4.4, 1.3), sk('Khô Hạn', 'Drought', 'dot', 1.7, 1.3, { v: 0.7, dur: 5 })], ult: sk('Vạn Thủy Quy Nhất', 'All Waters As One', 'ult', 7.4, 1.9, { unint: true }) },
    { icon: '🐉', el: 'hoa', vi: 'Azhi Dahaka · Tam Đầu Long', en: 'Azhi Dahaka, the Three-Headed', hVi: 'Ác Long', hEn: 'Fiend Dragon',
      dVi: 'Rồng ba đầu sáu mắt, mang trong mình ngàn phép thuật; bị xích dưới núi lửa đến tận thế.', dEn: 'A three-headed, six-eyed dragon of a thousand spells, chained beneath a volcano until the end of days.',
      skills: [sk('Tam Đầu Hỏa', 'Triple Fire', 'dot', 1.9, 1.3, { v: 0.8, dur: 5 }), sk('Thiên Phép', 'Thousand Spells', 'seal', 2.0, 1.3, { dur: 6 }), sk('Long Trảo', 'Dragon Claw', 'hit', 4.6, 1.3), sk('Xích Vỡ', 'Chains Break', 'buff', 0, 1.4, { v: 0.6, dur: 6 })], ult: sk('Tận Thế Hỏa', 'End-Times Fire', 'ult', 7.6, 1.9, { unint: true }) },
    { icon: '🌀', el: null, hpX: 1.45, vi: 'Hỗn Độn', en: 'Hundun, Primal Chaos', hVi: 'Hung Thú Tối Thượng', hEn: 'Supreme Fiend',
      dVi: 'Kẻ cuối của Tứ Hung: không mặt, không mắt, không tai — chỉ có hỗn độn. Bất Chu Sơn gãy trong trận chiến với nó.', dEn: 'The last of the Four Fiends: no face, no eyes, no ears — only chaos. Mount Buzhou broke in the battle against it.',
      skills: [sk('Vô Diện', 'Faceless', 'seal', 2.2, 1.3, { dur: 6 }), sk('Hỗn Độn Triều', 'Chaos Tide', 'dot', 2.0, 1.3, { v: 0.85, dur: 5 }), sk('Thiên Trụ Gãy', 'Pillar Breaks', 'hit', 4.8, 1.4), sk('Vô Hình', 'Formless', 'heal', 0, 1.8, { v: 0.05 })], ult: sk('Trời Nghiêng Đất Lệch', 'Heaven Tilts', 'ult', 8.0, 1.9, { unint: true }) },
  ];
  // sức mạnh ≈ tầng tháp: max(sàn, kỷ lục tháp × hệ số) — hệ số ≤ 0.88 để luôn thắng được nếu đủ mạnh
  const gK = (i) => ({ min: 5 + 3 * i, ratio: 0.55 + 0.03 * i });
  const LEG = [];
  GUARD.forEach((d, i) => {
    const r = REG[i], id = 'vg_' + r.id.slice(3);
    const b = { id, tier: 'legend', region: r.id, gi: i, icon: d.icon, el: d.el, defM: d.defM, hVi: d.hVi, hEn: d.hEn, vi: d.vi, en: d.en, dVi: d.dVi, dEn: d.dEn,
      affixes: HV.pickAffixes(7300 + i * 17, 2 + Math.floor(i / 4)), castEvery: 3.2, skills: d.skills, phases: ph(d.ult), hpM: 1, atkM: 1, hpX: d.hpX || 1.3, atkX: 1,
      k: gK(i), reward: { tuvi: 900 + 150 * i, stones: 3000 + 600 * i, perm: { hp: 0.03 + 0.004 * i, atk: 0.03 + 0.004 * i } }, items: { vi: 'Thần Thoại Ấn', en: 'Myth Seal' },
      mtEgg: { ch: 0.1, min: 2, sp: 'vl_' + id, reg: r.id } };
    LEG.push(b);
    HV.MT_EXTRA_SPECIES = HV.MT_EXTRA_SPECIES || [];
    HV.MT_EXTRA_SPECIES.push({ id: 'vl_' + id, region: r.id, boss: id, icon: d.icon, vi: d.vi.split(' · ')[0], en: d.en.split(',')[0], el: d.el, base: 2.2 + 0.08 * i, w: 0 });
  });

  /* ---------- Thần Thú Du Hành (xuất hiện ngẫu nhiên) ---------- */
  const WANDER = [
    { id: 'ngumavuong', home: 'vl_tayvuc', icon: '🐃', el: 'hoa', vi: 'Ngưu Ma Vương', en: 'Bull Demon King', dVi: 'Đại vương yêu ma của Hỏa Diệm Sơn, sức địch vạn quân.', dEn: 'The great demon king of the Flaming Mountains, strong as ten thousand soldiers.',
      skills: [sk('Hỗn Thiết Côn', 'Iron Cudgel', 'hit', 4.4, 1.3), sk('Hỏa Diệm Sơn', 'Flaming Mountains', 'dot', 1.9, 1.3, { v: 0.8, dur: 5 }), sk('Ngưu Ma Hống', 'Bull Roar', 'seal', 1.9, 1.3, { dur: 5 })], ult: sk('Đại Lực Ngưu Ma', 'Mighty Bull', 'ult', 7.8, 1.9, { unint: true }) },
    { id: 'bachcot', home: 'vl_thaison', icon: '💀', el: 'thuy', vi: 'Bạch Cốt Tinh', en: 'White Bone Demon', dVi: 'Yêu tinh xương trắng, ba lần hóa người để lừa kẻ qua đường.', dEn: 'The white-bone demon who took human form three times to deceive travellers.',
      skills: [sk('Tam Biến', 'Three Guises', 'seal', 2.0, 1.3, { dur: 6 }), sk('Cốt Trảo', 'Bone Claw', 'hit', 4.2, 1.3), sk('Thi Khí', 'Corpse Miasma', 'dot', 1.8, 1.3, { v: 0.75, dur: 5 })], ult: sk('Bạch Cốt Vạn Trượng', 'Bone Avalanche', 'ult', 7.6, 1.9, { unint: true }) },
    { id: 'gumiho', home: 'vl_caoly', icon: '🦊', el: 'hoa', vi: 'Gumiho · Cửu Vĩ Hồ', en: 'Gumiho, Nine-Tailed Fox', dVi: 'Hồ ly chín đuôi của Cao Ly, ăn gan người để mong thành người.', dEn: 'The nine-tailed fox of Goryeo that eats livers in hope of becoming human.',
      skills: [sk('Hồ Châu', 'Fox Bead', 'heal', 0, 1.8, { v: 0.05 }), sk('Mê Hoặc', 'Enthrall', 'seal', 2.0, 1.3, { dur: 6 }), sk('Cửu Vĩ Quất', 'Nine-Tail Lash', 'hit', 4.2, 1.3)], ult: sk('Cửu Vĩ Hồ Hỏa', 'Nine-Tail Foxfire', 'ult', 7.6, 1.9, { unint: true }) },
    { id: 'tuuthon', home: 'vl_phutang', icon: '👹', el: 'hoa', vi: 'Tửu Thôn Đồng Tử', en: 'Shuten-dōji', dVi: 'Thủ lĩnh quỷ oni núi Ōe, say không bao giờ tỉnh và chưa từng thua.', dEn: 'The oni lord of Mount Ōe, forever drunk and never defeated.',
      skills: [sk('Rượu Quỷ', 'Oni Sake', 'buff', 0, 1.4, { v: 0.6, dur: 6 }), sk('Chùy Gai', 'Spiked Club', 'hit', 4.6, 1.3), sk('Lửa Quỷ', 'Oni Fire', 'dot', 1.8, 1.3, { v: 0.75, dur: 5 })], ult: sk('Bách Quỷ Dạ Hành', 'Night Parade', 'ult', 7.8, 1.9, { unint: true }) },
    { id: 'thiencau', home: 'vl_phutang', icon: '👺', el: 'kim', vi: 'Đại Thiên Cẩu', en: 'Great Tengu', dVi: 'Thiên Cẩu mũi dài trên núi sâu, quạt lông một cái gió nổi bão.', dEn: 'The long-nosed tengu of the deep mountains; one wave of its fan raises a storm.',
      skills: [sk('Quạt Bão', 'Storm Fan', 'bind', 2.2, 1.3, { dur: 2 }), sk('Kiếm Thiên Cẩu', 'Tengu Blade', 'hit', 4.4, 1.3), sk('Ảo Ảnh', 'Phantom', 'buff', 0, 1.3, { v: 0.6, dur: 6 })], ult: sk('Thiên Cẩu Phong', 'Tengu Gale', 'ult', 7.6, 1.9, { unint: true }) },
    { id: 'lasat', home: 'vl_hangha', icon: '👿', el: 'thuy', vi: 'La Sát Vương', en: 'Rakshasa King', dVi: 'Vua của loài La Sát ăn thịt người, biến hình khôn lường.', dEn: 'King of the man-eating rakshasas, a shapeshifter beyond counting.',
      skills: [sk('Biến Hình', 'Shapeshift', 'seal', 2.0, 1.3, { dur: 6 }), sk('Huyết Trảo', 'Blood Claw', 'hit', 4.4, 1.3), sk('Hút Hồn', 'Soul Drain', 'heal', 0, 1.8, { v: 0.05 })], ult: sk('La Sát Dạ', 'Rakshasa Night', 'ult', 7.8, 1.9, { unint: true }) },
    { id: 'mahasona', home: 'vl_hangha', icon: '🐻', el: 'thuy', vi: 'Mahasona · Nghĩa Địa Quỷ', en: 'Mahasona, Graveyard Demon', dVi: 'Đại quỷ đầu gấu canh nghĩa địa phương Nam, một cái vỗ vai để lại dấu tay đen.', dEn: 'The bear-headed demon of southern graveyards; one tap on the shoulder leaves a black handprint.',
      skills: [sk('Hắc Thủ Ấn', 'Black Handprint', 'dot', 1.9, 1.3, { v: 0.8, dur: 6 }), sk('Gấu Vồ', 'Bear Maul', 'hit', 4.4, 1.3), sk('Âm Phong', 'Grave Wind', 'bind', 2.0, 1.3, { dur: 2 })], ult: sk('Đại Nghĩa Địa', 'Great Graveyard', 'ult', 7.6, 1.9, { unint: true }) },
    { id: 'nue', home: 'vl_phutang', icon: '🐒', el: 'moc', vi: 'Nue · Dạ Quái', en: 'Nue, the Night Chimera', dVi: 'Đầu khỉ, thân chồn, chân hổ, đuôi rắn; tiếng kêu đêm khiến vua bệnh nặng.', dEn: 'Monkey head, tanuki body, tiger legs, snake tail; its night cry made an emperor fall ill.',
      skills: [sk('Dạ Minh', 'Night Cry', 'seal', 2.0, 1.3, { dur: 6 }), sk('Lôi Vân', 'Thunder Cloud', 'hit', 4.4, 1.3), sk('Xà Vĩ', 'Serpent Tail', 'dot', 1.8, 1.3, { v: 0.75, dur: 5 })], ult: sk('Hắc Vân Lôi', 'Black Cloud Thunder', 'ult', 7.8, 1.9, { unint: true }) },
  ];
  const WK = { min: 12, ratio: 0.93 };
  const WLIST = WANDER.map((d, i) => {
    const b = { id: 'vw_' + d.id, tier: 'legend', wander: true, home: d.home, region: d.home, icon: d.icon, el: d.el, hVi: 'Thần Thú Du Hành', hEn: 'Wandering Myth', vi: d.vi, en: d.en, dVi: d.dVi, dEn: d.dEn,
      affixes: HV.pickAffixes(7700 + i * 29, 5), castEvery: 3.0, skills: d.skills, phases: ph(d.ult), hpM: 1, atkM: 1, hpX: 1.5, atkX: 1.05, k: WK,
      reward: { tuvi: 3000, stones: 12000 }, items: { vi: 'Thần Thoại Tinh Hồn', en: 'Myth Soul' }, mtEgg: { ch: 0.3, min: 3, sp: 'vl_vw_' + d.id, reg: d.home } };
    HV.MT_EXTRA_SPECIES.push({ id: 'vl_vw_' + d.id, region: d.home, boss: b.id, icon: d.icon, vi: d.vi.split(' · ')[0], en: d.en.split(',')[0], el: d.el, base: 3.2, w: 0 });
    return b;
  });
  LEG.push(...WLIST);
  HV.BOSSES.push(...LEG);
  LEG.forEach((b) => (HV.Combat.BOSS[b.id] = b));

  const eqFloor = (s, b) => Math.max(b.k.min, Math.round((s.towerBest || 0) * b.k.ratio));
  HV.BOSS_PREP = HV.BOSS_PREP || [];
  HV.BOSS_PREP.push((b, s) => {
    if (b.tier !== 'legend') return;
    const f = eqFloor(s, b), T = HV.Tower.floorDef(f);
    b.hpM = T.hpM * b.hpX; b.atkM = T.atkM * b.atkX; b.eqFloor = f;
  });

  /* ---------- trạng thái ---------- */
  const W_LIFE = 15 * 60 * 1000;
  const nextGap = () => (25 + Math.random() * 20) * 60 * 1000;
  function init(s) {
    LS = s;
    if (!s.vl) s.vl = { w: null, next: now() + 10 * 60 * 1000, exp: [], wk: 0, ek: 0 };
    if (!s.vl.exp) s.vl.exp = [];
    wrapMT();
  }
  HV.ON_NEW.push(init); HV.ON_LOAD.push(init);
  const open = (s) => C.realmOf(s.maxLevel || s.level) >= HV.MAP5_REALM;
  const openRegs = (s) => REG.filter((r) => HV.Map.regionOpen(s, r));
  const wActive = (s, b) => !!(s.vl && s.vl.w && s.vl.w.id === b.id && now() < s.vl.w.until);
  const curW = (s) => (s.vl && s.vl.w && now() < s.vl.w.until ? HV.Combat.BOSS[s.vl.w.id] : null);

  function spawn(s, id) {
    const regs = openRegs(s); if (!regs.length) return null;
    const b = id ? HV.Combat.BOSS[id] : WLIST[Math.floor(Math.random() * WLIST.length)];
    const home = regs.find((r) => r.id === b.home);
    const reg = home && Math.random() < 0.6 ? home : regs[Math.floor(Math.random() * regs.length)];
    b.region = reg.id;
    s.vl.w = { id: b.id, region: reg.id, until: now() + W_LIFE };
    C.emit(s, 'mythSpawn', { id: b.id, region: reg.id });
    return s.vl.w;
  }
  HV.TICKS.push((s) => {
    LS = s;
    if (!s.vl || !open(s)) return;
    const w = s.vl.w;
    if (w) {
      const b = HV.Combat.BOSS[w.id]; if (b) b.region = w.region;
      if (now() >= w.until && !(s._bf && s._bf.boss && s._bf.boss.id === w.id)) { s.vl.w = null; C.emit(s, 'mythGone', { id: w.id }); }
    } else if (now() >= s.vl.next) { s.vl.next = now() + nextGap(); spawn(s); }
  });

  // boss du hành chỉ đánh được khi đang xuất hiện ở đúng khu
  const avail0 = HV.Combat.bossAvailable;
  HV.Combat.bossAvailable = (s, b) => (b.wander && !wActive(s, b) ? false : avail0(s, b));
  const lb0 = HV.Combat.localBosses;
  HV.Combat.localBosses = (s) => lb0(s).concat(LEG.filter((b) => (b.wander ? wActive(s, b) && s.vl.w.region === s.loc : b.region === s.loc)));

  // phần thưởng thêm
  HV.KILL_HOOKS.push((s, kind, b) => {
    if (kind !== 'boss' || !b || b.tier !== 'legend' || b.world) return; // b.world: Vạn Giới Hành tự xử lý
    const E = HV.Equip;
    if (b.wander) {
      E.addMat(s, 'dh', 15); E.addMat(s, 'hd', 2); E.addMat(s, 'th', 25); E.addMat(s, 'yd', 120);
      if (HV.KyBao) HV.KyBao.roll(s, 0.35, 2, 'myth');
      s.dq = (s.dq || 0) + Math.floor((s.dq || 0) * 0.003);
      s.vl.wk = (s.vl.wk || 0) + 1; s.vl.w = null;
      delete s.bossCd[b.id];
    } else {
      E.addMat(s, 'th', 4 + b.gi); E.addMat(s, 'dh', 2 + Math.floor(b.gi / 2)); E.addMat(s, 'yd', 30);
      if (HV.KyBao) HV.KyBao.roll(s, 0.06, 1, b.id);
      const nx = REG[b.gi + 1];
      if (nx && (s.bossKills[b.id] || 0) === 1) C.emit(s, 'vlOpen', { region: nx.id });
    }
  });

  /* ---------- Viễn Chinh ---------- */
  const EXP_H = [1, 4, 8];
  const slots = (s) => (C.realmOf(s.maxLevel || s.level) >= 45 ? 3 : 2) + (HV.Tong ? HV.Tong.slotBonus(s) : 0); // v2.3: Tông Môn cấp 5+ thêm 1 suất
  const away = (s, pid) => !!(s.vl && s.vl.exp.some((e) => e.pid === pid));
  function canSend(s, pid, reg, h) {
    if (!s.vl || !open(s) || s.vl.exp.length >= slots(s) || !EXP_H.includes(h)) return false;
    const b = HV.MaThu.byId(s, pid); const r = HV.Map.region(reg);
    if (!b || !r || (r.map !== 5 && r.map !== 7) || !HV.Map.regionOpen(s, r) || away(s, pid)) return false;
    return !s.mt.act.includes(pid) && s.mt.mount !== pid;
  }
  function send(s, pid, reg, h) {
    if (!canSend(s, pid, reg, h)) return false;
    s.vl.exp.push({ pid, reg, h, t0: now() });
    return true;
  }
  const left = (e) => Math.max(0, (e.t0 + e.h * 3600 * 1000 - now()) / 1000);
  function claim(s, i) {
    const e = s.vl.exp[i]; if (!e || left(e) > 0) return null;
    s.vl.exp.splice(i, 1);
    const b = HV.MaThu.byId(s, e.pid), r = HV.Map.region(e.reg) || REG[0];
    const pw = b ? HV.MaThu.power(b) : 1, rk = 1 + 0.1 * (r.idx || 0), h = e.h;
    const out = { yd: Math.floor(40 * h * Math.sqrt(pw) * rk), th: Math.floor(3 * h * rk), dh: Math.floor(0.6 * h * rk), egg: false, kb: null, xp: 30 * h };
    const E = HV.Equip; E.addMat(s, 'yd', out.yd); E.addMat(s, 'th', out.th); E.addMat(s, 'dh', out.dh);
    if (Math.random() < Math.min(0.6, 0.08 * h)) out.egg = HV.MaThu.addEgg(s, { reg: r.id });
    if (HV.KyBao) out.kb = HV.KyBao.roll(s, 0.02 * h, 0, 'exp');
    if (b) HV.MaThu.gainXp(s, b, out.xp);
    out.res = HV.Events.apply(s, { stones: 400 * h });
    s.vl.ek = (s.vl.ek || 0) + 1;
    return out;
  }
  // v2.3: nhận hết đội đã về; tuỳ chọn gửi lại y như cũ (cùng thú, cùng khu, cùng thời gian)
  function claimAll(s, resend) {
    const tot = { n: 0, yd: 0, th: 0, dh: 0, egg: 0, kb: 0, back: 0 };
    for (let i = s.vl.exp.length - 1; i >= 0; i--) {
      const e = s.vl.exp[i]; if (left(e) > 0) continue;
      const o = claim(s, i); if (!o) continue;
      tot.n++; tot.yd += o.yd; tot.th += o.th; tot.dh += o.dh; if (o.egg) tot.egg++; if (o.kb) tot.kb++;
      if (resend && send(s, e.pid, e.reg, e.h)) tot.back++;
    }
    return tot;
  }
  HV.TICKS.push((s) => { if (s.qol && s.qol.expAuto && s.vl && s.vl.exp.some((e) => left(e) <= 0)) { const t = claimAll(s, true); if (t.n) C.emit(s, 'expAuto', t); } });
  // Ma Thú đang viễn chinh: không thả, không mang theo, không cưỡi, không phối giống
  function wrapMT() {
    const M = HV.MaThu; if (!M || M._vlw) return;
    M._vlw = true;
    const rel = M.release, act = M.setActive, mnt = M.setMount, brd = M.breed;
    M.release = (s, id) => (away(s, id) ? 0 : rel(s, id));
    M.setActive = (s, id) => (away(s, id) ? false : act(s, id));
    M.setMount = (s, id) => (away(s, id) ? false : mnt(s, id));
    M.breed = (s, a, b) => (away(s, a) || away(s, b) ? false : brd(s, a, b));
  }

  /* ---------- SVG bản đồ ---------- */
  function svg5(state, sel) {
    const M = HV.Map, en = HV.lang === 'en';
    let s = `<svg class="vnmap vl" viewBox="0 0 640 470" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="vlsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16243a"/><stop offset="1" stop-color="#0b1424"/></linearGradient></defs>
      <rect width="640" height="470" fill="url(#vlsea)"/>
      <path d="M20 150 C 80 90, 200 40, 330 30 S 520 60, 560 130 S 545 230, 520 260 S 470 330, 470 380 S 430 450, 400 440 S 330 380, 260 420 S 160 460, 130 420 S 70 330, 30 300 S -5 210, 20 150 Z" fill="#2a2a1e" stroke="#d8b56a" stroke-width="1.3" opacity=".95"/>
      <path d="M545 160 C 560 150, 570 175, 555 200 S 540 205, 545 160 Z" fill="#2a2a1e" stroke="#d8b56a" stroke-width="1"/>
      <path d="M580 220 C 605 230, 610 270, 590 300 S 570 290, 575 255 Z" fill="#2a2a1e" stroke="#d8b56a" stroke-width="1"/>
      ${[[190, 300], [215, 290], [240, 300], [265, 245], [290, 250]].map(([x, y]) => `<path d="M${x - 14} ${y + 14} L ${x} ${y - 12} L ${x + 14} ${y + 14} Z" fill="#5a5a6a"/><path d="M${x - 5} ${y - 3} L ${x} ${y - 12} L ${x + 5} ${y - 3} Z" fill="#eef"/>`).join('')}
      <path d="M380 320 C 420 330, 450 310, 470 320" stroke="#4a8ab0" stroke-width="2.5" fill="none"/>
      <path d="M120 380 C 150 360, 180 370, 200 390" stroke="#4a8ab0" stroke-width="2.5" fill="none"/>
      <path d="M${REG.map((r) => r.pos.join(' ')).join(' L ')}" stroke="#ffcf6a" stroke-width="1.4" stroke-dasharray="5 5" fill="none" opacity=".55"/>
      <text x="16" y="24" class="isl">${en ? 'THE LONG JOURNEY · ASIA' : 'VẠN LÝ HÀNH · CHÂU Á'}</text>`;
    const w = curW(state);
    REG.forEach((r) => {
      const [x, y] = r.pos;
      const op = M.regionOpen(state, r), isCur = state.loc === r.id, isSel = sel === r.id;
      s += `<g class="rg ${op ? 'open' : 'lock'} ${isCur ? 'cur' : ''} ${isSel ? 'sel' : ''}" data-region="${r.id}">
        <circle cx="${x}" cy="${y}" r="16" fill="transparent"/>${isCur ? `<circle cx="${x}" cy="${y}" r="13" class="pulse"/>` : ''}
        <circle cx="${x}" cy="${y}" r="8" class="dot"/>
        ${w && state.vl.w.region === r.id ? `<text x="${x + 10}" y="${y - 8}" font-size="16">${w.icon}</text>` : ''}
        <text x="${x + r.lbl[0]}" y="${y + r.lbl[1]}" text-anchor="${r.lbl[0] < 0 ? 'end' : r.lbl[0] > 0 ? 'start' : 'middle'}" class="lb">${op ? (en ? r.shortEn : r.short) : '???'}</text></g>`;
    });
    return s + '</svg>';
  }
  HV.Map.svg5 = svg5;
  const mEntry = { id: 5, icon: '🏮', vi: 'Vạn Lý Hành', en: 'Long Journey', open, realm: HV.MAP5_REALM, svg: (s, sel) => HV.Map.svg5(s, sel), def: 'vl_ainam' };
  // xếp theo cảnh giới mở (giữa Đông Nam Á và Tam Giới)
  const at = HV.MAPS.findIndex((m) => (m.realm || 0) > HV.MAP5_REALM);
  if (at < 0) HV.MAPS.push(mEntry); else HV.MAPS.splice(at, 0, mEntry);

  const expRegs = (s) => openRegs(s).concat(HV.VanGioi ? HV.VanGioi.openRegs(s) : []);
  HV.VanLy = { expRegs, REG, GUARD: LEG.filter((b) => !b.wander), WLIST, open, openRegs, curW, wActive, spawn, eqFloor, slots, away, canSend, send, claim, claimAll, left, EXP_H };
})(typeof window !== 'undefined' ? window : globalThis);
