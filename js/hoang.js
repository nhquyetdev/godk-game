/* ============================================================
 * HUYỀN VIỆT — BẢN ĐỒ 4: HỒNG HOANG ĐẠI LỤC (v1.9)
 * Đại lục nguyên thủy trước khi có Huyền Việt. Mở ở Hồng Hoang (cảnh giới 65).
 * 10 khu vực, yêu thú hồng hoang (→ loài Ma Thú mới), 10 boss khu vực 3–4 Ác Tính.
 * Nạp TRƯỚC mathu.js để loài Ma Thú tự sinh. Thêm khu vực: thêm vào cuối REG (map: 4).
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const sk = (vi, en, kind, m, cast, x) => Object.assign({ vi, en, kind, m, cast }, x || {});
  const P2 = (vi, en, env) => ({ at: 0.75, vi, en, env });
  const P3 = (vi, en, atk, cast) => ({ at: 0.5, vi, en, power: { atk: atk || 1.7, cast: cast || 1.45 } });
  const P4 = (vi, en, ult) => ({ at: 0.25, vi, en, ult });
  HV.MAP4_REALM = 65;

  const REG = [
    { id: 'hg_bienlua', short: 'Biển Lửa', shortEn: 'Fire Sea', vi: 'Biển Lửa Khai Thiên', en: 'Sea of First Fire', fVi: 'Nham thạch từ thuở trời đất mới tách', fEn: 'Lava from when heaven and earth first parted', rVi: 'Hỏa tinh nguyên thủy', rEn: 'Primal fire crystals', el: ['hoa', 'duong'], realm: 65, cultX: 13, stoneX: 13, pos: [120, 380], lbl: [0, 24] },
    { id: 'hg_rungco', short: 'Rừng Cổ', shortEn: 'Elder Forest', vi: 'Rừng Cổ Thụ Vạn Trượng', en: 'Forest of Myriad-Fathom Trees', fVi: 'Cây cao chạm mây, mỗi lá to như mái nhà', fEn: 'Trees touching the clouds, each leaf as big as a roof', rVi: 'Mộc tâm vạn năm', rEn: 'Ten-thousand-year heartwood', el: ['moc', 'tho'], realm: 66, cultX: 14, stoneX: 14, pos: [80, 200], lbl: [0, 24] },
    { id: 'hg_loitri', short: 'Lôi Trì', shortEn: 'Thunder Pool', vi: 'Núi Sấm · Lôi Trì', en: 'Thunder Mountain · Lightning Pool', fVi: 'Sấm sét không ngừng đánh xuống hồ', fEn: 'Lightning strikes the lake without end', rVi: 'Lôi tinh, kim thiết thần', rEn: 'Thunder crystals, divine iron', el: ['kim', 'loi'], realm: 67, cultX: 15, stoneX: 15, pos: [230, 90], lbl: [0, 24] },
    { id: 'hg_dongbang', short: 'Đồng Băng', shortEn: 'Ice Plain', vi: 'Đồng Băng Vĩnh Cửu', en: 'Eternal Ice Plain', fVi: 'Băng đóng từ trước khi có mặt trời', fEn: 'Ice frozen since before the sun existed', rVi: 'Huyền băng phách', rEn: 'Mystic ice souls', el: ['thuy', 'am'], realm: 68, cultX: 16, stoneX: 16, pos: [420, 70], lbl: [0, 24] },
    { id: 'hg_samac', short: 'Sa Mạc', shortEn: 'Bone Desert', vi: 'Sa Mạc Xương Thần', en: 'Desert of God Bones', fVi: 'Cát trắng là xương của các vị thần đã chết', fEn: 'The white sand is the bones of dead gods', rVi: 'Thần cốt, hoàng sa', rEn: 'God bones, golden sand', el: ['tho', 'kim'], realm: 69, cultX: 17, stoneX: 17, pos: [300, 250], lbl: [0, 24] },
    { id: 'hg_daotroi', short: 'Đảo Trời', shortEn: 'Sky Isles', vi: 'Quần Đảo Lơ Lửng', en: 'Floating Sky Isles', fVi: 'Những hòn đảo bay giữa tầng mây', fEn: 'Islands drifting among the clouds', rVi: 'Phong linh thạch', rEn: 'Wind spirit stones', el: ['phong', 'duong'], realm: 70, cultX: 18, stoneX: 18, pos: [560, 170], lbl: [-14, 4] },
    { id: 'hg_vucsau', short: 'Vực Sâu', shortEn: 'Abyss', vi: 'Vực Sâu Vô Đáy', en: 'Bottomless Abyss', fVi: 'Ném đá xuống trăm năm chưa nghe tiếng rơi', fEn: 'A stone dropped a century ago still falls', rVi: 'U minh tinh', rEn: 'Netherworld crystals', el: ['am', 'thuy'], realm: 71, cultX: 19, stoneX: 19, pos: [440, 420], lbl: [0, 24] },
    { id: 'hg_thanhco', short: 'Thành Cổ', shortEn: 'Old City', vi: 'Thành Cổ Thần Ma', en: 'Ancient City of Gods and Demons', fVi: 'Nơi thần và ma từng đánh nhau suốt vạn năm', fEn: 'Where gods and demons fought for ten thousand years', rVi: 'Thần ma huyết', rEn: 'God-demon blood', el: ['hoa', 'am', 'kim'], realm: 72, cultX: 20, stoneX: 20, pos: [200, 470], lbl: [0, -12] },
    { id: 'hg_saoroi', short: 'Sao Rơi', shortEn: 'Starfall', vi: 'Cánh Đồng Sao Rơi', en: 'Field of Fallen Stars', fVi: 'Mảnh sao trời rơi xuống còn cháy âm ỉ', fEn: 'Fragments of fallen stars still smoulder', rVi: 'Tinh thần thạch', rEn: 'Star-soul stones', el: ['kim', 'duong', 'loi'], realm: 74, cultX: 21, stoneX: 21, pos: [560, 330], lbl: [-14, 4] },
    { id: 'hg_tamthe', short: 'Tâm Thế Giới', shortEn: 'World Heart', vi: 'Tâm Của Thế Giới', en: 'Heart of the World', fVi: 'Trung tâm hồng hoang, nơi đạo khí sinh ra', fEn: 'The centre of the primeval world, where Dao qi is born', rVi: 'Hồng mông tử khí', rEn: 'Primordial violet qi', el: ['loi', 'am', 'duong'], realm: 76, cultX: 22, stoneX: 22, pos: [330, 330], lbl: [0, 26] },
  ];
  REG.forEach((r) => (r.map = 4));
  HV.REGIONS.push(...REG);
  REG.forEach((x) => HV.UNLOCKS.push({ realm: x.realm, vi: '🌋 ' + x.vi, en: '🌋 ' + x.en }));

  const mob = (icon, vi, en, el, skill) => ({ icon, vi, en, el, skill });
  Object.assign(HV.MOBS, {
    hg_bienlua: { list: [mob('🦎', 'Hỏa Tích Dịch', 'Lava Salamander', 'hoa'), mob('🐦', 'Hỏa Nha', 'Fire Crow', 'hoa'), mob('🐂', 'Viêm Ngưu', 'Flame Ox', 'hoa')], elite: mob('🦁', 'Hỏa Kỳ Lân Nguyên Thủy', 'Primal Fire Qilin', 'hoa', sk('Thiêu Thiên', 'Sky Burn', 'dot', 1.6, 1.3, { v: 0.7, dur: 5 })) },
    hg_rungco: { list: [mob('🦌', 'Bạch Lộc Cổ', 'Ancient White Deer', 'moc'), mob('🐍', 'Thụ Mãng', 'Tree Python', 'moc'), mob('🦍', 'Cự Viên', 'Giant Ape', 'tho')], elite: mob('🌳', 'Thụ Tinh Vạn Trượng', 'Myriad-Fathom Treant', 'moc', sk('Rễ Nuốt', 'Root Devour', 'bind', 2.0, 1.4, { dur: 2 })) },
    hg_loitri: { list: [mob('🦅', 'Lôi Bằng', 'Thunder Roc', 'kim'), mob('🐺', 'Điện Lang', 'Lightning Wolf', 'kim'), mob('🦏', 'Thiết Tê', 'Iron Rhino', 'kim')], elite: mob('🐲', 'Lôi Giao', 'Thunder Jiao Dragon', 'kim', sk('Thiên Lôi', 'Heaven Bolt', 'hit', 3.6, 1.3)) },
    hg_dongbang: { list: [mob('🐻‍❄️', 'Băng Hùng', 'Frost Bear', 'thuy'), mob('🦭', 'Hàn Hải Cẩu', 'Frost Seal', 'thuy'), mob('🐧', 'Huyền Băng Điểu', 'Mystic Ice Bird', 'thuy')], elite: mob('🦣', 'Cổ Mã Băng Nguyên', 'Ice Mammoth', 'thuy', sk('Băng Phong', 'Ice Seal', 'seal', 1.8, 1.4, { dur: 5 })) },
    hg_samac: { list: [mob('🦂', 'Cự Hạt Cát Vàng', 'Golden Sand Scorpion', 'tho'), mob('🐫', 'Lạc Đà Thần', 'Divine Camel', 'tho'), mob('💀', 'Cốt Thần Binh', 'God-Bone Soldier', 'kim')], elite: mob('🪲', 'Thánh Giáp Trùng', 'Holy Scarab', 'tho', sk('Cát Lún', 'Quicksand', 'bind', 2.0, 1.4, { dur: 2 })) },
    hg_daotroi: { list: [mob('🦋', 'Vân Điệp', 'Cloud Butterfly', 'moc'), mob('🐉', 'Phong Long Non', 'Young Wind Dragon', 'moc'), mob('🪽', 'Thiên Mã', 'Pegasus', 'kim')], elite: mob('🦚', 'Côn Bằng', 'Kunpeng', 'thuy', sk('Cửu Vạn Dặm', 'Ninety Thousand Li', 'hit', 3.8, 1.3)) },
    hg_vucsau: { list: [mob('🦑', 'Vực Mực Khổng Lồ', 'Abyssal Squid', 'thuy'), mob('👁', 'Vực Nhãn', 'Abyss Eye', null), mob('🕷', 'U Minh Chu', 'Nether Spider', 'thuy')], elite: mob('🐙', 'Vực Chủ Bát Trảo', 'Eight-Armed Abyss Lord', 'thuy', sk('Kéo Xuống Vực', 'Drag Below', 'bind', 2.2, 1.4, { dur: 2.2 })) },
    hg_thanhco: { list: [mob('👹', 'Ma Tướng Cổ', 'Ancient Demon General', 'hoa'), mob('🗿', 'Thần Tượng Gác Thành', 'City Guardian Statue', 'tho'), mob('🧟', 'Thần Thi', 'God Corpse', 'kim')], elite: mob('😈', 'Thần Ma Song Sinh', 'Twin God-Demon', 'hoa', sk('Thần Ma Nhất Kích', 'God-Demon Strike', 'hit', 4.0, 1.4)) },
    hg_saoroi: { list: [mob('🌠', 'Tinh Thú', 'Star Beast', 'kim'), mob('🪐', 'Hành Tinh Trùng', 'Planet Worm', 'tho'), mob('✨', 'Tinh Hồn', 'Star Soul', 'kim')], elite: mob('☄', 'Sao Chổi Thành Tinh', 'Living Comet', 'hoa', sk('Va Chạm', 'Impact', 'hit', 4.2, 1.5)) },
    hg_tamthe: { list: [mob('🌀', 'Đạo Khí Linh', 'Dao Qi Spirit', null), mob('🐲', 'Hồng Mông Long', 'Primordial Dragon', 'moc'), mob('🦄', 'Hỗn Nguyên Kỳ Lân', 'Primal Qilin', 'tho')], elite: mob('🐉', 'Tổ Long', 'Ancestral Dragon', null, sk('Long Tổ Hống', 'Ancestor Roar', 'seal', 2.0, 1.3, { dur: 6 })) },
  });

  const B = (o) => Object.assign({ tier: 'regional', castEvery: 3.6, hpM: 26, atkM: 1.6 }, o);
  const NEW = [
    B({ id: 'hg_chuchiet', region: 'hg_bienlua', icon: '🔥', el: 'hoa', hVi: 'Hỏa / Thần', hEn: 'Fire / God', vi: 'Hỏa Thần Biển Lửa', en: 'Fire God of the Burning Sea', affixes: ['cuongbao', 'hondon', 'kientri'],
      dVi: 'Vị thần lửa đầu tiên, sinh ra khi bầu trời bị chém mở.', dEn: 'The first god of fire, born when the sky was cleaved open.',
      skills: [sk('Biển Lửa', 'Fire Sea', 'dot', 1.8, 1.3, { v: 0.75, dur: 5 }), sk('Hỏa Trụ', 'Fire Pillar', 'hit', 4.0, 1.4), sk('Thiêu Đốt', 'Scorch', 'seal', 1.6, 1.3, { dur: 5 })],
      phases: [P2('Nham thạch dâng', 'Lava rises', { dot: 0.007 }), P3('Hỏa Thần nổi giận', 'The Fire God rages'), P4('Khai Thiên Hỏa', 'First Fire', sk('Khai Thiên Hỏa', 'First Fire', 'ult', 6.6, 1.9, { unint: true }))],
      reward: { perm: { atk: 0.15 }, stones: 20000 }, items: { vi: 'Hỏa Thần Tâm', en: 'Fire God Heart' } }),
    B({ id: 'hg_thuto', region: 'hg_rungco', icon: '🌲', el: 'moc', defM: 1.4, hVi: 'Mộc / Cổ', hEn: 'Wood / Ancient', vi: 'Thụ Tổ Vạn Niên', en: 'Ten-Thousand-Year Tree Ancestor', affixes: ['kientri', 'hutmau', 'trieuhoi'],
      dVi: 'Cây đầu tiên của thế gian, rễ ăn xuống tận đáy hồng hoang.', dEn: 'The first tree of the world; its roots reach the bottom of the primeval.',
      skills: [sk('Rễ Nghìn Trượng', 'Thousand-Fathom Roots', 'bind', 2.2, 1.4, { dur: 2.2 }), sk('Lá Đao', 'Blade Leaves', 'hit', 3.8, 1.3), sk('Sinh Mệnh Thụ', 'Tree of Life', 'heal', 0, 1.8, { v: 0.06 })],
      phases: [P2('Rừng khép lại', 'The forest closes in', { slow: 0.3 }), P3('Thụ Tổ thức giấc', 'The Tree Ancestor wakes')],
      reward: { perm: { hp: 0.18 }, stones: 20000 }, items: { vi: 'Mộc Tâm Vạn Niên', en: 'Myriad-Year Heartwood' } }),
    B({ id: 'hg_loide', region: 'hg_loitri', icon: '⚡', el: 'kim', hVi: 'Lôi / Kim', hEn: 'Thunder / Metal', vi: 'Lôi Đế Cửu Thiên', en: 'Thunder Emperor of Nine Heavens', affixes: ['thantoc', 'phandon', 'cuongbao'],
      dVi: 'Kẻ đầu tiên học được cách cầm sấm sét trong tay.', dEn: 'The first to learn to hold lightning in its hand.',
      skills: [sk('Cửu Lôi', 'Nine Bolts', 'hit', 4.2, 1.3), sk('Lôi Ngục', 'Thunder Prison', 'seal', 1.8, 1.4, { dur: 5 }), sk('Điện Võng', 'Lightning Net', 'bind', 2.0, 1.3, { dur: 2 })],
      phases: [P2('Bão sấm', 'Thunderstorm', { dot: 0.007 }), P3('Lôi Đế hiện thân', 'The Thunder Emperor manifests', 1.8), P4('Diệt Thế Thần Lôi', 'World-Ending Thunder', sk('Thần Lôi', 'Divine Thunder', 'ult', 6.8, 1.9, { unint: true }))],
      reward: { perm: { atk: 0.12, spd: 0.1 }, stones: 22000 }, items: { vi: 'Lôi Đế Ấn', en: 'Thunder Seal' } }),
    B({ id: 'hg_bangho', region: 'hg_dongbang', icon: '❄', el: 'thuy', hVi: 'Thủy / Băng', hEn: 'Water / Ice', vi: 'Băng Hoàng Vĩnh Dạ', en: 'Ice Empress of Eternal Night', affixes: ['aoanh', 'kientri', 'nguyenkhien'],
      dVi: 'Nữ hoàng của mùa đông chưa từng kết thúc.', dEn: 'Empress of a winter that never ended.',
      skills: [sk('Vĩnh Đông', 'Eternal Winter', 'seal', 2.0, 1.4, { dur: 6 }), sk('Băng Thương', 'Ice Spear', 'hit', 4.0, 1.3), sk('Băng Giáp', 'Ice Armor', 'buff', 0, 1.4, { v: 0.6, dur: 6 })],
      phases: [P2('Bão tuyết', 'Blizzard', { slow: 0.35, fog: 1 }), P3('Băng Hoàng giáng thế', 'The Empress descends')],
      reward: { perm: { def: 0.15, hp: 0.1 }, stones: 22000 }, items: { vi: 'Băng Phách', en: 'Ice Soul' } }),
    B({ id: 'hg_satho', region: 'hg_samac', icon: '🦂', el: 'tho', defM: 1.5, hVi: 'Thổ / Cốt', hEn: 'Earth / Bone', vi: 'Sa Hoàng Cự Hạt', en: 'Sand Emperor Scorpion', affixes: ['kientri', 'batkhuat', 'hutmau'],
      dVi: 'Con bò cạp khổng lồ ăn xương thần mà lớn lên.', dEn: 'A colossal scorpion grown fat on the bones of gods.',
      skills: [sk('Độc Châm', 'Venom Sting', 'dot', 1.8, 1.3, { v: 0.8, dur: 6 }), sk('Cát Lún', 'Quicksand', 'bind', 2.2, 1.4, { dur: 2 }), sk('Càng Kẹp', 'Pincer', 'hit', 4.2, 1.4)],
      phases: [P2('Bão cát', 'Sandstorm', { fog: 1, dot: 0.006 }), P3('Sa Hoàng nổi giận', 'The Sand Emperor rages')],
      reward: { perm: { def: 0.18 }, stones: 24000 }, items: { vi: 'Thần Cốt Hạt Vương', en: 'Scorpion King Bone' } }),
    B({ id: 'hg_conbang', region: 'hg_daotroi', icon: '🐋', el: 'thuy', hVi: 'Thủy / Phong', hEn: 'Water / Wind', vi: 'Côn Bằng Cửu Vạn Lý', en: 'Kunpeng of Ninety Thousand Li', affixes: ['thantoc', 'aoanh', 'trieuhoi'],
      dVi: 'Dưới nước là cá Côn, lên trời hóa chim Bằng, một cánh vỗ chín vạn dặm.', dEn: 'A fish in the sea, a bird in the sky; one beat of its wings crosses ninety thousand li.',
      skills: [sk('Phong Bạo', 'Gale', 'bind', 2.0, 1.3, { dur: 2 }), sk('Côn Hải', 'Kun Sea', 'dot', 1.8, 1.3, { v: 0.75, dur: 5 }), sk('Bằng Dực', 'Peng Wing', 'hit', 4.2, 1.3)],
      phases: [P2('Hóa cá Côn', 'Becomes the Kun', { slow: 0.3 }), P3('Hóa chim Bằng', 'Becomes the Peng', 1.85, 1.5), P4('Cửu Vạn Dặm', 'Ninety Thousand Li', sk('Cửu Vạn', 'Ninety Thousand', 'ult', 7.0, 1.9, { unint: true }))],
      reward: { perm: { spd: 0.15, atk: 0.1 }, stones: 25000 }, items: { vi: 'Lông Bằng', en: 'Peng Feather' } }),
    B({ id: 'hg_vucchu', region: 'hg_vucsau', icon: '🐙', el: 'thuy', hVi: 'Âm / Thủy', hEn: 'Yin / Water', vi: 'Vực Chủ Vô Đáy', en: 'Lord of the Bottomless Abyss', affixes: ['hondon', 'hutmau', 'batkhuat', 'aoanh'],
      dVi: 'Không ai từng thấy toàn thân nó — chỉ thấy những xúc tu.', dEn: 'No one has seen its whole body, only the tentacles.',
      skills: [sk('Xúc Tu Vực Thẳm', 'Abyss Tentacles', 'bind', 2.4, 1.4, { dur: 2.4 }), sk('Mực U Minh', 'Nether Ink', 'seal', 2.0, 1.3, { dur: 6 }), sk('Nghiền Nát', 'Crush', 'hit', 4.4, 1.4)],
      phases: [P2('Bóng tối nuốt chửng', 'Darkness swallows all', { fog: 1, dot: 0.007 }), P3('Vực Chủ trồi lên', 'The Abyss Lord rises', 1.9), P4('Kéo Xuống Vô Đáy', 'Into the Bottomless', sk('Vô Đáy', 'Bottomless', 'ult', 7.2, 1.9, { unint: true }))],
      reward: { perm: { hp: 0.15, def: 0.12 }, stones: 26000 }, items: { vi: 'Mực U Minh', en: 'Nether Ink' } }),
    B({ id: 'hg_thanma', region: 'hg_thanhco', icon: '😈', el: 'hoa', hVi: 'Thần / Ma', hEn: 'God / Demon', vi: 'Thần Ma Vương Thành Cổ', en: 'God-Demon King of the Old City', affixes: ['cuongbao', 'phandon', 'batkhuat', 'trieuhoi'],
      dVi: 'Nửa thần nửa ma, kẻ cuối cùng còn đứng trong trận chiến vạn năm.', dEn: 'Half god, half demon: the last one standing after ten thousand years of war.',
      skills: [sk('Thần Quang', 'Divine Light', 'hit', 4.4, 1.3), sk('Ma Diễm', 'Demon Flame', 'dot', 1.8, 1.3, { v: 0.8, dur: 5 }), sk('Thần Ma Ấn', 'God-Demon Seal', 'seal', 2.0, 1.4, { dur: 6 })],
      phases: [P2('Chiến trường sống lại', 'The battlefield wakes', { dot: 0.008 }), P3('Thần Ma hợp nhất', 'God and demon become one', 1.95, 1.55), P4('Vạn Năm Chiến', 'Ten-Thousand-Year War', sk('Vạn Niên', 'Ten Thousand Years', 'ult', 7.4, 1.9, { unint: true }))],
      reward: { perm: { atk: 0.18, hp: 0.1 }, stones: 28000 }, items: { vi: 'Thần Ma Huyết', en: 'God-Demon Blood' } }),
    B({ id: 'hg_tinhthan', region: 'hg_saoroi', icon: '☄', el: 'kim', hVi: 'Kim / Tinh', hEn: 'Metal / Star', vi: 'Tinh Thần Lạc Thế', en: 'Star God Fallen to Earth', affixes: ['thantoc', 'nguyenkhien', 'kientri', 'hondon'],
      dVi: 'Một vì sao bị đánh rơi khỏi bầu trời, nay muốn trở về.', dEn: 'A star knocked out of the sky that now wants to return.',
      skills: [sk('Mưa Sao Băng', 'Meteor Shower', 'hit', 4.6, 1.4), sk('Trọng Lực Sao', 'Star Gravity', 'bind', 2.4, 1.4, { dur: 2 }), sk('Tinh Quang', 'Starlight', 'heal', 0, 1.8, { v: 0.05 })],
      phases: [P2('Bầu trời vỡ', 'The sky shatters', { dot: 0.008, slow: 0.25 }), P3('Tinh Thần bùng cháy', 'The Star God blazes', 1.95), P4('Trở Về Trời', 'Return to the Sky', sk('Hồi Thiên', 'Return', 'ult', 7.6, 1.9, { unint: true }))],
      reward: { perm: { atk: 0.15, spi: 0.15 }, stones: 30000 }, items: { vi: 'Tinh Thần Hạch', en: 'Star Core' } }),
    B({ id: 'hg_tolong', region: 'hg_tamthe', icon: '🐉', el: null, hpM: 40, atkM: 2.0, hVi: 'Hồng Mông', hEn: 'Primordial', vi: 'Hồng Mông Tổ Long', en: 'Primordial Ancestral Dragon', affixes: ['nguyenkhien', 'batkhuat', 'cuongbao', 'hutmau'],
      dVi: 'Con rồng đầu tiên, tổ của mọi loài rồng — kể cả dòng dõi Lạc Long Quân.', dEn: 'The first dragon, ancestor of all dragons, including the line of Lạc Long Quân.',
      skills: [sk('Tổ Long Hống', 'Ancestor Roar', 'seal', 2.2, 1.3, { dur: 6 }), sk('Long Vĩ', 'Dragon Tail', 'hit', 4.8, 1.3), sk('Long Tức', 'Dragon Breath', 'dot', 2.0, 1.3, { v: 0.85, dur: 5 }), sk('Bất Tử Long Hồn', 'Undying Soul', 'heal', 0, 1.8, { v: 0.05 })],
      phases: [P2('Đạo khí cuồn cuộn', 'Dao qi surges', { dot: 0.008, fog: 1 }), P3('Tổ Long mở mắt', 'The Ancestor opens its eyes', 2.0, 1.6), P4('Hồng Mông Diệt', 'Primordial End', sk('Hồng Mông Diệt', 'Primordial End', 'ult', 8.0, 1.9, { unint: true }))],
      reward: { perm: { hp: 0.2, atk: 0.2, def: 0.15 }, stones: 40000 }, items: { vi: 'Tổ Long Lân', en: 'Ancestral Dragon Scale' } }),
  ];
  HV.BOSSES.push(...NEW);
  NEW.forEach((b) => (HV.Combat.BOSS[b.id] = b));

  /* ---------- cơ duyên ---------- */
  const o = (w, eff, vi, en) => ({ w, eff, vi, en });
  HV.Events.register([
    { id: 'hg_dungnham', where: ['hg_bienlua'], w: 6, kind: 'auto', vi: 'Tắm nham thạch', en: 'Lava Bath', dVi: 'Một dòng nham thạch nguội dần thành suối linh.', dEn: 'A lava flow cools into a spirit spring.', out: [o(1, { perm: { atk: 0.06 }, tuvi: 2000 }, 'Thân thể tôi luyện! Công +6% vĩnh viễn.', 'Body tempered! Attack +6% permanently.')] },
    { id: 'hg_quacoth', where: ['hg_rungco'], w: 6, kind: 'auto', vi: 'Quả cổ thụ', en: 'Elder Fruit', dVi: 'Quả rơi từ cây vạn trượng, to bằng cái nhà.', dEn: 'A fruit from a myriad-fathom tree, as big as a house.', out: [o(1, { perm: { hp: 0.08 }, pill: { tukhi: 5 } }, 'Sinh lực +8% vĩnh viễn.', 'HP +8% permanently.')] },
    { id: 'hg_trungtho', where: ['hg_rungco', 'hg_daotroi', 'hg_tamthe'], w: 4, kind: 'choice', vi: 'Tổ chim khổng lồ', en: 'A Giant Nest', dVi: 'Một tổ chim to như ngọn đồi, có trứng bên trong.', dEn: 'A nest the size of a hill, with eggs inside.',
      ch: [{ vi: 'Lấy một quả trứng', en: 'Take an egg', out: [o(2, { mtEgg: 1 }, 'Bạn lấy được một Trứng Ma Thú!', 'You take a Beast Egg!'), o(1, { injury: 180 }, 'Chim mẹ trở về!', 'The mother bird returns!')] },
        { vi: 'Để yên', en: 'Leave it', out: [o(1, { perm: { bt: 0.03 } }, 'Tâm thiện, đột phá +3%.', 'A kind heart: breakthrough +3%.')] }] },
    { id: 'hg_saobang', where: ['hg_saoroi'], w: 6, kind: 'auto', vi: 'Sao băng rơi', en: 'Falling Star', dVi: 'Một mảnh sao rơi ngay cạnh bạn.', dEn: 'A star fragment falls right beside you.', out: [o(1, { stones: 50000, sxp: 200 }, 'Tinh thạch!', 'Star stones!')] },
    { id: 'hg_daokhi', where: ['hg_tamthe'], w: 5, kind: 'auto', vi: 'Đạo khí phun trào', en: 'Dao Qi Eruption', dVi: 'Đạo khí nguyên thủy phun lên từ lòng đất.', dEn: 'Primal Dao qi erupts from the ground.', out: [o(1, { perm: { cult: 0.1, spi: 0.08 }, tuvi: 5000 }, 'Tu luyện +10%, thần thức +8% vĩnh viễn.', 'Cultivation +10%, spirit +8% permanently.')] },
  ]);
  /* ---------- SVG bản đồ ---------- */
  function svg4(state, sel) {
    const M = HV.Map, en = HV.lang === 'en';
    let s = `<svg class="vnmap hg" viewBox="0 0 612 492" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="hgsky" cx="50%" cy="60%" r="75%"><stop offset="0" stop-color="#3a1f14"/><stop offset="0.6" stop-color="#1b1020"/><stop offset="1" stop-color="#07040a"/></radialGradient>
        <radialGradient id="hglava" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ff9a3c" stop-opacity=".9"/><stop offset="1" stop-color="#ff3d1f" stop-opacity="0"/></radialGradient></defs>
      <rect width="612" height="492" fill="url(#hgsky)"/>
      <path d="M40 120 C 120 40, 300 20, 460 40 S 600 140, 590 260 S 540 460, 360 470 S 60 480, 30 360 S -10 200, 40 120 Z" fill="#2b2116" stroke="#d8b56a" stroke-width="1.4"/>
      <path d="M90 330 C 140 300, 190 360, 160 420 S 60 440, 70 380 Z" fill="url(#hglava)"/>
      ${[[80, 200], [110, 160], [60, 240]].map(([x, y]) => `<path d="M${x} ${y} l -10 22 h 20 z" fill="#2f5a2a"/>`).join('')}
      ${[[220, 80], [250, 100], [205, 110]].map(([x, y]) => `<path d="M${x - 14} ${y + 16} L ${x} ${y - 10} L ${x + 14} ${y + 16} Z" fill="#4a4a5a"/>`).join('')}
      <ellipse cx="420" cy="80" rx="60" ry="26" fill="#cfe9ff" opacity=".25"/>
      ${[[540, 150], [580, 190], [520, 200]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="8" fill="#6d5a8a" opacity=".6"/>`).join('')}
      <ellipse cx="440" cy="420" rx="46" ry="22" fill="#000" stroke="#5a2a6a"/>
      <circle cx="330" cy="330" r="34" fill="#c08bff" opacity=".18"/><circle cx="330" cy="330" r="14" fill="#c08bff" opacity=".35"/>
      ${Array.from({ length: 12 }, (_, i) => `<circle cx="${520 + (i * 37) % 70}" cy="${300 + (i * 23) % 60}" r="1.6" fill="#ffd76a"/>`).join('')}
      <text x="16" y="24" class="isl">${en ? 'PRIMEVAL CONTINENT' : 'HỒNG HOANG ĐẠI LỤC'}</text>`;
    REG.forEach((r) => {
      const [x, y] = r.pos;
      const open = M.regionOpen(state, r), isCur = state.loc === r.id, isSel = sel === r.id;
      s += `<g class="rg ${open ? 'open' : 'lock'} ${isCur ? 'cur' : ''} ${isSel ? 'sel' : ''}" data-region="${r.id}">
        <circle cx="${x}" cy="${y}" r="16" fill="transparent"/>${isCur ? `<circle cx="${x}" cy="${y}" r="13" class="pulse"/>` : ''}
        <circle cx="${x}" cy="${y}" r="8" class="dot"/>
        <text x="${x + r.lbl[0]}" y="${y + r.lbl[1]}" text-anchor="${r.lbl[0] < 0 ? 'end' : r.lbl[0] > 0 ? 'start' : 'middle'}" class="lb">${open ? (en ? r.shortEn : r.short) : '???'}</text></g>`;
    });
    return s + '</svg>';
  }
  HV.Map.svg4 = svg4;
  HV.Map.map4Open = (state) => HV.Core.realmOf(state.maxLevel || state.level) >= HV.MAP4_REALM;
  HV.MAPS.push({ id: 4, icon: '🌋', vi: 'Hồng Hoang', en: 'Primeval', open: (s) => HV.Map.map4Open(s), realm: HV.MAP4_REALM, svg: (s, sel) => HV.Map.svg4(s, sel), def: 'hg_bienlua' });
})(typeof window !== 'undefined' ? window : globalThis);
