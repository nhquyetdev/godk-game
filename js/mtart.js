/* ============================================================
 * HUYỀN VIỆT — TRANH VẼ TAY MA THÚ / BOSS (v2.0)
 * SVG riêng cho các loài đặc biệt. Khung toạ độ 0–100 (tâm ~50,52).
 * HV.MT_ART[speciesId] = chuỗi SVG (không có thẻ <svg>). Boss cùng tên tự dùng làm ảnh (b.img).
 * Thêm tranh: thêm 1 mục vào ART, khoá = id loài Ma Thú (yt_<boss>, b_<boss> hoặc vl_<boss> cho Vạn Lý Hành).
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


  /* ---------- v2.2.4 · Vạn Lý Hành: Thần Thú Du Hành + Thủ Hộ trùng emoji ---------- */
  // Ngưu Ma Vương
  ART.vl_vw_ngumavuong = `<defs>
  <radialGradient id="mta_nmv_fire" cx="50" cy="70" r="55" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffdf6a"/><stop offset=".45" stop-color="#ff6a1f"/><stop offset="1" stop-color="#7a1206" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_nmv_head" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a2a"/><stop offset="1" stop-color="#140c0c"/></linearGradient>
  <linearGradient id="mta_nmv_horn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8d9b8"/><stop offset="1" stop-color="#7a5a32"/></linearGradient>
  <linearGradient id="mta_nmv_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#b8741a"/></linearGradient>
</defs>
<path d="M10 96 C 6 70, 18 58, 22 40 C 28 56, 30 44, 34 30 C 40 46, 46 36, 50 18 C 54 36, 60 46, 66 30 C 70 44, 72 56, 78 40 C 82 58, 94 70, 90 96 Z" fill="url(#mta_nmv_fire)" opacity=".9"/>
<path d="M8 90 L 92 12" stroke="#2a2a30" stroke-width="5" stroke-linecap="round"/>
<path d="M8 90 L 92 12" stroke="#8a8a96" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>
<rect x="84" y="9" width="10" height="7" rx="1.5" fill="url(#mta_nmv_gold)" transform="rotate(-42 89 12)"/>
<rect x="5" y="86" width="10" height="7" rx="1.5" fill="url(#mta_nmv_gold)" transform="rotate(-42 10 90)"/>
<path d="M20 96 C 20 80, 32 74, 50 74 C 68 74, 80 80, 80 96 Z" fill="#5a1010"/>
<path d="M18 88 C 22 78, 32 76, 36 80 L 34 92 Z" fill="url(#mta_nmv_gold)"/><path d="M82 88 C 78 78, 68 76, 64 80 L 66 92 Z" fill="url(#mta_nmv_gold)"/>
<path d="M36 46 C 26 44, 14 36, 10 20 C 8 14, 12 12, 14 16 C 18 28, 26 34, 36 36 Z" fill="url(#mta_nmv_horn)" stroke="#3a2410" stroke-width=".6"/>
<path d="M64 46 C 74 44, 86 36, 90 20 C 92 14, 88 12, 86 16 C 82 28, 74 34, 64 36 Z" fill="url(#mta_nmv_horn)" stroke="#3a2410" stroke-width=".6"/>
<path d="M30 44 C 22 42, 20 50, 26 54 L 34 52 Z" fill="#2a1c1c"/><path d="M70 44 C 78 42, 80 50, 74 54 L 66 52 Z" fill="#2a1c1c"/>
<path d="M32 40 C 34 30, 66 30, 68 40 C 72 52, 66 60, 64 70 C 60 80, 40 80, 36 70 C 34 60, 28 52, 32 40 Z" fill="url(#mta_nmv_head)" stroke="#000" stroke-width=".6"/>
<path d="M44 34 C 46 30, 54 30, 56 34 L 50 40 Z" fill="#c8a24a"/>
<path d="M36 48 L 46 52 L 38 54 Z" fill="#ff2d1a"/><path d="M64 48 L 54 52 L 62 54 Z" fill="#ff2d1a"/>
<circle cx="41" cy="52" r="1" fill="#fff6b0"/><circle cx="59" cy="52" r="1" fill="#fff6b0"/>
<path d="M36 46 L 47 49" stroke="#000" stroke-width="1.6"/><path d="M64 46 L 53 49" stroke="#000" stroke-width="1.6"/>
<path d="M40 66 C 40 60, 60 60, 60 66 C 60 74, 40 74, 40 66 Z" fill="#4a2a2a"/>
<ellipse cx="45" cy="67" rx="2" ry="1.4" fill="#0a0404"/><ellipse cx="55" cy="67" rx="2" ry="1.4" fill="#0a0404"/>
<circle cx="50" cy="73" r="4.5" fill="none" stroke="url(#mta_nmv_gold)" stroke-width="2"/>
<path d="M30 30 q 2 -6 6 -8 M 70 30 q -2 -6 -6 -8" stroke="#ffb347" stroke-width="1" fill="none" opacity=".8"/>`;

  // Bạch Cốt Tinh
  ART.vl_vw_bachcot = `<defs>
  <radialGradient id="mta_bct_mist" cx="50" cy="55" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9affd0" stop-opacity=".45"/><stop offset="1" stop-color="#0a2a20" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_bct_bone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9c3b0"/></linearGradient>
  <linearGradient id="mta_bct_robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8f4f0"/><stop offset="1" stop-color="#6a8a80" stop-opacity=".2"/></linearGradient>
</defs>
<circle cx="50" cy="55" r="48" fill="url(#mta_bct_mist)"/>
<path d="M30 30 C 18 44, 14 70, 8 96 L 30 96 C 30 70, 32 52, 38 40 Z" fill="#0d0d12"/>
<path d="M70 30 C 82 44, 86 70, 92 96 L 70 96 C 70 70, 68 52, 62 40 Z" fill="#0d0d12"/>
<path d="M28 96 C 30 80, 38 72, 50 72 C 62 72, 70 80, 72 96 Z" fill="url(#mta_bct_robe)"/>
<path d="M44 74 L 50 86 L 56 74" stroke="#9affd0" stroke-width=".8" fill="none" opacity=".7"/>
<path d="M33 40 C 33 22, 67 22, 67 40 C 67 56, 60 68, 50 70 C 40 68, 33 56, 33 40 Z" fill="url(#mta_bct_bone)"/>
<path d="M50 24 C 50 40, 50 56, 50 70 C 60 68, 67 56, 67 40 C 67 30, 60 24, 50 24 Z" fill="#f4e9e0"/>
<path d="M33 40 C 33 26, 42 22, 50 22 C 40 24, 34 34, 36 46 Z" fill="#0d0d12"/>
<path d="M67 40 C 67 26, 58 22, 50 22 C 60 24, 66 34, 64 46 Z" fill="#0d0d12"/>
<path d="M38 46 C 38 40, 47 40, 47 46 C 47 52, 38 52, 38 46 Z" fill="#101014"/>
<circle cx="42.5" cy="46.5" r="1.6" fill="#7dffb8"/>
<path d="M54 46 q 4 -3 8 0" stroke="#2a1a1a" stroke-width="1.2" fill="none"/>
<circle cx="58" cy="47" r="1.5" fill="#3a1a1a"/><circle cx="58.4" cy="46.6" r=".5" fill="#fff"/>
<path d="M53 42 q 5 -3 10 -1" stroke="#2a1a1a" stroke-width=".7" fill="none"/>
<path d="M48 52 L 46 57 L 50 56 Z" fill="#101014"/>
<path d="M40 61 L 50 61" stroke="#101014" stroke-width="1.3"/>
<path d="M41 59 v 4 M 43.5 59 v 4 M 46 59 v 4 M 48.5 59 v 4" stroke="#101014" stroke-width=".7"/>
<path d="M51 61 q 4 2 8 0" stroke="#c0304a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M34 24 L 38 12 L 42 22 L 46 8 L 50 20 L 54 8 L 58 22 L 62 12 L 66 24 Z" fill="url(#mta_bct_bone)" stroke="#8a8270" stroke-width=".5"/>
<circle cx="50" cy="18" r="1.8" fill="#7dffb8"/>
<g stroke="url(#mta_bct_bone)" stroke-width="2" stroke-linecap="round" fill="none">
  <path d="M20 66 L 14 54 M 20 66 L 10 58 M 20 66 L 9 64 M 20 66 L 12 70"/>
  <path d="M80 66 L 86 54 M 80 66 L 90 58 M 80 66 L 91 64 M 80 66 L 88 70"/>
</g>
<path d="M28 80 L 20 66 M 72 80 L 80 66" stroke="#e8e2d0" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="18" cy="40" r="1.2" fill="#9affd0" opacity=".8"/><circle cx="84" cy="34" r="1.6" fill="#9affd0" opacity=".6"/><circle cx="12" cy="82" r="1" fill="#9affd0" opacity=".6"/>`;

  // Gumiho
  ART.vl_vw_gumiho = `<defs>
  <linearGradient id="mta_gmh_tail" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f4f6ff"/><stop offset=".7" stop-color="#c8d4ff"/><stop offset="1" stop-color="#5a7cff"/></linearGradient>
  <linearGradient id="mta_gmh_fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#b9c2e0"/></linearGradient>
  <radialGradient id="mta_gmh_bead" cx="50" cy="20" r="9" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#8ad8ff"/><stop offset="1" stop-color="#3a5aff" stop-opacity="0"/></radialGradient>
</defs>
<g>
  <path d="M50 70 C 30 66, 14 54, 8 36 C 16 42, 26 46, 36 50 Z" fill="url(#mta_gmh_tail)" stroke="#8a9ad8" stroke-width=".4"/>
  <path d="M50 70 C 32 60, 20 44, 18 24 C 24 34, 32 42, 40 48 Z" fill="url(#mta_gmh_tail)" stroke="#8a9ad8" stroke-width=".4"/>
  <path d="M50 70 C 36 56, 30 38, 32 16 C 36 28, 40 38, 46 46 Z" fill="url(#mta_gmh_tail)" stroke="#8a9ad8" stroke-width=".4"/>
  <path d="M50 70 C 42 54, 40 34, 44 10 C 46 24, 48 36, 50 46 Z" fill="url(#mta_gmh_tail)" stroke="#8a9ad8" stroke-width=".4"/>
  <path d="M50 70 C 58 54, 60 34, 56 10 C 54 24, 52 36, 50 46 Z" fill="url(#mta_gmh_tail)" stroke="#8a9ad8" stroke-width=".4"/>
  <path d="M50 70 C 64 56, 70 38, 68 16 C 64 28, 60 38, 54 46 Z" fill="url(#mta_gmh_tail)" stroke="#8a9ad8" stroke-width=".4"/>
  <path d="M50 70 C 68 60, 80 44, 82 24 C 76 34, 68 42, 60 48 Z" fill="url(#mta_gmh_tail)" stroke="#8a9ad8" stroke-width=".4"/>
  <path d="M50 70 C 70 66, 86 54, 92 36 C 84 42, 74 46, 64 50 Z" fill="url(#mta_gmh_tail)" stroke="#8a9ad8" stroke-width=".4"/>
  <path d="M50 72 C 72 72, 88 64, 96 52 C 86 54, 74 56, 64 56 Z" fill="url(#mta_gmh_tail)" stroke="#8a9ad8" stroke-width=".4"/>
</g>
<path d="M30 96 C 30 82, 38 74, 50 74 C 62 74, 70 82, 70 96 Z" fill="url(#mta_gmh_fur)"/>
<path d="M42 78 C 46 84, 54 84, 58 78 L 56 90 L 50 86 L 44 90 Z" fill="#d23a5a"/>
<path d="M36 58 L 30 34 L 44 48 Z" fill="url(#mta_gmh_fur)"/><path d="M64 58 L 70 34 L 56 48 Z" fill="url(#mta_gmh_fur)"/>
<path d="M36 56 L 33 40 L 42 49 Z" fill="#ffc0d0"/><path d="M64 56 L 67 40 L 58 49 Z" fill="#ffc0d0"/>
<path d="M34 56 C 34 44, 66 44, 66 56 C 66 66, 56 74, 50 78 C 44 74, 34 66, 34 56 Z" fill="url(#mta_gmh_fur)" stroke="#9aa6cc" stroke-width=".5"/>
<path d="M39 58 q 4 -4 9 -1 q -4 4 -9 1 Z" fill="#5ab8ff"/><path d="M61 58 q -4 -4 -9 -1 q 4 4 9 1 Z" fill="#5ab8ff"/>
<path d="M43 57.5 v 1.6 M 57 57.5 v 1.6" stroke="#0a1030" stroke-width="1.4" stroke-linecap="round"/>
<path d="M37 57 L 34 55 M 63 57 L 66 55" stroke="#d23a5a" stroke-width="1" stroke-linecap="round"/>
<path d="M48 70 L 50 72 L 52 70 Z" fill="#2a2a3a"/>
<path d="M50 72 q -3 3 -6 2 M 50 72 q 3 3 6 2" stroke="#2a2a3a" stroke-width=".7" fill="none"/>
<path d="M47 50 l 3 -4 l 3 4" stroke="#d23a5a" stroke-width="1.2" fill="none"/>
<circle cx="50" cy="20" r="9" fill="url(#mta_gmh_bead)"/><circle cx="50" cy="20" r="3.4" fill="#ffffff"/>
<path d="M20 80 q -4 -6 0 -10 q 2 4 4 2 q 0 6 -4 8 Z M 80 80 q 4 -6 0 -10 q -2 4 -4 2 q 0 6 4 8 Z" fill="#5a9cff" opacity=".85"/>`;

  // Tửu Thôn Đồng Tử
  ART.vl_vw_tuuthon = `<defs>
  <linearGradient id="mta_ttd_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a3a"/><stop offset="1" stop-color="#a8160e"/></linearGradient>
  <linearGradient id="mta_ttd_horn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f6eed8"/><stop offset="1" stop-color="#b89a5a"/></linearGradient>
  <linearGradient id="mta_ttd_hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4e0"/><stop offset="1" stop-color="#ff9a4a"/></linearGradient>
  <linearGradient id="mta_ttd_gourd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8a83a"/><stop offset="1" stop-color="#8a5414"/></linearGradient>
</defs>
<path d="M20 96 L 6.8 65.7 L 16.7 56.8 L 4.1 52.5 L 16.2 46.8 L 5.3 39.0 L 18.5 37.1 L 10.5 26.5 L 23.7 28.5 L 19.0 16.0 L 31.1 21.8 L 30.3 8.4 L 40.1 17.5 L 43.2 4.5 L 50.0 16.0 L 56.8 4.5 L 59.9 17.5 L 69.7 8.4 L 68.9 21.8 L 81.0 16.0 L 76.3 28.5 L 89.5 26.5 L 81.5 37.1 L 94.7 39.0 L 83.8 46.8 L 95.9 52.5 L 83.3 56.8 L 93.2 65.7 L 80 96 Z" fill="url(#mta_ttd_hair)" stroke="#d8742a" stroke-width=".6"/>
<path d="M24 96 C 24 84, 34 78, 50 78 C 66 78, 76 84, 76 96 Z" fill="#2a2a4a"/>
<path d="M36 80 L 50 96 L 64 80" stroke="#d8b56a" stroke-width="2" fill="none"/>
<path d="M36 30 C 32 22, 30 12, 32 4 C 38 12, 42 20, 42 28 Z" fill="url(#mta_ttd_horn)" stroke="#5a4020" stroke-width=".5"/>
<path d="M64 30 C 68 22, 70 12, 68 4 C 62 12, 58 20, 58 28 Z" fill="url(#mta_ttd_horn)" stroke="#5a4020" stroke-width=".5"/>
<path d="M30 46 C 30 30, 70 30, 70 46 C 70 62, 62 74, 50 76 C 38 74, 30 62, 30 46 Z" fill="url(#mta_ttd_skin)" stroke="#5a0806" stroke-width=".6"/>
<path d="M30 40 C 36 28, 64 28, 70 40 C 62 34, 56 36, 50 32 C 44 36, 38 34, 30 40 Z" fill="url(#mta_ttd_hair)"/>
<path d="M36 48 C 38 44, 45 44, 46 48 C 44 51, 38 51, 36 48 Z" fill="#fff6c8"/><path d="M64 48 C 62 44, 55 44, 54 48 C 56 51, 62 51, 64 48 Z" fill="#fff6c8"/>
<circle cx="42" cy="48" r="1.8" fill="#1a0a00"/><circle cx="58" cy="48" r="1.8" fill="#1a0a00"/>
<path d="M34 43 L 46 45 M 66 43 L 54 45" stroke="#3a0404" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="37" cy="57" rx="4" ry="2" fill="#ff9aa0" opacity=".6"/><ellipse cx="63" cy="57" rx="4" ry="2" fill="#ff9aa0" opacity=".6"/>
<path d="M47 54 C 48 57, 52 57, 53 54" stroke="#5a0806" stroke-width="1" fill="none"/>
<path d="M38 63 C 42 70, 58 70, 62 63 C 56 66, 44 66, 38 63 Z" fill="#3a0404"/>
<path d="M41 64 L 43 69 L 45 65 Z M 59 64 L 57 69 L 55 65 Z" fill="#fff"/>
<g transform="rotate(-18 80 66)">
  <ellipse cx="80" cy="56" rx="5" ry="5" fill="url(#mta_ttd_gourd)"/>
  <ellipse cx="80" cy="70" rx="8" ry="9" fill="url(#mta_ttd_gourd)"/>
  <path d="M75 61 Q 80 64 85 61" stroke="#d23a2a" stroke-width="1.6" fill="none"/>
  <rect x="78" y="48" width="4" height="4" rx="1" fill="#6a3a10"/>
</g>
<path d="M14 72 C 16 66, 30 66, 32 72 C 28 76, 18 76, 14 72 Z" fill="#c8202a" stroke="#ffd76a" stroke-width=".8"/>
<ellipse cx="23" cy="71" rx="7" ry="1.6" fill="#f4e6c8" opacity=".8"/>`;

  // Đại Thiên Cẩu
  ART.vl_vw_thiencau = `<defs>
  <linearGradient id="mta_tc_wing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a4a"/><stop offset="1" stop-color="#0c0c14"/></linearGradient>
  <linearGradient id="mta_tc_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4a3a"/><stop offset="1" stop-color="#b0140e"/></linearGradient>
  <linearGradient id="mta_tc_fan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f2e4"/><stop offset="1" stop-color="#9ab08a"/></linearGradient>
</defs>
<g fill="url(#mta_tc_wing)" stroke="#5a5a6a" stroke-width=".4">
  <path d="M40 60 C 26 40, 12 32, 2 30 C 8 38, 6 44, 12 48 C 6 50, 6 56, 12 58 C 8 62, 10 66, 16 66 C 14 72, 20 74, 26 72 C 28 76, 34 76, 38 72 Z"/>
  <path d="M60 60 C 74 40, 88 32, 98 30 C 92 38, 94 44, 88 48 C 94 50, 94 56, 88 58 C 92 62, 90 66, 84 66 C 86 72, 80 74, 74 72 C 72 76, 66 76, 62 72 Z"/>
</g>
<path d="M12 48 L 30 56 M 12 58 L 32 62 M 16 66 L 34 66 M 88 48 L 70 56 M 88 58 L 68 62 M 84 66 L 66 66" stroke="#6a6a7a" stroke-width=".6"/>
<path d="M26 96 C 26 82, 36 76, 50 76 C 64 76, 74 82, 74 96 Z" fill="#e8e4d8"/>
<path d="M36 80 L 50 92 L 64 80" stroke="#3a3a4a" stroke-width="1.2" fill="none"/>
<circle cx="40" cy="86" r="2.6" fill="#f4f0e8" stroke="#3a3a4a" stroke-width=".6"/><circle cx="50" cy="88" r="2.6" fill="#f4f0e8" stroke="#3a3a4a" stroke-width=".6"/><circle cx="60" cy="86" r="2.6" fill="#f4f0e8" stroke="#3a3a4a" stroke-width=".6"/>
<path d="M32 48 C 26 56, 26 70, 34 78 L 36 56 Z M 68 48 C 74 56, 74 70, 66 78 L 64 56 Z" fill="#f4f0ec"/>
<path d="M34 44 C 34 30, 66 30, 66 44 C 66 60, 60 74, 50 76 C 40 74, 34 60, 34 44 Z" fill="url(#mta_tc_skin)" stroke="#4a0606" stroke-width=".6"/>
<path d="M50 50 C 54 52, 70 54, 82 52 C 72 58, 56 58, 50 58 Z" fill="url(#mta_tc_skin)" stroke="#4a0606" stroke-width=".6"/>
<path d="M37 47 C 39 44, 45 44, 47 47 C 45 49, 39 49, 37 47 Z" fill="#ffe46a"/><circle cx="42" cy="47" r="1.3" fill="#000"/>
<path d="M63 47 C 61 44, 55 44, 53 47 C 55 49, 61 49, 63 47 Z" fill="#ffe46a"/><circle cx="58" cy="47" r="1.3" fill="#000"/>
<path d="M35 41 C 39 38, 44 40, 47 43 M 65 41 C 61 38, 56 40, 53 43" stroke="#fff" stroke-width="2.4" stroke-linecap="round" fill="none"/>
<path d="M40 64 C 44 70, 56 70, 60 64 C 56 66, 44 66, 40 64 Z" fill="#fff"/>
<path d="M36 66 C 40 80, 60 80, 64 66 C 60 74, 40 74, 36 66 Z" fill="#f4f0ec"/>
<path d="M42 32 L 50 22 L 58 32 Z" fill="#141418" stroke="#5a5a6a" stroke-width=".5"/>
<path d="M44 30 L 56 30" stroke="#5a5a6a" stroke-width=".6"/>
<path d="M40 36 C 44 32, 56 32, 60 36" stroke="#141418" stroke-width="2" fill="none"/>
<g transform="translate(5 -2) rotate(-22 18 80)">
  <path d="M18 88 L 18 74" stroke="#6a3a10" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M18 74 C 6 70, 6 54, 12 48 C 14 56, 16 52, 18 46 C 20 52, 22 56, 24 48 C 30 54, 30 70, 18 74 Z" fill="url(#mta_tc_fan)" stroke="#5a6a4a" stroke-width=".5"/>
  <path d="M18 74 L 12 52 M 18 74 L 18 48 M 18 74 L 24 52" stroke="#5a6a4a" stroke-width=".5"/>
</g>
<path d="M86 22 q 4 2 6 6 M 82 16 q 6 0 10 4" stroke="#9ad8ff" stroke-width="1" fill="none" opacity=".7"/>`;

  // La Sát Vương
  ART.vl_vw_lasat = `<defs>
  <radialGradient id="mta_ls_aura" cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#b04aff" stop-opacity=".55"/><stop offset="1" stop-color="#2a0a4a" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_ls_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a6ad8"/><stop offset="1" stop-color="#14205a"/></linearGradient>
  <linearGradient id="mta_ls_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#c0821e"/></linearGradient>
</defs>
<circle cx="50" cy="50" r="48" fill="url(#mta_ls_aura)"/>
<g fill="url(#mta_ls_skin)" stroke="#0a0f2a" stroke-width=".6">
  <path d="M30 76 C 22 66, 16 54, 12 40 L 18 38 C 22 50, 28 60, 36 68 Z"/>
  <path d="M70 76 C 78 66, 84 54, 88 40 L 82 38 C 78 50, 72 60, 64 68 Z"/>
  <path d="M28 84 C 18 80, 10 74, 4 64 L 9 60 C 14 68, 22 74, 32 78 Z"/>
  <path d="M72 84 C 82 80, 90 74, 96 64 L 91 60 C 86 68, 78 74, 68 78 Z"/>
</g>
<g stroke="#ff3a5a" stroke-width="1.6" stroke-linecap="round">
  <path d="M12 40 L 9 33 M 14 39 L 13 32 M 17 38 L 18 31"/><path d="M88 40 L 91 33 M 86 39 L 87 32 M 83 38 L 82 31"/>
  <path d="M4 64 L 0 58 M 6 62 L 3 56 M 8 61 L 7 54"/><path d="M96 64 L 100 58 M 94 62 L 97 56 M 92 61 L 93 54"/>
</g>
<path d="M24 96 C 24 80, 34 72, 50 72 C 66 72, 76 80, 76 96 Z" fill="url(#mta_ls_skin)"/>
<path d="M34 78 C 40 84, 60 84, 66 78 L 64 82 C 58 88, 42 88, 36 82 Z" fill="url(#mta_ls_gold)"/>
<circle cx="50" cy="86" r="2.4" fill="#ff3a5a"/>
<path d="M33 46 C 33 30, 67 30, 67 46 C 67 62, 60 72, 50 74 C 40 72, 33 62, 33 46 Z" fill="url(#mta_ls_skin)" stroke="#0a0f2a" stroke-width=".6"/>
<path d="M33 42 L 26 36 L 34 38 Z M 67 42 L 74 36 L 66 38 Z" fill="url(#mta_ls_skin)"/>
<path d="M36 46 L 47 50 L 38 52 Z" fill="#ffe46a"/><path d="M64 46 L 53 50 L 62 52 Z" fill="#ffe46a"/>
<circle cx="42" cy="50" r="1.1" fill="#3a0010"/><circle cx="58" cy="50" r="1.1" fill="#3a0010"/>
<path d="M35 43 L 47 47 M 65 43 L 53 47" stroke="#05081a" stroke-width="2.2" stroke-linecap="round"/>
<circle cx="50" cy="41" r="2" fill="#ff3a5a" stroke="url(#mta_ls_gold)" stroke-width=".8"/>
<path d="M47 54 L 50 58 L 53 54" stroke="#0a0f2a" stroke-width="1" fill="none"/>
<path d="M39 62 C 44 68, 56 68, 61 62 C 56 70, 44 70, 39 62 Z" fill="#3a0010"/>
<path d="M41 63 L 42 56 L 44 64 Z M 59 63 L 58 56 L 56 64 Z" fill="#fff"/>
<path d="M33 34 L 36 20 L 42 30 L 46 14 L 50 26 L 54 14 L 58 30 L 64 20 L 67 34 C 56 30, 44 30, 33 34 Z" fill="url(#mta_ls_gold)" stroke="#7a4a10" stroke-width=".5"/>
<circle cx="46" cy="16" r="1.6" fill="#5af0ff"/><circle cx="54" cy="16" r="1.6" fill="#5af0ff"/><circle cx="50" cy="28" r="2.2" fill="#ff3a5a"/>
<circle cx="31" cy="54" r="2" fill="url(#mta_ls_gold)"/><circle cx="69" cy="54" r="2" fill="url(#mta_ls_gold)"/>`;

  // Mahasona
  ART.vl_vw_mahasona = `<defs>
  <radialGradient id="mta_ms_moon" cx="72" cy="22" r="16" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fffbe0"/><stop offset=".7" stop-color="#e8d8a0"/><stop offset="1" stop-color="#e8d8a0" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_ms_fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a26"/><stop offset="1" stop-color="#1e120a"/></linearGradient>
  <linearGradient id="mta_ms_mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a8a7a" stop-opacity="0"/><stop offset="1" stop-color="#9ab0a0" stop-opacity=".55"/></linearGradient>
</defs>
<circle cx="72" cy="22" r="16" fill="url(#mta_ms_moon)"/>
<g fill="#1a1a22">
  <path d="M4 96 L 4 72 Q 9 66 14 72 L 14 96 Z"/>
  <path d="M84 96 L 84 70 L 88 62 L 92 70 L 92 96 Z"/>
  <path d="M90 66 L 94 60 L 98 66 L 98 96 L 90 96 Z" opacity=".7"/>
  <path d="M8 74 h 2 v -6 h 2 v 6 h 2" stroke="#1a1a22" fill="none"/>
</g>
<path d="M18 96 C 16 82, 26 72, 50 70 C 74 72, 84 82, 82 96 Z" fill="url(#mta_ms_fur)"/>
<path d="M18 74 C 10 70, 8 60, 12 52 C 16 60, 20 62, 26 64 Z M 82 74 C 90 70, 92 60, 88 52 C 84 60, 80 62, 74 64 Z" fill="url(#mta_ms_fur)"/>
<g fill="#0a0806"><path d="M12 52 l -3 -5 M 12 52 l -1 -6 M 12 52 l 2 -6" stroke="#e8e0c8" stroke-width="1.4" stroke-linecap="round"/><path d="M88 52 l 3 -5 M 88 52 l 1 -6 M 88 52 l -2 -6" stroke="#e8e0c8" stroke-width="1.4" stroke-linecap="round"/></g>
<path d="M24 36 L 22 20 L 28 24 L 32 18 L 36 32 Z" fill="url(#mta_ms_fur)"/><path d="M76 36 L 78 20 L 72 24 L 68 18 L 64 32 Z" fill="url(#mta_ms_fur)"/>
<path d="M26 32 L 25 24 L 30 27 Z M 74 32 L 75 24 L 70 27 Z" fill="#5a1a1a"/>
<path d="M26 44 C 22 28, 78 28, 74 44 C 78 58, 68 72, 50 72 C 32 72, 22 58, 26 44 Z" fill="url(#mta_ms_fur)" stroke="#0a0604" stroke-width=".6"/>
<path d="M30 36 L 34 28 L 38 34 L 42 26 L 46 33 L 50 25 L 54 33 L 58 26 L 62 34 L 66 28 L 70 36 Z" fill="#2a1a10"/>
<path d="M30 46 L 40 54 M 32 50 L 38 56" stroke="#c08a6a" stroke-width=".8" opacity=".7"/>
<path d="M36 56 C 36 48, 64 48, 64 56 C 64 66, 58 70, 50 70 C 42 70, 36 66, 36 56 Z" fill="#9a7a5a"/>
<ellipse cx="50" cy="54" rx="6" ry="4" fill="#120a06"/>
<path d="M44 62 C 46 66, 54 66, 56 62" stroke="#120a06" stroke-width="1.2" fill="none"/>
<path d="M42 61 L 43.5 70 L 46.5 62 Z M 58 61 L 56.5 70 L 53.5 62 Z" fill="#f4ecd8"/>
<path d="M33 42 C 35 39, 41 39, 43 42 C 41 45, 35 45, 33 42 Z" fill="#ff2a1a"/><path d="M67 42 C 65 39, 59 39, 57 42 C 59 45, 65 45, 67 42 Z" fill="#ff2a1a"/>
<circle cx="38" cy="42" r="1" fill="#ffe8a0"/><circle cx="62" cy="42" r="1" fill="#ffe8a0"/>
<path d="M32 38 L 43 40 M 68 38 L 57 40" stroke="#0a0604" stroke-width="1.8" stroke-linecap="round"/>
<g transform="translate(50 86)" fill="#050505" stroke="#7affc0" stroke-width=".6">
  <path d="M-6 6 C -7 0, -6 -4, -4 -5 L -4 -12 Q -3 -14 -2 -12 L -2 -6 L -1 -14 Q 0 -16 1 -14 L 1 -6 L 3 -13 Q 4 -15 5 -13 L 4 -5 L 7 -9 Q 9 -10 8 -7 L 5 1 C 4 5, 0 7, -6 6 Z"/>
</g>
<rect x="0" y="80" width="100" height="16" fill="url(#mta_ms_mist)"/>`;

  // Nue
  ART.vl_vw_nue = `<defs>
  <linearGradient id="mta_nue_cloud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3450"/><stop offset="1" stop-color="#12101c"/></linearGradient>
  <linearGradient id="mta_nue_tiger" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb84a"/><stop offset="1" stop-color="#c06a14"/></linearGradient>
  <linearGradient id="mta_nue_body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a6248"/><stop offset="1" stop-color="#3a2a1c"/></linearGradient>
  <linearGradient id="mta_nue_snake" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4aa86a"/><stop offset="1" stop-color="#1e5a34"/></linearGradient>
</defs>
<path d="M2 40 C 2 28, 14 24, 20 28 C 22 16, 40 12, 46 22 C 54 10, 76 12, 78 26 C 90 22, 100 32, 96 42 C 100 50, 90 56, 82 52 L 14 52 C 4 54, 0 46, 2 40 Z" fill="url(#mta_nue_cloud)"/>
<path d="M84 30 L 76 46 L 82 46 L 72 66 L 88 42 L 82 42 L 90 30 Z" fill="#ffe96a" stroke="#fff" stroke-width=".5"/>
<path d="M68 70 C 80 70, 92 62, 90 50 C 88 40, 76 40, 74 30 C 72 22, 78 16, 84 18" stroke="url(#mta_nue_snake)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M68 70 C 80 70, 92 62, 90 50 C 88 40, 76 40, 74 30 C 72 22, 78 16, 84 18" stroke="#9ae8a8" stroke-width="1" fill="none" stroke-dasharray="2 3" opacity=".7"/>
<path d="M82 14 C 88 12, 94 16, 92 20 C 90 23, 84 22, 82 20 Z" fill="#2e7a48"/>
<circle cx="88" cy="16.5" r="1" fill="#ffe96a"/><path d="M92 19 l 4 1 l -3 1 M 96 20 l 2 -1" stroke="#ff3a3a" stroke-width=".6" fill="none"/>
<path d="M22 96 C 18 80, 26 66, 50 64 C 70 64, 78 76, 76 96 Z" fill="url(#mta_nue_body)"/>
<g fill="url(#mta_nue_tiger)" stroke="#5a2e06" stroke-width=".5">
  <path d="M28 96 L 26 78 C 26 72, 36 72, 38 78 L 38 96 Z"/><path d="M62 96 L 62 78 C 64 72, 74 72, 74 78 L 72 96 Z"/>
</g>
<path d="M27 82 h 10 M 27 87 h 10 M 27 92 h 10 M 63 82 h 10 M 63 87 h 10 M 63 92 h 10" stroke="#1a0c02" stroke-width="1.6"/>
<path d="M26 96 l 2 -3 l 2 3 l 2 -3 l 2 3 M 62 96 l 2 -3 l 2 3 l 2 -3 l 2 3" stroke="#f4ecd8" stroke-width="1" fill="none"/>
<circle cx="31" cy="46" r="6" fill="#8a5a3a"/><circle cx="69" cy="46" r="6" fill="#8a5a3a"/>
<circle cx="31" cy="46" r="3" fill="#e8b89a"/><circle cx="69" cy="46" r="3" fill="#e8b89a"/>
<path d="M32 50 C 30 34, 70 34, 68 50 C 70 62, 62 70, 50 70 C 38 70, 30 62, 32 50 Z" fill="#8a5a3a" stroke="#2a1606" stroke-width=".6"/>
<path d="M38 50 C 38 42, 49 42, 50 48 C 51 42, 62 42, 62 50 C 64 60, 58 66, 50 66 C 42 66, 36 60, 38 50 Z" fill="#e8a88a"/>
<circle cx="44" cy="50" r="2.6" fill="#ffe96a"/><circle cx="56" cy="50" r="2.6" fill="#ffe96a"/>
<circle cx="44" cy="50" r="1.2" fill="#100804"/><circle cx="56" cy="50" r="1.2" fill="#100804"/>
<path d="M40 46 L 47 48 M 60 46 L 53 48" stroke="#2a1606" stroke-width="1.4" stroke-linecap="round"/>
<path d="M48 56 h 4" stroke="#5a2a16" stroke-width="1.2" stroke-linecap="round"/>
<path d="M43 61 C 46 64, 54 64, 57 61 C 54 66, 46 66, 43 61 Z" fill="#3a0a0a"/>
<path d="M45 61.5 l 1 2.5 l 1 -2.5 M 53 61.5 l 1 2.5 l 1 -2.5" fill="#fff"/>
<path d="M36 38 C 40 32, 46 34, 50 36 C 54 34, 60 32, 64 38" stroke="#5a3a20" stroke-width="2" fill="none"/>`;

  // Bát Kỳ Đại Xà
  ART.vl_vg_phutang = `<defs>
  <linearGradient id="mta_oro_scale" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a5a3a"/><stop offset=".5" stop-color="#4a8a4a"/><stop offset="1" stop-color="#1a3a26"/></linearGradient>
  <linearGradient id="mta_oro_dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#244a30"/><stop offset="1" stop-color="#0e2414"/></linearGradient>
  <radialGradient id="mta_oro_glow" cx="50" cy="55" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff3a2a" stop-opacity=".45"/><stop offset="1" stop-color="#3a0a0a" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_oro_belly" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c87a"/><stop offset="1" stop-color="#9a6a2a"/></linearGradient>
</defs>
<circle cx="50" cy="55" r="48" fill="url(#mta_oro_glow)"/>
<g transform="translate(50 92) scale(.88) translate(-50 -92)">
<path d="M50.0 92.0 Q 31.1 93.7 9.6 82.2" stroke="#08160c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50.0 92.0 Q 31.1 93.7 9.6 82.2" stroke="url(#mta_oro_dark)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(9.6 82.2) rotate(-152) scale(1.5)"><path d="M-3 -4 C 3 -5.2, 8 -3.2, 10 -.8 L 6 0 L 10 .8 C 8 3.2, 3 5.2, -3 4 Z" fill="#1e4a2a" stroke="#08160c" stroke-width=".5"/><circle cx="3.4" cy="-2.2" r="1.2" fill="#ff2a1a"/></g>
<path d="M50.0 92.0 Q 32.1 85.5 18.0 67.6" stroke="#08160c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50.0 92.0 Q 32.1 85.5 18.0 67.6" stroke="url(#mta_oro_dark)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(18.0 67.6) rotate(-128) scale(1.5)"><path d="M-3 -4 C 3 -5.2, 8 -3.2, 10 -.8 L 6 0 L 10 .8 C 8 3.2, 3 5.2, -3 4 Z" fill="#1e4a2a" stroke="#08160c" stroke-width=".5"/><circle cx="3.4" cy="-2.2" r="1.2" fill="#ff2a1a"/></g>
<path d="M50.0 92.0 Q 34.4 76.5 29.5 52.1" stroke="#08160c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50.0 92.0 Q 34.4 76.5 29.5 52.1" stroke="url(#mta_oro_dark)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(29.5 52.1) rotate(-101) scale(1.5)"><path d="M-3 -4 C 3 -5.2, 8 -3.2, 10 -.8 L 6 0 L 10 .8 C 8 3.2, 3 5.2, -3 4 Z" fill="#1e4a2a" stroke="#08160c" stroke-width=".5"/><circle cx="3.4" cy="-2.2" r="1.2" fill="#ff2a1a"/></g>
<path d="M50.0 92.0 Q 42.5 71.3 50.0 48.0" stroke="#08160c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50.0 92.0 Q 42.5 71.3 50.0 48.0" stroke="url(#mta_oro_dark)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(50.0 48.0) rotate(-72) scale(1.5)"><path d="M-3 -4 C 3 -5.2, 8 -3.2, 10 -.8 L 6 0 L 10 .8 C 8 3.2, 3 5.2, -3 4 Z" fill="#1e4a2a" stroke="#08160c" stroke-width=".5"/><circle cx="3.4" cy="-2.2" r="1.2" fill="#ff2a1a"/></g>
<path d="M50.0 92.0 Q 51.9 70.1 70.5 52.1" stroke="#08160c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50.0 92.0 Q 51.9 70.1 70.5 52.1" stroke="url(#mta_oro_dark)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(70.5 52.1) rotate(-44) scale(1.5)"><path d="M-3 -4 C 3 -5.2, 8 -3.2, 10 -.8 L 6 0 L 10 .8 C 8 3.2, 3 5.2, -3 4 Z" fill="#1e4a2a" stroke="#08160c" stroke-width=".5"/><circle cx="3.4" cy="-2.2" r="1.2" fill="#ff2a1a"/></g>
<path d="M50.0 92.0 Q 59.5 75.5 82.0 67.6" stroke="#08160c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50.0 92.0 Q 59.5 75.5 82.0 67.6" stroke="url(#mta_oro_dark)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(82.0 67.6) rotate(-19) scale(1.5)"><path d="M-3 -4 C 3 -5.2, 8 -3.2, 10 -.8 L 6 0 L 10 .8 C 8 3.2, 3 5.2, -3 4 Z" fill="#1e4a2a" stroke="#08160c" stroke-width=".5"/><circle cx="3.4" cy="-2.2" r="1.2" fill="#ff2a1a"/></g>
<path d="M50.0 92.0 Q 65.6 81.1 90.4 82.2" stroke="#08160c" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50.0 92.0 Q 65.6 81.1 90.4 82.2" stroke="url(#mta_oro_dark)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(90.4 82.2) rotate(2) scale(1.5)"><path d="M-3 -4 C 3 -5.2, 8 -3.2, 10 -.8 L 6 0 L 10 .8 C 8 3.2, 3 5.2, -3 4 Z" fill="#1e4a2a" stroke="#08160c" stroke-width=".5"/><circle cx="3.4" cy="-2.2" r="1.2" fill="#ff2a1a"/></g>
</g>
<path d="M50 96 C 44 84, 46 72, 50 62 C 54 72, 56 84, 50 96 Z" fill="url(#mta_oro_scale)"/>
<path d="M38 96 C 38 80, 44 70, 50 66 C 56 70, 62 80, 62 96 Z" fill="url(#mta_oro_scale)" stroke="#08160c" stroke-width=".7"/>
<path d="M45 96 C 45 84, 47 76, 50 72 C 53 76, 55 84, 55 96 Z" fill="url(#mta_oro_belly)" opacity=".9"/>
<path d="M46 80 h 8 M 45.5 86 h 9 M 45 92 h 10" stroke="#7a4a1a" stroke-width=".6"/>
<path d="M30 52 C 30 38, 70 38, 70 52 C 70 60, 62 66, 58 74 L 42 74 C 38 66, 30 60, 30 52 Z" fill="url(#mta_oro_scale)" stroke="#08160c" stroke-width=".8"/>
<path d="M34 44 L 26 30 L 40 41 Z M 66 44 L 74 30 L 60 41 Z" fill="#d8c06a" stroke="#6a5a20" stroke-width=".5"/>
<path d="M34 52 C 36 47, 44 47, 46 52 C 44 55, 36 55, 34 52 Z" fill="#ff2a1a"/><path d="M66 52 C 64 47, 56 47, 54 52 C 56 55, 64 55, 66 52 Z" fill="#ff2a1a"/>
<path d="M40 49 v 6 M 60 49 v 6" stroke="#1a0202" stroke-width="1.6" stroke-linecap="round"/>
<path d="M33 47 L 46 50 M 67 47 L 54 50" stroke="#08160c" stroke-width="1.8" stroke-linecap="round"/>
<path d="M40 62 C 44 70, 56 70, 60 62 C 56 66, 44 66, 40 62 Z" fill="#3a0606"/>
<path d="M42 63 L 43.5 69 L 45 64 Z M 58 63 L 56.5 69 L 55 64 Z" fill="#fff"/>
<path d="M50 66 L 49 71 L 50 74 L 51 71 Z" fill="#d23a5a"/>
<circle cx="46" cy="58" r=".9" fill="#08160c"/><circle cx="54" cy="58" r=".9" fill="#08160c"/>
<path d="M38 44 C 44 40, 56 40, 62 44" stroke="#d8c06a" stroke-width="1" fill="none" stroke-dasharray="1.6 1.6"/>`;

  // Azhi Dahaka
  ART.vl_vg_batu = `<defs>
  <linearGradient id="mta_azd_body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8261a"/><stop offset="1" stop-color="#3a0806"/></linearGradient>
  <linearGradient id="mta_azd_wing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a1410"/><stop offset="1" stop-color="#1a0404"/></linearGradient>
  <radialGradient id="mta_azd_fire" cx="50" cy="96" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd84a"/><stop offset=".5" stop-color="#ff5a1a" stop-opacity=".7"/><stop offset="1" stop-color="#5a0a00" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_azd_horn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8d8b0"/><stop offset="1" stop-color="#5a4a2a"/></linearGradient>
</defs>
<rect x="0" y="40" width="100" height="60" fill="url(#mta_azd_fire)"/>
<path d="M36 62 C 24 50, 10 46, 2 30 C 10 34, 14 30, 16 24 C 18 32, 24 32, 26 26 C 28 36, 32 40, 40 50 Z" fill="url(#mta_azd_wing)" stroke="#ff7a3a" stroke-width=".5"/>
<path d="M64 62 C 76 50, 90 46, 98 30 C 90 34, 86 30, 84 24 C 82 32, 76 32, 74 26 C 72 36, 68 40, 60 50 Z" fill="url(#mta_azd_wing)" stroke="#ff7a3a" stroke-width=".5"/>
<path d="M24 96 C 24 74, 36 62, 50 62 C 64 62, 76 74, 76 96 Z" fill="url(#mta_azd_body)" stroke="#1a0202" stroke-width=".6"/>
<path d="M40 70 C 44 74, 56 74, 60 70 M 38 78 C 44 82, 56 82, 62 78 M 37 86 C 44 90, 56 90, 63 86" stroke="#ffb05a" stroke-width="1" fill="none" opacity=".7"/>
<path d="M40 70 Q 29.4 59.0, 26 44" stroke="#1a0202" stroke-width="8.5" fill="none" stroke-linecap="round"/>
<path d="M40 70 Q 29.4 59.0, 26 44" stroke="url(#mta_azd_body)" stroke-width="7.2" fill="none" stroke-linecap="round"/>
<g transform="translate(26 40) rotate(-18) scale(0.95)">
  <path d="M-5 -6 L -9 -15 L -2 -8 Z M 5 -6 L 9 -15 L 2 -8 Z" fill="url(#mta_azd_horn)"/>
  <path d="M-7 -2 C -7 -9, 7 -9, 7 -2 L 5 8 C 3 11, -3 11, -5 8 Z" fill="url(#mta_azd_body)" stroke="#1a0202" stroke-width=".6"/>
  <path d="M-4.5 -2 L -1.5 0 L -4.5 0.6 Z M 4.5 -2 L 1.5 0 L 4.5 0.6 Z" fill="#ffe84a"/>
  <path d="M-3.4 3 L -1.4 4.2 L -3.4 4.6 Z M 3.4 3 L 1.4 4.2 L 3.4 4.6 Z" fill="#ffe84a"/>
  <path d="M-3 8 L -2 10.5 L -1 8.4 M 3 8 L 2 10.5 L 1 8.4" fill="#fff"/>
  <circle cx="-1" cy="6" r=".5" fill="#1a0202"/><circle cx="1" cy="6" r=".5" fill="#1a0202"/>
</g>
<path d="M60 70 Q 70.6 59.0, 74 44" stroke="#1a0202" stroke-width="8.5" fill="none" stroke-linecap="round"/>
<path d="M60 70 Q 70.6 59.0, 74 44" stroke="url(#mta_azd_body)" stroke-width="7.2" fill="none" stroke-linecap="round"/>
<g transform="translate(74 40) rotate(18) scale(0.95)">
  <path d="M-5 -6 L -9 -15 L -2 -8 Z M 5 -6 L 9 -15 L 2 -8 Z" fill="url(#mta_azd_horn)"/>
  <path d="M-7 -2 C -7 -9, 7 -9, 7 -2 L 5 8 C 3 11, -3 11, -5 8 Z" fill="url(#mta_azd_body)" stroke="#1a0202" stroke-width=".6"/>
  <path d="M-4.5 -2 L -1.5 0 L -4.5 0.6 Z M 4.5 -2 L 1.5 0 L 4.5 0.6 Z" fill="#ffe84a"/>
  <path d="M-3.4 3 L -1.4 4.2 L -3.4 4.6 Z M 3.4 3 L 1.4 4.2 L 3.4 4.6 Z" fill="#ffe84a"/>
  <path d="M-3 8 L -2 10.5 L -1 8.4 M 3 8 L 2 10.5 L 1 8.4" fill="#fff"/>
  <circle cx="-1" cy="6" r=".5" fill="#1a0202"/><circle cx="1" cy="6" r=".5" fill="#1a0202"/>
</g>
<path d="M50 66 Q 50.0 50.0, 50 30" stroke="#1a0202" stroke-width="10.8" fill="none" stroke-linecap="round"/>
<path d="M50 66 Q 50.0 50.0, 50 30" stroke="url(#mta_azd_body)" stroke-width="9.1" fill="none" stroke-linecap="round"/>
<g transform="translate(50 26) rotate(0) scale(1.2)">
  <path d="M-5 -6 L -9 -15 L -2 -8 Z M 5 -6 L 9 -15 L 2 -8 Z" fill="url(#mta_azd_horn)"/>
  <path d="M-7 -2 C -7 -9, 7 -9, 7 -2 L 5 8 C 3 11, -3 11, -5 8 Z" fill="url(#mta_azd_body)" stroke="#1a0202" stroke-width=".6"/>
  <path d="M-4.5 -2 L -1.5 0 L -4.5 0.6 Z M 4.5 -2 L 1.5 0 L 4.5 0.6 Z" fill="#ffe84a"/>
  <path d="M-3.4 3 L -1.4 4.2 L -3.4 4.6 Z M 3.4 3 L 1.4 4.2 L 3.4 4.6 Z" fill="#ffe84a"/>
  <path d="M-3 8 L -2 10.5 L -1 8.4 M 3 8 L 2 10.5 L 1 8.4" fill="#fff"/>
  <circle cx="-1" cy="6" r=".5" fill="#1a0202"/><circle cx="1" cy="6" r=".5" fill="#1a0202"/>
</g>
<path d="M50 40 C 46 46, 54 50, 50 56" stroke="none" fill="none"/>
<ellipse cx="8" cy="82.0" rx="2.6" ry="1.6" fill="none" stroke="#9a9aa8" stroke-width="1.1" transform="rotate(-10 8 82.0)"/>
<ellipse cx="92" cy="82.0" rx="2.6" ry="1.6" fill="none" stroke="#9a9aa8" stroke-width="1.1" transform="rotate(10 92 82.0)"/>
<ellipse cx="13" cy="83.5" rx="2.6" ry="1.6" fill="none" stroke="#9a9aa8" stroke-width="1.1" transform="rotate(20 13 83.5)"/>
<ellipse cx="87" cy="83.5" rx="2.6" ry="1.6" fill="none" stroke="#9a9aa8" stroke-width="1.1" transform="rotate(-20 87 83.5)"/>
<ellipse cx="18" cy="85.0" rx="2.6" ry="1.6" fill="none" stroke="#9a9aa8" stroke-width="1.1" transform="rotate(-10 18 85.0)"/>
<ellipse cx="82" cy="85.0" rx="2.6" ry="1.6" fill="none" stroke="#9a9aa8" stroke-width="1.1" transform="rotate(10 82 85.0)"/>
<ellipse cx="23" cy="86.5" rx="2.6" ry="1.6" fill="none" stroke="#9a9aa8" stroke-width="1.1" transform="rotate(20 23 86.5)"/>
<ellipse cx="77" cy="86.5" rx="2.6" ry="1.6" fill="none" stroke="#9a9aa8" stroke-width="1.1" transform="rotate(-20 77 86.5)"/>
<ellipse cx="28" cy="88.0" rx="2.6" ry="1.6" fill="none" stroke="#9a9aa8" stroke-width="1.1" transform="rotate(-10 28 88.0)"/>
<ellipse cx="72" cy="88.0" rx="2.6" ry="1.6" fill="none" stroke="#9a9aa8" stroke-width="1.1" transform="rotate(10 72 88.0)"/>
<ellipse cx="33" cy="89.5" rx="2.6" ry="1.6" fill="none" stroke="#9a9aa8" stroke-width="1.1" transform="rotate(20 33 89.5)"/>
<ellipse cx="67" cy="89.5" rx="2.6" ry="1.6" fill="none" stroke="#9a9aa8" stroke-width="1.1" transform="rotate(-20 67 89.5)"/>
<path d="M33 90 l 3 -2 M 67 90 l -3 -2" stroke="#9a9aa8" stroke-width="1.4"/>`;

  // Tương Liễu
  ART.vl_vg_truonggiang = `<defs>
  <linearGradient id="mta_tl_body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3ab8b0"/><stop offset="1" stop-color="#0e3a4a"/></linearGradient>
  <linearGradient id="mta_tl_wave" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a8ab8"/><stop offset="1" stop-color="#0a2a4a"/></linearGradient>
  <radialGradient id="mta_tl_poison" cx="50" cy="45" r="45" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#a04aff" stop-opacity=".4"/><stop offset="1" stop-color="#2a0a4a" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="50" cy="45" r="46" fill="url(#mta_tl_poison)"/>
<path d="M40.0 64.0 Q 32.6 68.5 20.0 64.0" stroke="#062026" stroke-width="6.6" fill="none" stroke-linecap="round"/><path d="M40.0 64.0 Q 32.6 68.5 20.0 64.0" stroke="url(#mta_tl_body)" stroke-width="5.2" fill="none" stroke-linecap="round"/>
<path d="M40.8 60.6 Q 32.2 61.4 22.3 51.9" stroke="#062026" stroke-width="6.6" fill="none" stroke-linecap="round"/><path d="M40.8 60.6 Q 32.2 61.4 22.3 51.9" stroke="url(#mta_tl_body)" stroke-width="5.2" fill="none" stroke-linecap="round"/>
<path d="M42.9 57.6 Q 34.5 54.8 28.8 41.7" stroke="#062026" stroke-width="6.6" fill="none" stroke-linecap="round"/><path d="M42.9 57.6 Q 34.5 54.8 28.8 41.7" stroke="url(#mta_tl_body)" stroke-width="5.2" fill="none" stroke-linecap="round"/>
<path d="M46.2 55.7 Q 39.2 49.6 38.5 34.9" stroke="#062026" stroke-width="6.6" fill="none" stroke-linecap="round"/><path d="M46.2 55.7 Q 39.2 49.6 38.5 34.9" stroke="url(#mta_tl_body)" stroke-width="5.2" fill="none" stroke-linecap="round"/>
<path d="M50.0 55.0 Q 45.0 44.2 50.0 28.3" stroke="#062026" stroke-width="6.6" fill="none" stroke-linecap="round"/><path d="M50.0 55.0 Q 45.0 44.2 50.0 28.3" stroke="url(#mta_tl_body)" stroke-width="5.2" fill="none" stroke-linecap="round"/>
<path d="M53.8 55.7 Q 52.6 46.2 61.5 34.9" stroke="#062026" stroke-width="6.6" fill="none" stroke-linecap="round"/><path d="M53.8 55.7 Q 52.6 46.2 61.5 34.9" stroke="url(#mta_tl_body)" stroke-width="5.2" fill="none" stroke-linecap="round"/>
<path d="M57.1 57.6 Q 59.2 48.5 71.2 41.7" stroke="#062026" stroke-width="6.6" fill="none" stroke-linecap="round"/><path d="M57.1 57.6 Q 59.2 48.5 71.2 41.7" stroke="url(#mta_tl_body)" stroke-width="5.2" fill="none" stroke-linecap="round"/>
<path d="M59.2 60.6 Q 64.4 53.2 77.7 51.9" stroke="#062026" stroke-width="6.6" fill="none" stroke-linecap="round"/><path d="M59.2 60.6 Q 64.4 53.2 77.7 51.9" stroke="url(#mta_tl_body)" stroke-width="5.2" fill="none" stroke-linecap="round"/>
<path d="M60.0 64.0 Q 67.4 59.5 80.0 64.0" stroke="#062026" stroke-width="6.6" fill="none" stroke-linecap="round"/><path d="M60.0 64.0 Q 67.4 59.5 80.0 64.0" stroke="url(#mta_tl_body)" stroke-width="5.2" fill="none" stroke-linecap="round"/>
<g transform="translate(20.0 64.0) rotate(-160) scale(1.15)">
  <path d="M-3 -4.5 C 3 -6, 9 -3.5, 11 -1.2 L 6 0 L 11 1.2 C 9 3.5, 3 6, -3 4.5 Z" fill="#1e6a72" stroke="#062026" stroke-width=".5"/>
  <path d="M11 -1.2 L 6 0 L 11 1.2 Z" fill="#3a0a3a"/><path d="M10 -1 l -1 1.2 M 10 1 l -1 -1.2" stroke="#fff" stroke-width=".5"/>
  <path d="M1.5 -3.2 L 5 -2.2 L 2 -1.6 Z" fill="#d8ff4a"/><path d="M1.5 3.2 L 5 2.2 L 2 1.6 Z" fill="#d8ff4a"/>
  <path d="M-2 -4.2 L -5 -6.5 L 0 -4.8 Z M -2 4.2 L -5 6.5 L 0 4.8 Z" fill="#8af0e0"/>
</g>
<g transform="translate(22.3 51.9) rotate(-136) scale(1.15)">
  <path d="M-3 -4.5 C 3 -6, 9 -3.5, 11 -1.2 L 6 0 L 11 1.2 C 9 3.5, 3 6, -3 4.5 Z" fill="#1e6a72" stroke="#062026" stroke-width=".5"/>
  <path d="M11 -1.2 L 6 0 L 11 1.2 Z" fill="#3a0a3a"/><path d="M10 -1 l -1 1.2 M 10 1 l -1 -1.2" stroke="#fff" stroke-width=".5"/>
  <path d="M1.5 -3.2 L 5 -2.2 L 2 -1.6 Z" fill="#d8ff4a"/><path d="M1.5 3.2 L 5 2.2 L 2 1.6 Z" fill="#d8ff4a"/>
  <path d="M-2 -4.2 L -5 -6.5 L 0 -4.8 Z M -2 4.2 L -5 6.5 L 0 4.8 Z" fill="#8af0e0"/>
</g>
<g transform="translate(28.8 41.7) rotate(-114) scale(1.15)">
  <path d="M-3 -4.5 C 3 -6, 9 -3.5, 11 -1.2 L 6 0 L 11 1.2 C 9 3.5, 3 6, -3 4.5 Z" fill="#1e6a72" stroke="#062026" stroke-width=".5"/>
  <path d="M11 -1.2 L 6 0 L 11 1.2 Z" fill="#3a0a3a"/><path d="M10 -1 l -1 1.2 M 10 1 l -1 -1.2" stroke="#fff" stroke-width=".5"/>
  <path d="M1.5 -3.2 L 5 -2.2 L 2 -1.6 Z" fill="#d8ff4a"/><path d="M1.5 3.2 L 5 2.2 L 2 1.6 Z" fill="#d8ff4a"/>
  <path d="M-2 -4.2 L -5 -6.5 L 0 -4.8 Z M -2 4.2 L -5 6.5 L 0 4.8 Z" fill="#8af0e0"/>
</g>
<g transform="translate(38.5 34.9) rotate(-93) scale(1.15)">
  <path d="M-3 -4.5 C 3 -6, 9 -3.5, 11 -1.2 L 6 0 L 11 1.2 C 9 3.5, 3 6, -3 4.5 Z" fill="#1e6a72" stroke="#062026" stroke-width=".5"/>
  <path d="M11 -1.2 L 6 0 L 11 1.2 Z" fill="#3a0a3a"/><path d="M10 -1 l -1 1.2 M 10 1 l -1 -1.2" stroke="#fff" stroke-width=".5"/>
  <path d="M1.5 -3.2 L 5 -2.2 L 2 -1.6 Z" fill="#d8ff4a"/><path d="M1.5 3.2 L 5 2.2 L 2 1.6 Z" fill="#d8ff4a"/>
  <path d="M-2 -4.2 L -5 -6.5 L 0 -4.8 Z M -2 4.2 L -5 6.5 L 0 4.8 Z" fill="#8af0e0"/>
</g>
<g transform="translate(50.0 28.3) rotate(-72) scale(1.15)">
  <path d="M-3 -4.5 C 3 -6, 9 -3.5, 11 -1.2 L 6 0 L 11 1.2 C 9 3.5, 3 6, -3 4.5 Z" fill="#1e6a72" stroke="#062026" stroke-width=".5"/>
  <path d="M11 -1.2 L 6 0 L 11 1.2 Z" fill="#3a0a3a"/><path d="M10 -1 l -1 1.2 M 10 1 l -1 -1.2" stroke="#fff" stroke-width=".5"/>
  <path d="M1.5 -3.2 L 5 -2.2 L 2 -1.6 Z" fill="#d8ff4a"/><path d="M1.5 3.2 L 5 2.2 L 2 1.6 Z" fill="#d8ff4a"/>
  <path d="M-2 -4.2 L -5 -6.5 L 0 -4.8 Z M -2 4.2 L -5 6.5 L 0 4.8 Z" fill="#8af0e0"/>
</g>
<g transform="translate(61.5 34.9) rotate(-52) scale(1.15)">
  <path d="M-3 -4.5 C 3 -6, 9 -3.5, 11 -1.2 L 6 0 L 11 1.2 C 9 3.5, 3 6, -3 4.5 Z" fill="#1e6a72" stroke="#062026" stroke-width=".5"/>
  <path d="M11 -1.2 L 6 0 L 11 1.2 Z" fill="#3a0a3a"/><path d="M10 -1 l -1 1.2 M 10 1 l -1 -1.2" stroke="#fff" stroke-width=".5"/>
  <path d="M1.5 -3.2 L 5 -2.2 L 2 -1.6 Z" fill="#d8ff4a"/><path d="M1.5 3.2 L 5 2.2 L 2 1.6 Z" fill="#d8ff4a"/>
  <path d="M-2 -4.2 L -5 -6.5 L 0 -4.8 Z M -2 4.2 L -5 6.5 L 0 4.8 Z" fill="#8af0e0"/>
</g>
<g transform="translate(71.2 41.7) rotate(-29) scale(1.15)">
  <path d="M-3 -4.5 C 3 -6, 9 -3.5, 11 -1.2 L 6 0 L 11 1.2 C 9 3.5, 3 6, -3 4.5 Z" fill="#1e6a72" stroke="#062026" stroke-width=".5"/>
  <path d="M11 -1.2 L 6 0 L 11 1.2 Z" fill="#3a0a3a"/><path d="M10 -1 l -1 1.2 M 10 1 l -1 -1.2" stroke="#fff" stroke-width=".5"/>
  <path d="M1.5 -3.2 L 5 -2.2 L 2 -1.6 Z" fill="#d8ff4a"/><path d="M1.5 3.2 L 5 2.2 L 2 1.6 Z" fill="#d8ff4a"/>
  <path d="M-2 -4.2 L -5 -6.5 L 0 -4.8 Z M -2 4.2 L -5 6.5 L 0 4.8 Z" fill="#8af0e0"/>
</g>
<g transform="translate(77.7 51.9) rotate(-5) scale(1.15)">
  <path d="M-3 -4.5 C 3 -6, 9 -3.5, 11 -1.2 L 6 0 L 11 1.2 C 9 3.5, 3 6, -3 4.5 Z" fill="#1e6a72" stroke="#062026" stroke-width=".5"/>
  <path d="M11 -1.2 L 6 0 L 11 1.2 Z" fill="#3a0a3a"/><path d="M10 -1 l -1 1.2 M 10 1 l -1 -1.2" stroke="#fff" stroke-width=".5"/>
  <path d="M1.5 -3.2 L 5 -2.2 L 2 -1.6 Z" fill="#d8ff4a"/><path d="M1.5 3.2 L 5 2.2 L 2 1.6 Z" fill="#d8ff4a"/>
  <path d="M-2 -4.2 L -5 -6.5 L 0 -4.8 Z M -2 4.2 L -5 6.5 L 0 4.8 Z" fill="#8af0e0"/>
</g>
<g transform="translate(80.0 64.0) rotate(20) scale(1.15)">
  <path d="M-3 -4.5 C 3 -6, 9 -3.5, 11 -1.2 L 6 0 L 11 1.2 C 9 3.5, 3 6, -3 4.5 Z" fill="#1e6a72" stroke="#062026" stroke-width=".5"/>
  <path d="M11 -1.2 L 6 0 L 11 1.2 Z" fill="#3a0a3a"/><path d="M10 -1 l -1 1.2 M 10 1 l -1 -1.2" stroke="#fff" stroke-width=".5"/>
  <path d="M1.5 -3.2 L 5 -2.2 L 2 -1.6 Z" fill="#d8ff4a"/><path d="M1.5 3.2 L 5 2.2 L 2 1.6 Z" fill="#d8ff4a"/>
  <path d="M-2 -4.2 L -5 -6.5 L 0 -4.8 Z M -2 4.2 L -5 6.5 L 0 4.8 Z" fill="#8af0e0"/>
</g>
<path d="M50 96 C 30 96, 20 90, 26 74 C 32 64, 44 62, 50 62 C 56 62, 68 64, 74 74 C 80 90, 70 96, 50 96 Z" fill="url(#mta_tl_body)" stroke="#062026" stroke-width=".6"/>
<path d="M34 80 C 40 72, 60 72, 66 80 M 30 88 C 40 80, 60 80, 70 88" stroke="#8af0e0" stroke-width="1" fill="none" stroke-dasharray="2 2" opacity=".7"/>
<path d="M0 92 Q 8 84 16 92 T 32 92 T 48 92 T 64 92 T 80 92 T 100 92 L 100 100 L 0 100 Z" fill="url(#mta_tl_wave)" opacity=".95"/>
<path d="M0 92 Q 8 84 16 92 T 32 92 T 48 92 T 64 92 T 80 92 T 100 92" stroke="#bff4ff" stroke-width="1" fill="none"/>
<path d="M14 40 q -1.5 3 0 4.5 q 1.5 -1.5 0 -4.5 Z" fill="#b05aff"/>
<path d="M86 40 q -1.5 3 0 4.5 q 1.5 -1.5 0 -4.5 Z" fill="#b05aff"/>
<path d="M22 24 q -1.5 3 0 4.5 q 1.5 -1.5 0 -4.5 Z" fill="#b05aff"/>
<path d="M78 24 q -1.5 3 0 4.5 q 1.5 -1.5 0 -4.5 Z" fill="#b05aff"/>`;

  // Hỗn Độn
  ART.vl_vg_batchu = `<defs>
  <radialGradient id="mta_hd_void" cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3a1a5a"/><stop offset=".7" stop-color="#140a24" stop-opacity=".8"/><stop offset="1" stop-color="#05020a" stop-opacity="0"/></radialGradient>
  <radialGradient id="mta_hd_body" cx="44" cy="44" r="30" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffcf5a"/><stop offset=".55" stop-color="#e2541e"/><stop offset="1" stop-color="#5a0e10"/></radialGradient>
  <linearGradient id="mta_hd_wing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2c0" stop-opacity=".95"/><stop offset="1" stop-color="#b86a2a" stop-opacity=".5"/></linearGradient>
  <linearGradient id="mta_hd_pillar" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a4a5a"/><stop offset=".5" stop-color="#8a8a9a"/><stop offset="1" stop-color="#3a3a4a"/></linearGradient>
</defs>
<circle cx="50" cy="50" r="49" fill="url(#mta_hd_void)"/>
<circle cx="14" cy="16" r=".9" fill="#fff"/><circle cx="84" cy="12" r="1.1" fill="#fff"/><circle cx="90" cy="40" r=".7" fill="#fff"/><circle cx="8" cy="46" r=".7" fill="#fff"/><circle cx="76" cy="26" r=".5" fill="#fff"/>
<path d="M78 96 L 78 30 L 82 26 L 86 32 L 90 24 L 92 30 L 92 96 Z" fill="url(#mta_hd_pillar)" opacity=".85"/>
<path d="M80 40 L 90 40 M 80 60 L 90 60 M 80 80 L 90 80" stroke="#2a2a3a" stroke-width=".8"/>
<path d="M84 26 L 86 34 L 83 42" stroke="#1a1a24" stroke-width=".8" fill="none"/>
<g fill="url(#mta_hd_wing)" stroke="#ffe8a0" stroke-width=".4">
  <path d="M34 44 C 22 30, 10 26, 4 16 C 14 18, 24 22, 38 36 Z"/>
  <path d="M34 52 C 20 48, 8 50, 2 44 C 12 40, 24 40, 36 46 Z"/>
  <path d="M66 44 C 78 30, 90 26, 96 16 C 86 18, 76 22, 62 36 Z"/>
  <path d="M66 52 C 80 48, 92 50, 98 44 C 88 40, 76 40, 64 46 Z"/>
</g>
<g stroke="#3a0a0a" stroke-width="5" stroke-linecap="round" fill="none">
  <path d="M36 70 L 28 82 L 24 92"/><path d="M44 74 L 40 86 L 38 94"/><path d="M50 75 L 50 88 L 48 95"/>
  <path d="M56 74 L 60 86 L 62 94"/><path d="M64 70 L 72 82 L 76 92"/>
</g>
<g stroke="#e2541e" stroke-width="3.2" stroke-linecap="round" fill="none">
  <path d="M36 70 L 28 82 L 24 92"/><path d="M44 74 L 40 86 L 38 94"/><path d="M50 75 L 50 88 L 48 95"/>
  <path d="M56 74 L 60 86 L 62 94"/><path d="M64 70 L 72 82 L 76 92"/>
</g>
<path d="M58 72 L 66 84 L 68 93" stroke="#3a0a0a" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M58 72 L 66 84 L 68 93" stroke="#e2541e" stroke-width="3.2" stroke-linecap="round" fill="none"/>
<path d="M22 52 C 20 32, 36 20, 50 20 C 66 20, 80 32, 78 52 C 76 68, 64 76, 50 76 C 36 76, 24 68, 22 52 Z" fill="url(#mta_hd_body)" stroke="#2a0606" stroke-width=".8"/>
<path d="M72.0 48.0 L 70.9 53.6 L 68.4 58.6 L 64.7 62.7 L 60.2 65.7 L 55.2 67.4 L 50.0 67.7 L 45.0 66.6 L 40.6 64.4 L 36.9 61.1 L 34.3 57.1 L 32.9 52.6 L 32.7 48.0 L 33.6 43.6 L 35.7 39.7 L 38.6 36.6 L 42.1 34.3 L 46.0 33.1 L 50.0 33.0 L 53.8 33.9 L 57.1 35.7 L 59.8 38.2 L 61.6 41.3 L 62.6 44.6 L 62.7 48.0 L 61.9 51.2 L 60.3 53.9 L 58.1 56.1 L 55.6 57.6 L 52.8 58.3 L 50.0 58.3 L 47.4 57.6 L 45.2 56.3 L 43.5 54.5 L 42.4 52.4 L 41.9 50.2 L 42.0 48.0 L 42.7 46.0 L 43.8 44.4 L 45.2 43.2 L 46.8 42.4 L 48.4 42.2 L 50.0 42.3 L 51.4 42.9 L 52.4 43.8 L 53.2 44.8 L 53.5 46.0 L 53.6 47.0 L 53.3 48.0 L 52.8 48.8 L 52.2 49.3 L 51.5 49.5 L 50.9 49.5" stroke="#2a0a3a" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0.55"/>
<path d="M49.4 68.0 L 44.4 66.8 L 39.9 64.4 L 36.3 60.9 L 33.7 56.8 L 32.4 52.2 L 32.3 47.5 L 33.4 43.0 L 35.6 39.1 L 38.6 36.0 L 42.3 33.8 L 46.4 32.6 L 50.4 32.6 L 54.3 33.6 L 57.7 35.5 L 60.4 38.2 L 62.2 41.4 L 63.1 44.9 L 63.1 48.4 L 62.2 51.6 L 60.5 54.5 L 58.2 56.7 L 55.5 58.2 L 52.6 58.9 L 49.7 58.8 L 47.0 58.0 L 44.7 56.5 L 43.0 54.6 L 41.8 52.4 L 41.4 50.0 L 41.5 47.8 L 42.2 45.7 L 43.4 43.9 L 45.0 42.7 L 46.7 41.9 L 48.5 41.6 L 50.2 41.8 L 51.7 42.4 L 52.9 43.4 L 53.7 44.5 L 54.1 45.8 L 54.2 47.0 L 53.9 48.1 L 53.4 49.0 L 52.7 49.6 L 51.9 50.0 L 51.1 50.1 L 50.5 49.9 L 50.0 49.6" stroke="#ffe8a0" stroke-width="1" fill="none" stroke-linecap="round" opacity="0.55"/>
<path d="M45.0 61.8 L 43.6 63.4 L 41.9 64.5 L 40.1 65.0 L 38.2 65.1 L 36.4 64.7 L 34.8 63.8 L 33.6 62.7 L 32.7 61.2 L 32.2 59.7 L 32.2 58.1 L 32.6 56.7 L 33.3 55.4 L 34.3 54.5 L 35.5 53.8 L 36.7 53.5 L 37.9 53.6 L 39.0 53.9 L 39.9 54.5 L 40.6 55.3 L 41.0 56.2 L 41.2 57.1 L 41.1 57.9 L 40.8 58.7 L 40.3 59.3 L 39.8 59.7 L 39.1 59.9 L 38.6 59.9 L 38.0 59.8 L 37.6 59.5 L 37.4 59.1 L 37.3 58.8 L 37.3 58.4 L 37.4 58.2" stroke="#5a1a6a" stroke-width="1.4" fill="none" stroke-linecap="round" opacity="0.6"/>
<path d="M56.8 42.7 L 56.0 41.1 L 55.5 39.4 L 55.6 37.7 L 56.1 36.1 L 56.9 34.8 L 58.1 33.7 L 59.4 33.0 L 60.8 32.7 L 62.2 32.8 L 63.5 33.2 L 64.6 33.9 L 65.4 34.9 L 66.0 35.9 L 66.2 37.1 L 66.1 38.2 L 65.7 39.2 L 65.1 40.0 L 64.4 40.6 L 63.5 40.9 L 62.7 41.0 L 61.9 40.9 L 61.2 40.6 L 60.7 40.1 L 60.3 39.6 L 60.1 39.0 L 60.1 38.4 L 60.3 37.9 L 60.5 37.5 L 60.9 37.3 L 61.2 37.2 L 61.6 37.2 L 61.8 37.3 L 62.0 37.4" stroke="#fff2c0" stroke-width="1" fill="none" stroke-linecap="round" opacity="0.6"/>
<path d="M60.1 55.5 L 61.5 54.8 L 62.9 54.5 L 64.4 54.5 L 65.7 55.0 L 66.9 55.8 L 67.7 56.8 L 68.3 57.9 L 68.5 59.1 L 68.4 60.3 L 68.0 61.4 L 67.3 62.3 L 66.5 62.9 L 65.6 63.3 L 64.7 63.4 L 63.8 63.3 L 63.0 63.0 L 62.3 62.5 L 61.9 61.8 L 61.6 61.1 L 61.6 60.5 L 61.7 59.8 L 62.0 59.3 L 62.4 58.9 L 62.9 58.7 L 63.3 58.6 L 63.7 58.7 L 64.1 58.8 L 64.3 59.0 L 64.5 59.3 L 64.5 59.6 L 64.4 59.8" stroke="#2a0a3a" stroke-width="1.2" fill="none" stroke-linecap="round" opacity="0.6"/>
<circle cx="50" cy="48" r="2.4" fill="#fff6d8"/><circle cx="36" cy="40" r="1" fill="#fff"/><circle cx="60" cy="66" r=".8" fill="#fff"/><circle cx="68" cy="46" r=".7" fill="#fff"/>`;

  // Đào Ngột
  ART.vl_vg_ainam = `<defs>
  <linearGradient id="mta_dn_fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8a040"/><stop offset="1" stop-color="#8a4a14"/></linearGradient>
  <linearGradient id="mta_dn_hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a1e"/><stop offset="1" stop-color="#120a06"/></linearGradient>
  <linearGradient id="mta_dn_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8a07a"/><stop offset="1" stop-color="#8a5a3a"/></linearGradient>
  <linearGradient id="mta_dn_tusk" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#c8b088"/></linearGradient>
</defs>
<path d="M50 6 C 26 6, 8 26, 8 52 C 8 70, 14 84, 22 96 L 78 96 C 86 84, 92 70, 92 52 C 92 26, 74 6, 50 6 Z" fill="url(#mta_dn_hair)"/>
<path d="M8 52 L 2 60 L 10 62 L 4 72 L 13 72 L 8 84 L 18 80 M 92 52 L 98 60 L 90 62 L 96 72 L 87 72 L 92 84 L 82 80" fill="url(#mta_dn_hair)"/>
<path d="M18 96 C 18 80, 30 70, 50 70 C 70 70, 82 80, 82 96 Z" fill="url(#mta_dn_fur)"/>
<path d="M26 80 l 6 8 M 34 76 l 4 10 M 74 80 l -6 8 M 66 76 l -4 10 M 46 74 l 1 8 M 54 74 l -1 8" stroke="#1a0c04" stroke-width="2.4" stroke-linecap="round"/>
<path d="M26 30 L 22 12 L 36 22 Z M 74 30 L 78 12 L 64 22 Z" fill="url(#mta_dn_fur)" stroke="#3a1a0a" stroke-width=".6"/><path d="M27 26 L 25 17 L 32 22 Z M 73 26 L 75 17 L 68 22 Z" fill="#f4d0b0"/>
<path d="M30 44 C 30 26, 70 26, 70 44 C 70 60, 62 72, 50 74 C 38 72, 30 60, 30 44 Z" fill="url(#mta_dn_skin)" stroke="#3a1a0a" stroke-width=".7"/>
<path d="M28 36 C 34 20, 66 20, 72 36 C 64 28, 58 32, 50 26 C 42 32, 36 28, 28 36 Z" fill="url(#mta_dn_hair)"/>
<path d="M31 48 l 5 2 M 31 52 l 4 1 M 69 48 l -5 2 M 69 52 l -4 1 M 44 34 h 12 M 46 31 h 8 M 50 31 v 6" stroke="#2a1006" stroke-width="1.4" stroke-linecap="round"/>
<path d="M34 44 C 36 40, 44 40, 46 44 C 44 47, 36 47, 34 44 Z" fill="#ffe46a"/><path d="M66 44 C 64 40, 56 40, 54 44 C 56 47, 64 47, 66 44 Z" fill="#ffe46a"/>
<circle cx="40" cy="44" r="1.7" fill="#120a06"/><circle cx="60" cy="44" r="1.7" fill="#120a06"/>
<path d="M32 38 L 46 42 M 68 38 L 54 42" stroke="#120a06" stroke-width="2.6" stroke-linecap="round"/>
<path d="M46 40 v -4 M 54 40 v -4" stroke="#5a2a14" stroke-width=".8"/>
<path d="M44 56 C 46 52, 54 52, 56 56 C 54 59, 46 59, 44 56 Z" fill="#a86a4a" stroke="#3a1a0a" stroke-width=".6"/>
<ellipse cx="47.5" cy="56.4" rx="1.1" ry=".8" fill="#2a1006"/><ellipse cx="52.5" cy="56.4" rx="1.1" ry=".8" fill="#2a1006"/>
<path d="M38 64 C 44 68, 56 68, 62 64 C 56 70, 44 70, 38 64 Z" fill="#3a0a06"/>
<path d="M40 65 C 34 62, 30 54, 32 46 C 34 54, 38 58, 43 62 Z" fill="url(#mta_dn_tusk)" stroke="#6a5030" stroke-width=".5"/>
<path d="M60 65 C 66 62, 70 54, 68 46 C 66 54, 62 58, 57 62 Z" fill="url(#mta_dn_tusk)" stroke="#6a5030" stroke-width=".5"/>
<path d="M30 52 l -6 2 M 30 56 l -6 4 M 70 52 l 6 2 M 70 56 l 6 4" stroke="#e8a040" stroke-width="1.4" stroke-linecap="round"/>
<path d="M36 30 l 4 -4 M 64 30 l -4 -4" stroke="#e8a040" stroke-width="1" opacity=".6"/>`;

  // Thao Thiết
  ART.vl_vg_thaison = `<defs>
  <radialGradient id="mta_tt_bronze" cx="50" cy="40" r="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#7ac0a0"/><stop offset=".55" stop-color="#3a7a62"/><stop offset="1" stop-color="#173a2e"/></radialGradient>
  <linearGradient id="mta_tt_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#b07a20"/></linearGradient>
</defs>
<rect x="4" y="8" width="92" height="84" rx="10" fill="url(#mta_tt_bronze)" stroke="#0e2a20" stroke-width="1"/>
<g fill="none" stroke="#9ad8b8" stroke-width=".7" opacity=".5">
  <path d="M8 14 h 6 v 6 h -4 v -3 h 2 M 92 14 h -6 v 6 h 4 v -3 h -2 M 8 86 h 6 v -6 h -4 v 3 h 2 M 92 86 h -6 v -6 h 4 v 3 h -2"/>
  <path d="M10 30 h 4 v 4 h -2 M 90 30 h -4 v 4 h 2 M 10 70 h 4 v -4 h -2 M 90 70 h -4 v -4 h 2"/>
</g>
<path d="M50 20 L 54 26 L 54 74 L 50 80 L 46 74 L 46 26 Z" fill="#244e40" stroke="#0e2a20" stroke-width=".6"/>
<path d="M44 26 C 30 10, 14 14, 12 28 C 11 36, 20 38, 22 32 C 23 26, 18 24, 17 28" stroke="url(#mta_tt_gold)" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M56 26 C 70 10, 86 14, 88 28 C 89 36, 80 38, 78 32 C 77 26, 82 24, 83 28" stroke="url(#mta_tt_gold)" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M22 44 C 22 36, 44 34, 44 44 C 44 52, 22 52, 22 44 Z" fill="#0e2a20" stroke="url(#mta_tt_gold)" stroke-width="1.6"/>
<path d="M78 44 C 78 36, 56 34, 56 44 C 56 52, 78 52, 78 44 Z" fill="#0e2a20" stroke="url(#mta_tt_gold)" stroke-width="1.6"/>
<circle cx="33" cy="44" r="5.4" fill="url(#mta_tt_gold)"/><circle cx="67" cy="44" r="5.4" fill="url(#mta_tt_gold)"/>
<circle cx="33" cy="44" r="2.6" fill="#ff3a1a"/><circle cx="67" cy="44" r="2.6" fill="#ff3a1a"/>
<path d="M16 40 C 18 32, 28 30, 36 32 M 84 40 C 82 32, 72 30, 64 32" stroke="#0e2a20" stroke-width="2" fill="none"/>
<path d="M12 50 C 8 56, 10 62, 16 62 M 88 50 C 92 56, 90 62, 84 62" stroke="url(#mta_tt_gold)" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M18 60 C 26 56, 74 56, 82 60 C 84 74, 70 86, 50 86 C 30 86, 16 74, 18 60 Z" fill="#0b1e18" stroke="url(#mta_tt_gold)" stroke-width="1.6"/>
<path d="M22 61 L 26 70 L 30 62 L 34 71 L 38 62 L 42 70 L 46 62 L 50 71 L 54 62 L 58 70 L 62 62 L 66 71 L 70 62 L 74 70 L 78 61" fill="#fff6e0" stroke="#8a7a50" stroke-width=".4"/>
<path d="M28 84 L 31 76 L 34 84 M 66 84 L 69 76 L 72 84" fill="#fff6e0"/>
<path d="M24 62 L 20 74 L 28 66 Z M 76 62 L 80 74 L 72 66 Z" fill="#fff6e0"/>
<circle cx="50" cy="16" r="2.2" fill="url(#mta_tt_gold)"/>`;

  // Bulgasari
  ART.vl_vg_caoly = `<defs>
  <linearGradient id="mta_bg_iron" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8c0cc"/><stop offset=".5" stop-color="#6a7380"/><stop offset="1" stop-color="#2a2f38"/></linearGradient>
  <linearGradient id="mta_bg_plate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8eef6"/><stop offset="1" stop-color="#5a6270"/></linearGradient>
  <radialGradient id="mta_bg_forge" cx="50" cy="100" r="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff8a2a" stop-opacity=".6"/><stop offset="1" stop-color="#3a1a0a" stop-opacity="0"/></radialGradient>
</defs>
<rect x="0" y="30" width="100" height="70" fill="url(#mta_bg_forge)"/>
<path d="M14 96 C 10 70, 20 54, 50 52 C 80 54, 90 70, 86 96 Z" fill="url(#mta_bg_iron)" stroke="#1a1e26" stroke-width=".8"/>
<g fill="url(#mta_bg_plate)" stroke="#2a2f38" stroke-width=".5">
  <path d="M22 70 L 32 64 L 36 74 L 26 80 Z"/><path d="M36 62 L 48 58 L 50 68 L 38 72 Z"/><path d="M52 58 L 64 62 L 62 72 L 50 68 Z"/><path d="M66 64 L 78 70 L 74 80 L 64 74 Z"/>
  <path d="M26 82 L 38 76 L 40 88 L 28 92 Z"/><path d="M42 74 L 58 74 L 58 86 L 42 86 Z"/><path d="M62 76 L 74 82 L 72 92 L 60 88 Z"/>
</g>
<circle cx="31" cy="72" r=".8" fill="#2a2f38"/><circle cx="50" cy="80" r=".8" fill="#2a2f38"/><circle cx="68" cy="76" r=".8" fill="#2a2f38"/>
<path d="M28 30 C 22 22, 22 14, 28 12 C 30 18, 34 22, 38 24 Z M 72 30 C 78 22, 78 14, 72 12 C 70 18, 66 22, 62 24 Z" fill="url(#mta_bg_iron)" stroke="#1a1e26" stroke-width=".6"/>
<path d="M26 40 C 24 22, 76 22, 74 40 C 76 52, 66 60, 50 60 C 34 60, 24 52, 26 40 Z" fill="url(#mta_bg_iron)" stroke="#1a1e26" stroke-width=".8"/>
<path d="M30 30 L 40 26 L 42 34 L 32 36 Z M 70 30 L 60 26 L 58 34 L 68 36 Z M 44 24 L 56 24 L 55 31 L 45 31 Z" fill="url(#mta_bg_plate)" stroke="#2a2f38" stroke-width=".4"/>
<circle cx="38" cy="42" r="3" fill="#ff6a1a"/><circle cx="62" cy="42" r="3" fill="#ff6a1a"/>
<circle cx="38" cy="42" r="1.2" fill="#ffe8a0"/><circle cx="62" cy="42" r="1.2" fill="#ffe8a0"/>
<path d="M33 37 L 43 40 M 67 37 L 57 40" stroke="#1a1e26" stroke-width="2" stroke-linecap="round"/>
<path d="M46 44 C 44 52, 44 60, 40 66 C 38 70, 42 72, 44 68 C 48 62, 52 56, 54 44 Z" fill="url(#mta_bg_iron)" stroke="#1a1e26" stroke-width=".7"/>
<path d="M45 50 h 6 M 44.5 55 h 5.5 M 43 60 h 5" stroke="#2a2f38" stroke-width=".7"/>
<path d="M30 54 L 34 60 L 36 54 M 70 54 L 66 60 L 64 54" fill="#f4f0e4"/>
<g transform="rotate(-30 70 70)">
  <rect x="58" y="68" width="30" height="3.2" rx="1" fill="#dfe6ee" stroke="#5a6270" stroke-width=".4"/>
  <path d="M88 68 L 94 69.6 L 88 71.2 Z" fill="#dfe6ee"/>
  <rect x="54" y="66.8" width="5" height="5.6" rx="1" fill="#8a5a2a"/>
  <path d="M74 68 l 2 -2 l 2 2 l 2 -2 l 2 2" stroke="#2a2f38" stroke-width=".6" fill="none"/>
</g>
<circle cx="80" cy="56" r="1" fill="#ffb84a"/><circle cx="84" cy="62" r=".7" fill="#ffd84a"/><circle cx="76" cy="52" r=".6" fill="#ff8a2a"/>`;

  // Mangus
  ART.vl_vg_mongco = `<defs>
  <linearGradient id="mta_mg_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a8aa8"/><stop offset="1" stop-color="#2a3248"/></linearGradient>
  <linearGradient id="mta_mg_fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8a878"/><stop offset="1" stop-color="#6a4a2a"/></linearGradient>
  <linearGradient id="mta_mg_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4a6a" stop-opacity="0"/><stop offset="1" stop-color="#7a8a5a" stop-opacity=".5"/></linearGradient>
<g id="mta_mg_small">
  <path d="M-7 2 C -7 -8, 7 -8, 7 2 C 7 8, 3 10, 0 10 C -3 10, -7 8, -7 2 Z" fill="url(#mta_mg_skin)" stroke="#141a28" stroke-width=".5"/>
  <path d="M-5 -4 L -7 -10 L -2 -6 Z M 5 -4 L 7 -10 L 2 -6 Z" fill="#e8dcc0"/>
  <circle cx="-2.6" cy="1" r="1.2" fill="#ffe46a"/><circle cx="2.6" cy="1" r="1.2" fill="#ffe46a"/>
  <path d="M-3 6 q 3 2 6 0" stroke="#141a28" stroke-width=".8" fill="none"/>
</g>
</defs>
<rect x="0" y="60" width="100" height="40" fill="url(#mta_mg_sky)"/>
<use href="#mta_mg_small" transform="translate(20 30) rotate(-28) scale(1.1)"/>
<use href="#mta_mg_small" transform="translate(80 30) rotate(28) scale(1.1)"/>
<use href="#mta_mg_small" transform="translate(34 14) rotate(-12) scale(1.15)"/>
<use href="#mta_mg_small" transform="translate(66 14) rotate(12) scale(1.15)"/>
<use href="#mta_mg_small" transform="translate(12 52) rotate(-50)"/>
<use href="#mta_mg_small" transform="translate(88 52) rotate(50)"/>
<path d="M16 96 C 16 78, 30 68, 50 68 C 70 68, 84 78, 84 96 Z" fill="#3a2a5a"/>
<path d="M16 96 C 16 82, 24 74, 34 72 L 38 96 Z M 84 96 C 84 82, 76 74, 66 72 L 62 96 Z" fill="url(#mta_mg_fur)"/>
<path d="M42 72 L 50 90 L 58 72" stroke="#d8b56a" stroke-width="2" fill="none"/>
<path d="M28 44 C 28 24, 72 24, 72 44 C 72 60, 62 72, 50 72 C 38 72, 28 60, 28 44 Z" fill="url(#mta_mg_skin)" stroke="#141a28" stroke-width=".8"/>
<path d="M30 36 L 22 22 L 36 30 Z M 70 36 L 78 22 L 64 30 Z" fill="#e8dcc0" stroke="#6a5a40" stroke-width=".5"/>
<path d="M34 44 L 46 47 L 36 50 Z" fill="#ffe46a"/><path d="M66 44 L 54 47 L 64 50 Z" fill="#ffe46a"/>
<circle cx="40" cy="47" r="1.3" fill="#2a0a0a"/><circle cx="60" cy="47" r="1.3" fill="#2a0a0a"/>
<path d="M33 40 L 47 44 M 67 40 L 53 44" stroke="#141a28" stroke-width="2.4" stroke-linecap="round"/>
<path d="M46 52 C 47 56, 53 56, 54 52" stroke="#141a28" stroke-width="1.2" fill="none"/>
<path d="M36 60 C 42 68, 58 68, 64 60 C 58 64, 42 64, 36 60 Z" fill="#2a0a0a"/>
<path d="M38 61 L 40 56 L 42 62.5 Z M 62 61 L 60 56 L 58 62.5 Z" fill="#fff6e0"/>
<path d="M30 54 C 26 58, 26 66, 30 70 M 70 54 C 74 58, 74 66, 70 70" stroke="#1a1e2a" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M32 30 C 40 24, 60 24, 68 30 L 66 26 C 58 18, 42 18, 34 26 Z" fill="url(#mta_mg_fur)"/>
<circle cx="50" cy="22" r="2" fill="#c8202a"/>`;

  // Hạn Bạt
  ART.vl_vg_tayvuc = `<defs>
  <radialGradient id="mta_hb_sun" cx="50" cy="34" r="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6c0"/><stop offset=".3" stop-color="#ffb43a"/><stop offset=".7" stop-color="#d8501a" stop-opacity=".5"/><stop offset="1" stop-color="#5a1a06" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_hb_ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8904a"/><stop offset="1" stop-color="#6a3a14"/></linearGradient>
  <linearGradient id="mta_hb_robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a7a4a"/><stop offset="1" stop-color="#1a2e1a"/></linearGradient>
  <linearGradient id="mta_hb_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8a888"/><stop offset="1" stop-color="#6a4a32"/></linearGradient>
</defs>
<circle cx="50" cy="34" r="40" fill="url(#mta_hb_sun)"/>
<g stroke="#ffd06a" stroke-width="1.2" opacity=".55"><path d="M50 2 v 8 M 18 14 l 6 6 M 82 14 l -6 6 M 6 40 h 8 M 94 40 h -8"/></g>
<path d="M0 80 C 20 74, 34 78, 50 76 C 66 74, 82 72, 100 78 L 100 100 L 0 100 Z" fill="url(#mta_hb_ground)"/>
<path d="M10 88 l 8 -4 l 4 6 l 8 -3 M 60 92 l 6 -6 l 8 2 l 4 -5 M 40 96 l 4 -5 l 6 1" stroke="#3a1a06" stroke-width=".9" fill="none"/>
<path d="M32 96 C 30 80, 36 66, 50 64 C 64 66, 70 80, 68 96 Z" fill="url(#mta_hb_robe)"/>
<path d="M32 96 L 28 90 L 34 88 L 30 82 M 68 96 L 72 90 L 66 88 L 70 82" stroke="url(#mta_hb_robe)" stroke-width="3" fill="none"/>
<path d="M36 70 C 28 66, 20 58, 16 48 M 64 70 C 72 66, 80 58, 84 48" stroke="url(#mta_hb_skin)" stroke-width="3.4" stroke-linecap="round" fill="none"/>
<path d="M16 48 l -3 -4 M 16 48 l -1 -5 M 16 48 l 2 -5 M 84 48 l 3 -4 M 84 48 l 1 -5 M 84 48 l -2 -5" stroke="#6a4a32" stroke-width="1.2" stroke-linecap="round"/>
<path d="M38 42 C 38 28, 62 28, 62 42 C 62 54, 56 64, 50 66 C 44 64, 38 54, 38 42 Z" fill="url(#mta_hb_skin)" stroke="#3a2010" stroke-width=".7"/>
<path d="M38 36 C 34 40, 30 56, 26 66 L 34 60 C 36 52, 38 44, 40 38 Z M 62 36 C 66 40, 70 56, 74 66 L 66 60 C 64 52, 62 44, 60 38 Z" fill="#e8e0d0"/>
<path d="M38 36 C 42 26, 58 26, 62 36 C 56 32, 44 32, 38 36 Z" fill="#e8e0d0"/>
<path d="M42 46 C 43 43, 47 43, 48 46 C 47 48, 43 48, 42 46 Z M 58 46 C 57 43, 53 43, 52 46 C 53 48, 57 48, 58 46 Z" fill="#1a0a04"/>
<circle cx="45" cy="45.8" r="1.2" fill="#ff8a1a"/><circle cx="55" cy="45.8" r="1.2" fill="#ff8a1a"/>
<path d="M50 34 C 52 36, 52 39, 50 40 C 48 39, 48 36, 50 34 Z" fill="#ff6a1a"/>
<path d="M44 52 l 2 1 M 56 52 l -2 1 M 49 50 v 3" stroke="#3a2010" stroke-width=".8"/>
<path d="M45 58 C 48 60, 52 60, 55 58" stroke="#3a2010" stroke-width="1" fill="none"/>
<path d="M41 50 C 42 54, 44 56, 45 60 M 59 50 C 58 54, 56 56, 55 60" stroke="#5a3a20" stroke-width=".6" fill="none"/>
<path d="M8 72 q 4 -3 8 0 M 82 70 q 4 -3 8 0" stroke="#ffe0a0" stroke-width=".8" fill="none" opacity=".6"/>`;

  // Cùng Kỳ
  ART.vl_vg_conlon = `<defs>
  <linearGradient id="mta_ck_wing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f0ff"/><stop offset=".6" stop-color="#9a8ac8"/><stop offset="1" stop-color="#3a2a6a"/></linearGradient>
  <linearGradient id="mta_ck_fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f2ea"/><stop offset="1" stop-color="#a8a0b8"/></linearGradient>
  <radialGradient id="mta_ck_bg" cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#6a4ab8" stop-opacity=".45"/><stop offset="1" stop-color="#140a2a" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="50" cy="50" r="48" fill="url(#mta_ck_bg)"/>
<g fill="url(#mta_ck_wing)" stroke="#3a2a6a" stroke-width=".4">
  <path d="M36 56 C 24 40, 10 30, 2 12 C 6 22, 4 28, 8 32 C 4 34, 6 40, 10 42 C 6 46, 10 50, 14 50 C 12 56, 18 58, 22 58 C 22 62, 28 64, 32 62 Z"/>
  <path d="M64 56 C 76 40, 90 30, 98 12 C 94 22, 96 28, 92 32 C 96 34, 94 40, 90 42 C 94 46, 90 50, 86 50 C 88 56, 82 58, 78 58 C 78 62, 72 64, 68 62 Z"/>
</g>
<path d="M8 32 L 30 50 M 10 42 L 30 54 M 14 50 L 32 58 M 92 32 L 70 50 M 90 42 L 70 54 M 86 50 L 68 58" stroke="#5a4a8a" stroke-width=".5"/>
<path d="M20 96 C 20 78, 32 70, 50 70 C 68 70, 80 78, 80 96 Z" fill="url(#mta_ck_fur)"/>
<path d="M30 78 l 4 8 M 38 74 l 3 10 M 70 78 l -4 8 M 62 74 l -3 10" stroke="#2a2a3a" stroke-width="2.2" stroke-linecap="round"/>
<path d="M30 30 L 26 18 L 38 24 Z M 70 30 L 74 18 L 62 24 Z" fill="url(#mta_ck_fur)" stroke="#3a3a4a" stroke-width=".5"/>
<path d="M30 28 L 28 21 L 35 25 Z M 70 28 L 72 21 L 65 25 Z" fill="#c8a0c8"/>
<path d="M26 44 C 24 26, 76 26, 74 44 C 76 58, 66 70, 50 72 C 34 70, 24 58, 26 44 Z" fill="url(#mta_ck_fur)" stroke="#3a3a4a" stroke-width=".7"/>
<path d="M44 30 l 2 6 M 50 28 v 7 M 56 30 l -2 6 M 30 40 l 6 2 M 30 46 l 6 1 M 70 40 l -6 2 M 70 46 l -6 1" stroke="#1a1a2a" stroke-width="2.2" stroke-linecap="round"/>
<path d="M35 44 C 37 40, 44 40, 46 44 C 44 47, 37 47, 35 44 Z" fill="#7ad8ff"/><path d="M65 44 C 63 40, 56 40, 54 44 C 56 47, 63 47, 65 44 Z" fill="#7ad8ff"/>
<path d="M40.5 41.5 v 5 M 59.5 41.5 v 5" stroke="#0a1030" stroke-width="1.4" stroke-linecap="round"/>
<path d="M33 39 L 47 42.5 M 67 39 L 53 42.5" stroke="#1a1a2a" stroke-width="2.6" stroke-linecap="round"/>
<path d="M45 48 q 2 -2 4 0 M 51 48 q 2 -2 4 0" stroke="#3a3a4a" stroke-width=".8" fill="none"/>
<path d="M42 54 C 44 50, 56 50, 58 54 C 58 60, 54 62, 50 62 C 46 62, 42 60, 42 54 Z" fill="#fff"/>
<path d="M46 52 L 50 56 L 54 52 Z" fill="#c86a8a"/>
<path d="M50 56 v 3 M 50 59 q -4 3 -7 1 M 50 59 q 4 3 7 1" stroke="#3a3a4a" stroke-width=".9" fill="none"/>
<path d="M42 60 C 45 66, 55 66, 58 60 C 55 63, 45 63, 42 60 Z" fill="#3a0a1a"/>
<path d="M42.5 60.5 L 44.5 69 L 46.5 61.5 Z M 57.5 60.5 L 55.5 69 L 53.5 61.5 Z" fill="#fff" stroke="#8a8a9a" stroke-width=".3"/>
<path d="M34 54 l -8 -1 M 34 57 l -8 2 M 66 54 l 8 -1 M 66 57 l 8 2" stroke="#d8d0e8" stroke-width=".8"/>`;

  // Tuyết Nhân Vương
  ART.vl_vg_tuyetvuc = `<defs>
  <linearGradient id="mta_yt_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3a5a"/><stop offset="1" stop-color="#8aa8c8"/></linearGradient>
  <linearGradient id="mta_yt_fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#a8bcd0"/></linearGradient>
  <linearGradient id="mta_yt_face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a9ab8"/><stop offset="1" stop-color="#3a5070"/></linearGradient>
  <linearGradient id="mta_yt_ice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8faff"/><stop offset="1" stop-color="#5ab0e0"/></linearGradient>
</defs>
<rect width="100" height="100" rx="12" fill="url(#mta_yt_sky)" opacity=".55"/>
<path d="M0 70 L 16 46 L 26 58 L 40 36 L 56 60 L 70 40 L 86 62 L 100 50 L 100 100 L 0 100 Z" fill="#5a6a8a" opacity=".7"/>
<path d="M16 46 L 12 52 L 20 52 Z M 40 36 L 35 44 L 45 44 Z M 70 40 L 65 48 L 75 48 Z" fill="#fff"/>
<path d="M8 96 C 4 74, 18 58, 50 56 C 82 58, 96 74, 92 96 Z" fill="url(#mta_yt_fur)"/>
<path d="M8 96 L 4 88 L 10 86 L 6 78 M 92 96 L 96 88 L 90 86 L 94 78 M 20 66 l -4 6 M 80 66 l 4 6 M 30 60 l -2 6 M 70 60 l 2 6" stroke="#c8d8e8" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M22 46 C 18 24, 82 24, 78 46 C 82 60, 70 72, 50 72 C 30 72, 18 60, 22 46 Z" fill="url(#mta_yt_fur)"/>
<path d="M22 46 L 16 44 L 22 40 L 18 34 L 25 34 M 78 46 L 84 44 L 78 40 L 82 34 L 75 34 M 40 26 l -2 -6 l 5 4 M 60 26 l 2 -6 l -5 4 M 50 24 v -6" stroke="#ffffff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M32 46 C 32 36, 68 36, 68 46 C 70 58, 62 66, 50 66 C 38 66, 30 58, 32 46 Z" fill="url(#mta_yt_face)" stroke="#24344a" stroke-width=".7"/>
<path d="M33 40 C 40 36, 46 38, 48 42 M 67 40 C 60 36, 54 38, 52 42" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="41" cy="46" r="2.6" fill="#ff5a3a"/><circle cx="59" cy="46" r="2.6" fill="#ff5a3a"/>
<circle cx="41" cy="46" r="1" fill="#fff4c0"/><circle cx="59" cy="46" r="1" fill="#fff4c0"/>
<path d="M46 52 C 46 50, 54 50, 54 52 C 54 55, 46 55, 46 52 Z" fill="#24344a"/>
<path d="M38 59 C 42 66, 58 66, 62 59 C 58 62, 42 62, 38 59 Z" fill="#1a1a2a"/>
<path d="M40 59.5 L 41.5 64 L 43 60.5 Z M 60 59.5 L 58.5 64 L 57 60.5 Z" fill="#fff"/>
<path d="M30 26 L 34 14 L 38 24 L 44 8 L 50 22 L 56 8 L 62 24 L 66 14 L 70 26 C 60 22, 40 22, 30 26 Z" fill="url(#mta_yt_ice)" stroke="#2a7ab0" stroke-width=".5"/>
<g fill="#fff"><circle cx="10" cy="20" r="1"/><circle cx="26" cy="12" r=".8"/><circle cx="86" cy="18" r="1.1"/><circle cx="92" cy="34" r=".8"/><circle cx="6" cy="38" r=".7"/><circle cx="78" cy="8" r=".7"/></g>`;

  // Vritra
  ART.vl_vg_hangha = `<defs>
  <linearGradient id="mta_vr_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a1a" stop-opacity=".6"/><stop offset="1" stop-color="#c88a3a" stop-opacity=".3"/></linearGradient>
  <linearGradient id="mta_vr_body" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a2a5a"/><stop offset=".5" stop-color="#3a5aa8"/><stop offset="1" stop-color="#0e1a3a"/></linearGradient>
  <linearGradient id="mta_vr_mtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a7a6a"/><stop offset="1" stop-color="#3a2e24"/></linearGradient>
  <radialGradient id="mta_vr_water" cx="50" cy="16" r="14" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#bff4ff"/><stop offset="1" stop-color="#2a8ac8" stop-opacity=".3"/></radialGradient>
</defs>
<rect width="100" height="100" rx="12" fill="url(#mta_vr_sky)"/>
<path d="M0 92 C 20 88, 40 94, 60 90 C 76 88, 90 92, 100 90 L 100 100 L 0 100 Z" fill="#7a5a2a"/>
<path d="M14 96 l 6 -3 l 4 3 l 6 -2 M 60 97 l 5 -3 l 6 2" stroke="#3a2410" stroke-width=".8" fill="none"/>
<path d="M14 92 L 50 18 L 86 92 Z" fill="url(#mta_vr_mtn)"/>
<path d="M50 18 L 44 30 L 50 28 L 56 32 Z" fill="#d8ccc0"/>
<circle cx="50" cy="14" r="10" fill="url(#mta_vr_water)"/>
<path d="M45 14 q 5 -4 10 0 q -5 4 -10 0" stroke="#e8fcff" stroke-width=".8" fill="none"/>
<path d="M18 88 C 40 96, 70 92, 82 82 C 92 72, 60 70, 36 72 C 14 74, 12 62, 34 58 C 56 54, 78 56, 74 46 C 70 38, 46 44, 38 40 C 30 36, 40 30, 48 30" stroke="#0a1022" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M18 88 C 40 96, 70 92, 82 82 C 92 72, 60 70, 36 72 C 14 74, 12 62, 34 58 C 56 54, 78 56, 74 46 C 70 38, 46 44, 38 40 C 30 36, 40 30, 48 30" stroke="url(#mta_vr_body)" stroke-width="7.4" fill="none" stroke-linecap="round"/>
<path d="M18 88 C 40 96, 70 92, 82 82 C 92 72, 60 70, 36 72 C 14 74, 12 62, 34 58 C 56 54, 78 56, 74 46 C 70 38, 46 44, 38 40 C 30 36, 40 30, 48 30" stroke="#c8d8ff" stroke-width="1.2" fill="none" stroke-dasharray="1.6 2.6" opacity=".55"/>
<g transform="translate(56 30) rotate(-6)">
  <path d="M-10 -6 C -2 -10, 10 -8, 16 -2 L 9 0 L 16 2 C 10 8, -2 10, -10 6 Z" fill="#2a4a98" stroke="#0a1022" stroke-width=".7"/>
  <path d="M16 -2 L 9 0 L 16 2 Z" fill="#5a0a1a"/>
  <path d="M15 -1.6 l -1.6 1.4 M 15 1.6 l -1.6 -1.4" stroke="#fff" stroke-width=".7"/>
  <path d="M2 -4.8 L 7 -3.4 L 3 -2.6 Z" fill="#ffd84a"/><path d="M2 4.8 L 7 3.4 L 3 2.6 Z" fill="#ffd84a" opacity=".6"/>
  <path d="M-6 -6 L -12 -12 L -3 -7 Z M 0 -7.5 L -3 -14 L 3 -8 Z" fill="#c8a24a"/>
</g>
<path d="M50 24 C 54 26, 60 28, 64 28" stroke="#bff4ff" stroke-width=".8" fill="none" opacity=".6"/>`;


  /* ---------- v2.2.6 · boss trùng icon ---------- */
  // Mãng Xà Tinh
  ART.b_mangxa = `<defs>
  <linearGradient id="mta_mx_body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8ac04a"/><stop offset=".5" stop-color="#4a7a24"/><stop offset="1" stop-color="#1e3a10"/></linearGradient>
  <linearGradient id="mta_mx_belly" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0e0a0"/><stop offset="1" stop-color="#b09040"/></linearGradient>
  <radialGradient id="mta_mx_cave" cx="50" cy="60" r="55" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2a3a1a"/><stop offset="1" stop-color="#0a0e06" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="50" cy="58" r="48" fill="url(#mta_mx_cave)"/>
<path d="M4 96 L 10 70 L 4 52 L 14 60 L 12 40 L 22 62 M 96 96 L 90 70 L 96 52 L 86 60 L 88 40 L 78 62" fill="#1a1e14" stroke="#3a4a2a" stroke-width=".5"/>
<ellipse cx="50" cy="90" rx="40" ry="8" fill="url(#mta_mx_body)" stroke="#0e1a08" stroke-width=".8"/>
<ellipse cx="50" cy="86" rx="30" ry="6" fill="url(#mta_mx_body)" stroke="#0e1a08" stroke-width=".8"/>
<path d="M26 86 C 18 70, 24 54, 40 50 C 56 46, 64 34, 56 24" stroke="#0e1a08" stroke-width="15" fill="none" stroke-linecap="round"/>
<path d="M26 86 C 18 70, 24 54, 40 50 C 56 46, 64 34, 56 24" stroke="url(#mta_mx_body)" stroke-width="13" fill="none" stroke-linecap="round"/>
<path d="M30 84 C 24 70, 28 58, 40 55 C 52 52, 60 42, 56 30" stroke="url(#mta_mx_belly)" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2.4 1.2"/>
<g fill="#2a4a14" opacity=".8"><circle cx="24" cy="74" r="1.6"/><circle cx="30" cy="60" r="1.8"/><circle cx="44" cy="52" r="1.6"/><circle cx="58" cy="40" r="1.6"/></g>
<path d="M40 22 C 40 10, 72 8, 76 20 C 80 30, 68 36, 56 34 C 46 33, 40 30, 40 22 Z" fill="url(#mta_mx_body)" stroke="#0e1a08" stroke-width=".9"/>
<path d="M42 26 C 52 34, 70 32, 76 22 C 78 30, 66 40, 54 38 C 46 37, 42 32, 42 26 Z" fill="#3a0606"/>
<path d="M50 30 L 52 38 L 54 31 Z M 66 30 L 65 37 L 63 31 Z" fill="#fff"/>
<path d="M76 24 C 82 24, 86 20, 90 22 M 90 22 l 4 -3 M 90 22 l 4 2" stroke="#d02a2a" stroke-width="1.2" fill="none" stroke-linecap="round"/>
<path d="M50 16 C 52 13, 58 13, 60 16 C 58 18, 52 18, 50 16 Z" fill="#ffe24a"/><path d="M55 13.6 v 4.6" stroke="#0e1a08" stroke-width="1.2"/>
<path d="M48 13 L 61 15" stroke="#0e1a08" stroke-width="1.3"/>
<path d="M66 12 L 70 4 L 72 12 Z M 58 10 L 60 3 L 63 10 Z" fill="#c8a24a"/>`;

  // Chằn Tinh
  ART.b_chantinh = `<defs>
  <linearGradient id="mta_ct_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a8a6a"/><stop offset="1" stop-color="#1e3a2a"/></linearGradient>
  <linearGradient id="mta_ct_club" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a5a2a"/><stop offset="1" stop-color="#4a2a10"/></linearGradient>
  <radialGradient id="mta_ct_bg" cx="50" cy="45" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#6a8a3a" stop-opacity=".35"/><stop offset="1" stop-color="#102010" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="50" cy="48" r="48" fill="url(#mta_ct_bg)"/>
<g transform="rotate(28 78 50)">
  <path d="M74 92 L 76 30 C 76 22, 86 22, 86 30 L 82 92 Z" fill="url(#mta_ct_club)" stroke="#2a1606" stroke-width=".6"/>
  <path d="M75 34 l -4 -2 M 75 42 l -4 -1 M 86 36 l 4 -2 M 85 46 l 4 -1 M 80 28 l 0 -5" stroke="#d8d0c0" stroke-width="2" stroke-linecap="round"/>
</g>
<path d="M14 96 C 12 76, 26 64, 50 62 C 74 64, 88 76, 86 96 Z" fill="url(#mta_ct_skin)" stroke="#0e1e14" stroke-width=".8"/>
<path d="M24 74 C 34 80, 66 80, 76 74 L 74 82 C 64 88, 36 88, 26 82 Z" fill="#7a4a1a"/>
<path d="M30 80 l 4 6 M 40 82 l 3 6 M 60 82 l -3 6 M 70 80 l -4 6" stroke="#d8d0c0" stroke-width="1.6" stroke-linecap="round"/>
<path d="M22 22 C 12 14, 10 6, 14 2 C 20 10, 26 14, 32 18 Z M 78 22 C 88 14, 90 6, 86 2 C 80 10, 74 14, 68 18 Z" fill="#e8dcc0" stroke="#5a4a30" stroke-width=".5"/>
<path d="M24 40 C 22 18, 78 18, 76 40 C 78 56, 66 66, 50 66 C 34 66, 22 56, 24 40 Z" fill="url(#mta_ct_skin)" stroke="#0e1e14" stroke-width=".9"/>
<path d="M22 26 C 30 14, 70 14, 78 26 C 70 22, 62 26, 56 20 C 50 26, 44 20, 38 24 C 32 20, 28 24, 22 26 Z" fill="#1a1a14"/>
<path d="M32 38 C 34 33, 44 33, 46 38 C 44 42, 34 42, 32 38 Z" fill="#ffe24a"/><path d="M68 38 C 66 33, 56 33, 54 38 C 56 42, 66 42, 68 38 Z" fill="#ffe24a"/>
<circle cx="39" cy="38" r="2.2" fill="#c81a0a"/><circle cx="61" cy="38" r="2.2" fill="#c81a0a"/>
<path d="M30 32 L 46 35 M 70 32 L 54 35" stroke="#0e1e14" stroke-width="2.6" stroke-linecap="round"/>
<path d="M44 46 C 44 42, 56 42, 56 46 C 56 50, 44 50, 44 46 Z" fill="#3a6a4a" stroke="#0e1e14" stroke-width=".6"/>
<ellipse cx="47.5" cy="47" rx="1.2" ry=".9" fill="#0e1e14"/><ellipse cx="52.5" cy="47" rx="1.2" ry=".9" fill="#0e1e14"/>
<path d="M32 54 C 40 62, 60 62, 68 54 C 60 58, 40 58, 32 54 Z" fill="#2a0606"/>
<path d="M34 55 L 37 48 L 39 57 Z M 66 55 L 63 48 L 61 57 Z" fill="#f4ecd8"/>
<path d="M42 57 v 2.5 M 46 58 v 2.5 M 50 58 v 2.5 M 54 58 v 2.5 M 58 57 v 2.5" stroke="#f4ecd8" stroke-width="1.6"/>
<circle cx="22" cy="44" r="2" fill="none" stroke="#d8b56a" stroke-width="1.2"/><circle cx="78" cy="44" r="2" fill="none" stroke="#d8b56a" stroke-width="1.2"/>`;

  // Đại Bàng Tinh
  ART.b_daibang = `<defs>
  <linearGradient id="mta_db_wing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a2a"/><stop offset=".6" stop-color="#4a2a10"/><stop offset="1" stop-color="#1e0e04"/></linearGradient>
  <linearGradient id="mta_db_head" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4dc"/><stop offset="1" stop-color="#c8b088"/></linearGradient>
  <linearGradient id="mta_db_beak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd84a"/><stop offset="1" stop-color="#c88a14"/></linearGradient>
  <linearGradient id="mta_db_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a5a8a" stop-opacity=".5"/><stop offset="1" stop-color="#1a1a2a" stop-opacity="0"/></linearGradient>
</defs>
<rect width="100" height="100" rx="12" fill="url(#mta_db_sky)"/>
<g fill="url(#mta_db_wing)" stroke="#120802" stroke-width=".5">
  <path d="M40 54 C 28 40, 12 30, 0 28 L 4 34 L 0 38 L 6 42 L 2 48 L 10 50 L 6 56 L 16 56 L 14 62 L 24 60 L 26 66 L 36 62 Z"/>
  <path d="M60 54 C 72 40, 88 30, 100 28 L 96 34 L 100 38 L 94 42 L 98 48 L 90 50 L 94 56 L 84 56 L 86 62 L 76 60 L 74 66 L 64 62 Z"/>
</g>
<path d="M8 40 L 34 54 M 10 50 L 34 58 M 16 58 L 34 62 M 92 40 L 66 54 M 90 50 L 66 58 M 84 58 L 66 62" stroke="#a87a4a" stroke-width=".6" opacity=".7"/>
<path d="M36 96 C 34 78, 40 62, 50 60 C 60 62, 66 78, 64 96 Z" fill="url(#mta_db_wing)" stroke="#120802" stroke-width=".6"/>
<path d="M42 70 l 3 4 l 3 -4 l 3 4 l 3 -4 l 3 4 M 41 80 l 3 4 l 3 -4 l 3 4 l 3 -4 l 3 4 l 3 -4" stroke="#a87a4a" stroke-width=".8" fill="none"/>
<path d="M36 40 C 34 26, 66 26, 64 40 C 64 52, 58 60, 50 62 C 42 60, 36 52, 36 40 Z" fill="url(#mta_db_head)" stroke="#5a4a30" stroke-width=".7"/>
<path d="M36 34 L 30 26 L 40 30 Z M 64 34 L 70 26 L 60 30 Z M 44 28 L 42 20 L 48 27 Z M 56 28 L 58 20 L 52 27 Z" fill="url(#mta_db_head)"/>
<path d="M39 40 C 41 36, 46 36, 47 40 C 46 43, 41 43, 39 40 Z" fill="#ffb81a"/><path d="M61 40 C 59 36, 54 36, 53 40 C 54 43, 59 43, 61 40 Z" fill="#ffb81a"/>
<circle cx="43.5" cy="40" r="1.4" fill="#120802"/><circle cx="56.5" cy="40" r="1.4" fill="#120802"/>
<path d="M37 36 L 47 38 M 63 36 L 53 38" stroke="#3a2a14" stroke-width="2" stroke-linecap="round"/>
<path d="M45 44 C 46 42, 54 42, 55 44 L 53 52 C 52 58, 50 62, 47 60 C 49 56, 47 50, 45 44 Z" fill="url(#mta_db_beak)" stroke="#6a4a0a" stroke-width=".6"/>
<path d="M50 52 C 50 56, 49 59, 47 60" stroke="#6a4a0a" stroke-width=".6" fill="none"/>
<g stroke="#ffd84a" stroke-width="2.2" stroke-linecap="round" fill="none">
  <path d="M40 92 l -5 6 M 40 92 l -1 7 M 40 92 l 3 6"/><path d="M60 92 l 5 6 M 60 92 l 1 7 M 60 92 l -3 6"/>
</g>`;

  // Kim Quy
  ART.b_kimquy = `<defs>
  <radialGradient id="mta_kq_shell" cx="50" cy="52" r="30" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff2b0"/><stop offset=".5" stop-color="#e0aa3a"/><stop offset="1" stop-color="#7a4a10"/></radialGradient>
  <linearGradient id="mta_kq_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8c06a"/><stop offset="1" stop-color="#8a6a2a"/></linearGradient>
  <linearGradient id="mta_kq_lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a8a7a"/><stop offset="1" stop-color="#0e3a3a"/></linearGradient>
  <radialGradient id="mta_kq_glow" cx="50" cy="20" r="22" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fffbe0" stop-opacity=".9"/><stop offset="1" stop-color="#ffd84a" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_kq_blade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#9ab0c0"/></linearGradient>
</defs>
<rect x="0" y="62" width="100" height="38" fill="url(#mta_kq_lake)"/>
<path d="M0 64 Q 10 60 20 64 T 40 64 T 60 64 T 80 64 T 100 64" stroke="#bff4ea" stroke-width="1" fill="none"/>
<circle cx="50" cy="20" r="22" fill="url(#mta_kq_glow)"/>
<g transform="rotate(-90 50 20)">
  <rect x="30" y="18.6" width="34" height="2.8" rx="1.2" fill="url(#mta_kq_blade)"/>
  <path d="M64 18.6 L 70 20 L 64 21.4 Z" fill="#fff"/>
  <rect x="26" y="16" width="3" height="8" rx="1" fill="#d8a22a"/>
  <rect x="19" y="18.4" width="7" height="3.2" rx="1" fill="#6a2a14"/><circle cx="18.4" cy="20" r="1.6" fill="#d8a22a"/>
</g>
<path d="M22 70 C 16 66, 12 70, 14 74 C 16 78, 22 76, 26 74 Z M 78 70 C 84 66, 88 70, 86 74 C 84 78, 78 76, 74 74 Z" fill="url(#mta_kq_skin)" stroke="#5a3a0a" stroke-width=".6"/>
<path d="M22 56 C 16 50, 12 52, 12 56 C 12 60, 18 60, 24 60 Z M 78 56 C 84 50, 88 52, 88 56 C 88 60, 82 60, 76 60 Z" fill="url(#mta_kq_skin)" stroke="#5a3a0a" stroke-width=".6"/>
<ellipse cx="50" cy="62" rx="30" ry="20" fill="url(#mta_kq_shell)" stroke="#5a3a0a" stroke-width="1"/>
<g fill="none" stroke="#7a4a10" stroke-width="1">
  <path d="M44 50 L 56 50 L 60 58 L 56 66 L 44 66 L 40 58 Z"/>
  <path d="M44 50 L 40 44 M 56 50 L 60 44 M 60 58 L 72 58 M 56 66 L 60 74 M 44 66 L 40 74 M 40 58 L 28 58"/>
  <path d="M30 50 C 36 46, 40 44, 40 44 M 70 50 C 64 46, 60 44, 60 44 M 30 68 L 40 74 M 70 68 L 60 74"/>
</g>
<path d="M42 44 C 40 34, 60 34, 58 44 C 58 48, 54 50, 50 50 C 46 50, 42 48, 42 44 Z" fill="url(#mta_kq_skin)" stroke="#5a3a0a" stroke-width=".7"/>
<circle cx="46" cy="42" r="1.6" fill="#120802"/><circle cx="54" cy="42" r="1.6" fill="#120802"/>
<circle cx="46.5" cy="41.5" r=".5" fill="#fff"/><circle cx="54.5" cy="41.5" r=".5" fill="#fff"/>
<path d="M47 46.5 q 3 1.5 6 0" stroke="#5a3a0a" stroke-width=".8" fill="none"/>`;

  // Bách Thú Chi Vương
  ART.b_bachthu = `<defs>
  <linearGradient id="mta_bt_fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb04a"/><stop offset="1" stop-color="#b8601a"/></linearGradient>
  <linearGradient id="mta_bt_antler" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8d8b0"/><stop offset="1" stop-color="#8a6a3a"/></linearGradient>
  <radialGradient id="mta_bt_jungle" cx="50" cy="50" r="52" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3a6a2a" stop-opacity=".5"/><stop offset="1" stop-color="#0e1a0a" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="50" cy="50" r="49" fill="url(#mta_bt_jungle)"/>
<g fill="#2e5a20"><path d="M2 80 C 8 70, 18 70, 16 82 Z M 4 60 C 12 52, 22 56, 18 64 Z M 98 80 C 92 70, 82 70, 84 82 Z M 96 60 C 88 52, 78 56, 82 64 Z"/></g>
<g stroke="url(#mta_bt_antler)" stroke-width="2.6" stroke-linecap="round" fill="none">
  <path d="M34 28 C 30 18, 24 12, 18 6 M 27 16 L 20 16 M 30 21 L 24 24"/><path d="M66 28 C 70 18, 76 12, 82 6 M 73 16 L 80 16 M 70 21 L 76 24"/>
</g>
<path d="M14 96 C 12 76, 26 62, 50 60 C 74 62, 88 76, 86 96 Z" fill="url(#mta_bt_fur)"/>
<path d="M24 76 l 6 10 M 34 70 l 4 12 M 76 76 l -6 10 M 66 70 l -4 12 M 48 66 l 1 10 M 54 66 l -1 10" stroke="#1a0e04" stroke-width="2.6" stroke-linecap="round"/>
<path d="M20 50 C 12 40, 14 26, 24 22 C 28 30, 32 30, 36 26 C 40 32, 44 30, 50 26 C 56 30, 60 32, 64 26 C 68 30, 72 30, 76 22 C 86 26, 88 40, 80 50 C 84 62, 74 74, 50 74 C 26 74, 16 62, 20 50 Z" fill="#6a3a14"/>
<path d="M28 44 C 26 30, 74 30, 72 44 C 74 58, 64 70, 50 70 C 36 70, 26 58, 28 44 Z" fill="url(#mta_bt_fur)" stroke="#3a1a06" stroke-width=".7"/>
<path d="M44 34 l 2 6 M 50 32 v 7 M 56 34 l -2 6 M 30 44 l 7 2 M 30 50 l 6 1 M 70 44 l -7 2 M 70 50 l -6 1" stroke="#1a0e04" stroke-width="2" stroke-linecap="round"/>
<path d="M36 56 C 38 52, 62 52, 64 56 C 64 66, 56 70, 50 70 C 44 70, 36 66, 36 56 Z" fill="#fff4e0"/>
<path d="M35 45 C 37 41, 44 41, 46 45 C 44 48, 37 48, 35 45 Z M 65 45 C 63 41, 56 41, 54 45 C 56 48, 63 48, 65 45 Z" fill="#9aff6a"/>
<path d="M40.5 42.5 v 5 M 59.5 42.5 v 5" stroke="#0a1a04" stroke-width="1.5" stroke-linecap="round"/>
<path d="M33 40 L 47 43.5 M 67 40 L 53 43.5" stroke="#1a0e04" stroke-width="2.4" stroke-linecap="round"/>
<path d="M45 54 L 50 58 L 55 54 Z" fill="#3a1a14"/>
<path d="M50 58 v 3 M 50 61 q -4 3 -7 1 M 50 61 q 4 3 7 1" stroke="#3a1a14" stroke-width="1" fill="none"/>
<path d="M43 63 L 44.5 68 L 46 63.5 Z M 57 63 L 55.5 68 L 54 63.5 Z" fill="#fff"/>
<path d="M44 26 C 46 22, 54 22, 56 26 L 50 30 Z" fill="#9aff6a" opacity=".85"/>
<circle cx="50" cy="25.5" r="1.4" fill="#fffbe0"/>`;

  // Cửu Đầu Thủy Xà
  ART.b_cuudau = `<defs>
  <linearGradient id="mta_cd_body" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c89a4a"/><stop offset="1" stop-color="#5a3a14"/></linearGradient>
  <linearGradient id="mta_cd_dark" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a32"/><stop offset="1" stop-color="#3a240c"/></linearGradient>
  <linearGradient id="mta_cd_river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a3a"/><stop offset="1" stop-color="#3a2a14"/></linearGradient>
</defs>
<path d="M2 70 C 6 56, 10 50, 8 40 M 6 60 L 2 70 M 6 60 L 12 70 M 92 70 C 96 56, 92 48, 94 40 M 94 60 L 90 70 M 94 60 L 98 70" stroke="#2a3a1a" stroke-width="2" fill="none"/>
<circle cx="8" cy="38" r="6" fill="#2e4a1e"/><circle cx="94" cy="38" r="6" fill="#2e4a1e"/>
<path d="M44.6 74.0 Q 22.1 58.0 14.0 30.0" stroke="#1e1206" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M44.6 74.0 Q 22.1 58.0 14.0 30.0" stroke="url(#mta_cd_dark)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(14.0 30.0) rotate(-106) scale(1.2)"><path d="M-3 -4.4 C 3 -5.8, 9 -3.4, 11 -1 L 6 0 L 11 1 C 9 3.4, 3 5.8, -3 4.4 Z" fill="#6a4a1e" stroke="#1e1206" stroke-width=".5"/><path d="M11 -1 L 6 0 L 11 1 Z" fill="#3a0606"/><circle cx="3" cy="-2.5" r="1.2" fill="#ff8a1a"/><path d="M-1 -4 l -3 -3 l 4 1.6 Z" fill="#e8d8a0"/></g>
<path d="M47.6 74.0 Q 37.6 51.0 34.0 16.0" stroke="#1e1206" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M47.6 74.0 Q 37.6 51.0 34.0 16.0" stroke="url(#mta_cd_dark)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(34.0 16.0) rotate(-96) scale(1.2)"><path d="M-3 -4.4 C 3 -5.8, 9 -3.4, 11 -1 L 6 0 L 11 1 C 9 3.4, 3 5.8, -3 4.4 Z" fill="#6a4a1e" stroke="#1e1206" stroke-width=".5"/><path d="M11 -1 L 6 0 L 11 1 Z" fill="#3a0606"/><circle cx="3" cy="-2.5" r="1.2" fill="#ff8a1a"/><path d="M-1 -4 l -3 -3 l 4 1.6 Z" fill="#e8d8a0"/></g>
<path d="M52.4 74.0 Q 62.4 51.0 66.0 16.0" stroke="#1e1206" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M52.4 74.0 Q 62.4 51.0 66.0 16.0" stroke="url(#mta_cd_dark)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(66.0 16.0) rotate(-84) scale(1.2)"><path d="M-3 -4.4 C 3 -5.8, 9 -3.4, 11 -1 L 6 0 L 11 1 C 9 3.4, 3 5.8, -3 4.4 Z" fill="#6a4a1e" stroke="#1e1206" stroke-width=".5"/><path d="M11 -1 L 6 0 L 11 1 Z" fill="#3a0606"/><circle cx="3" cy="-2.5" r="1.2" fill="#ff8a1a"/><path d="M-1 -4 l -3 -3 l 4 1.6 Z" fill="#e8d8a0"/></g>
<path d="M55.4 74.0 Q 77.9 58.0 86.0 30.0" stroke="#1e1206" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M55.4 74.0 Q 77.9 58.0 86.0 30.0" stroke="url(#mta_cd_dark)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(86.0 30.0) rotate(-74) scale(1.2)"><path d="M-3 -4.4 C 3 -5.8, 9 -3.4, 11 -1 L 6 0 L 11 1 C 9 3.4, 3 5.8, -3 4.4 Z" fill="#6a4a1e" stroke="#1e1206" stroke-width=".5"/><path d="M11 -1 L 6 0 L 11 1 Z" fill="#3a0606"/><circle cx="3" cy="-2.5" r="1.2" fill="#ff8a1a"/><path d="M-1 -4 l -3 -3 l 4 1.6 Z" fill="#e8d8a0"/></g>
<path d="M42.4 80.0 Q 19.6 72.0 12.0 52.0" stroke="#1e1206" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M42.4 80.0 Q 19.6 72.0 12.0 52.0" stroke="url(#mta_cd_body)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(12.0 52.0) rotate(-111) scale(1.45)"><path d="M-3 -4.4 C 3 -5.8, 9 -3.4, 11 -1 L 6 0 L 11 1 C 9 3.4, 3 5.8, -3 4.4 Z" fill="#a87a32" stroke="#1e1206" stroke-width=".5"/><path d="M11 -1 L 6 0 L 11 1 Z" fill="#3a0606"/><circle cx="3" cy="-2.5" r="1.2" fill="#ff8a1a"/><path d="M-1 -4 l -3 -3 l 4 1.6 Z" fill="#e8d8a0"/></g>
<path d="M45.6 80.0 Q 32.4 64.0 28.0 36.0" stroke="#1e1206" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M45.6 80.0 Q 32.4 64.0 28.0 36.0" stroke="url(#mta_cd_body)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(28.0 36.0) rotate(-99) scale(1.45)"><path d="M-3 -4.4 C 3 -5.8, 9 -3.4, 11 -1 L 6 0 L 11 1 C 9 3.4, 3 5.8, -3 4.4 Z" fill="#a87a32" stroke="#1e1206" stroke-width=".5"/><path d="M11 -1 L 6 0 L 11 1 Z" fill="#3a0606"/><circle cx="3" cy="-2.5" r="1.2" fill="#ff8a1a"/><path d="M-1 -4 l -3 -3 l 4 1.6 Z" fill="#e8d8a0"/></g>
<path d="M50.0 80.0 Q 50.0 59.0 50.0 26.0" stroke="#1e1206" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M50.0 80.0 Q 50.0 59.0 50.0 26.0" stroke="url(#mta_cd_body)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(50.0 26.0) rotate(-90) scale(1.45)"><path d="M-3 -4.4 C 3 -5.8, 9 -3.4, 11 -1 L 6 0 L 11 1 C 9 3.4, 3 5.8, -3 4.4 Z" fill="#a87a32" stroke="#1e1206" stroke-width=".5"/><path d="M11 -1 L 6 0 L 11 1 Z" fill="#3a0606"/><circle cx="3" cy="-2.5" r="1.2" fill="#ff8a1a"/><path d="M-1 -4 l -3 -3 l 4 1.6 Z" fill="#e8d8a0"/></g>
<path d="M54.4 80.0 Q 67.6 64.0 72.0 36.0" stroke="#1e1206" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M54.4 80.0 Q 67.6 64.0 72.0 36.0" stroke="url(#mta_cd_body)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(72.0 36.0) rotate(-81) scale(1.45)"><path d="M-3 -4.4 C 3 -5.8, 9 -3.4, 11 -1 L 6 0 L 11 1 C 9 3.4, 3 5.8, -3 4.4 Z" fill="#a87a32" stroke="#1e1206" stroke-width=".5"/><path d="M11 -1 L 6 0 L 11 1 Z" fill="#3a0606"/><circle cx="3" cy="-2.5" r="1.2" fill="#ff8a1a"/><path d="M-1 -4 l -3 -3 l 4 1.6 Z" fill="#e8d8a0"/></g>
<path d="M57.6 80.0 Q 80.4 72.0 88.0 52.0" stroke="#1e1206" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M57.6 80.0 Q 80.4 72.0 88.0 52.0" stroke="url(#mta_cd_body)" stroke-width="5.6" fill="none" stroke-linecap="round"/>
<g transform="translate(88.0 52.0) rotate(-69) scale(1.45)"><path d="M-3 -4.4 C 3 -5.8, 9 -3.4, 11 -1 L 6 0 L 11 1 C 9 3.4, 3 5.8, -3 4.4 Z" fill="#a87a32" stroke="#1e1206" stroke-width=".5"/><path d="M11 -1 L 6 0 L 11 1 Z" fill="#3a0606"/><circle cx="3" cy="-2.5" r="1.2" fill="#ff8a1a"/><path d="M-1 -4 l -3 -3 l 4 1.6 Z" fill="#e8d8a0"/></g>
<path d="M18 92 C 18 80, 32 72, 50 72 C 68 72, 82 80, 82 92 Z" fill="url(#mta_cd_body)" stroke="#1e1206" stroke-width=".7"/>
<rect x="0" y="86" width="100" height="14" fill="url(#mta_cd_river)"/><path d="M0 86 Q 12 82 24 86 T 48 86 T 72 86 T 100 86" stroke="#d8b878" stroke-width="1" fill="none"/>`;

  // Đại Naga Mê Kông
  ART.b_naga = `<defs>
  <linearGradient id="mta_ng_body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3ab88a"/><stop offset="1" stop-color="#0e4a3a"/></linearGradient>
  <linearGradient id="mta_ng_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#c0821e"/></linearGradient>
  <linearGradient id="mta_ng_river" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a8ab0"/><stop offset="1" stop-color="#14304a"/></linearGradient>
  <radialGradient id="mta_ng_halo" cx="50" cy="38" r="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd84a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd84a" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="50" cy="38" r="40" fill="url(#mta_ng_halo)"/>
<path d="M50 70 Q 32.0 66.0 14 52" stroke="#0a2a20" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M50 70 Q 32.0 66.0 14 52" stroke="url(#mta_ng_body)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M50 70 Q 38.0 50.0 26 36" stroke="#0a2a20" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M50 70 Q 38.0 50.0 26 36" stroke="url(#mta_ng_body)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M50 70 Q 44.0 40.0 38 26" stroke="#0a2a20" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M50 70 Q 44.0 40.0 38 26" stroke="url(#mta_ng_body)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M50 70 Q 50.0 36.0 50 22" stroke="#0a2a20" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M50 70 Q 50.0 36.0 50 22" stroke="url(#mta_ng_body)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M50 70 Q 56.0 40.0 62 26" stroke="#0a2a20" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M50 70 Q 56.0 40.0 62 26" stroke="url(#mta_ng_body)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M50 70 Q 62.0 50.0 74 36" stroke="#0a2a20" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M50 70 Q 62.0 50.0 74 36" stroke="url(#mta_ng_body)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M50 70 Q 68.0 66.0 86 52" stroke="#0a2a20" stroke-width="7.5" fill="none" stroke-linecap="round"/><path d="M50 70 Q 68.0 66.0 86 52" stroke="url(#mta_ng_body)" stroke-width="6" fill="none" stroke-linecap="round"/>
<g transform="translate(14 46) scale(1.0)">
  <path d="M0 -8 C 6 -8, 8 -2, 7 4 C 6 8, 3 10, 0 10 C -3 10, -6 8, -7 4 C -8 -2, -6 -8, 0 -8 Z" fill="url(#mta_ng_body)" stroke="#0a2a20" stroke-width=".6"/>
  <path d="M0 -8 L -2 -13 L 0 -11 L 2 -13 Z" fill="url(#mta_ng_gold)"/>
  <path d="M-3 0 L -1 1.5 L -3 2 Z M 3 0 L 1 1.5 L 3 2 Z" fill="#ffe24a"/>
  <path d="M-2 6 q 2 1.6 4 0" stroke="#0a2a20" stroke-width=".6" fill="none"/>
  <path d="M-4 -4 C -2 -6, 2 -6, 4 -4" stroke="url(#mta_ng_gold)" stroke-width=".9" fill="none"/>
</g>
<g transform="translate(26 30) scale(1.0)">
  <path d="M0 -8 C 6 -8, 8 -2, 7 4 C 6 8, 3 10, 0 10 C -3 10, -6 8, -7 4 C -8 -2, -6 -8, 0 -8 Z" fill="url(#mta_ng_body)" stroke="#0a2a20" stroke-width=".6"/>
  <path d="M0 -8 L -2 -13 L 0 -11 L 2 -13 Z" fill="url(#mta_ng_gold)"/>
  <path d="M-3 0 L -1 1.5 L -3 2 Z M 3 0 L 1 1.5 L 3 2 Z" fill="#ffe24a"/>
  <path d="M-2 6 q 2 1.6 4 0" stroke="#0a2a20" stroke-width=".6" fill="none"/>
  <path d="M-4 -4 C -2 -6, 2 -6, 4 -4" stroke="url(#mta_ng_gold)" stroke-width=".9" fill="none"/>
</g>
<g transform="translate(38 20) scale(1.0)">
  <path d="M0 -8 C 6 -8, 8 -2, 7 4 C 6 8, 3 10, 0 10 C -3 10, -6 8, -7 4 C -8 -2, -6 -8, 0 -8 Z" fill="url(#mta_ng_body)" stroke="#0a2a20" stroke-width=".6"/>
  <path d="M0 -8 L -2 -13 L 0 -11 L 2 -13 Z" fill="url(#mta_ng_gold)"/>
  <path d="M-3 0 L -1 1.5 L -3 2 Z M 3 0 L 1 1.5 L 3 2 Z" fill="#ffe24a"/>
  <path d="M-2 6 q 2 1.6 4 0" stroke="#0a2a20" stroke-width=".6" fill="none"/>
  <path d="M-4 -4 C -2 -6, 2 -6, 4 -4" stroke="url(#mta_ng_gold)" stroke-width=".9" fill="none"/>
</g>
<g transform="translate(50 16) scale(1.3)">
  <path d="M0 -8 C 6 -8, 8 -2, 7 4 C 6 8, 3 10, 0 10 C -3 10, -6 8, -7 4 C -8 -2, -6 -8, 0 -8 Z" fill="url(#mta_ng_body)" stroke="#0a2a20" stroke-width=".6"/>
  <path d="M0 -8 L -2 -13 L 0 -11 L 2 -13 Z" fill="url(#mta_ng_gold)"/>
  <path d="M-3 0 L -1 1.5 L -3 2 Z M 3 0 L 1 1.5 L 3 2 Z" fill="#ffe24a"/>
  <path d="M-2 6 q 2 1.6 4 0" stroke="#0a2a20" stroke-width=".6" fill="none"/>
  <path d="M-4 -4 C -2 -6, 2 -6, 4 -4" stroke="url(#mta_ng_gold)" stroke-width=".9" fill="none"/>
</g>
<g transform="translate(62 20) scale(1.0)">
  <path d="M0 -8 C 6 -8, 8 -2, 7 4 C 6 8, 3 10, 0 10 C -3 10, -6 8, -7 4 C -8 -2, -6 -8, 0 -8 Z" fill="url(#mta_ng_body)" stroke="#0a2a20" stroke-width=".6"/>
  <path d="M0 -8 L -2 -13 L 0 -11 L 2 -13 Z" fill="url(#mta_ng_gold)"/>
  <path d="M-3 0 L -1 1.5 L -3 2 Z M 3 0 L 1 1.5 L 3 2 Z" fill="#ffe24a"/>
  <path d="M-2 6 q 2 1.6 4 0" stroke="#0a2a20" stroke-width=".6" fill="none"/>
  <path d="M-4 -4 C -2 -6, 2 -6, 4 -4" stroke="url(#mta_ng_gold)" stroke-width=".9" fill="none"/>
</g>
<g transform="translate(74 30) scale(1.0)">
  <path d="M0 -8 C 6 -8, 8 -2, 7 4 C 6 8, 3 10, 0 10 C -3 10, -6 8, -7 4 C -8 -2, -6 -8, 0 -8 Z" fill="url(#mta_ng_body)" stroke="#0a2a20" stroke-width=".6"/>
  <path d="M0 -8 L -2 -13 L 0 -11 L 2 -13 Z" fill="url(#mta_ng_gold)"/>
  <path d="M-3 0 L -1 1.5 L -3 2 Z M 3 0 L 1 1.5 L 3 2 Z" fill="#ffe24a"/>
  <path d="M-2 6 q 2 1.6 4 0" stroke="#0a2a20" stroke-width=".6" fill="none"/>
  <path d="M-4 -4 C -2 -6, 2 -6, 4 -4" stroke="url(#mta_ng_gold)" stroke-width=".9" fill="none"/>
</g>
<g transform="translate(86 46) scale(1.0)">
  <path d="M0 -8 C 6 -8, 8 -2, 7 4 C 6 8, 3 10, 0 10 C -3 10, -6 8, -7 4 C -8 -2, -6 -8, 0 -8 Z" fill="url(#mta_ng_body)" stroke="#0a2a20" stroke-width=".6"/>
  <path d="M0 -8 L -2 -13 L 0 -11 L 2 -13 Z" fill="url(#mta_ng_gold)"/>
  <path d="M-3 0 L -1 1.5 L -3 2 Z M 3 0 L 1 1.5 L 3 2 Z" fill="#ffe24a"/>
  <path d="M-2 6 q 2 1.6 4 0" stroke="#0a2a20" stroke-width=".6" fill="none"/>
  <path d="M-4 -4 C -2 -6, 2 -6, 4 -4" stroke="url(#mta_ng_gold)" stroke-width=".9" fill="none"/>
</g>
<path d="M20 92 C 20 78, 34 68, 50 68 C 66 68, 80 78, 80 92 Z" fill="url(#mta_ng_body)" stroke="#0a2a20" stroke-width=".7"/>
<path d="M40 72 C 44 78, 56 78, 60 72 M 36 80 C 44 86, 56 86, 64 80" stroke="url(#mta_ng_gold)" stroke-width="1.6" fill="none"/>
<rect x="0" y="86" width="100" height="14" fill="url(#mta_ng_river)"/><path d="M0 86 Q 12 82 24 86 T 48 86 T 72 86 T 100 86" stroke="#bfe8ff" stroke-width="1" fill="none"/>`;

  // Kim Sí Hỏa Điểu
  ART.b_hoadieu = `<defs>
  <radialGradient id="mta_hd2_fire" cx="50" cy="55" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff2a0"/><stop offset=".35" stop-color="#ff9a2a"/><stop offset=".75" stop-color="#c8200e" stop-opacity=".6"/><stop offset="1" stop-color="#3a0604" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_hd2_wing" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#c8200e"/><stop offset=".5" stop-color="#ff8a1a"/><stop offset="1" stop-color="#ffe24a"/></linearGradient>
  <linearGradient id="mta_hd2_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset="1" stop-color="#d89a1a"/></linearGradient>
</defs>
<circle cx="50" cy="55" r="48" fill="url(#mta_hd2_fire)"/>
<g fill="url(#mta_hd2_wing)" stroke="#7a1a06" stroke-width=".5">
  <path d="M44 56 C 34 40, 18 26, 2 18 C 10 28, 8 32, 14 36 C 6 38, 8 44, 16 46 C 10 50, 14 54, 22 54 C 18 60, 26 62, 32 60 C 32 66, 40 66, 44 62 Z"/>
  <path d="M56 56 C 66 40, 82 26, 98 18 C 90 28, 92 32, 86 36 C 94 38, 92 44, 84 46 C 90 50, 86 54, 78 54 C 82 60, 74 62, 68 60 C 68 66, 60 66, 56 62 Z"/>
</g>
<path d="M44 66 C 40 78, 30 88, 22 98 L 34 94 L 32 100 L 44 90 L 46 98 L 50 86 L 54 98 L 56 90 L 68 100 L 66 94 L 78 98 C 70 88, 60 78, 56 66 Z" fill="url(#mta_hd2_wing)" stroke="#7a1a06" stroke-width=".5"/>
<path d="M42 64 C 40 50, 44 40, 50 38 C 56 40, 60 50, 58 64 C 56 70, 44 70, 42 64 Z" fill="url(#mta_hd2_gold)" stroke="#7a4a06" stroke-width=".6"/>
<path d="M44 40 C 42 30, 46 22, 50 22 C 54 22, 58 30, 56 40 Z" fill="url(#mta_hd2_gold)" stroke="#7a4a06" stroke-width=".6"/>
<path d="M50 22 C 46 14, 48 8, 52 4 C 52 10, 56 12, 54 18 C 58 14, 62 16, 60 20 Z" fill="#ff5a1a"/>
<path d="M54 28 L 64 30 L 54 32 Z" fill="#ffb81a" stroke="#7a4a06" stroke-width=".5"/>
<circle cx="52" cy="28" r="1.6" fill="#120402"/><circle cx="52.4" cy="27.6" r=".5" fill="#fff"/>
<path d="M45 48 q 5 3 10 0 M 45 54 q 5 3 10 0" stroke="#d87a1a" stroke-width=".8" fill="none"/>`;

  // Vạn Đảo Hải Long
  ART.b_haolong = `<defs>
  <linearGradient id="mta_hl_body" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1a5a9a"/><stop offset=".5" stop-color="#4ab0e8"/><stop offset="1" stop-color="#0e2a5a"/></linearGradient>
  <linearGradient id="mta_hl_sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a7ab8"/><stop offset="1" stop-color="#0a2040"/></linearGradient>
  <linearGradient id="mta_hl_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset="1" stop-color="#d89a1a"/></linearGradient>
</defs>
<rect x="0" y="66" width="100" height="34" fill="url(#mta_hl_sea)"/>
<path d="M6 70 L 12 60 L 18 70 Z M 80 72 L 88 58 L 96 72 Z" fill="#2a4a3a"/>
<path d="M14 92 C 4 80, 16 66, 30 74 C 44 82, 40 60, 54 56 C 70 52, 66 34, 56 30" stroke="#06142a" stroke-width="13" fill="none" stroke-linecap="round"/>
<path d="M14 92 C 4 80, 16 66, 30 74 C 44 82, 40 60, 54 56 C 70 52, 66 34, 56 30" stroke="url(#mta_hl_body)" stroke-width="11" fill="none" stroke-linecap="round"/>
<path d="M14 92 C 4 80, 16 66, 30 74 C 44 82, 40 60, 54 56 C 70 52, 66 34, 56 30" stroke="url(#mta_hl_gold)" stroke-width="2" fill="none" stroke-dasharray="1 4" transform="translate(-2 -4)"/>
<path d="M22 76 l -3 -5 l 5 2 M 36 78 l -1 -6 l 4 4 M 46 64 l -2 -6 l 5 3 M 62 50 l 1 -6 l 3 5" stroke="#bfe8ff" stroke-width="1.4" fill="none"/>
<path d="M44 26 C 44 16, 70 14, 74 24 C 78 32, 70 38, 58 38 C 48 38, 44 34, 44 26 Z" fill="url(#mta_hl_body)" stroke="#06142a" stroke-width=".8"/>
<path d="M72 26 C 80 26, 86 28, 88 32 C 82 34, 76 34, 70 32 Z" fill="url(#mta_hl_body)" stroke="#06142a" stroke-width=".7"/>
<path d="M74 32 L 86 33 M 76 34 L 77 36 M 80 34 L 81 36" stroke="#fff" stroke-width=".8"/>
<path d="M52 18 C 48 8, 40 6, 34 8 C 40 10, 44 14, 46 20 Z M 62 16 C 62 6, 70 2, 76 2 C 70 6, 68 10, 66 18 Z" fill="url(#mta_hl_gold)" stroke="#7a4a06" stroke-width=".5"/>
<path d="M58 23 C 60 21, 64 21, 66 23 C 64 25, 60 25, 58 23 Z" fill="#ffe24a"/><path d="M62 21.4 v 3.2" stroke="#06142a" stroke-width="1"/>
<path d="M84 30 C 92 24, 96 30, 98 24 M 84 34 C 90 40, 96 36, 98 42" stroke="#bfe8ff" stroke-width="1" fill="none"/>
<path d="M46 30 C 38 34, 34 30, 28 34 M 46 34 C 40 40, 34 38, 30 44" stroke="#bfe8ff" stroke-width="1.2" fill="none"/>
<path d="M0 70 Q 10 64 20 70 T 40 70 T 60 70 T 80 70 T 100 70" stroke="#e8faff" stroke-width="1.4" fill="none"/>
<path d="M0 80 Q 12 76 24 80 T 48 80 T 72 80 T 100 80" stroke="#8ad0f0" stroke-width="1" fill="none" opacity=".7"/>`;

  // Vô Cực Ma Long Chi Tổ
  ART.b_vocuc5 = `<defs>
  <radialGradient id="mta_mlt_void" cx="50" cy="45" r="52" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5a1a8a" stop-opacity=".6"/><stop offset="1" stop-color="#0a0414" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_mlt_scale" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2a6a"/><stop offset="1" stop-color="#120a1e"/></linearGradient>
  <linearGradient id="mta_mlt_horn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3a2a4a"/><stop offset="1" stop-color="#d8b0ff"/></linearGradient>
</defs>
<circle cx="50" cy="45" r="49" fill="url(#mta_mlt_void)"/>
<g fill="#fff"><circle cx="12" cy="14" r=".8"/><circle cx="88" cy="18" r="1"/><circle cx="80" cy="80" r=".7"/><circle cx="16" cy="76" r=".8"/></g>
<path d="M8 96 C 6 74, 24 60, 50 58 C 76 60, 94 74, 92 96 Z" fill="url(#mta_mlt_scale)"/>
<path d="M30 70 l 4 -4 l 4 4 M 44 66 l 4 -4 l 4 4 M 58 66 l 4 -4 l 4 4 M 22 82 l 4 -4 l 4 4 M 70 70 l 4 -4 l 4 4" stroke="#b07aff" stroke-width="1" fill="none" opacity=".7"/>
<path d="M30 32 C 24 18, 18 10, 10 6 C 18 16, 20 24, 26 34 Z M 70 32 C 76 18, 82 10, 90 6 C 82 16, 80 24, 74 34 Z" fill="url(#mta_mlt_horn)" stroke="#1a0a2a" stroke-width=".5"/>
<path d="M38 26 C 36 16, 36 8, 40 2 C 42 10, 44 18, 44 26 Z M 62 26 C 64 16, 64 8, 60 2 C 58 10, 56 18, 56 26 Z" fill="url(#mta_mlt_horn)" stroke="#1a0a2a" stroke-width=".5"/>
<path d="M24 44 C 22 26, 78 26, 76 44 C 78 56, 70 66, 62 72 L 38 72 C 30 66, 22 56, 24 44 Z" fill="url(#mta_mlt_scale)" stroke="#05020a" stroke-width=".9"/>
<path d="M18 42 L 26 48 L 22 54 L 28 56 M 82 42 L 74 48 L 78 54 L 72 56" stroke="#7a4aaa" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M30 42 L 46 46 L 32 50 Z M 70 42 L 54 46 L 68 50 Z" fill="#c84aff"/>
<path d="M36 44 v 4 M 64 44 v 4" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>
<path d="M28 38 L 46 43 M 72 38 L 54 43" stroke="#05020a" stroke-width="2.4" stroke-linecap="round"/>
<path d="M42 56 C 44 54, 56 54, 58 56 C 58 60, 54 62, 50 62 C 46 62, 42 60, 42 56 Z" fill="#2a1a3a"/>
<circle cx="46" cy="57" r="1" fill="#c84aff"/><circle cx="54" cy="57" r="1" fill="#c84aff"/>
<path d="M36 64 C 42 72, 58 72, 64 64 C 58 68, 42 68, 36 64 Z" fill="#c84aff" opacity=".9"/>
<path d="M38 65 L 40 72 L 42 66 Z M 62 65 L 60 72 L 58 66 Z M 46 67 L 47 71 L 48 67.5 Z M 54 67 L 53 71 L 52 67.5 Z" fill="#f4ecff"/>
<path d="M44 74 C 40 82, 46 86, 50 92 C 54 86, 60 82, 56 74" fill="#c84aff" opacity=".35"/>`;

  // Thiên Đạo Huyền Việt
  ART.b_thiendao = `<defs>
  <radialGradient id="mta_tdv_sky" cx="50" cy="50" r="52" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6d0"/><stop offset=".3" stop-color="#d8a24a" stop-opacity=".7"/><stop offset=".7" stop-color="#3a2a5a" stop-opacity=".6"/><stop offset="1" stop-color="#0a0a18" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_tdv_robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#c8b48a" stop-opacity=".4"/></linearGradient>
  <linearGradient id="mta_tdv_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset="1" stop-color="#b8821e"/></linearGradient>
</defs>
<circle cx="50" cy="50" r="49" fill="url(#mta_tdv_sky)"/>
<circle cx="50" cy="36" r="27" fill="none" stroke="url(#mta_tdv_gold)" stroke-width="1.6"/>
<circle cx="50" cy="36" r="23" fill="none" stroke="url(#mta_tdv_gold)" stroke-width=".7" stroke-dasharray="1.6 1.6"/>
<g fill="url(#mta_tdv_gold)">
  <path id="mta_tdv_ray" d="M50 7 L 51.6 14 L 48.4 14 Z"/>
  <use href="#mta_tdv_ray" transform="rotate(30 50 36)"/><use href="#mta_tdv_ray" transform="rotate(60 50 36)"/><use href="#mta_tdv_ray" transform="rotate(90 50 36)"/>
  <use href="#mta_tdv_ray" transform="rotate(120 50 36)"/><use href="#mta_tdv_ray" transform="rotate(150 50 36)"/><use href="#mta_tdv_ray" transform="rotate(180 50 36)"/>
  <use href="#mta_tdv_ray" transform="rotate(210 50 36)"/><use href="#mta_tdv_ray" transform="rotate(240 50 36)"/><use href="#mta_tdv_ray" transform="rotate(270 50 36)"/>
  <use href="#mta_tdv_ray" transform="rotate(300 50 36)"/><use href="#mta_tdv_ray" transform="rotate(330 50 36)"/>
</g>
<path d="M24 98 C 26 76, 36 60, 50 58 C 64 60, 74 76, 76 98 Z" fill="url(#mta_tdv_robe)"/>
<path d="M50 58 L 50 98 M 40 66 C 44 74, 44 86, 42 98 M 60 66 C 56 74, 56 86, 58 98" stroke="#d8b56a" stroke-width=".8" fill="none" opacity=".8"/>
<path d="M30 74 C 20 68, 12 60, 8 50 M 70 74 C 80 68, 88 60, 92 50" stroke="url(#mta_tdv_robe)" stroke-width="5" stroke-linecap="round" fill="none"/>
<circle cx="8" cy="48" r="4" fill="#fffbe0" opacity=".9"/><circle cx="92" cy="48" r="4" fill="#fffbe0" opacity=".9"/>
<path d="M40 40 C 40 28, 60 28, 60 40 C 60 50, 55 56, 50 56 C 45 56, 40 50, 40 40 Z" fill="#fffbe8" stroke="#d8b56a" stroke-width=".8"/>
<path d="M44 42 h 4 M 52 42 h 4" stroke="#d8a24a" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>
<path d="M50 32 L 52 36 L 50 40 L 48 36 Z" fill="#ffb81a"/>
<path d="M38 30 C 42 22, 58 22, 62 30 L 58 28 L 54 24 L 50 27 L 46 24 L 42 28 Z" fill="url(#mta_tdv_gold)"/>`;

  // Rangda
  ART.b_rangda = `<defs>
  <linearGradient id="mta_rg_hair" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c8c0b0"/></linearGradient>
  <linearGradient id="mta_rg_face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4e8d0"/><stop offset="1" stop-color="#b8a080"/></linearGradient>
  <linearGradient id="mta_rg_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#b0701a"/></linearGradient>
  <radialGradient id="mta_rg_bg" cx="50" cy="45" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#8a1a1a" stop-opacity=".55"/><stop offset="1" stop-color="#1a0606" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="50" cy="45" r="49" fill="url(#mta_rg_bg)"/>
<path d="M50 4 C 22 4, 6 26, 6 50 C 6 74, 14 90, 22 100 L 78 100 C 86 90, 94 74, 94 50 C 94 26, 78 4, 50 4 Z" fill="url(#mta_rg_hair)"/>
<path d="M14 40 l -8 6 M 12 56 l -9 4 M 14 72 l -8 6 M 86 40 l 8 6 M 88 56 l 9 4 M 86 72 l 8 6 M 30 10 l -4 -6 M 70 10 l 4 -6" stroke="#e8e0d0" stroke-width="2.2" stroke-linecap="round"/>
<path d="M26 22 C 32 10, 68 10, 74 22 L 70 26 L 66 18 L 62 24 L 58 14 L 54 22 L 50 12 L 46 22 L 42 14 L 38 24 L 34 18 L 30 26 Z" fill="url(#mta_rg_gold)" stroke="#6a3a0a" stroke-width=".5"/>
<circle cx="50" cy="20" r="2.2" fill="#c8202a"/>
<path d="M28 40 C 26 24, 74 24, 72 40 C 74 56, 66 70, 50 72 C 34 70, 26 56, 28 40 Z" fill="url(#mta_rg_face)" stroke="#5a3a1a" stroke-width=".8"/>
<circle cx="38" cy="40" r="6.4" fill="#fff" stroke="#5a1a0a" stroke-width="1"/><circle cx="62" cy="40" r="6.4" fill="#fff" stroke="#5a1a0a" stroke-width="1"/>
<circle cx="38" cy="40" r="3" fill="#c8202a"/><circle cx="62" cy="40" r="3" fill="#c8202a"/>
<circle cx="38" cy="40" r="1.3" fill="#120402"/><circle cx="62" cy="40" r="1.3" fill="#120402"/>
<path d="M30 32 C 34 28, 42 28, 46 32 M 70 32 C 66 28, 58 28, 54 32" stroke="#120402" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M45 48 C 45 44, 55 44, 55 48 C 56 52, 44 52, 45 48 Z" fill="#a87a5a" stroke="#5a3a1a" stroke-width=".6"/>
<path d="M34 56 C 40 62, 60 62, 66 56 C 64 64, 36 64, 34 56 Z" fill="#3a0606"/>
<path d="M36 57 L 37 50 L 40 59 Z M 64 57 L 63 50 L 60 59 Z" fill="#fff"/>
<path d="M44 60 C 44 72, 46 84, 50 96 C 54 84, 56 72, 56 60 Z" fill="#d82a3a" stroke="#7a0a14" stroke-width=".6"/>
<path d="M50 64 v 28" stroke="#9a1a24" stroke-width=".8"/>
<path d="M22 70 L 14 84 M 22 70 L 18 86 M 22 70 L 24 86 M 78 70 L 86 84 M 78 70 L 82 86 M 78 70 L 76 86" stroke="#f4ecd8" stroke-width="1.6" stroke-linecap="round"/>`;

  // 4 kiểu boss tầng Vô Cực (mỗi Đạo Cảnh đổi màu bằng hue-rotate) — không phải loài Ma Thú nên để ngoài ART
  const VC_ART = {
    '👤': `<defs>
  <radialGradient id="mta_vma_void" cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3a6aff" stop-opacity=".5"/><stop offset="1" stop-color="#05081a" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_vma_cloak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1e3a"/><stop offset="1" stop-color="#05060e" stop-opacity=".3"/></linearGradient>
</defs>
<circle cx="50" cy="50" r="49" fill="url(#mta_vma_void)"/>
<path d="M50 8 C 30 8, 22 30, 22 50 C 22 64, 14 80, 6 98 L 20 92 L 26 100 L 36 92 L 44 100 L 50 92 L 56 100 L 64 92 L 74 100 L 80 92 L 94 98 C 86 80, 78 64, 78 50 C 78 30, 70 8, 50 8 Z" fill="url(#mta_vma_cloak)" stroke="#5a7aff" stroke-width=".8"/>
<path d="M50 14 C 36 14, 32 30, 32 42 C 32 54, 40 62, 50 62 C 60 62, 68 54, 68 42 C 68 30, 64 14, 50 14 Z" fill="#020308"/>
<path d="M38 40 C 40 36, 46 36, 47 40 C 46 42, 40 42, 38 40 Z M 62 40 C 60 36, 54 36, 53 40 C 54 42, 60 42, 62 40 Z" fill="#8ab0ff"/>
<circle cx="42.5" cy="39.6" r="1" fill="#fff"/><circle cx="57.5" cy="39.6" r="1" fill="#fff"/>
<path d="M42 51 L 45 54 L 48 51 L 50 54 L 52 51 L 55 54 L 58 51" stroke="#8ab0ff" stroke-width="1" fill="none"/>
<path d="M22 60 C 12 56, 8 46, 10 38 M 78 60 C 88 56, 92 46, 90 38" stroke="#1a1e3a" stroke-width="5" stroke-linecap="round" fill="none"/>
<path d="M10 38 l -4 -5 M 10 38 l -1 -6 M 10 38 l 3 -5 M 90 38 l 4 -5 M 90 38 l 1 -6 M 90 38 l -3 -5" stroke="#8ab0ff" stroke-width="1.4" stroke-linecap="round"/>
<g fill="#8ab0ff" opacity=".7"><circle cx="16" cy="20" r="1"/><circle cx="84" cy="24" r="1.2"/><circle cx="28" cy="80" r=".8"/><circle cx="74" cy="76" r=".9"/></g>`,
    '😈': `<defs>
  <radialGradient id="mta_vtm_bg" cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff3a5a" stop-opacity=".5"/><stop offset="1" stop-color="#1a0408" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_vtm_l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4e8e0"/><stop offset="1" stop-color="#b8a098"/></linearGradient>
  <linearGradient id="mta_vtm_r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a1a2a"/><stop offset="1" stop-color="#1a0408"/></linearGradient>
</defs>
<circle cx="50" cy="50" r="49" fill="url(#mta_vtm_bg)"/>
<path d="M26 96 C 24 80, 36 70, 50 70 L 50 96 Z" fill="#e8dcd4"/><path d="M74 96 C 76 80, 64 70, 50 70 L 50 96 Z" fill="#2a0a12"/>
<path d="M50 14 C 36 14, 26 26, 26 42 C 26 58, 36 70, 50 72 Z" fill="url(#mta_vtm_l)" stroke="#5a3a3a" stroke-width=".7"/>
<path d="M50 14 C 64 14, 74 26, 74 42 C 74 58, 64 70, 50 72 Z" fill="url(#mta_vtm_r)" stroke="#05020a" stroke-width=".7"/>
<path d="M72 26 L 82 12 L 76 28 Z M 70 20 L 74 6 L 68 22 Z" fill="#2a0a12" stroke="#ff3a5a" stroke-width=".5"/>
<path d="M50 12 L 48 22 L 52 30 L 48 40 L 52 50 L 48 60 L 52 72" stroke="#ff3a5a" stroke-width="1.2" fill="none"/>
<path d="M34 40 C 36 37, 42 37, 44 40 C 42 42, 36 42, 34 40 Z" fill="#3a2a2a"/><circle cx="39" cy="40" r="1.3" fill="#fff"/>
<path d="M33 35 q 6 -3 11 0" stroke="#3a2a2a" stroke-width="1" fill="none"/>
<path d="M56 38 L 67 36 L 64 43 Z" fill="#ff2a3a"/><circle cx="61.5" cy="39.4" r="1.1" fill="#ffe24a"/>
<path d="M55 33 L 68 30" stroke="#05020a" stroke-width="2" stroke-linecap="round"/>
<path d="M38 58 q 6 2 12 0" stroke="#5a3a3a" stroke-width="1.1" fill="none"/>
<path d="M50 58 C 56 60, 62 58, 66 52 C 62 62, 54 64, 50 62 Z" fill="#ff2a3a"/>
<path d="M56 59 l 1 3 l 1 -3.4 M 61 57.5 l 1 3 l .6 -3.4" fill="#fff"/>
<path d="M40 48 l -2 6 M 62 48 l 3 6" stroke="#9a7a7a" stroke-width=".6" opacity=".6"/>`,
    '🦣': `<defs>
  <linearGradient id="mta_vct_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a8a6a"/><stop offset="1" stop-color="#3a3024"/></linearGradient>
  <linearGradient id="mta_vct_tusk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#b8a478"/></linearGradient>
  <radialGradient id="mta_vct_bg" cx="50" cy="60" r="52" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffaa4a" stop-opacity=".4"/><stop offset="1" stop-color="#1a1006" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="50" cy="55" r="49" fill="url(#mta_vct_bg)"/>
<path d="M6 96 C 2 70, 16 40, 50 36 C 84 40, 98 70, 94 96 Z" fill="url(#mta_vct_skin)" stroke="#1a140c" stroke-width=".9"/>
<path d="M14 70 C 10 60, 14 50, 22 46 M 86 70 C 90 60, 86 50, 78 46 M 30 42 l -4 -6 M 70 42 l 4 -6 M 50 36 v -6" stroke="#6a5a3a" stroke-width="2.4" fill="none" stroke-linecap="round"/>
<path d="M24 50 C 20 40, 28 34, 34 40 Z M 76 50 C 80 40, 72 34, 66 40 Z" fill="#5a4a32"/>
<path d="M30 54 C 30 40, 70 40, 70 54 C 70 66, 62 74, 50 74 C 38 74, 30 66, 30 54 Z" fill="url(#mta_vct_skin)" stroke="#1a140c" stroke-width=".8"/>
<path d="M36 54 C 38 51, 43 51, 44 54 C 43 56, 38 56, 36 54 Z M 64 54 C 62 51, 57 51, 56 54 C 57 56, 62 56, 64 54 Z" fill="#ffb84a"/>
<circle cx="40" cy="54" r="1.1" fill="#1a0a02"/><circle cx="60" cy="54" r="1.1" fill="#1a0a02"/>
<path d="M34 49 L 45 52 M 66 49 L 55 52" stroke="#1a140c" stroke-width="2.2" stroke-linecap="round"/>
<path d="M46 60 C 44 70, 46 82, 42 94 C 46 96, 50 92, 50 84 C 50 92, 54 96, 58 94 C 54 82, 56 70, 54 60 Z" fill="url(#mta_vct_skin)" stroke="#1a140c" stroke-width=".7"/>
<path d="M47 66 h 6 M 47 72 h 6 M 47 78 h 6" stroke="#2a2016" stroke-width=".7"/>
<path d="M40 64 C 30 70, 22 80, 24 92 C 28 84, 34 76, 42 70 Z M 60 64 C 70 70, 78 80, 76 92 C 72 84, 66 76, 58 70 Z" fill="url(#mta_vct_tusk)" stroke="#6a5a3a" stroke-width=".6"/>
<g stroke="#ffb84a" stroke-width=".8" opacity=".6" fill="none"><path d="M18 80 l 4 -2 l 2 4 M 80 84 l -4 -2 l -1 4 M 36 44 l 3 2"/></g>`,
    '🗡': `<defs>
  <radialGradient id="mta_vtt_bg" cx="50" cy="45" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd84a" stop-opacity=".45"/><stop offset="1" stop-color="#1a1406" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_vtt_armor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8eef8"/><stop offset=".5" stop-color="#8a96aa"/><stop offset="1" stop-color="#2a3040"/></linearGradient>
  <linearGradient id="mta_vtt_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#b0701a"/></linearGradient>
  <linearGradient id="mta_vtt_blade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#8aa0b8"/></linearGradient>
</defs>
<circle cx="50" cy="45" r="49" fill="url(#mta_vtt_bg)"/>
<g transform="rotate(-35 50 50)"><rect x="47.8" y="2" width="4.4" height="70" rx="1.4" fill="url(#mta_vtt_blade)" stroke="#3a4050" stroke-width=".4"/><rect x="42" y="70" width="16" height="3.4" rx="1" fill="url(#mta_vtt_gold)"/><rect x="48" y="73" width="4" height="12" fill="#5a2a14"/></g>
<g transform="rotate(35 50 50)"><rect x="47.8" y="2" width="4.4" height="70" rx="1.4" fill="url(#mta_vtt_blade)" stroke="#3a4050" stroke-width=".4"/><rect x="42" y="70" width="16" height="3.4" rx="1" fill="url(#mta_vtt_gold)"/><rect x="48" y="73" width="4" height="12" fill="#5a2a14"/></g>
<path d="M14 96 C 12 78, 26 66, 50 64 C 74 66, 88 78, 86 96 Z" fill="url(#mta_vtt_armor)" stroke="#1a1e2a" stroke-width=".8"/>
<path d="M14 80 C 18 70, 30 66, 34 70 L 30 84 Z M 86 80 C 82 70, 70 66, 66 70 L 70 84 Z" fill="url(#mta_vtt_gold)"/>
<path d="M40 70 L 50 82 L 60 70 M 36 84 h 28" stroke="url(#mta_vtt_gold)" stroke-width="2" fill="none"/>
<path d="M30 42 C 30 22, 70 22, 70 42 L 68 56 C 66 64, 58 68, 50 68 C 42 68, 34 64, 32 56 Z" fill="url(#mta_vtt_armor)" stroke="#1a1e2a" stroke-width=".9"/>
<path d="M50 10 C 46 16, 46 22, 50 26 C 54 22, 54 16, 50 10 Z" fill="#c8202a"/>
<path d="M30 40 L 22 28 L 34 34 Z M 70 40 L 78 28 L 66 34 Z" fill="url(#mta_vtt_gold)"/>
<path d="M34 44 h 32 v 8 c 0 4, -32 4, -32 0 Z" fill="#0a0c14"/>
<path d="M38 47 L 46 49 L 38 50 Z M 62 47 L 54 49 L 62 50 Z" fill="#ffe24a"/>
<path d="M50 30 v 14 M 44 56 v 8 M 50 56 v 10 M 56 56 v 8" stroke="#3a4050" stroke-width="1" />
<path d="M32 40 C 40 36, 60 36, 68 40" stroke="url(#mta_vtt_gold)" stroke-width="2" fill="none"/>`,
  };
  HV.MT_ART = Object.assign(HV.MT_ART || {}, ART);
  // dùng tranh làm ảnh boss
  const toImg = (inner) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${inner}</svg>`);
  Object.keys(ART).forEach((k) => {
    const bid = k.replace(/^(yt_|b_|vl_)/, ''), b = HV.Combat && HV.Combat.BOSS[bid];
    if (b && !b.img) b.img = toImg(ART[k]);
  });
  // Yêu Tổ Lạc Long Chân Thân (id 'laclongto') dùng chung tranh với loài yt_laclong
  if (HV.Combat && HV.Combat.BOSS.laclongto && !HV.Combat.BOSS.laclongto.img) HV.Combat.BOSS.laclongto.img = toImg(ART.yt_laclong);
  // boss tầng Vô Cực: vocuc1..40, mỗi 5 tầng là Đạo Cảnh Chủ (giữ emoji/tranh riêng); 8 Đạo Cảnh xoay màu 45° mỗi cảnh
  const VC_IMG = {}; Object.keys(VC_ART).forEach((e) => (VC_IMG[e] = toImg(VC_ART[e])));
  (HV.BOSSES || []).forEach((b) => {
    const m = /^vocuc(\d+)$/.exec(b.id); if (!m || b.img || !VC_IMG[b.icon]) return;
    b.img = VC_IMG[b.icon]; b.imgHue = Math.floor((+m[1] - 1) / 5) * 45;
  });
  HV.mtArtImg = toImg;
})(typeof window !== 'undefined' ? window : globalThis);
