/* ============================================================
 * HUYỀN VIỆT — BẢN ĐỒ TU TIÊN VIỆT NAM
 * 10 đại khu vực + 5 địa danh đặc biệt.
 * Mỗi khu vực: hệ số tu luyện / linh thạch, linh căn tương hợp (+15% mỗi căn trùng),
 * mở khóa theo cảnh giới. Địa danh đặc biệt cho thêm bonus riêng.
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const C = HV.Core;

  /* pos: [kinh độ, vĩ độ] (bản đồ cách điệu) · lbl: vị trí nhãn [dx, dy] */
  HV.REGIONS = [
    { id: 'bacbo', short: 'Bắc Bộ', shortEn: 'N. Delta', vi: 'Đồng Bằng Bắc Bộ', en: 'Northern Delta',
      fVi: 'Long mạch cổ', fEn: 'Ancient dragon vein', rVi: 'Hồng Bàng di tích', rEn: 'Hồng Bàng ruins',
      el: ['long', 'thuy', 'tho'], realm: 0, cultX: 1.0, stoneX: 1.0, pos: [106.3, 20.35], lbl: [10, 14] },
    { id: 'coloa', short: 'Cổ Loa', shortEn: 'Cổ Loa', vi: 'Hà Nội – Cổ Loa', en: 'Hà Nội – Cổ Loa',
      fVi: 'Cổ thành', fEn: 'Ancient citadel', rVi: 'Nỏ Thần, Kim Quy truyền thừa', rEn: 'Divine Crossbow, Golden Turtle legacy',
      el: ['kim', 'duong'], realm: 1, cultX: 1.1, stoneX: 1.15, pos: [105.95, 21.2], lbl: [-12, -10] },
    { id: 'dongbac', short: 'Đông Bắc', shortEn: 'Northeast', vi: 'Đông Bắc', en: 'Northeast',
      fVi: 'Rừng thiêng, núi đá', fEn: 'Sacred forests, karst peaks', rVi: 'Mộc linh dược, cổ thú', rEn: 'Wood herbs, ancient beasts',
      el: ['moc', 'tho'], realm: 2, cultX: 1.2, stoneX: 1.2, pos: [106.6, 22.2], lbl: [10, 4] },
    { id: 'thanhnghe', short: 'Thanh – Nghệ', shortEn: 'Thanh–Nghệ', vi: 'Thanh Hóa – Nghệ An', en: 'Thanh Hóa – Nghệ An',
      fVi: 'Đất tổ cổ', fEn: 'Ancestral land', rVi: 'Huyết mạch Lạc Việt', rEn: 'Lạc Việt bloodline',
      el: ['duong', 'hoa'], realm: 3, cultX: 1.3, stoneX: 1.3, pos: [105.3, 19.4], lbl: [-12, 4] },
    { id: 'taybac', short: 'Tây Bắc', shortEn: 'Northwest', vi: 'Tây Bắc', en: 'Northwest',
      fVi: 'Sơn mạch cổ', fEn: 'Ancient mountain range', rVi: 'Thổ linh thạch, Sơn Tinh truyền thừa', rEn: 'Earth spirit stones, Sơn Tinh legacy',
      el: ['tho', 'kim'], realm: 6, cultX: 1.45, stoneX: 1.45, pos: [103.4, 21.5], lbl: [0, 22] },
    { id: 'truongson', short: 'Trường Sơn', shortEn: 'Trường Sơn', vi: 'Trường Sơn', en: 'Trường Sơn Range',
      fVi: 'Đại sơn mạch', fEn: 'Great mountain range', rVi: 'Linh thú, cổ dược', rEn: 'Spirit beasts, ancient herbs',
      el: ['moc', 'phong'], realm: 7, cultX: 1.6, stoneX: 1.6, pos: [106.6, 16.7], lbl: [-12, 4] },
    { id: 'taynguyen', short: 'Tây Nguyên', shortEn: 'Highlands', vi: 'Tây Nguyên', en: 'Central Highlands',
      fVi: 'Cao nguyên', fEn: 'Plateau', rVi: 'Hỏa linh mạch, cổ mộc', rEn: 'Fire ley lines, ancient trees',
      el: ['hoa', 'moc'], realm: 9, cultX: 1.8, stoneX: 1.8, pos: [108.0, 13.4], lbl: [-12, 4] },
    { id: 'namtrung', short: 'Nam Trung Bộ', shortEn: 'S. Central', vi: 'Nam Trung Bộ', en: 'South Central Coast',
      fVi: 'Sa mạc, biển', fEn: 'Dunes and sea', rVi: 'Hỏa và Thủy linh vật', rEn: 'Fire and water treasures',
      el: ['hoa', 'thuy', 'phong'], realm: 13, cultX: 2.0, stoneX: 2.0, pos: [108.9, 11.6], lbl: [12, 4] },
    { id: 'cuulong', short: 'Cửu Long', shortEn: 'Mekong', vi: 'Đồng Bằng Sông Cửu Long', en: 'Mekong Delta',
      fVi: 'Thủy vực', fEn: 'Water realm', rVi: 'Thủy linh thạch, Long khí', rEn: 'Water spirit stones, dragon qi',
      el: ['thuy', 'long'], realm: 15, cultX: 2.25, stoneX: 2.25, pos: [105.5, 10.05], lbl: [-12, 4] },
    { id: 'biendong', short: 'Biển Đông', shortEn: 'East Sea', vi: 'Biển Đông', en: 'East Sea',
      fVi: 'Hải vực vô tận', fEn: 'Endless sea', rVi: 'Long cung, Hải tộc', rEn: 'Dragon Palace, Sea Clans',
      el: ['thuy', 'long', 'loi'], realm: 20, cultX: 2.6, stoneX: 2.6, pos: [111.3, 13.6], lbl: [0, 24] },
  ];

  /* Địa danh đặc biệt: mods cộng thêm khi đang tu luyện tại đây */
  HV.SPOTS = [
    { id: 'hoankiem', region: 'coloa', icon: '🐢', vi: 'Hồ Hoàn Kiếm – Kim Quy Hồ', en: 'Hoàn Kiếm – Golden Turtle Lake',
      dVi: 'Nơi lưu giữ truyền thừa của Kim Quy và thanh kiếm thần.', dEn: 'Keeper of the Golden Turtle legacy and the divine sword.',
      realm: 2, mods: { atk: 0.12, def: 0.12 }, bVi: '+12% công kích & phòng ngự', bEn: '+12% attack & defense', pos: [105.55, 20.95] },
    { id: 'hotay', region: 'coloa', icon: '🦊', vi: 'Hồ Tây – Hồ Ly Đàm', en: 'West Lake – Fox Pool',
      dVi: 'Hồ nước mờ sương, tương truyền yêu hồ chín đuôi ẩn dưới đáy.', dEn: 'A misty lake where legend says a nine-tailed fox hides below.',
      realm: 3, mods: { spi: 0.15, eventRate: 0.5 }, bVi: '+15% thần thức, cơ duyên ×1.5', bEn: '+15% spirit, encounters ×1.5', pos: [105.45, 21.45] },
    { id: 'halong', region: 'dongbac', icon: '🏝', vi: 'Vịnh Hạ Long – Vạn Đảo', en: 'Hạ Long Bay – Ten Thousand Isles',
      dVi: 'Nơi rồng hạ xuống, nhả ngọc thành vạn hòn đảo.', dEn: 'Where the dragon descended and spat jewels that became countless islands.',
      realm: 10, mods: { stoneX: 1.3, cultX: 1.1 }, bVi: 'Linh thạch ×1.3, tu luyện ×1.1', bEn: 'Spirit stones ×1.3, cultivation ×1.1', pos: [107.45, 20.85] },
    { id: 'yentu', region: 'dongbac', icon: '🪷', vi: 'Yên Tử – Phật Sơn', en: 'Yên Tử – Buddha Mountain',
      dVi: 'Nơi tu tâm, ngộ đạo, tu luyện tinh thần.', dEn: 'A place to train the heart, awaken to the Dao and temper the mind.',
      realm: 5, mods: { spi: 0.25, bt: 0.10, skillxp: 1.0 }, bVi: '+25% thần thức, +10% vượt Tâm Ma, công pháp bị động ×2', bEn: '+25% spirit, +10% Heart Demon chance, passive art XP ×2', pos: [106.75, 21.15] },
    { id: 'phongnha', region: 'truongson', icon: '🦇', vi: 'Phong Nha – Kẻ Bàng – Địa Uyên', en: 'Phong Nha – Kẻ Bàng – Earth Abyss',
      dVi: 'Hệ thống hang động chứa di tích của nền văn minh tiền sử.', dEn: 'A cave system holding relics of a prehistoric civilisation.',
      realm: 8, mods: { stoneX: 1.3, eventRate: 1.0 }, bVi: 'Linh thạch ×1.3, cơ duyên xuất hiện ×2', bEn: 'Spirit stones ×1.3, encounters ×2', pos: [106.2, 17.6] },
    { id: 'fansipan', region: 'taybac', icon: '⛰', vi: 'Fansipan – Thiên Sơn', en: 'Fansipan – Heaven Mountain',
      dVi: 'Đỉnh núi gần thiên môn, nơi cảm nhận thiên đạo rõ ràng nhất.', dEn: 'A peak near the Heavenly Gate, where the Dao of Heaven is felt most clearly.',
      realm: 14, mods: { bt: 0.10, trib: 0.12, cultX: 1.15 }, bVi: '+10% đột phá, -12% sát thương thiên lôi, tu luyện ×1.15', bEn: '+10% breakthrough, -12% lightning damage, cultivation ×1.15', pos: [103.8, 22.35] },
    { id: 'cuulongthuy', region: 'cuulong', icon: '🐉', vi: 'Cửu Long Thủy Vực', en: 'Nine Dragons Waters',
      dVi: 'Chín nhánh thủy mạch hội tụ, nơi Long tộc sinh sống.', dEn: 'Nine water veins converge where the Dragon Clan lives.',
      realm: 16, mods: { cultX: 1.3 }, bVi: 'Tu luyện ×1.3 (×1.6 nếu có linh căn Thủy hoặc Long)', bEn: 'Cultivation ×1.3 (×1.6 with a Water or Dragon root)', pos: [106.05, 9.7] },
  ];

  const region = (id) => HV.REGIONS.find((r) => r.id === id);
  const spot = (id) => HV.SPOTS.find((s) => s.id === id);
  const realmNow = (state) => C.realmOf(state.level);
  const regionOpen = (state, r) => realmNow(state) >= r.realm && (!r.open || r.open(state)); // v2.2: r.open = điều kiện mở thêm (Vạn Lý Hành)
  const spotOpen = (state, s) => realmNow(state) >= s.realm;

  function matches(state, r) { return state.roots.filter((x) => r.el.includes(x)).length; }

  function travel(state, regionId, spotId) {
    const r = region(regionId);
    if (!r || !regionOpen(state, r)) return false;
    if (spotId) {
      const s = spot(spotId);
      if (!s || s.region !== regionId || !spotOpen(state, s)) return false;
    }
    state.loc = regionId;
    state.spot = spotId || null;
    C.emit(state, 'travel', { loc: regionId, spot: state.spot });
    return true;
  }

  function locMods(state) {
    const r = region(state.loc) || HV.REGIONS[0];
    const out = { cultX: r.cultX * (1 + 0.15 * matches(state, r)), stoneX: r.stoneX };
    const s = state.spot && spot(state.spot);
    if (s) {
      for (const k in s.mods) {
        if (k.endsWith('X')) out[k] = (out[k] || 1) * s.mods[k];
        else out[k] = (out[k] || 0) + s.mods[k];
      }
      if (s.id === 'cuulongthuy' && (state.roots.includes('thuy') || state.roots.includes('long'))) out.cultX *= 1.6 / 1.3;
    }
    return out;
  }

  function fixLoc(state) {
    if (!state.loc || !region(state.loc) || !regionOpen(state, region(state.loc))) { state.loc = 'bacbo'; state.spot = null; }
    if (state.spot && (!spot(state.spot) || !spotOpen(state, spot(state.spot)))) state.spot = null;
  }

  HV.MODS.push(locMods);
  HV.ON_NEW.push((s) => { if (!s.loc) s.loc = 'bacbo'; if (s.spot === undefined) s.spot = null; });
  HV.ON_LOAD.push(fixLoc);
  HV.ON_REBIRTH.push((s) => { s.loc = 'bacbo'; s.spot = null; });

  // Danh sách mở khóa hiện trong tab cảnh giới
  HV.REGIONS.forEach((r) => HV.UNLOCKS.push({ realm: r.realm, vi: '📍 ' + r.vi, en: '📍 ' + r.en }));
  HV.SPOTS.forEach((s) => HV.UNLOCKS.push({ realm: s.realm, vi: s.icon + ' ' + s.vi, en: s.icon + ' ' + s.en }));

  /* ---------- SVG bản đồ (cách điệu) ---------- */
  const OUTLINE = [
    [105.32, 23.36], [104.8, 22.85], [104.0, 22.7], [103.3, 22.75], [102.5, 22.75], [102.14, 22.4], [102.6, 21.7], [103.0, 21.3],
    [103.9, 20.9], [104.4, 20.5], [104.9, 20.0], [104.4, 19.6], [104.3, 19.2], [105.0, 18.8], [105.6, 18.2], [106.1, 17.8],
    [106.5, 17.3], [106.7, 16.6], [107.2, 16.2], [107.5, 15.7], [107.6, 14.7], [107.5, 14.0], [107.6, 13.3], [107.5, 12.3],
    [106.9, 12.0], [106.4, 11.7], [105.9, 11.2], [105.1, 10.9], [104.5, 10.45], [104.8, 9.6], [104.75, 8.6], [105.3, 8.9],
    [106.0, 9.4], [106.6, 9.9], [106.8, 10.4], [107.1, 10.35], [107.8, 10.7], [108.3, 11.0], [108.9, 11.4], [109.2, 12.2],
    [109.45, 12.9], [109.2, 13.8], [108.9, 15.1], [108.3, 16.0], [107.6, 16.6], [107.0, 17.1], [106.6, 17.6], [106.3, 18.2],
    [105.8, 18.8], [105.8, 19.4], [106.0, 19.9], [106.3, 20.2], [106.7, 20.7], [107.2, 21.0], [107.8, 21.4], [108.0, 21.55],
    [107.3, 21.75], [106.7, 22.0], [106.7, 22.6], [106.2, 22.9], [105.6, 23.1],
  ];
  const K = 36;
  const P = ([lon, lat]) => [((lon - 101.8) * K).toFixed(1), ((23.75 - lat) * K).toFixed(1)];

  function svg(state, sel, t) {
    const land = OUTLINE.map((p) => P(p).join(',')).join(' ');
    const cur = state.loc;
    let s = `<svg class="vnmap" viewBox="0 0 480 560" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="sea" cx="70%" cy="50%" r="80%"><stop offset="0" stop-color="#10324a"/><stop offset="1" stop-color="#0a1622"/></radialGradient>
        <linearGradient id="land" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f3b33"/><stop offset="1" stop-color="#173027"/></linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <rect width="480" height="560" fill="url(#sea)"/>
      ${[0, 1, 2, 3, 4].map((i) => `<path d="M${260 + i * 40} 0 Q ${300 + i * 40} 280 ${250 + i * 40} 560" stroke="#1c4a66" stroke-width="0.6" fill="none" opacity="0.5"/>`).join('')}
      <polygon points="${land}" fill="url(#land)" stroke="#d8b56a" stroke-width="1.6" stroke-linejoin="round"/>
      <g fill="#d8b56a" opacity="0.8">${[[111.9, 16.5], [112.3, 16.3], [111.6, 16.0], [112.6, 16.7]].map((p) => `<circle cx="${P(p)[0]}" cy="${P(p)[1]}" r="1.8"/>`).join('')}
        ${[[113.9, 10.2], [114.3, 9.9], [114.6, 10.6], [115.0, 9.6], [113.6, 9.4]].map((p) => `<circle cx="${P(p)[0]}" cy="${P(p)[1]}" r="1.8"/>`).join('')}</g>
      <text x="${P([112.2, 16.95])[0]}" y="${P([112.2, 16.95])[1]}" class="isl">Hoàng Sa</text>
      <text x="${P([114.3, 11.0])[0]}" y="${P([114.3, 11.0])[1]}" class="isl">Trường Sa</text>`;
    // khu vực
    HV.REGIONS.forEach((r) => {
      if (r.map && r.map !== 1) return;
      const [x, y] = P(r.pos);
      const open = regionOpen(state, r);
      const isCur = cur === r.id, isSel = sel === r.id;
      s += `<g class="rg ${open ? 'open' : 'lock'} ${isCur ? 'cur' : ''} ${isSel ? 'sel' : ''}" data-region="${r.id}">
        <circle cx="${x}" cy="${y}" r="16" fill="transparent"/>
        ${isCur ? `<circle cx="${x}" cy="${y}" r="13" class="pulse"/>` : ''}
        <circle cx="${x}" cy="${y}" r="8" class="dot"/>
        <text x="${+x + r.lbl[0]}" y="${+y + r.lbl[1]}" text-anchor="${r.lbl[0] < 0 ? 'end' : r.lbl[0] > 0 ? 'start' : 'middle'}" class="lb">${open ? (HV.lang === 'en' ? r.shortEn : r.short) : '???'}</text>
      </g>`;
    });
    HV.SPOTS.forEach((sp) => {
      if (!spotOpen(state, sp) || (region(sp.region).map || 1) !== 1) return;
      const [x, y] = P(sp.pos);
      s += `<g class="sp ${state.spot === sp.id ? 'cur' : ''}" data-region="${sp.region}" data-spot="${sp.id}"><rect x="${x - 5}" y="${y - 5}" width="10" height="10" transform="rotate(45 ${x} ${y})"/><circle cx="${x}" cy="${y}" r="11" fill="transparent"/></g>`;
    });
    return s + '</svg>';
  }

  HV.Map = { region, spot, regionOpen, spotOpen, travel, locMods, matches, svg };
})(typeof window !== 'undefined' ? window : globalThis);
