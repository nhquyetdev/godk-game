/* ============================================================
 * HUYỀN VIỆT — BẢN ĐỒ 2: ĐÔNG NAM Á · Nam Hải Chư Quốc (v1.4)
 * Mở khi bước vào Vô Cực (sau Lạc Long Quân). Khu vực cấp cao:
 * hệ số tu luyện / linh thạch ×3 → ×5.8, quái và boss có Ác Tính (affix).
 * Thêm khu vực: thêm vào cuối mảng REG bên dưới (map: 2).
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const sk = (vi, en, kind, m, cast, x) => Object.assign({ vi, en, kind, m, cast }, x || {});
  const P2 = (vi, en, env) => ({ at: 0.75, vi, en, env });
  const P3 = (vi, en, atk, cast) => ({ at: 0.5, vi, en, power: { atk: atk || 1.5, cast: cast || 1.35 } });
  const P4 = (vi, en, ult) => ({ at: 0.25, vi, en, ult });

  HV.MAP2_REALM = 25; // Vô Cực · Đệ 1 Cảnh

  /* ---------- 10 khu vực ---------- */
  const REG = [
    { id: 'lao', short: 'Lào', shortEn: 'Laos', vi: 'Lào – Mê Kông Long Mạch', en: 'Laos – Mekong Dragon Vein', fVi: 'Thượng nguồn Mê Kông, cõi của Naga', fEn: 'Upper Mekong, realm of the Naga', rVi: 'Naga châu, thủy linh thạch', rEn: 'Naga pearls, water spirit stones',
      el: ['thuy', 'long'], realm: 25, cultX: 3.0, stoneX: 3.0, pos: [103.6, 19.2], lbl: [-12, 4] },
    { id: 'campuchia', short: 'Campuchia', shortEn: 'Cambodia', vi: 'Campuchia – Thần Điện Angkor', en: 'Cambodia – Temples of Angkor', fVi: 'Đền đài cổ ngàn năm giữa rừng', fEn: 'Thousand-year temples in the jungle', rVi: 'Thạch ấn cổ, tượng thần thức tỉnh', rEn: 'Ancient stone seals, awakened statues',
      el: ['tho', 'kim'], realm: 25, cultX: 3.0, stoneX: 3.2, pos: [104.9, 12.4], lbl: [10, 14] },
    { id: 'thailan', short: 'Thái Lan', shortEn: 'Thailand', vi: 'Thái Lan – Kim Tháp Xiêm La', en: 'Thailand – Golden Spires of Siam', fVi: 'Tháp vàng, sông Chao Phraya', fEn: 'Golden spires, the Chao Phraya', rVi: 'Kim linh thạch, Yak thủ hộ', rEn: 'Metal spirit stones, Yak guardians',
      el: ['kim', 'hoa'], realm: 26, cultX: 3.3, stoneX: 3.3, pos: [100.6, 15.2], lbl: [-12, 4] },
    { id: 'myanmar', short: 'Myanmar', shortEn: 'Myanmar', vi: 'Myanmar – Vạn Tháp Bagan', en: 'Myanmar – Ten Thousand Pagodas', fVi: 'Cõi của 37 vị Nat', fEn: 'Land of the 37 Nats', rVi: 'Linh hồn Nat, ngọc phỉ thúy', rEn: 'Nat spirits, jade',
      el: ['tho', 'duong'], realm: 27, cultX: 3.6, stoneX: 3.6, pos: [96.2, 20.8], lbl: [-12, 4] },
    { id: 'malaysia', short: 'Mã Lai', shortEn: 'Malaya', vi: 'Mã Lai – Rừng Mưa Cổ', en: 'Malaya – Ancient Rainforest', fVi: 'Rừng mưa nhiệt đới ẩn giới', fEn: 'A hidden-realm rainforest', rVi: 'Mộc linh dược, Orang Bunian', rEn: 'Wood herbs, the hidden folk',
      el: ['moc', 'am'], realm: 28, cultX: 3.9, stoneX: 3.9, pos: [101.9, 4.4], lbl: [-12, 4] },
    { id: 'singapore', short: 'Sư Thành', shortEn: 'Singapura', vi: 'Singapore – Sư Thành', en: 'Singapore – Lion City', fVi: 'Thành của sư tử biển', fEn: 'City of the sea lion', rVi: 'Hải linh châu, thương lộ', rEn: 'Sea pearls, trade routes',
      el: ['kim', 'thuy'], realm: 29, cultX: 4.2, stoneX: 4.8, pos: [103.9, 1.3], lbl: [10, 12] },
    { id: 'java', short: 'Java – Bali', shortEn: 'Java – Bali', vi: 'Indonesia – Java & Bali', en: 'Indonesia – Java & Bali', fVi: 'Vành đai núi lửa ngàn đảo', fEn: 'A thousand-island ring of fire', rVi: 'Hỏa linh mạch, Barong hộ pháp', rEn: 'Fire ley lines, Barong the protector',
      el: ['hoa', 'moc'], realm: 30, cultX: 4.5, stoneX: 4.5, pos: [110.6, -7.2], lbl: [0, 20] },
    { id: 'borneo', short: 'Borneo', shortEn: 'Borneo', vi: 'Borneo – Rừng Cổ Kalimantan', en: 'Borneo – Ancient Kalimantan', fVi: 'Rừng nguyên sinh lâu đời nhất thế giới', fEn: 'One of the oldest rainforests on earth', rVi: 'Cổ thú, mộc linh tinh', rEn: 'Ancient beasts, wood spirit crystals',
      el: ['moc', 'tho'], realm: 31, cultX: 4.8, stoneX: 4.8, pos: [114.4, 0.6], lbl: [0, 20] },
    { id: 'philippines', short: 'Lữ Tống', shortEn: 'Philippines', vi: 'Philippines – Vạn Đảo Lữ Tống', en: 'Philippines – Seven Thousand Isles', fVi: 'Quần đảo bão tố', fEn: 'Storm-swept islands', rVi: 'Lôi linh thạch, nguyệt châu', rEn: 'Thunder stones, moon pearls',
      el: ['thuy', 'loi', 'phong'], realm: 32, cultX: 5.2, stoneX: 5.2, pos: [122.6, 12.4], lbl: [12, 4] },
    { id: 'dongtimor', short: 'Timor – Papua', shortEn: 'Timor – Papua', vi: 'Đông Timor & Papua – Đảo Cực Đông', en: 'Timor & Papua – Far East Isles', fVi: 'Tận cùng phương Nam, chim thiên đường', fEn: 'The far south, land of birds-of-paradise', rVi: 'Thiên điểu vũ, cổ ngạc', rEn: 'Paradise feathers, ancient crocodiles',
      el: ['phong', 'duong', 'thuy'], realm: 34, cultX: 5.8, stoneX: 5.8, pos: [129.5, -6.8], lbl: [0, 20] },
  ];
  REG.forEach((r) => (r.map = 2));
  HV.REGIONS.push(...REG);

  /* ---------- địa danh ---------- */
  const SP = [
    { id: 'angkor', region: 'campuchia', icon: '🛕', vi: 'Angkor Wat – Thần Điện Đá', en: 'Angkor Wat – Stone Temple', dVi: 'Ngôi đền đá lớn nhất thế gian, ẩn chứa thạch ấn cổ.', dEn: 'The greatest stone temple, holding ancient seals.',
      realm: 26, mods: { atk: 0.15, def: 0.15 }, bVi: '+15% công & thủ', bEn: '+15% attack & defense', pos: [103.9, 13.4] },
    { id: 'bagan', region: 'myanmar', icon: '🏯', vi: 'Bagan – Vạn Tháp', en: 'Bagan – Plain of Pagodas', dVi: 'Hàng nghìn ngôi tháp giữa đồng bằng — nơi thiền định tuyệt hảo.', dEn: 'Thousands of pagodas on a plain: a perfect place to meditate.',
      realm: 28, mods: { spi: 0.3, bt: 0.1, skillxp: 1.0 }, bVi: '+30% thần thức, +10% Tâm Ma, công pháp bị động ×2', bEn: '+30% spirit, +10% Heart Demon, passive XP ×2', pos: [94.9, 21.2] },
    { id: 'borobudur', region: 'java', icon: '🛕', vi: 'Borobudur – Đại Tháp Mạn Đà La', en: 'Borobudur – Mandala Temple', dVi: 'Đại tháp hình mạn đà la, nơi Thần Điểu Garuda dừng cánh.', dEn: 'A mandala-shaped temple where Garuda rests its wings.',
      realm: 31, mods: { cultX: 1.3, eventRate: 1.0 }, bVi: 'Tu luyện ×1.3, cơ duyên ×2', bEn: 'Cultivation ×1.3, encounters ×2', pos: [110.2, -7.6] },
    { id: 'kinabalu', region: 'borneo', icon: '⛰', vi: 'Núi Kinabalu – Thánh Sơn', en: 'Mount Kinabalu – Holy Peak', dVi: 'Đỉnh núi thiêng của Borneo, nơi linh hồn tổ tiên trú ngụ.', dEn: "Borneo's sacred peak where ancestral spirits dwell.",
      realm: 32, mods: { hp: 0.2, stoneX: 1.3 }, bVi: '+20% sinh lực, linh thạch ×1.3', bEn: '+20% HP, spirit stones ×1.3', pos: [116.6, 6.1] },
    { id: 'toba', region: 'java', icon: '🌋', vi: 'Hồ Toba – Siêu Hỏa Sơn', en: 'Lake Toba – Supervolcano', dVi: 'Miệng siêu núi lửa cổ đại đã thành hồ, hỏa khí ngầm cuồn cuộn.', dEn: 'An ancient supervolcano turned lake, fire qi churning below.',
      realm: 33, mods: { atk: 0.2, trib: 0.1 }, bVi: '+20% công kích, -10% sát thương thiên lôi', bEn: '+20% attack, -10% lightning damage', pos: [98.8, 2.6] },
    { id: 'mayon', region: 'philippines', icon: '🌋', vi: 'Núi lửa Mayon – Hỏa Nón', en: 'Mayon – Perfect Cone', dVi: 'Núi lửa hình nón hoàn hảo, linh khí hỏa thịnh.', dEn: 'A perfectly conical volcano overflowing with fire qi.',
      realm: 35, mods: { cultX: 1.4 }, bVi: 'Tu luyện ×1.4 (×1.8 nếu có linh căn Hỏa)', bEn: 'Cultivation ×1.4 (×1.8 with a Fire root)', pos: [123.7, 13.3] },
  ];
  HV.SPOTS.push(...SP);
  // Mayon: thêm bonus linh căn Hỏa
  HV.MODS.push((s) => (s.spot === 'mayon' && s.roots.includes('hoa') ? { cultX: 1.8 / 1.4 } : {}));

  [...REG, ...SP].forEach((x) => HV.UNLOCKS.push({ realm: x.realm, vi: (x.icon || '🌏') + ' ' + x.vi, en: (x.icon || '🌏') + ' ' + x.en }));

  /* ---------- yêu thú ---------- */
  const mob = (icon, vi, en, el, skill) => ({ icon, vi, en, el, skill });
  Object.assign(HV.MOBS, {
    lao: { list: [mob('🐍', 'Naga Non', 'Young Naga', 'thuy'), mob('👻', 'Phi Pop', 'Phi Pop Spirit', 'thuy'), mob('🐘', 'Voi Rừng Lan Xang', 'Lan Xang Elephant', 'tho')],
      elite: mob('🐉', 'Naga Mê Kông', 'Mekong Naga', 'thuy', sk('Hỏa Cầu Naga', 'Naga Fireball', 'hit', 2.8, 1.4)) },
    campuchia: { list: [mob('🗿', 'Tượng Đá Thức Tỉnh', 'Awakened Statue', 'tho'), mob('🐍', 'Rắn Đá Bảy Đầu', 'Seven-Headed Stone Serpent', 'tho'), mob('🐒', 'Khỉ Đền Cổ', 'Temple Monkey', 'moc')],
      elite: mob('⚔', 'Thần Vệ Angkor', 'Angkor Guardian', 'kim', sk('Thạch Kiếm', 'Stone Sword', 'hit', 2.8, 1.5)) },
    thailan: { list: [mob('👺', 'Yak Gác Đền', 'Temple Yak', 'kim'), mob('🐅', 'Hổ Xiêm', 'Siamese Tiger', 'moc'), mob('👻', 'Phi Krasue', 'Krasue', 'thuy')],
      elite: mob('👹', 'Yak Vương', 'Yak King', 'kim', sk('Chùy Vàng', 'Golden Mace', 'bind', 2.0, 1.4, { dur: 1.4 })) },
    myanmar: { list: [mob('👤', 'Nat Hoang', 'Wild Nat', 'tho'), mob('🦁', 'Chinthe Đá', 'Stone Chinthe', 'kim'), mob('🐍', 'Hổ Mang Chúa', 'King Cobra', 'moc')],
      elite: mob('👑', 'Nat Vương', 'Nat King', 'tho', sk('Nat Nộ', 'Nat Wrath', 'dot', 1.4, 1.4, { v: 0.5, dur: 4 })) },
    malaysia: { list: [mob('👻', 'Pontianak', 'Pontianak', 'thuy'), mob('🧝', 'Orang Bunian Lạc Lối', 'Lost Bunian', 'moc'), mob('🐅', 'Hổ Mã Lai', 'Malayan Tiger', 'moc')],
      elite: mob('💀', 'Penanggal', 'Penanggal', 'thuy', sk('Hút Huyết', 'Blood Drain', 'dot', 1.4, 1.3, { v: 0.55, dur: 4 })) },
    singapore: { list: [mob('🦁', 'Sư Ngư Non', 'Young Merlion', 'thuy'), mob('🏴‍☠️', 'Hải Tặc Hồn', 'Pirate Ghost', 'kim'), mob('🐊', 'Cá Sấu Eo Biển', 'Strait Crocodile', 'thuy')],
      elite: mob('🦁', 'Hải Sư Vương', 'Sea Lion King', 'kim', sk('Sư Hống', 'Lion Roar', 'bind', 1.8, 1.4, { dur: 1.6 })) },
    java: { list: [mob('🔥', 'Leyak', 'Leyak', 'hoa'), mob('🐅', 'Hổ Java', 'Javan Tiger', 'moc'), mob('🦎', 'Rồng Komodo', 'Komodo Dragon', 'tho')],
      elite: mob('👹', 'Leyak Vương', 'Leyak King', 'hoa', sk('Hỏa Diện', 'Fire Mask', 'dot', 1.4, 1.3, { v: 0.6, dur: 4 })) },
    borneo: { list: [mob('🦧', 'Đười Ươi Cổ', 'Ancient Orangutan', 'tho'), mob('🐦', 'Hồng Hoàng Lửa', 'Fire Hornbill', 'hoa'), mob('🐍', 'Rắn Lục Rừng Già', 'Old-Forest Viper', 'moc')],
      elite: mob('🦣', 'Cổ Thú Kalimantan', 'Kalimantan Behemoth', 'tho', sk('Giẫm Nát', 'Crush', 'hit', 3.0, 1.6)) },
    philippines: { list: [mob('👤', 'Aswang', 'Aswang', 'thuy'), mob('🐴', 'Tikbalang', 'Tikbalang', 'moc'), mob('🌳', 'Kapre', 'Kapre', 'moc')],
      elite: mob('🦇', 'Manananggal', 'Manananggal', 'thuy', sk('Phân Thân Bay', 'Split Flight', 'hit', 3.0, 1.3)) },
    dongtimor: { list: [mob('🦚', 'Thiên Điểu Lửa', 'Fire Bird-of-Paradise', 'hoa'), mob('🐊', 'Cá Sấu Thánh', 'Sacred Crocodile', 'thuy'), mob('🐦', 'Đà Điểu Hung Kasuari', 'Fierce Cassowary', 'tho')],
      elite: mob('🦅', 'Thần Ưng Papua', 'Papuan Harpy', 'moc', sk('Lao Xuống', 'Dive', 'hit', 3.2, 1.3)) },
  });

  /* ---------- boss khu vực (có Ác Tính) ---------- */
  const B = (o) => Object.assign({ tier: 'regional', castEvery: 4.4, hpM: 4.6, atkM: 0.55 }, o);
  const NEW = [
    B({ id: 'naga', region: 'lao', icon: '🐉', el: 'thuy', hVi: 'Thủy / Long', hEn: 'Water / Dragon', vi: 'Đại Naga Mê Kông', en: 'Great Mekong Naga', affixes: ['kientri'],
      dVi: 'Vua rắn thần dưới lòng Mê Kông, mỗi năm phun hỏa cầu lên trời.', dEn: 'The serpent king beneath the Mekong, who spits fireballs into the sky each year.',
      skills: [sk('Hỏa Cầu Naga', 'Naga Fireballs', 'dot', 1.4, 1.3, { v: 0.55, dur: 5 }), sk('Mê Kông Cuộn Sóng', 'Mekong Surge', 'hit', 3.0, 1.5), sk('Quấn Thân', 'Coil', 'bind', 1.6, 1.4, { dur: 1.6 })],
      phases: [P2('Sông Mê Kông dâng', 'The Mekong rises', { slow: 0.25 }), P3('Naga hiện chân thân', 'The Naga reveals itself')],
      reward: { perm: { hp: 0.08, def: 0.05 }, stones: 900 }, items: { vi: 'Naga Châu', en: 'Naga Pearl' } }),
    B({ id: 'thanve', region: 'campuchia', icon: '🗿', el: 'tho', defM: 1.4, hVi: 'Thổ / Kim', hEn: 'Earth / Metal', vi: 'Thần Vệ Angkor Vạn Niên', en: 'Eternal Angkor Guardian', affixes: ['phandon'],
      dVi: 'Pho tượng thần canh giữ Angkor ngàn năm, thức dậy khi có kẻ mạnh đến gần.', dEn: 'A guardian statue of Angkor, awakening when the mighty draw near.',
      skills: [sk('Thạch Quyền', 'Stone Fist', 'hit', 3.0, 1.5), sk('Thạch Hóa', 'Petrify', 'bind', 1.4, 1.4, { dur: 2 }), sk('Đá Tự Lành', 'Stone Mend', 'heal', 0, 1.8, { v: 0.07 })],
      phases: [P2('Đền đổ nát — đá rơi', 'The temple crumbles', { dot: 0.005 }), P3('Tượng thần nổi giận', 'The statue is enraged')],
      reward: { perm: { def: 0.1 }, stones: 900 }, items: { vi: 'Thạch Ấn Angkor', en: 'Angkor Stone Seal' } }),
    B({ id: 'thotsakan', region: 'thailan', icon: '👹', el: 'kim', hVi: 'Kim / Ma', hEn: 'Metal / Demon', vi: 'Thotsakan Ma Vương Mười Mặt', en: 'Thotsakan the Ten-Faced', affixes: ['cuongbao'],
      dVi: 'Ma vương mười mặt hai mươi tay trong sử thi Ramakien.', dEn: 'The ten-faced, twenty-armed demon king of the Ramakien epic.',
      skills: [sk('Nhị Thập Thủ', 'Twenty Arms', 'hit', 3.2, 1.3), sk('Thập Diện Hống', 'Ten-Face Roar', 'bind', 1.6, 1.4, { dur: 1.6 }), sk('Ma Tâm Bất Tử', 'Undying Heart', 'heal', 0, 1.8, { v: 0.08 })],
      phases: [P2('Mười mặt cùng gầm', 'All ten faces roar', { fog: 1 }), P3('Ma vương xuất thủ', 'The demon king strikes', 1.55)],
      reward: { perm: { atk: 0.1 }, stones: 1000 }, items: { vi: 'Thập Diện Kim Miện', en: 'Ten-Faced Crown' } }),
    B({ id: 'natvuong', region: 'myanmar', icon: '👑', el: 'tho', hVi: 'Linh / Thổ', hEn: 'Spirit / Earth', vi: 'Thagyamin – Nat Vương', en: 'Thagyamin, King of Nats', affixes: ['trieuhoi'], trial: true,
      dVi: 'Vua của 37 vị Nat thử thách kẻ ngoại lai bước vào Bagan.', dEn: 'The king of the 37 Nats tests outsiders entering Bagan.',
      skills: [sk('Triệu Nat', 'Summon Nats', 'buff', 0, 1.4, { v: 0.5, dur: 6 }), sk('Thiên Lôi Nat', 'Nat Thunder', 'hit', 3.0, 1.4), sk('Phong Hồn', 'Soul Seal', 'seal', 1.4, 1.4, { dur: 5 })],
      phases: [P2('37 Nat vây quanh', 'The 37 Nats surround you', { dot: 0.004 }), P3('Nat Vương giáng thế', 'The Nat King descends')],
      reward: { perm: { spi: 0.1, bt: 0.03 }, stones: 1000 }, items: { vi: 'Nat Ấn', en: 'Nat Seal' } }),
    B({ id: 'pontianak', region: 'malaysia', icon: '👻', el: 'thuy', hVi: 'Âm / Thủy', hEn: 'Yin / Water', vi: 'Pontianak Nữ Vương', en: 'Pontianak Queen', affixes: ['hutmau', 'aoanh'],
      dVi: 'Nữ quỷ áo trắng của rừng Mã Lai, tiếng cười vang khắp rừng đêm.', dEn: 'The white-robed ghost of the Malay forest whose laughter fills the night.',
      skills: [sk('Tiếng Cười Đêm', 'Night Laughter', 'seal', 1.4, 1.3, { dur: 5 }), sk('Móng Vuốt Máu', 'Blood Claws', 'dot', 1.4, 1.3, { v: 0.6, dur: 5 }), sk('Ẩn Thân', 'Vanish', 'buff', 0, 1.3, { v: 0.5, dur: 5 })],
      phases: [P2('Sương mù rừng đêm', 'Night forest mist', { fog: 1 }), P3('Nữ vương hiện hình', 'The queen manifests', 1.55, 1.4)],
      reward: { perm: { hp: 0.08, spd: 0.06 }, stones: 1100 }, items: { vi: 'Hoa Đêm Tím', en: 'Night Bloom' } }),
    B({ id: 'suvuong', region: 'singapore', icon: '🦁', el: 'kim', hVi: 'Kim / Thủy', hEn: 'Metal / Water', vi: 'Sư Vương Singapura', en: 'Lion King of Singapura', affixes: ['kientri', 'cuongbao'],
      dVi: 'Con sư tử thần mà vương tử Sang Nila Utama nhìn thấy, đặt tên cho Sư Thành.', dEn: 'The lion seen by Prince Sang Nila Utama, which gave the Lion City its name.',
      skills: [sk('Sư Hống Chấn Hải', 'Sea-Shaking Roar', 'bind', 1.8, 1.4, { dur: 1.8 }), sk('Kim Trảo', 'Golden Claw', 'hit', 3.2, 1.3), sk('Hải Triều', 'Tide', 'dot', 1.2, 1.4, { v: 0.55, dur: 5 })],
      phases: [P2('Thủy triều eo biển', 'Strait tide', { slow: 0.25 }), P3('Sư vương nổi giận', 'The lion king rages', 1.6)],
      reward: { perm: { atk: 0.08, def: 0.08 }, stones: 1200 }, items: { vi: 'Sư Vương Bờm Vàng', en: 'Golden Lion Mane' } }),
    B({ id: 'rangda', region: 'java', icon: '👹', el: 'hoa', hVi: 'Hỏa / Âm', hEn: 'Fire / Yin', vi: 'Rangda Ma Hậu', en: 'Rangda the Witch Queen', affixes: ['hondon', 'batkhuat'],
      dVi: 'Ma hậu của truyền thuyết Bali, đối thủ muôn đời của Barong.', dEn: 'The witch queen of Balinese legend, eternal rival of Barong.',
      skills: [sk('Hỏa Diện Ma Hậu', 'Fire Mask', 'dot', 1.4, 1.3, { v: 0.6, dur: 5 }), sk('Ma Trảo', 'Witch Claws', 'hit', 3.2, 1.4), sk('Mê Hồn Vũ', 'Trance Dance', 'seal', 1.4, 1.3, { dur: 5 })],
      phases: [P2('Đêm Bali cháy rực', 'Burning Bali night', { dot: 0.005 }), P3('Ma hậu giáng lâm', 'The witch queen descends', 1.6, 1.4), P4('Hắc Ma Thuật', 'Black Sorcery', sk('Diệt Hồn', 'Soul Doom', 'ult', 5.0, 2.0, { unint: true }))],
      reward: { perm: { atk: 0.1, spi: 0.08 }, stones: 1300 }, items: { vi: 'Mặt Nạ Rangda', en: 'Rangda Mask' } }),
    B({ id: 'garuda', spot: 'borobudur', icon: '🦅', el: 'hoa', trial: true, hVi: 'Hỏa / Phong', hEn: 'Fire / Wind', vi: 'Garuda Thần Điểu', en: 'Garuda the Divine Bird', affixes: ['thantoc'],
      dVi: 'Thần điểu chúa tể bầu trời Nam Hải. Không phải kẻ thù — ngài thử thách sức mạnh của người tu đạo.', dEn: 'The divine bird of the southern skies. Not an enemy: it tests your strength.',
      skills: [sk('Thần Phong', 'Divine Gale', 'bind', 1.6, 1.3, { dur: 1.6 }), sk('Kim Sí Kích', 'Golden Wing Strike', 'hit', 3.4, 1.3), sk('Thái Dương Hỏa', 'Sun Fire', 'dot', 1.4, 1.3, { v: 0.6, dur: 5 })],
      phases: [P2('Gió lốc thần điểu', 'Divine whirlwind', { slow: 0.25 }), P3('Garuda dang cánh', 'Garuda spreads its wings', 1.6, 1.45), P4('Thiên Điểu Phá Không', 'Sky-Splitting Dive', sk('Phá Không', 'Sky Split', 'ult', 5.2, 1.9, { unint: true }))],
      reward: { perm: { spd: 0.1, atk: 0.08 }, stones: 1500 }, items: { vi: 'Lông Vũ Garuda', en: 'Garuda Feather' } }),
    B({ id: 'kinabalu_boss', spot: 'kinabalu', icon: '🦣', el: 'tho', defM: 1.3, hVi: 'Thổ / Mộc', hEn: 'Earth / Wood', vi: 'Akinabalu – Thần Sơn Cổ Thú', en: 'Akinabalu, Spirit of the Mountain', affixes: ['kientri', 'phandon'],
      dVi: 'Linh hồn cổ xưa của núi Kinabalu, hóa thân thành cự thú.', dEn: 'The ancient spirit of Mount Kinabalu in the form of a colossal beast.',
      skills: [sk('Sơn Băng', 'Landslide', 'hit', 3.4, 1.6), sk('Rễ Cổ Thụ', 'Ancient Roots', 'bind', 1.6, 1.4, { dur: 2 }), sk('Linh Khí Núi', 'Mountain Qi', 'heal', 0, 1.8, { v: 0.07 })],
      phases: [P2('Mây núi phủ đỉnh', 'Clouds shroud the peak', { fog: 1 }), P3('Thần sơn thức tỉnh', 'The mountain awakens', 1.55)],
      reward: { perm: { hp: 0.12 }, stones: 1400 }, items: { vi: 'Thánh Sơn Thạch', en: 'Holy Mountain Stone' } }),
    B({ id: 'bakunawa', region: 'philippines', icon: '🐉', el: 'thuy', hVi: 'Thủy / Nguyệt', hEn: 'Water / Moon', vi: 'Bakunawa Nguyệt Xà', en: 'Bakunawa the Moon-Eater', affixes: ['hutmau', 'trieuhoi'],
      dVi: 'Cự xà biển muốn nuốt mặt trăng, gây ra nguyệt thực.', dEn: 'The sea serpent that tries to swallow the moon, causing eclipses.',
      skills: [sk('Nuốt Trăng', 'Swallow the Moon', 'seal', 1.6, 1.4, { dur: 6 }), sk('Hải Xà Kích', 'Serpent Strike', 'hit', 3.4, 1.3), sk('Triều Đen', 'Dark Tide', 'dot', 1.4, 1.3, { v: 0.6, dur: 5 })],
      phases: [P2('Nguyệt thực', 'Eclipse', { fog: 1, dot: 0.004 }), P3('Bakunawa trồi lên', 'Bakunawa rises', 1.6, 1.4), P4('Nuốt Bảy Mặt Trăng', 'Seven Moons Swallowed', sk('Thất Nguyệt', 'Seven Moons', 'ult', 5.4, 1.9, { unint: true }))],
      reward: { perm: { hp: 0.1, atk: 0.1 }, stones: 1600 }, items: { vi: 'Nguyệt Châu', en: 'Moon Pearl' } }),
    B({ id: 'ngacthan', region: 'dongtimor', icon: '🐊', el: 'thuy', hVi: 'Thủy / Thổ', hEn: 'Water / Earth', vi: 'Đại Ngạc Thần Timor', en: 'Great Crocodile of Timor', affixes: ['kientri', 'batkhuat', 'cuongbao'],
      dVi: 'Truyền thuyết kể đảo Timor chính là thân con cá sấu tổ. Nay linh hồn nó thức giấc.', dEn: 'Legend says Timor itself is the body of the ancestral crocodile. Now its spirit wakes.',
      skills: [sk('Tử Thần Cuộn', 'Death Roll', 'hit', 3.6, 1.4), sk('Hàm Đảo', 'Island Jaws', 'bind', 1.8, 1.4, { dur: 1.8 }), sk('Đảo Tổ Hồi Sinh', 'Island Rebirth', 'heal', 0, 1.8, { v: 0.07 })],
      phases: [P2('Biển cuộn sóng', 'The sea churns', { slow: 0.25, dot: 0.004 }), P3('Ngạc thần thức tỉnh', 'The crocodile god wakes', 1.65, 1.45), P4('Hóa Đảo', 'Become the Island', sk('Hóa Đảo', 'Island Form', 'ult', 5.6, 2.0, { unint: true }))],
      reward: { perm: { hp: 0.12, def: 0.1 }, stones: 2000 }, items: { vi: 'Vảy Đảo Tổ', en: 'Ancestral Island Scale' } }),
  ];
  HV.BOSSES.push(...NEW);
  NEW.forEach((b) => (HV.Combat.BOSS[b.id] = b));

  /* ---------- cơ duyên ---------- */
  const o = (w, eff, vi, en) => ({ w, eff, vi, en });
  HV.Events.register([
    { id: 'nagafire', where: ['lao'], w: 7, kind: 'auto', vi: 'Hỏa cầu Naga', en: 'Naga Fireballs', dVi: 'Đêm rằm, những quả cầu lửa bay lên từ mặt sông Mê Kông.', dEn: 'On the full moon, fireballs rise from the Mekong.', out: [o(1, { tuvi: 200, buff: 180 }, 'Bạn hấp thu hỏa khí của Naga.', 'You absorb the Naga fire.')] },
    { id: 'apsara', where: ['campuchia'], w: 6, kind: 'auto', vi: 'Vũ điệu Apsara', en: 'Apsara Dance', dVi: 'Phù điêu Apsara trên vách đá như sống dậy và múa.', dEn: 'The Apsara reliefs seem to come alive and dance.', out: [o(1, { sxp: 60, buff: 240 }, 'Tâm thần thư thái, tu luyện ×1.5.', 'Your mind calms; cultivation ×1.5.')] },
    { id: 'songkran', where: ['thailan'], w: 6, kind: 'auto', vi: 'Lễ hội té nước', en: 'Water Festival', dVi: 'Dân chúng té nước chúc phúc cho bạn.', dEn: 'People splash you with water as a blessing.', out: [o(1, { tuvi: 250, stones: 300 }, 'Phúc khí dồi dào.', 'Abundant blessings.')] },
    { id: 'nattest', where: ['myanmar'], w: 5, kind: 'choice', vi: 'Nat thử lòng', en: "A Nat's Test", dVi: 'Một vị Nat hiện ra đòi lễ vật.', dEn: 'A Nat appears and demands an offering.',
      ch: [{ vi: 'Dâng lễ', en: 'Make an offering', cost: { stones: 200 }, out: [o(1, { perm: { spi: 0.05, bt: 0.02 } }, 'Nat phù hộ: thần thức +5%, đột phá +2% vĩnh viễn.', 'The Nat blesses you: spirit +5%, breakthrough +2% permanently.')] },
        { vi: 'Từ chối', en: 'Refuse', out: [o(1, { injury: 90 }, 'Nat nổi giận!', 'The Nat is angered!'), o(1, {}, 'Nat biến mất trong khói nhang.', 'The Nat vanishes into incense smoke.')] }] },
    { id: 'bunian', where: ['malaysia'], w: 6, kind: 'choice', vi: 'Orang Bunian dẫn lối', en: 'The Hidden Folk', dVi: 'Một người ẩn giới mời bạn vào thế giới vô hình của họ.', dEn: 'One of the hidden folk invites you into their invisible world.',
      ch: [{ vi: 'Đi theo', en: 'Follow', out: [o(2, { perm: { cult: 0.04 }, tuvi: 300 }, 'Ẩn giới đầy linh khí! Tu luyện +4% vĩnh viễn.', 'The hidden realm overflows with qi! Cultivation +4% permanently.'), o(1, { loseT: 0.1 }, 'Bạn lạc trong ẩn giới mấy ngày.', 'You are lost in the hidden realm for days.')] },
        { vi: 'Cảm tạ rồi đi', en: 'Thank them and leave', out: [o(1, { sxp: 30 }, 'Họ tặng bạn một lời khuyên.', 'They give you a piece of advice.')] }] },
    { id: 'merlion', where: ['singapore'], w: 7, kind: 'auto', vi: 'Sư ngư phun nước', en: 'Merlion Fountain', dVi: 'Nước từ miệng sư ngư mang theo hải linh châu.', dEn: 'Water from the Merlion carries sea pearls.', out: [o(1, { stones: 600 }, 'Thu được rất nhiều linh thạch.', 'You collect many spirit stones.')] },
    { id: 'barong', where: ['java'], w: 5, kind: 'auto', vi: 'Barong ban phúc', en: "Barong's Blessing", dVi: 'Barong, thần hộ pháp của Bali, múa xua đuổi tà khí quanh bạn.', dEn: 'Barong, protector of Bali, dances away the evil around you.', out: [o(1, { perm: { hp: 0.05, def: 0.03 }, buff: 300 }, 'Sinh lực +5%, phòng ngự +3% vĩnh viễn.', 'HP +5%, defense +3% permanently.')] },
    { id: 'hornbill', where: ['borneo'], w: 6, kind: 'auto', vi: 'Hồng hoàng dẫn đường', en: 'Hornbill Guide', dVi: 'Chim hồng hoàng dẫn bạn tới cây cổ thụ chứa linh dịch.', dEn: 'A hornbill leads you to an ancient tree full of spirit sap.', out: [o(1, { tuvi: 300, pill: { tukhi: 2 } }, 'Linh dịch ngàn năm!', 'Thousand-year sap!')] },
    { id: 'eclipse', where: ['philippines'], w: 5, kind: 'choice', vi: 'Nguyệt thực', en: 'Eclipse', dVi: 'Bakunawa đang nuốt mặt trăng. Dân làng gõ chiêng xua đuổi nó.', dEn: 'Bakunawa is swallowing the moon. Villagers bang gongs to drive it off.',
      ch: [{ vi: 'Giúp dân làng', en: 'Help the villagers', out: [o(2, { perm: { atk: 0.05 }, stones: 400 }, 'Bakunawa nhả trăng ra. Công kích +5% vĩnh viễn.', 'Bakunawa spits out the moon. Attack +5% permanently.'), o(1, { injury: 120 }, 'Bị sóng đánh văng.', 'You are thrown by the waves.')] },
        { vi: 'Hấp thu nguyệt khí', en: 'Absorb the moon qi', out: [o(1, { tuvi: 400 }, 'Nguyệt khí tràn vào kinh mạch.', 'Moon qi floods your meridians.')] }] },
    { id: 'paradise', where: ['dongtimor'], w: 6, kind: 'auto', vi: 'Thiên đường điểu', en: 'Birds-of-Paradise', dVi: 'Đàn chim thiên đường múa quanh bạn.', dEn: 'Birds-of-paradise dance around you.', out: [o(1, { perm: { spd: 0.04, cult: 0.03 }, sxp: 50 }, 'Tốc độ +4%, tu luyện +3% vĩnh viễn.', 'Speed +4%, cultivation +3% permanently.')] },
  ]);

  /* ---------- SVG bản đồ Đông Nam Á (cách điệu) ---------- */
  const LAND = [
    [[92.2, 21.0], [93.5, 24.0], [95.0, 26.5], [97.5, 28.3], [98.7, 25.5], [100.2, 21.7], [101.8, 22.5], [103.0, 22.6], [105.3, 23.3], [106.7, 22.8], [108.0, 21.6], [106.6, 20.6], [105.8, 19.0], [106.6, 17.5], [108.3, 16.0], [109.4, 12.9], [108.9, 11.3], [107.0, 10.4], [106.4, 9.5], [104.8, 8.6], [104.5, 10.4], [103.2, 10.6], [102.4, 12.2], [100.9, 12.7], [100.0, 13.4], [99.2, 10.8], [99.8, 9.0], [100.4, 7.2], [102.3, 6.1], [103.4, 4.0], [103.6, 2.0], [104.2, 1.4], [103.4, 1.3], [101.3, 2.8], [100.4, 4.5], [100.1, 6.5], [98.4, 8.0], [98.3, 10.0], [98.6, 12.2], [97.6, 16.5], [94.4, 16.0], [94.2, 18.5], [93.1, 20.0]],
    [[95.3, 5.6], [97.5, 5.2], [100.4, 2.2], [103.8, -1.0], [106.0, -3.2], [105.8, -5.9], [104.4, -5.6], [102.3, -4.0], [100.2, -0.8], [98.6, 1.8]],
    [[105.2, -6.8], [106.0, -5.9], [108.3, -6.2], [110.4, -6.9], [112.6, -6.9], [114.6, -7.7], [114.4, -8.7], [112.0, -8.3], [108.6, -7.7], [106.4, -7.4]],
    [[114.6, -8.1], [115.7, -8.4], [116.2, -8.8], [115.1, -8.9]],
    [[116.1, -8.4], [119.0, -8.4], [119.0, -8.9], [116.4, -8.9]],
    [[123.6, -10.3], [127.3, -8.4], [126.0, -8.4], [124.0, -9.4]],
    [[109.0, 1.5], [109.6, 2.0], [111.0, 1.7], [113.0, 3.2], [115.3, 4.9], [116.7, 6.9], [119.3, 5.3], [118.0, 4.2], [117.6, 1.0], [116.5, -1.5], [116.0, -3.7], [114.5, -4.1], [111.0, -3.0], [110.0, -1.2]],
    [[119.4, -5.5], [120.5, -5.5], [120.4, -2.8], [121.3, -1.0], [123.3, -0.9], [124.8, 1.5], [123.5, 0.9], [121.0, 1.1], [120.0, 0.5], [119.8, -1.2], [118.8, -2.7]],
    [[120.0, 18.5], [122.2, 18.5], [122.4, 16.0], [121.6, 14.2], [124.0, 13.0], [123.2, 12.6], [120.6, 13.9], [119.8, 16.3]],
    [[122.0, 10.5], [124.0, 11.5], [125.5, 11.0], [126.5, 8.5], [126.2, 6.3], [125.4, 5.6], [124.0, 6.4], [122.0, 7.0], [123.5, 8.6]],
    [[117.2, 8.4], [119.6, 11.5], [119.0, 10.3]],
    [[127.5, 1.5], [128.5, 2.2], [128.8, 0.5], [127.9, -0.3]],
    [[131.0, -1.3], [134.0, -0.9], [138.0, -1.6], [141.0, -2.6], [141.0, -9.1], [138.0, -8.4], [137.6, -5.0], [134.6, -4.0], [132.0, -2.9]],
    [[108.6, 19.9], [110.9, 20.1], [111.0, 18.5], [109.5, 18.2]],
  ];
  const K = 12;
  const PP = ([lon, lat]) => [((lon - 91.5) * K).toFixed(1), ((29 - lat) * K).toFixed(1)];
  function svg2(state, sel) {
    const M = HV.Map;
    let s = `<svg class="vnmap sea" viewBox="0 0 612 492" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="sea2" cx="55%" cy="45%" r="80%"><stop offset="0" stop-color="#103a52"/><stop offset="1" stop-color="#081420"/></radialGradient>
        <linearGradient id="land2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3b26"/><stop offset="1" stop-color="#1c2c22"/></linearGradient></defs>
      <rect width="612" height="492" fill="url(#sea2)"/>
      ${[0, 1, 2, 3].map((i) => `<path d="M0 ${120 + i * 90} Q 306 ${80 + i * 100} 612 ${130 + i * 90}" stroke="#1c4a66" stroke-width="0.6" fill="none" opacity="0.45"/>`).join('')}
      <line x1="0" y1="${PP([0, 0])[1]}" x2="612" y2="${PP([0, 0])[1]}" stroke="#d8b56a" stroke-dasharray="3 6" opacity="0.25"/>
      <text x="606" y="${+PP([0, 0])[1] - 4}" class="isl" text-anchor="end">${HV.lang === 'en' ? 'Equator' : 'Xích đạo'}</text>
      ${LAND.map((poly) => `<polygon points="${poly.map((p) => PP(p).join(',')).join(' ')}" fill="url(#land2)" stroke="#d8b56a" stroke-width="1.2" stroke-linejoin="round"/>`).join('')}
      <text x="${PP([106.2, 17])[0]}" y="${PP([106.2, 17])[1]}" class="isl">${HV.lang === 'en' ? 'Vietnam (Map 1)' : 'Việt Nam (Bản đồ 1)'}</text>`;
    REG.forEach((r) => {
      const [x, y] = PP(r.pos);
      const open = M.regionOpen(state, r), isCur = state.loc === r.id, isSel = sel === r.id;
      s += `<g class="rg ${open ? 'open' : 'lock'} ${isCur ? 'cur' : ''} ${isSel ? 'sel' : ''}" data-region="${r.id}">
        <circle cx="${x}" cy="${y}" r="16" fill="transparent"/>${isCur ? `<circle cx="${x}" cy="${y}" r="13" class="pulse"/>` : ''}
        <circle cx="${x}" cy="${y}" r="8" class="dot"/>
        <text x="${+x + r.lbl[0]}" y="${+y + r.lbl[1]}" text-anchor="${r.lbl[0] < 0 ? 'end' : r.lbl[0] > 0 ? 'start' : 'middle'}" class="lb">${open ? (HV.lang === 'en' ? r.shortEn : r.short) : '???'}</text></g>`;
    });
    SP.forEach((sp) => {
      if (!M.spotOpen(state, sp)) return;
      const [x, y] = PP(sp.pos);
      s += `<g class="sp ${state.spot === sp.id ? 'cur' : ''}" data-region="${sp.region}" data-spot="${sp.id}"><rect x="${x - 5}" y="${y - 5}" width="10" height="10" transform="rotate(45 ${x} ${y})"/><circle cx="${x}" cy="${y}" r="11" fill="transparent"/></g>`;
    });
    return s + '</svg>';
  }
  const map2Open = (state) => HV.Core.realmOf(state.maxLevel || state.level) >= HV.MAP2_REALM;
  HV.Map.svg2 = svg2;
  HV.Map.map2Open = map2Open;
  HV.Map.mapOf = (id) => ((HV.Map.region(id) || {}).map === 2 ? 2 : 1);
})(typeof window !== 'undefined' ? window : globalThis);
