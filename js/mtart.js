/* ============================================================
 * HUYỀN VIỆT — TRANH VẼ TAY MA THÚ / BOSS (v2.0)
 * SVG riêng cho các loài đặc biệt. Khung toạ độ 0–100 (tâm ~50,52).
 * HV.MT_ART[speciesId] = chuỗi SVG (không có thẻ <svg>). Boss cùng tên tự dùng làm ảnh (b.img).
 * Thêm tranh: thêm 1 mục vào ART, khoá = id loài Ma Thú (yt_<boss> hoặc b_<boss>).
 * ============================================================ */
(function (G) {
  const HV = (G.HV = G.HV || {});
  const ART = {};

  // Ngư Tinh — cá khổng lồ Biển Đông, vảy xanh đen, mắt đỏ, răng nhọn
  ART.yt_ngutinh = `<defs><linearGradient id="mta_fish" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fa3b8"/><stop offset="1" stop-color="#0b2f45"/></linearGradient></defs>
    <path d="M20 62 Q 8 48 14 34 L 26 50 Z" fill="#1c6f86"/><path d="M20 62 Q 8 76 16 88 L 26 66 Z" fill="#1c6f86"/>
    <path d="M24 58 C 30 30, 70 24, 86 46 C 90 52, 90 60, 86 64 C 70 86, 32 84, 24 58 Z" fill="url(#mta_fish)" stroke="#8ff0ff" stroke-width="1"/>
    <path d="M48 32 C 52 18, 64 16, 70 30 Z" fill="#1c6f86" stroke="#8ff0ff" stroke-width=".8"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M${38 + i * 9} 46 q 4 6 0 12" stroke="#8ff0ff" stroke-width=".9" fill="none" opacity=".6"/><path d="M${42 + i * 9} 58 q 4 6 0 12" stroke="#8ff0ff" stroke-width=".9" fill="none" opacity=".45"/>`).join('')}
    <path d="M86 58 L 72 60 L 86 64 Z" fill="#05141e"/>
    <path d="M74 59 l 2 3 l 2 -3 l 2 3 l 2 -3 l 2 3" stroke="#fff" stroke-width="1" fill="none"/>
    <circle cx="76" cy="48" r="4.5" fill="#ffefb0"/><circle cx="77" cy="48" r="2.4" fill="#ff2d2d"/><circle cx="77.6" cy="47.2" r=".8" fill="#fff"/>
    <circle cx="30" cy="30" r="2" fill="#8ff0ff" opacity=".7"/><circle cx="36" cy="22" r="1.4" fill="#8ff0ff" opacity=".5"/>`;

  // Hồ Tinh — cửu vĩ hồ, 9 đuôi xòe sau lưng
  ART.yt_hotinh = `<defs><linearGradient id="mta_fox" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb35c"/><stop offset="1" stop-color="#d9531e"/></linearGradient>
      <linearGradient id="mta_tail" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e2672a"/><stop offset=".75" stop-color="#ffb35c"/><stop offset="1" stop-color="#fff7e8"/></linearGradient></defs>
    ${Array.from({ length: 9 }, (_, i) => { const a = -150 + i * 15; return `<path d="M50 66 C 46 52, 40 34, 44 22 C 50 30, 54 46, 52 66 Z" fill="url(#mta_tail)" stroke="#b8411a" stroke-width=".5" transform="rotate(${a + 90} 50 66)"/>`; }).join('')}
    <ellipse cx="50" cy="72" rx="14" ry="10" fill="url(#mta_fox)"/>
    <path d="M36 52 L 32 30 L 44 42 Z" fill="#e2672a"/><path d="M64 52 L 68 30 L 56 42 Z" fill="#e2672a"/>
    <path d="M36 52 L 34 36 L 42 44 Z" fill="#ffd8c0"/><path d="M64 52 L 66 36 L 58 44 Z" fill="#ffd8c0"/>
    <path d="M34 50 C 34 40, 66 40, 66 50 C 66 60, 56 66, 50 70 C 44 66, 34 60, 34 50 Z" fill="url(#mta_fox)"/>
    <path d="M44 60 C 46 66, 54 66, 56 60 C 54 64, 46 64, 44 60 Z" fill="#fff7e8"/>
    <path d="M40 52 q 3 -3 6 0" stroke="#3a0a00" stroke-width="1.6" fill="#ffe04a"/><path d="M54 52 q 3 -3 6 0" stroke="#3a0a00" stroke-width="1.6" fill="#ffe04a"/>
    <circle cx="50" cy="63" r="1.6" fill="#3a0a00"/>
    <path d="M47 44 l 3 -4 l 3 4" stroke="#ff2d6a" stroke-width="1.2" fill="none"/>`;

  // Mộc Tinh — cây chiên đàn vạn năm có mặt quỷ, rễ hút máu
  ART.yt_moctinh = `<defs><linearGradient id="mta_bark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3b2614"/><stop offset=".5" stop-color="#6b4424"/><stop offset="1" stop-color="#3b2614"/></linearGradient></defs>
    <ellipse cx="50" cy="28" rx="30" ry="16" fill="#1f5a2a"/><ellipse cx="34" cy="34" rx="16" ry="11" fill="#2b7a38"/><ellipse cx="66" cy="34" rx="16" ry="11" fill="#2b7a38"/><ellipse cx="50" cy="22" rx="16" ry="10" fill="#3a9a48"/>
    <path d="M38 88 C 40 70, 36 50, 40 36 L 60 36 C 64 50, 60 70, 62 88 Z" fill="url(#mta_bark)"/>
    <path d="M38 88 C 30 86, 22 90, 16 88 M 42 88 C 36 92, 30 96, 26 96 M 58 88 C 66 92, 72 96, 78 94 M 62 88 C 70 86, 78 88, 84 86" stroke="#7a1f1f" stroke-width="2.4" fill="none" stroke-linecap="round"/>
    <path d="M40 44 C 30 40, 24 34, 20 26 M 60 44 C 70 40, 76 34, 80 26" stroke="#4a2e16" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M42 54 l 6 2 l -6 3 z" fill="#ff3d3d"/><path d="M58 54 l -6 2 l 6 3 z" fill="#ff3d3d"/>
    <path d="M43 66 C 46 72, 54 72, 57 66 C 54 69, 46 69, 43 66 Z" fill="#1a0a04"/>
    <path d="M45 67 l 1.5 3 l 1.5 -3 l 1.5 3 l 1.5 -3 l 1.5 3 l 1.5 -3" stroke="#e8e2d4" stroke-width=".8" fill="none"/>
    <path d="M46 46 q 4 -2 8 0" stroke="#2a180a" stroke-width="1.2" fill="none"/>`;

  // Lạc Long Chân Thân — rồng Việt thân uốn chữ S, ngậm ngọc
  const dragon = (c1, c2, mane, pearl) => `<defs><linearGradient id="mta_d${c1.slice(1)}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
    <path d="M18 80 C 10 64, 30 58, 40 66 C 50 74, 66 72, 70 60 C 74 48, 60 40, 52 46" stroke="url(#mta_d${c1.slice(1)})" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M18 80 C 10 64, 30 58, 40 66 C 50 74, 66 72, 70 60 C 74 48, 60 40, 52 46" stroke="${mane}" stroke-width="1.2" stroke-dasharray="2 3" fill="none" opacity=".9"/>
    ${[[26, 64], [44, 70], [62, 70], [72, 56]].map(([x, y]) => `<path d="M${x} ${y - 5} l 3 -6 l 3 6" fill="${mane}"/>`).join('')}
    <path d="M14 84 C 10 90, 6 88, 4 84 C 8 86, 10 82, 14 84 Z" fill="${mane}"/>
    <path d="M40 30 C 46 22, 62 24, 66 32 C 68 38, 62 44, 54 46 C 46 46, 38 40, 40 30 Z" fill="url(#mta_d${c1.slice(1)})"/>
    <path d="M46 26 C 42 16, 36 12, 32 12 C 38 16, 40 20, 42 28 Z M 58 25 C 60 15, 66 10, 70 10 C 66 15, 64 20, 62 28 Z" fill="${mane}"/>
    <path d="M40 34 C 32 34, 26 40, 22 46 M 42 38 C 36 42, 32 48, 30 54" stroke="${mane}" stroke-width="1.6" fill="none"/>
    <path d="M64 36 C 70 38, 76 36, 80 32" stroke="${mane}" stroke-width="1.4" fill="none"/>
    <circle cx="50" cy="32" r="2.6" fill="#fff"/><circle cx="50.6" cy="32" r="1.4" fill="#d1001f"/>
    <path d="M56 40 l 8 2 l -8 2" fill="#fff"/>
    <circle cx="74" cy="44" r="5" fill="${pearl}" stroke="#fff" stroke-width=".8"/><circle cx="72.6" cy="42.6" r="1.4" fill="#fff" opacity=".8"/>`;
  ART.yt_laclong = dragon('#ffd76a', '#b8781a', '#ff5a3d', '#8ff0ff');
  ART.b_hg_tolong = dragon('#c08bff', '#4a1f8a', '#ffd76a', '#ff6a5a');

  // Côn Bằng — nửa cá Côn, nửa chim Bằng
  ART.b_hg_conbang = `<defs><linearGradient id="mta_kp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5cb6f0"/><stop offset="1" stop-color="#1a3a6a"/></linearGradient></defs>
    <path d="M50 54 C 34 40, 14 34, 4 40 C 18 44, 24 50, 28 58 C 34 56, 42 56, 50 58 Z" fill="url(#mta_kp)" stroke="#cfe9ff" stroke-width=".8"/>
    <path d="M50 54 C 66 40, 86 34, 96 40 C 82 44, 76 50, 72 58 C 66 56, 58 56, 50 58 Z" fill="url(#mta_kp)" stroke="#cfe9ff" stroke-width=".8"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M${12 + i * 8} ${42 + i * 2} l 4 8" stroke="#cfe9ff" stroke-width=".7" opacity=".7"/><path d="M${88 - i * 8} ${42 + i * 2} l -4 8" stroke="#cfe9ff" stroke-width=".7" opacity=".7"/>`).join('')}
    <ellipse cx="50" cy="62" rx="10" ry="16" fill="#123a5a" stroke="#8ff0ff" stroke-width=".8"/>
    <path d="M50 78 C 44 86, 40 90, 36 92 C 44 92, 48 88, 50 84 C 52 88, 56 92, 64 92 C 60 90, 56 86, 50 78 Z" fill="#1c6f86"/>
    <path d="M44 48 C 44 40, 56 40, 56 48 C 56 52, 52 54, 50 54 C 48 54, 44 52, 44 48 Z" fill="#5cb6f0"/>
    <path d="M50 50 l 6 2 l -6 2 z" fill="#ffd76a"/><circle cx="48" cy="47" r="1.3" fill="#fff"/>
    ${[0, 1, 2].map((i) => `<path d="M${46 + i * 4} 62 q 2 3 0 6" stroke="#8ff0ff" stroke-width=".7" fill="none"/>`).join('')}`;

  HV.MT_ART = Object.assign(HV.MT_ART || {}, ART);
  // dùng tranh làm ảnh boss
  const toImg = (inner) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${inner}</svg>`);
  Object.keys(ART).forEach((k) => {
    const bid = k.replace(/^(yt_|b_)/, ''), b = HV.Combat && HV.Combat.BOSS[bid];
    if (b && !b.img) b.img = toImg(ART[k]);
  });
  HV.mtArtImg = toImg;
})(typeof window !== 'undefined' ? window : globalThis);
