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
  <radialGradient id="mta_oro_glow" cx="50" cy="60" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff3a2a" stop-opacity=".35"/><stop offset="1" stop-color="#3a0a0a" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="50" cy="60" r="48" fill="url(#mta_oro_glow)"/>
<path d="M47.0 86.0 C 37.5 87.9, 30.7 69.8, 14.5 73.7" stroke="#0e2414" stroke-width="7.4" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 37.5 87.9, 30.7 69.8, 14.5 73.7" stroke="url(#mta_oro_scale)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 37.5 87.9, 30.7 69.8, 14.5 73.7" stroke="#d8c06a" stroke-width="1.4" fill="none" stroke-dasharray="1.5 2" opacity=".7"/>
<g transform="translate(14.5 73.7) rotate(166) scale(1.35)">
  <path d="M-3 -4.2 C 3 -5.5, 8 -3.5, 10 -1 L 6 0 L 10 1 C 8 3.5, 3 5.5, -3 4.2 Z" fill="#2e6a3e" stroke="#0e2414" stroke-width=".5"/>
  <path d="M10 -1 L 6 0 L 10 1" fill="#3a0606"/>
  <circle cx="3" cy="-2.4" r="1.3" fill="#ff2a1a"/><circle cx="3.3" cy="-2.6" r=".4" fill="#ffe8a0"/>
  <path d="M-1 -4 L -4 -7 L 1 -4.6 Z" fill="#d8c06a"/>
</g>
<path d="M47.0 86.0 C 58.3 76.5, 75.2 86.0, 85.5 73.7" stroke="#0e2414" stroke-width="7.4" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 58.3 76.5, 75.2 86.0, 85.5 73.7" stroke="url(#mta_oro_scale)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 58.3 76.5, 75.2 86.0, 85.5 73.7" stroke="#d8c06a" stroke-width="1.4" fill="none" stroke-dasharray="1.5 2" opacity=".7"/>
<g transform="translate(85.5 73.7) rotate(-50) scale(1.35)">
  <path d="M-3 -4.2 C 3 -5.5, 8 -3.5, 10 -1 L 6 0 L 10 1 C 8 3.5, 3 5.5, -3 4.2 Z" fill="#2e6a3e" stroke="#0e2414" stroke-width=".5"/>
  <path d="M10 -1 L 6 0 L 10 1" fill="#3a0606"/>
  <circle cx="3" cy="-2.4" r="1.3" fill="#ff2a1a"/><circle cx="3.3" cy="-2.6" r=".4" fill="#ffe8a0"/>
  <path d="M-1 -4 L -4 -7 L 1 -4.6 Z" fill="#d8c06a"/>
</g>
<path d="M47.0 86.0 C 36.3 83.2, 36.0 61.7, 17.8 60.3" stroke="#0e2414" stroke-width="7.4" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 36.3 83.2, 36.0 61.7, 17.8 60.3" stroke="url(#mta_oro_scale)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 36.3 83.2, 36.0 61.7, 17.8 60.3" stroke="#d8c06a" stroke-width="1.4" fill="none" stroke-dasharray="1.5 2" opacity=".7"/>
<g transform="translate(17.8 60.3) rotate(-175) scale(1.35)">
  <path d="M-3 -4.2 C 3 -5.5, 8 -3.5, 10 -1 L 6 0 L 10 1 C 8 3.5, 3 5.5, -3 4.2 Z" fill="#2e6a3e" stroke="#0e2414" stroke-width=".5"/>
  <path d="M10 -1 L 6 0 L 10 1" fill="#3a0606"/>
  <circle cx="3" cy="-2.4" r="1.3" fill="#ff2a1a"/><circle cx="3.3" cy="-2.6" r=".4" fill="#ffe8a0"/>
  <path d="M-1 -4 L -4 -7 L 1 -4.6 Z" fill="#d8c06a"/>
</g>
<path d="M47.0 86.0 C 55.1 73.0, 76.3 76.4, 82.2 60.3" stroke="#0e2414" stroke-width="7.4" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 55.1 73.0, 76.3 76.4, 82.2 60.3" stroke="url(#mta_oro_scale)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 55.1 73.0, 76.3 76.4, 82.2 60.3" stroke="#d8c06a" stroke-width="1.4" fill="none" stroke-dasharray="1.5 2" opacity=".7"/>
<g transform="translate(82.2 60.3) rotate(-70) scale(1.35)">
  <path d="M-3 -4.2 C 3 -5.5, 8 -3.5, 10 -1 L 6 0 L 10 1 C 8 3.5, 3 5.5, -3 4.2 Z" fill="#2e6a3e" stroke="#0e2414" stroke-width=".5"/>
  <path d="M10 -1 L 6 0 L 10 1" fill="#3a0606"/>
  <circle cx="3" cy="-2.4" r="1.3" fill="#ff2a1a"/><circle cx="3.3" cy="-2.6" r=".4" fill="#ffe8a0"/>
  <path d="M-1 -4 L -4 -7 L 1 -4.6 Z" fill="#d8c06a"/>
</g>
<path d="M47.0 86.0 C 38.0 78.7, 45.2 58.4, 29.0 51.4" stroke="#0e2414" stroke-width="7.4" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 38.0 78.7, 45.2 58.4, 29.0 51.4" stroke="url(#mta_oro_scale)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 38.0 78.7, 45.2 58.4, 29.0 51.4" stroke="#d8c06a" stroke-width="1.4" fill="none" stroke-dasharray="1.5 2" opacity=".7"/>
<g transform="translate(29.0 51.4) rotate(-156) scale(1.35)">
  <path d="M-3 -4.2 C 3 -5.5, 8 -3.5, 10 -1 L 6 0 L 10 1 C 8 3.5, 3 5.5, -3 4.2 Z" fill="#2e6a3e" stroke="#0e2414" stroke-width=".5"/>
  <path d="M10 -1 L 6 0 L 10 1" fill="#3a0606"/>
  <circle cx="3" cy="-2.4" r="1.3" fill="#ff2a1a"/><circle cx="3.3" cy="-2.6" r=".4" fill="#ffe8a0"/>
  <path d="M-1 -4 L -4 -7 L 1 -4.6 Z" fill="#d8c06a"/>
</g>
<path d="M47.0 86.0 C 50.3 72.0, 71.5 68.0, 71.0 51.4" stroke="#0e2414" stroke-width="7.4" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 50.3 72.0, 71.5 68.0, 71.0 51.4" stroke="url(#mta_oro_scale)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 50.3 72.0, 71.5 68.0, 71.0 51.4" stroke="#d8c06a" stroke-width="1.4" fill="none" stroke-dasharray="1.5 2" opacity=".7"/>
<g transform="translate(71.0 51.4) rotate(-92) scale(1.35)">
  <path d="M-3 -4.2 C 3 -5.5, 8 -3.5, 10 -1 L 6 0 L 10 1 C 8 3.5, 3 5.5, -3 4.2 Z" fill="#2e6a3e" stroke="#0e2414" stroke-width=".5"/>
  <path d="M10 -1 L 6 0 L 10 1" fill="#3a0606"/>
  <circle cx="3" cy="-2.4" r="1.3" fill="#ff2a1a"/><circle cx="3.3" cy="-2.6" r=".4" fill="#ffe8a0"/>
  <path d="M-1 -4 L -4 -7 L 1 -4.6 Z" fill="#d8c06a"/>
</g>
<path d="M47.0 86.0 C 39.9 73.4, 55.6 54.3, 41.6 40.7" stroke="#0e2414" stroke-width="7.4" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 39.9 73.4, 55.6 54.3, 41.6 40.7" stroke="url(#mta_oro_scale)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 39.9 73.4, 55.6 54.3, 41.6 40.7" stroke="#d8c06a" stroke-width="1.4" fill="none" stroke-dasharray="1.5 2" opacity=".7"/>
<g transform="translate(41.6 40.7) rotate(-136) scale(1.35)">
  <path d="M-3 -4.2 C 3 -5.5, 8 -3.5, 10 -1 L 6 0 L 10 1 C 8 3.5, 3 5.5, -3 4.2 Z" fill="#2e6a3e" stroke="#0e2414" stroke-width=".5"/>
  <path d="M10 -1 L 6 0 L 10 1" fill="#3a0606"/>
  <circle cx="3" cy="-2.4" r="1.3" fill="#ff2a1a"/><circle cx="3.3" cy="-2.6" r=".4" fill="#ffe8a0"/>
  <path d="M-1 -4 L -4 -7 L 1 -4.6 Z" fill="#d8c06a"/>
</g>
<path d="M47.0 86.0 C 44.9 70.7, 66.1 58.1, 58.4 40.7" stroke="#0e2414" stroke-width="7.4" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 44.9 70.7, 66.1 58.1, 58.4 40.7" stroke="url(#mta_oro_scale)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M47.0 86.0 C 44.9 70.7, 66.1 58.1, 58.4 40.7" stroke="#d8c06a" stroke-width="1.4" fill="none" stroke-dasharray="1.5 2" opacity=".7"/>
<g transform="translate(58.4 40.7) rotate(-114) scale(1.35)">
  <path d="M-3 -4.2 C 3 -5.5, 8 -3.5, 10 -1 L 6 0 L 10 1 C 8 3.5, 3 5.5, -3 4.2 Z" fill="#2e6a3e" stroke="#0e2414" stroke-width=".5"/>
  <path d="M10 -1 L 6 0 L 10 1" fill="#3a0606"/>
  <circle cx="3" cy="-2.4" r="1.3" fill="#ff2a1a"/><circle cx="3.3" cy="-2.6" r=".4" fill="#ffe8a0"/>
  <path d="M-1 -4 L -4 -7 L 1 -4.6 Z" fill="#d8c06a"/>
</g>
<path d="M20 96 C 22 84, 36 80, 50 80 C 64 80, 78 84, 80 96 Z" fill="url(#mta_oro_scale)" stroke="#0e2414" stroke-width=".6"/>
<path d="M34 90 C 40 86, 60 86, 66 90" stroke="#d8c06a" stroke-width="1" fill="none" stroke-dasharray="2 2" opacity=".7"/>`;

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
<g stroke="#3a0a0a" stroke-width="3" stroke-linecap="round" fill="none">
  <path d="M36 70 L 28 82 L 24 92"/><path d="M44 74 L 40 86 L 38 94"/><path d="M50 75 L 50 88 L 48 95"/>
  <path d="M56 74 L 60 86 L 62 94"/><path d="M64 70 L 72 82 L 76 92"/>
</g>
<g stroke="#e2541e" stroke-width="1.6" stroke-linecap="round" fill="none">
  <path d="M36 70 L 28 82 L 24 92"/><path d="M44 74 L 40 86 L 38 94"/><path d="M50 75 L 50 88 L 48 95"/>
  <path d="M56 74 L 60 86 L 62 94"/><path d="M64 70 L 72 82 L 76 92"/>
</g>
<path d="M58 72 L 66 84 L 68 93" stroke="#3a0a0a" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M58 72 L 66 84 L 68 93" stroke="#e2541e" stroke-width="1.6" stroke-linecap="round" fill="none"/>
<path d="M22 52 C 20 32, 36 20, 50 20 C 66 20, 80 32, 78 52 C 76 68, 64 76, 50 76 C 36 76, 24 68, 22 52 Z" fill="url(#mta_hd_body)" stroke="#2a0606" stroke-width=".8"/>
<path d="M50 26 C 64 26, 72 36, 70 48 C 68 58, 56 60, 50 52 C 44 44, 34 46, 32 54 C 30 40, 38 26, 50 26 Z" fill="#2a0a3a" opacity=".55"/>
<path d="M38 60 C 44 70, 60 70, 66 58 C 60 64, 52 64, 46 56 C 42 52, 38 54, 38 60 Z" fill="#fff2c0" opacity=".35"/>
<circle cx="56" cy="40" r="2.6" fill="#fff2c0" opacity=".7"/><circle cx="42" cy="60" r="2.2" fill="#2a0a3a" opacity=".6"/>
<path d="M30 40 C 36 30, 46 28, 52 30 M 70 60 C 64 70, 54 72, 48 70" stroke="#ffe8a0" stroke-width=".8" fill="none" opacity=".6"/>`;

  HV.MT_ART = Object.assign(HV.MT_ART || {}, ART);
  // dùng tranh làm ảnh boss
  const toImg = (inner) => 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${inner}</svg>`);
  Object.keys(ART).forEach((k) => {
    const bid = k.replace(/^(yt_|b_|vl_)/, ''), b = HV.Combat && HV.Combat.BOSS[bid];
    if (b && !b.img) b.img = toImg(ART[k]);
  });
  HV.mtArtImg = toImg;
})(typeof window !== 'undefined' ? window : globalThis);
