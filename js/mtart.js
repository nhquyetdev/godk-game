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

  /* ---------- v2.2.9 ---------- */
  // Sơn Tinh
  ART.b_sontinh = `<defs>
  <linearGradient id="mta_snt_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a5a3a" stop-opacity=".6"/><stop offset="1" stop-color="#1a2414" stop-opacity="0"/></linearGradient>
  <linearGradient id="mta_snt_mtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a8a5a"/><stop offset="1" stop-color="#2a3a20"/></linearGradient>
  <linearGradient id="mta_snt_robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a8a3a"/><stop offset="1" stop-color="#22381a"/></linearGradient>
  <linearGradient id="mta_snt_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c09a"/><stop offset="1" stop-color="#b88a64"/></linearGradient>
  <linearGradient id="mta_snt_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#b0701a"/></linearGradient>
</defs>
<rect width="100" height="100" rx="12" fill="url(#mta_snt_sky)"/>
<path d="M0 78 L 14 56 L 24 66 L 36 46 L 50 62 L 64 44 L 78 64 L 88 54 L 100 70 L 100 100 L 0 100 Z" fill="url(#mta_snt_mtn)" opacity=".85"/>
<path d="M14 56 L 11 61 L 17 61 Z M 36 46 L 32 53 L 40 53 Z M 64 44 L 60 51 L 68 51 Z" fill="#e8f0e0"/>
<path d="M22 100 C 22 82, 34 72, 50 72 C 66 72, 78 82, 78 100 Z" fill="url(#mta_snt_robe)"/>
<path d="M40 74 L 50 88 L 60 74" stroke="url(#mta_snt_gold)" stroke-width="2.2" fill="none"/>
<path d="M30 80 C 34 76, 40 76, 42 80 M 70 80 C 66 76, 60 76, 58 80" stroke="url(#mta_snt_gold)" stroke-width="1.4" fill="none"/>
<path d="M78 82 C 86 74, 90 64, 90 54" stroke="url(#mta_snt_skin)" stroke-width="5" stroke-linecap="round" fill="none"/>
<path d="M84 50 L 90 40 L 96 50 Z" fill="url(#mta_snt_mtn)" stroke="#2a3a20" stroke-width=".5"/><path d="M90 40 L 88 44 L 92 44 Z" fill="#fff"/>
<path d="M36 44 C 36 30, 64 30, 64 44 C 64 58, 58 68, 50 70 C 42 68, 36 58, 36 44 Z" fill="url(#mta_snt_skin)" stroke="#6a4a2a" stroke-width=".7"/>
<path d="M36 44 C 34 36, 36 30, 42 28 L 40 40 Z M 64 44 C 66 36, 64 30, 58 28 L 60 40 Z" fill="#1a1a14"/>
<path d="M40 46 q 3 -2 6 0 M 54 46 q 3 -2 6 0" stroke="#2a1a0a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<circle cx="43" cy="47.5" r="1.1" fill="#2a1a0a"/><circle cx="57" cy="47.5" r="1.1" fill="#2a1a0a"/>
<path d="M39 42 L 47 43 M 61 42 L 53 43" stroke="#1a1a14" stroke-width="1.6" stroke-linecap="round"/>
<path d="M47 58 q 3 1.6 6 0" stroke="#6a3a2a" stroke-width="1" fill="none"/>
<path d="M44 62 C 46 66, 54 66, 56 62 L 56 68 C 54 72, 46 72, 44 68 Z" fill="#1a1a14"/>
<path d="M34 32 L 38 18 L 44 28 L 50 10 L 56 28 L 62 18 L 66 32 C 56 28, 44 28, 34 32 Z" fill="url(#mta_snt_mtn)" stroke="url(#mta_snt_gold)" stroke-width="1"/>
<path d="M50 10 L 47 17 L 53 17 Z M 38 18 L 36 23 L 40 23 Z M 62 18 L 60 23 L 64 23 Z" fill="#fff"/>
<circle cx="50" cy="26" r="2" fill="#5adf8a"/>`;

  // Thủy Tinh
  ART.b_thuytinh = `<defs>
  <linearGradient id="mta_tht_sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a6ab0" stop-opacity=".55"/><stop offset="1" stop-color="#0a1a3a" stop-opacity=".9"/></linearGradient>
  <linearGradient id="mta_tht_armor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ac8f0"/><stop offset="1" stop-color="#14406a"/></linearGradient>
  <linearGradient id="mta_tht_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8e8f0"/><stop offset="1" stop-color="#8aa8c0"/></linearGradient>
  <linearGradient id="mta_tht_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8faff"/><stop offset="1" stop-color="#5aa8d8"/></linearGradient>
</defs>
<rect width="100" height="100" rx="12" fill="url(#mta_tht_sea)"/>
<g transform="rotate(14 80 50)"><rect x="78.6" y="8" width="2.8" height="88" fill="#b8d8f0"/><path d="M72 18 C 72 8, 76 4, 80 2 C 84 4, 88 8, 88 18 L 84 12 L 84 22 L 80 8 L 76 22 L 76 12 Z" fill="url(#mta_tht_gold)" stroke="#2a6ab0" stroke-width=".5"/></g>
<path d="M22 100 C 22 82, 34 72, 50 72 C 66 72, 78 82, 78 100 Z" fill="url(#mta_tht_armor)"/>
<path d="M28 80 C 32 74, 40 74, 42 80 L 40 86 C 36 84, 30 84, 28 80 Z M 72 80 C 68 74, 60 74, 58 80 L 60 86 C 64 84, 70 84, 72 80 Z" fill="url(#mta_tht_gold)"/>
<path d="M40 76 L 50 90 L 60 76" stroke="#e8faff" stroke-width="1.8" fill="none"/>
<path d="M36 44 C 36 30, 64 30, 64 44 C 64 58, 58 68, 50 70 C 42 68, 36 58, 36 44 Z" fill="url(#mta_tht_skin)" stroke="#2a4a6a" stroke-width=".7"/>
<path d="M36 44 C 30 54, 32 66, 28 76 L 38 66 Z M 64 44 C 70 54, 68 66, 72 76 L 62 66 Z" fill="#0e2a4a"/>
<path d="M40 46 L 46 47 L 41 48.5 Z M 60 46 L 54 47 L 59 48.5 Z" fill="#2ad8ff"/>
<path d="M38 42 L 47 44 M 62 42 L 53 44" stroke="#0e2a4a" stroke-width="1.8" stroke-linecap="round"/>
<path d="M47 58 q 3 1.4 6 0" stroke="#2a4a6a" stroke-width="1" fill="none"/>
<path d="M44 62 C 44 70, 47 74, 50 76 C 53 74, 56 70, 56 62 C 54 64, 46 64, 44 62 Z" fill="#0e2a4a"/>
<path d="M32 32 Q 36 18 44 26 Q 44 14 50 8 Q 56 14 56 26 Q 64 18 68 32 C 58 28, 42 28, 32 32 Z" fill="url(#mta_tht_gold)" stroke="#2a6ab0" stroke-width=".7"/>
<circle cx="50" cy="26" r="2.2" fill="#2ad8ff"/>
<path d="M0 88 Q 10 80 20 88 T 40 88 T 60 88 T 80 88 T 100 88 L 100 100 L 0 100 Z" fill="#14406a" opacity=".85"/>
<path d="M0 88 Q 10 80 20 88 T 40 88 T 60 88 T 80 88 T 100 88" stroke="#bfefff" stroke-width="1.2" fill="none"/>`;

  // Thánh Gióng Thiết Mã
  ART.b_thanhgiong = `<defs>
  <radialGradient id="mta_tg_fire" cx="62" cy="66" r="36" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff2a0"/><stop offset=".45" stop-color="#ff8a1a"/><stop offset="1" stop-color="#a81a06" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_tg_iron" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9aa4b4"/><stop offset=".5" stop-color="#4a5262"/><stop offset="1" stop-color="#1a1e26"/></linearGradient>
  <linearGradient id="mta_tg_bamboo" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e8c060"/><stop offset="1" stop-color="#a8701a"/></linearGradient>
  <linearGradient id="mta_tg_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a2a" stop-opacity=".5"/><stop offset="1" stop-color="#1a0a06" stop-opacity="0"/></linearGradient>
</defs>
<rect width="100" height="100" rx="12" fill="url(#mta_tg_sky)"/>
<g stroke="url(#mta_tg_bamboo)" stroke-width="3" stroke-linecap="round"><path d="M8 100 L 12 40"/><path d="M14 100 L 20 50"/></g>
<path d="M10 52 l 6 -2 M 11 62 l -5 -2 M 17 66 l 6 -3" stroke="#6a8a2a" stroke-width="2" stroke-linecap="round"/>
<path d="M60 64 C 74 60, 86 66, 98 78 C 88 76, 92 86, 84 84 C 80 92, 72 86, 66 90 C 66 80, 62 72, 60 64 Z" fill="url(#mta_tg_fire)"/>
<path d="M22 100 C 22 84, 30 74, 40 70 L 54 70 C 62 74, 66 84, 66 100 Z" fill="url(#mta_tg_iron)" stroke="#0e1014" stroke-width=".7"/>
<path d="M34 72 C 30 56, 34 40, 44 30 C 50 24, 58 26, 62 32 C 66 40, 66 52, 64 60 C 62 66, 56 70, 50 70 C 44 70, 38 74, 34 72 Z" fill="url(#mta_tg_iron)" stroke="#0e1014" stroke-width=".8"/>
<path d="M44 30 L 40 18 L 48 26 Z M 54 26 L 54 14 L 58 26 Z" fill="url(#mta_tg_iron)" stroke="#0e1014" stroke-width=".6"/>
<path d="M44 30 C 38 34, 32 40, 30 48 C 34 44, 38 42, 42 42 C 36 48, 34 54, 34 60 C 38 54, 42 50, 46 48 Z" fill="#ff5a1a"/>
<circle cx="56" cy="40" r="2.6" fill="#ffd84a"/><circle cx="56" cy="40" r="1" fill="#fff"/>
<path d="M58 62 C 60 60, 64 60, 64 64 C 62 66, 58 66, 58 62 Z" fill="#1a0a06"/>
<path d="M40 50 l 6 2 M 40 56 l 6 1 M 38 62 l 6 1" stroke="#9aa4b4" stroke-width="1" opacity=".7"/>
<g transform="translate(46 8) rotate(-24)">
  <rect x="-1.6" y="-6" width="3.2" height="40" rx="1.2" fill="#2a2e38" stroke="#9aa4b4" stroke-width=".4"/>
  <path d="M-1.6 0 h 3.2 M -1.6 8 h 3.2 M -1.6 16 h 3.2" stroke="#9aa4b4" stroke-width=".6"/>
</g>`;

  // Hỏa Sơn Cự Linh
  ART.b_hoason = `<defs>
  <radialGradient id="mta_hs_lava" cx="50" cy="60" r="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff2a0"/><stop offset=".4" stop-color="#ff7a1a"/><stop offset="1" stop-color="#8a1a06"/></radialGradient>
  <linearGradient id="mta_hs_rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3a34"/><stop offset="1" stop-color="#140c0a"/></linearGradient>
  <radialGradient id="mta_hs_bg" cx="50" cy="90" r="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff5a1a" stop-opacity=".55"/><stop offset="1" stop-color="#1a0604" stop-opacity="0"/></radialGradient>
</defs>
<rect width="100" height="100" rx="12" fill="url(#mta_hs_bg)"/>
<path d="M10 100 C 6 80, 14 64, 26 58 C 22 46, 30 34, 42 30 C 46 20, 54 20, 58 30 C 70 34, 78 46, 74 58 C 86 64, 94 80, 90 100 Z" fill="url(#mta_hs_rock)" stroke="#000" stroke-width=".8"/>
<path d="M50 20 C 46 12, 52 6, 50 0 C 56 6, 58 12, 54 20 Z" fill="#ff8a1a"/><path d="M44 22 C 40 16, 44 12, 42 6 C 48 12, 48 16, 46 22 Z M 58 22 C 62 16, 58 12, 60 6 C 54 12, 54 16, 56 22 Z" fill="#ffb84a"/>
<path d="M26 58 L 34 66 L 30 76 L 40 84 M 74 58 L 66 66 L 70 76 L 60 84 M 42 30 L 46 40 L 44 48 M 58 30 L 54 40 L 56 48 M 20 82 L 28 90 M 80 82 L 72 90" stroke="url(#mta_hs_lava)" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<path d="M34 48 L 46 52 L 36 56 Z M 66 48 L 54 52 L 64 56 Z" fill="url(#mta_hs_lava)"/>
<path d="M36 64 C 42 72, 58 72, 64 64 C 60 76, 40 76, 36 64 Z" fill="url(#mta_hs_lava)"/>
<path d="M40 66 l 2 4 l 2 -3 l 2 4 l 2 -3 l 2 4 l 2 -3 l 2 4 l 2 -3 l 2 4 l 2 -4" stroke="#140c0a" stroke-width="1" fill="none"/>
<g fill="#ffb84a"><circle cx="18" cy="40" r="1.4"/><circle cx="82" cy="34" r="1.2"/><circle cx="12" cy="60" r="1"/><circle cx="88" cy="56" r="1.1"/></g>`;

  // Đông Hải Long Quân
  ART.b_longquan = `<defs>
  <linearGradient id="mta_lq_sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a4a7a" stop-opacity=".6"/><stop offset="1" stop-color="#06142a" stop-opacity=".9"/></linearGradient>
  <linearGradient id="mta_lq_scale" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3aa0d0"/><stop offset="1" stop-color="#0e3a6a"/></linearGradient>
  <linearGradient id="mta_lq_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset="1" stop-color="#c0821e"/></linearGradient>
  <radialGradient id="mta_lq_pearl" cx="50" cy="84" r="8" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#bfefff"/><stop offset="1" stop-color="#5ac8ff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="100" height="100" rx="12" fill="url(#mta_lq_sea)"/>
<path d="M18 100 C 18 80, 32 70, 50 70 C 68 70, 82 80, 82 100 Z" fill="#a8201a"/>
<path d="M30 74 C 36 80, 64 80, 70 74 L 68 82 C 62 88, 38 88, 32 82 Z" fill="url(#mta_lq_gold)"/>
<circle cx="50" cy="86" r="8" fill="url(#mta_lq_pearl)"/>
<path d="M28 36 C 18 32, 12 22, 14 12 C 20 20, 26 24, 34 26 Z M 72 36 C 82 32, 88 22, 86 12 C 80 20, 74 24, 66 26 Z" fill="url(#mta_lq_gold)" stroke="#7a4a06" stroke-width=".5"/>
<path d="M30 42 C 28 26, 72 26, 70 42 C 72 56, 66 64, 60 70 L 40 70 C 34 64, 28 56, 30 42 Z" fill="url(#mta_lq_scale)" stroke="#06142a" stroke-width=".8"/>
<path d="M38 56 C 38 50, 62 50, 62 56 C 62 64, 56 68, 50 68 C 44 68, 38 64, 38 56 Z" fill="#5ab8e0"/>
<circle cx="45" cy="56" r="1.4" fill="#06142a"/><circle cx="55" cy="56" r="1.4" fill="#06142a"/>
<path d="M44 62 q 6 3 12 0" stroke="#06142a" stroke-width="1" fill="none"/>
<path d="M38 60 C 28 62, 20 58, 14 50 M 62 60 C 72 62, 80 58, 86 50" stroke="#fff2b0" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<path d="M34 44 L 45 46 L 36 49 Z M 66 44 L 55 46 L 64 49 Z" fill="#ffd84a"/><circle cx="39" cy="46.4" r="1" fill="#06142a"/><circle cx="61" cy="46.4" r="1" fill="#06142a"/>
<path d="M33 40 L 46 43 M 67 40 L 54 43" stroke="#06142a" stroke-width="1.8" stroke-linecap="round"/>
<path d="M36 30 L 40 18 L 46 26 L 50 14 L 54 26 L 60 18 L 64 30 C 56 27, 44 27, 36 30 Z" fill="url(#mta_lq_gold)" stroke="#7a4a06" stroke-width=".5"/>
<circle cx="50" cy="24" r="2" fill="#2ad8ff"/>
<path d="M0 94 Q 12 88 24 94 T 48 94 T 72 94 T 100 94" stroke="#bfefff" stroke-width="1" fill="none"/>`;

  // Cửu Vĩ Hồ
  ART.b_cuuvi = `<defs>
  <linearGradient id="mta_cv_mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a8a" stop-opacity=".55"/><stop offset="1" stop-color="#1a1430" stop-opacity=".2"/></linearGradient>
  <linearGradient id="mta_cv_tail" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#e8d0ff"/><stop offset=".7" stop-color="#a87ae8"/><stop offset="1" stop-color="#ff7ac8"/></linearGradient>
  <linearGradient id="mta_cv_fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4e8ff"/><stop offset="1" stop-color="#b8a0d8"/></linearGradient>
  <linearGradient id="mta_cv_lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a6aa8"/><stop offset="1" stop-color="#1a1e3a"/></linearGradient>
</defs>
<rect width="100" height="100" rx="12" fill="url(#mta_cv_mist)"/>
<rect x="0" y="76" width="100" height="24" fill="url(#mta_cv_lake)"/>
<path d="M0 78 Q 25 74 50 78 T 100 78" stroke="#d8c8ff" stroke-width=".8" fill="none"/>
<g fill="url(#mta_cv_tail)" stroke="#6a4aa8" stroke-width=".4">
  <path d="M50 70 C 30 70, 14 60, 6 44 C 16 50, 26 52, 38 54 Z"/><path d="M50 70 C 30 64, 18 50, 14 32 C 22 42, 30 48, 40 52 Z"/><path d="M50 70 C 34 58, 28 42, 28 22 C 34 34, 40 42, 46 50 Z"/>
  <path d="M50 70 C 44 54, 44 36, 48 16 C 50 30, 50 40, 50 50 Z"/><path d="M50 70 C 56 54, 56 36, 52 16 C 50 30, 50 40, 50 50 Z"/>
  <path d="M50 70 C 66 58, 72 42, 72 22 C 66 34, 60 42, 54 50 Z"/><path d="M50 70 C 70 64, 82 50, 86 32 C 78 42, 70 48, 60 52 Z"/><path d="M50 70 C 70 70, 86 60, 94 44 C 84 50, 74 52, 62 54 Z"/>
  <path d="M50 72 C 68 76, 84 72, 96 62 C 86 64, 74 64, 62 62 Z"/>
</g>
<path d="M36 62 L 32 44 L 42 54 Z M 64 62 L 68 44 L 58 54 Z" fill="url(#mta_cv_fur)"/>
<path d="M36 60 C 36 50, 64 50, 64 60 C 64 70, 56 76, 50 80 C 44 76, 36 70, 36 60 Z" fill="url(#mta_cv_fur)" stroke="#6a4aa8" stroke-width=".5"/>
<path d="M40 62 q 4 -3 8 -1 q -4 3 -8 1 Z M 60 62 q -4 -3 -8 -1 q 4 3 8 1 Z" fill="#c84aff"/>
<path d="M44 61 v 1.6 M 56 61 v 1.6" stroke="#1a0a2a" stroke-width="1.2" stroke-linecap="round"/>
<path d="M48 72 L 50 74 L 52 72 Z" fill="#3a2a4a"/>
<path d="M47 55 l 3 -3 l 3 3" stroke="#ff7ac8" stroke-width="1" fill="none"/>
<path d="M50 74 q -3 2 -6 1 M 50 74 q 3 2 6 1" stroke="#3a2a4a" stroke-width=".6" fill="none"/>`;

  // Thotsakan
  ART.b_thotsakan = `<defs>
  <linearGradient id="mta_ts_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4ab86a"/><stop offset="1" stop-color="#1a5a2a"/></linearGradient>
  <linearGradient id="mta_ts_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#b0701a"/></linearGradient>
  <radialGradient id="mta_ts_bg" cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#d8a24a" stop-opacity=".35"/><stop offset="1" stop-color="#1a1006" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="50" cy="50" r="49" fill="url(#mta_ts_bg)"/>
<g opacity=".7"><g transform="translate(22 48) scale(.6)"><path d="M-12 0 C -12 -12, 12 -12, 12 0 C 12 10, 6 16, 0 16 C -6 16, -12 10, -12 0 Z" fill="url(#mta_ts_skin)"/><circle cx="-5" cy="0" r="2" fill="#ffe24a"/><circle cx="5" cy="0" r="2" fill="#ffe24a"/></g>
<g transform="translate(78 48) scale(.6)"><path d="M-12 0 C -12 -12, 12 -12, 12 0 C 12 10, 6 16, 0 16 C -6 16, -12 10, -12 0 Z" fill="url(#mta_ts_skin)"/><circle cx="-5" cy="0" r="2" fill="#ffe24a"/><circle cx="5" cy="0" r="2" fill="#ffe24a"/></g>
<g transform="translate(30 34) scale(.5)"><path d="M-12 0 C -12 -12, 12 -12, 12 0 C 12 10, 6 16, 0 16 C -6 16, -12 10, -12 0 Z" fill="url(#mta_ts_skin)"/><circle cx="-5" cy="0" r="2" fill="#ffe24a"/><circle cx="5" cy="0" r="2" fill="#ffe24a"/></g>
<g transform="translate(70 34) scale(.5)"><path d="M-12 0 C -12 -12, 12 -12, 12 0 C 12 10, 6 16, 0 16 C -6 16, -12 10, -12 0 Z" fill="url(#mta_ts_skin)"/><circle cx="-5" cy="0" r="2" fill="#ffe24a"/><circle cx="5" cy="0" r="2" fill="#ffe24a"/></g></g>
<path d="M18 100 C 18 82, 32 72, 50 72 C 68 72, 82 82, 82 100 Z" fill="#c8202a"/>
<path d="M28 76 C 36 84, 64 84, 72 76 L 70 86 C 62 92, 38 92, 30 86 Z" fill="url(#mta_ts_gold)"/>
<path d="M44 34 L 50 2 L 56 34 Z" fill="url(#mta_ts_gold)" stroke="#6a3a0a" stroke-width=".5"/>
<path d="M46 26 h 8 M 47 18 h 6 M 48 10 h 4" stroke="#6a3a0a" stroke-width=".6"/>
<path d="M32 50 C 30 34, 70 34, 70 50 C 70 64, 62 72, 50 74 C 38 72, 30 64, 32 50 Z" fill="url(#mta_ts_skin)" stroke="#0a2a10" stroke-width=".8"/>
<path d="M32 40 C 40 32, 60 32, 68 40 L 66 44 C 58 40, 42 40, 34 44 Z" fill="url(#mta_ts_gold)"/>
<path d="M36 50 C 38 46, 46 46, 47 50 C 46 53, 38 53, 36 50 Z M 64 50 C 62 46, 54 46, 53 50 C 54 53, 62 53, 64 50 Z" fill="#fff6c0"/>
<circle cx="41.5" cy="50" r="2" fill="#c8202a"/><circle cx="58.5" cy="50" r="2" fill="#c8202a"/>
<path d="M34 46 L 46 47 M 66 46 L 54 47" stroke="#0a2a10" stroke-width="2" stroke-linecap="round"/>
<path d="M38 62 C 44 70, 56 70, 62 62 C 58 66, 42 66, 38 62 Z" fill="#3a0606"/>
<path d="M40 63 L 38 54 L 43 64 Z M 60 63 L 62 54 L 57 64 Z" fill="#fff"/>
<circle cx="31" cy="54" r="2.4" fill="url(#mta_ts_gold)"/><circle cx="69" cy="54" r="2.4" fill="url(#mta_ts_gold)"/>`;

  // Pontianak
  ART.b_pontianak = `<defs>
  <radialGradient id="mta_pt_moon" cx="72" cy="20" r="14" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6e0"/><stop offset="1" stop-color="#d8e0c8" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_pt_dress" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#a8b8b0" stop-opacity=".25"/></linearGradient>
  <linearGradient id="mta_pt_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0f0ea"/><stop offset="1" stop-color="#b8c0b8"/></linearGradient>
  <linearGradient id="mta_pt_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a2a"/><stop offset="1" stop-color="#0a1010" stop-opacity=".2"/></linearGradient>
</defs>
<rect width="100" height="100" rx="12" fill="url(#mta_pt_bg)"/>
<circle cx="72" cy="20" r="14" fill="url(#mta_pt_moon)"/>
<path d="M2 100 L 6 60 Q 4 50 10 48 L 12 100 Z M 92 100 L 94 56 Q 98 50 98 60 L 98 100 Z" fill="#0a1410"/>
<path d="M4 50 C 0 40, 6 32, 12 34 C 14 26, 22 28, 20 36 C 26 36, 24 44, 18 46 Z" fill="#14281e"/>
<path d="M26 100 C 26 80, 36 70, 50 70 C 64 70, 74 80, 74 100 L 68 96 L 62 100 L 56 96 L 50 100 L 44 96 L 38 100 L 32 96 Z" fill="url(#mta_pt_dress)"/>
<path d="M30 30 C 22 50, 22 80, 16 100 L 30 96 C 32 76, 36 56, 40 40 Z M 70 30 C 78 50, 78 80, 84 100 L 70 96 C 68 76, 64 56, 60 40 Z" fill="#050808"/>
<path d="M38 44 C 38 30, 62 30, 62 44 C 62 56, 56 64, 50 66 C 44 64, 38 56, 38 44 Z" fill="url(#mta_pt_skin)" stroke="#5a6a60" stroke-width=".6"/>
<path d="M36 44 C 34 28, 44 20, 50 20 C 56 20, 66 28, 64 44 C 60 34, 56 30, 50 30 C 44 30, 40 34, 36 44 Z" fill="#050808"/>
<path d="M42 46 C 43 43, 47 43, 48 46 C 47 48, 43 48, 42 46 Z M 58 46 C 57 43, 53 43, 52 46 C 53 48, 57 48, 58 46 Z" fill="#1a0404"/>
<circle cx="45" cy="45.8" r="1.1" fill="#ff2a2a"/><circle cx="55" cy="45.8" r="1.1" fill="#ff2a2a"/>
<path d="M46 57 q 4 2 8 0" stroke="#8a1a1a" stroke-width="1.2" fill="none"/>
<path d="M47 57.6 l 1 2.4 l .8 -2.2 M 51.2 57.6 l 1 2.4 l .8 -2.2" fill="#fff"/>
<path d="M34 74 L 26 66 M 34 74 L 28 64 M 34 74 L 31 63 M 66 74 L 74 66 M 66 74 L 72 64 M 66 74 L 69 63" stroke="#e8ece4" stroke-width="1.4" stroke-linecap="round"/>
<path d="M50 26 l -1 4 l 2 0 Z" fill="#c8a24a" opacity=".8"/>`;


  /* ---------- v2.3 · Thái Cổ Thần Vực ---------- */
  ART.b_tc_b0 = `<defs><linearGradient id="mta_t0_st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8b0a0"/><stop offset="1" stop-color="#4a4438"/></linearGradient>
<radialGradient id="mta_t0_bg" cx="50" cy="40" r="55" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".45"/><stop offset="1" stop-color="#14101e" stop-opacity="0"/></radialGradient></defs>
<rect width="100" height="100" rx="12" fill="url(#mta_t0_bg)"/>
<path d="M8 100 L 8 30 L 16 22 L 16 100 Z M 92 100 L 92 30 L 84 22 L 84 100 Z" fill="url(#mta_t0_st)" stroke="#2a261e" stroke-width=".6"/>
<path d="M4 24 L 96 24 L 92 16 L 8 16 Z" fill="url(#mta_t0_st)" stroke="#2a261e" stroke-width=".6"/>
<path d="M12 40 h 2 M 12 50 h 2 M 12 60 h 2 M 86 40 h 2 M 86 50 h 2 M 86 60 h 2" stroke="#ffe9a0" stroke-width="1" opacity=".7"/>
<path d="M24 100 C 22 78, 30 62, 50 60 C 70 62, 78 78, 76 100 Z" fill="url(#mta_t0_st)" stroke="#2a261e" stroke-width=".8"/>
<path d="M30 70 l 8 6 M 70 70 l -8 6 M 44 80 l 12 0 M 40 90 l 20 0" stroke="#2a261e" stroke-width="1"/>
<path d="M32 44 C 30 26, 70 26, 68 44 C 68 56, 60 62, 50 62 C 40 62, 32 56, 32 44 Z" fill="url(#mta_t0_st)" stroke="#2a261e" stroke-width=".8"/>
<path d="M36 44 h 10 M 54 44 h 10" stroke="#ffe24a" stroke-width="2.4" stroke-linecap="round"/>
<path d="M42 54 h 16" stroke="#2a261e" stroke-width="1.6"/>
<path d="M38 34 L 44 30 M 62 34 L 56 30 M 48 28 l 2 6 l 2 -6" stroke="#2a261e" stroke-width="1"/>
<path d="M30 34 C 34 22, 66 22, 70 34 L 66 30 L 60 32 L 50 26 L 40 32 L 34 30 Z" fill="#8a826e"/>
<path d="M20 90 L 20 66 M 80 90 L 80 66" stroke="#ffe24a" stroke-width="1.4" stroke-dasharray="2 2"/>`;
  ART.b_tc_b1 = `<defs><linearGradient id="mta_t1_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1a4a"/><stop offset="1" stop-color="#3a2a6a"/></linearGradient>
<linearGradient id="mta_t1_cloak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a3a"/><stop offset="1" stop-color="#0a0a14"/></linearGradient></defs>
<rect width="100" height="100" rx="12" fill="url(#mta_t1_sky)"/>
<g fill="#fff"><circle cx="12" cy="14" r=".9"/><circle cx="30" cy="8" r=".7"/><circle cx="70" cy="12" r="1"/><circle cx="88" cy="22" r=".8"/><circle cx="20" cy="40" r=".6"/><circle cx="84" cy="44" r=".7"/></g>
<path d="M0 78 C 20 70, 40 84, 60 76 C 76 70, 90 78, 100 74 L 100 100 L 0 100 Z" fill="#5a4ab8" opacity=".6"/>
<g fill="#fff" opacity=".8"><circle cx="10" cy="86" r=".9"/><circle cx="28" cy="92" r=".7"/><circle cx="52" cy="88" r="1"/><circle cx="74" cy="94" r=".8"/><circle cx="90" cy="86" r=".7"/></g>
<path d="M14 80 C 30 90, 70 90, 86 80 L 80 86 C 66 94, 34 94, 20 86 Z" fill="#6a4a2a" stroke="#2a1a0a" stroke-width=".6"/>
<path d="M70 20 L 58 84" stroke="#8a6a3a" stroke-width="2.2" stroke-linecap="round"/><path d="M56 84 L 54 92 L 60 90 Z" fill="#8a6a3a"/>
<circle cx="72" cy="18" r="4" fill="#ffe9a0" opacity=".9"/><path d="M72 22 v 6" stroke="#8a6a3a" stroke-width="1"/>
<path d="M30 82 C 28 64, 32 46, 44 40 C 56 46, 60 64, 58 82 Z" fill="url(#mta_t1_cloak)" stroke="#5a5a7a" stroke-width=".6"/>
<path d="M34 46 C 34 30, 54 28, 56 44 C 52 40, 38 40, 34 46 Z" fill="url(#mta_t1_cloak)"/>
<path d="M38 44 C 38 36, 52 36, 52 44 C 52 50, 48 54, 45 54 C 42 54, 38 50, 38 44 Z" fill="#05050a"/>
<circle cx="42" cy="45" r="1.2" fill="#8ad8ff"/><circle cx="48" cy="45" r="1.2" fill="#8ad8ff"/>
<path d="M56 60 L 66 50" stroke="#2a2a3a" stroke-width="3" stroke-linecap="round"/>
<g fill="#bfefff" opacity=".7"><circle cx="20" cy="66" r="2.2"/><circle cx="84" cy="62" r="1.8"/><circle cx="12" cy="58" r="1.4"/></g>`;
  ART.b_tc_b2 = `<defs><radialGradient id="mta_t2_fire" cx="50" cy="80" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff2a0"/><stop offset=".4" stop-color="#ff8a1a"/><stop offset="1" stop-color="#5a0e04" stop-opacity="0"/></radialGradient>
<linearGradient id="mta_t2_bronze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8b060"/><stop offset=".5" stop-color="#a86a24"/><stop offset="1" stop-color="#4a2a0a"/></linearGradient></defs>
<rect width="100" height="100" rx="12" fill="url(#mta_t2_fire)"/>
<path d="M20 100 C 18 80, 30 66, 50 64 C 70 66, 82 80, 80 100 Z" fill="url(#mta_t2_bronze)" stroke="#2a1606" stroke-width=".8"/>
<path d="M32 74 C 40 80, 60 80, 68 74 M 30 86 h 40" stroke="#ffd06a" stroke-width="1.2" fill="none"/>
<path d="M34 42 C 32 24, 68 24, 66 42 C 66 56, 58 64, 50 64 C 42 64, 34 56, 34 42 Z" fill="url(#mta_t2_bronze)" stroke="#2a1606" stroke-width=".8"/>
<path d="M30 30 h 40 v 6 h -40 Z" fill="#6a4214" stroke="#2a1606" stroke-width=".6"/>
<path d="M38 44 L 46 46 L 38 48 Z M 62 44 L 54 46 L 62 48 Z" fill="#fff2a0"/>
<path d="M42 54 h 16 M 44 57 h 12" stroke="#2a1606" stroke-width="1.2"/>
<path d="M36 50 C 30 54, 28 62, 30 68 M 64 50 C 70 54, 72 62, 70 68" stroke="#3a2008" stroke-width="2.4" fill="none"/>
<g transform="rotate(-30 80 40)"><rect x="78" y="30" width="4" height="40" rx="1" fill="#5a3a1a"/><rect x="70" y="22" width="20" height="12" rx="2" fill="#7a7a8a" stroke="#2a2a34" stroke-width=".6"/></g>
<g fill="#ffd84a"><circle cx="16" cy="40" r="1.4"/><circle cx="22" cy="30" r="1"/><circle cx="12" cy="50" r=".9"/><circle cx="88" cy="66" r="1.2"/></g>
<path d="M50 20 C 46 14, 50 8, 50 4 C 54 10, 56 14, 52 20 Z" fill="#ff8a1a"/>`;
  ART.b_tc_b3 = `<defs><linearGradient id="mta_t3_bark" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a3a24"/><stop offset=".5" stop-color="#8a6a3a"/><stop offset="1" stop-color="#3a2a18"/></linearGradient>
<radialGradient id="mta_t3_bg" cx="50" cy="30" r="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#bff4a0" stop-opacity=".5"/><stop offset="1" stop-color="#0e1a0a" stop-opacity="0"/></radialGradient></defs>
<rect width="100" height="100" rx="12" fill="url(#mta_t3_bg)"/>
<path d="M40 100 L 42 10 L 58 10 L 60 100 Z" fill="url(#mta_t3_bark)"/>
<path d="M42 30 C 30 26, 20 18, 14 8 M 58 30 C 70 26, 80 18, 86 8 M 42 50 C 28 48, 16 40, 8 30 M 58 50 C 72 48, 84 40, 92 30" stroke="#5a4a2a" stroke-width="3" fill="none" stroke-linecap="round"/>
<g fill="#5adf6a" opacity=".85"><circle cx="14" cy="8" r="5"/><circle cx="86" cy="8" r="5"/><circle cx="8" cy="30" r="5"/><circle cx="92" cy="30" r="5"/><circle cx="50" cy="6" r="6"/></g>
<path d="M30 100 C 30 84, 38 76, 50 74 C 62 76, 70 84, 70 100 Z" fill="#3a6a2a" stroke="#14280e" stroke-width=".7"/>
<path d="M38 56 C 38 44, 62 44, 62 56 C 62 68, 56 74, 50 74 C 44 74, 38 68, 38 56 Z" fill="#a8d080" stroke="#2a4a1a" stroke-width=".7"/>
<path d="M36 50 C 30 40, 34 32, 40 34 L 42 46 Z M 64 50 C 70 40, 66 32, 60 34 L 58 46 Z" fill="#5adf6a"/>
<path d="M42 56 C 43 54, 47 54, 48 56 C 47 58, 43 58, 42 56 Z M 58 56 C 57 54, 53 54, 52 56 C 53 58, 57 58, 58 56 Z" fill="#fffbe0"/>
<circle cx="45" cy="56" r="1" fill="#2a4a1a"/><circle cx="55" cy="56" r="1" fill="#2a4a1a"/>
<path d="M46 66 q 4 2 8 0" stroke="#2a4a1a" stroke-width="1" fill="none"/>
<path d="M44 46 l 6 -6 l 6 6" stroke="#ffe24a" stroke-width="1.4" fill="none"/>
<path d="M20 100 C 26 90, 30 86, 36 84 M 80 100 C 74 90, 70 86, 64 84" stroke="#5a4a2a" stroke-width="2.4" fill="none"/>`;
  ART.b_tc_b4 = `<defs><linearGradient id="mta_t4_sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a0a10"/><stop offset="1" stop-color="#1a0204"/></linearGradient>
<linearGradient id="mta_t4_armor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d84a3a"/><stop offset="1" stop-color="#4a0a08"/></linearGradient>
<linearGradient id="mta_t4_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#b0701a"/></linearGradient></defs>
<rect width="100" height="100" rx="12" fill="url(#mta_t4_sea)"/>
<g transform="rotate(20 74 50)"><rect x="72.6" y="4" width="2.8" height="92" fill="#3a2a2a"/><path d="M68 8 L 74 -4 L 80 8 L 76 6 L 76 20 L 72 20 L 72 6 Z" fill="#d8d0d0"/></g>
<path d="M18 100 C 18 80, 32 70, 50 70 C 68 70, 82 80, 82 100 Z" fill="url(#mta_t4_armor)" stroke="#1a0204" stroke-width=".8"/>
<path d="M18 80 C 22 70, 34 66, 38 70 L 34 84 Z M 82 80 C 78 70, 66 66, 62 70 L 66 84 Z" fill="url(#mta_t4_gold)"/>
<path d="M32 44 C 30 24, 70 24, 68 44 L 66 58 C 64 66, 58 70, 50 70 C 42 70, 36 66, 34 58 Z" fill="url(#mta_t4_armor)" stroke="#1a0204" stroke-width=".8"/>
<path d="M34 46 h 32 v 7 c 0 4, -32 4, -32 0 Z" fill="#0a0204"/>
<path d="M38 49 L 46 50.5 L 38 52 Z M 62 49 L 54 50.5 L 62 52 Z" fill="#ff3a2a"/>
<path d="M30 36 L 16 22 L 34 30 Z M 70 36 L 84 22 L 66 30 Z" fill="url(#mta_t4_gold)"/>
<path d="M50 12 C 46 18, 46 24, 50 28 C 54 24, 54 18, 50 12 Z" fill="#ff3a2a"/>
<path d="M0 90 Q 12 84 24 90 T 48 90 T 72 90 T 100 90 L 100 100 L 0 100 Z" fill="#8a0a14" opacity=".9"/>
<path d="M0 90 Q 12 84 24 90 T 48 90 T 72 90 T 100 90" stroke="#ff6a6a" stroke-width="1" fill="none"/>`;
  ART.b_tc_b5 = `<defs><radialGradient id="mta_t5_bg" cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5ac8ff" stop-opacity=".45"/><stop offset="1" stop-color="#0a1a2a" stop-opacity="0"/></radialGradient>
<linearGradient id="mta_t5_body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8e8f8"/><stop offset="1" stop-color="#5a7a9a"/></linearGradient>
<linearGradient id="mta_t5_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset="1" stop-color="#c0821e"/></linearGradient></defs>
<circle cx="50" cy="50" r="49" fill="url(#mta_t5_bg)"/>
<circle cx="50" cy="48" r="38" fill="none" stroke="url(#mta_t5_gold)" stroke-width="2"/>
<g stroke="url(#mta_t5_gold)" stroke-width="1.6"><path d="M50 10 v 6 M 50 80 v 6 M 12 48 h 6 M 82 48 h 6 M 23 21 l 4 4 M 77 21 l -4 4 M 23 75 l 4 -4 M 77 75 l -4 -4"/></g>
<path d="M26 72 C 22 56, 30 40, 50 38 C 70 40, 78 56, 74 72 C 66 82, 34 82, 26 72 Z" fill="url(#mta_t5_body)" stroke="#1a2a3a" stroke-width=".8"/>
<path d="M30 40 L 24 24 L 38 34 Z M 70 40 L 76 24 L 62 34 Z" fill="url(#mta_t5_body)" stroke="#1a2a3a" stroke-width=".6"/>
<circle cx="40" cy="54" r="5.4" fill="#0a1a2a"/><circle cx="60" cy="54" r="5.4" fill="#0a1a2a"/>
<path d="M40 54 L 40 50.4 M 40 54 L 42.6 55.4" stroke="#5ac8ff" stroke-width="1.2" stroke-linecap="round"/><path d="M60 54 L 60 50.4 M 60 54 L 57.4 52.2" stroke="#5ac8ff" stroke-width="1.2" stroke-linecap="round"/>
<path d="M42 68 C 46 72, 54 72, 58 68 C 54 70, 46 70, 42 68 Z" fill="#1a2a3a"/>
<path d="M44 68.5 l 1 3 l 1 -2.6 M 54 68.5 l 1 2.6 l 1 -3" fill="#fff"/>
<path d="M50 38 v 8" stroke="#5ac8ff" stroke-width="1.4"/>`;
  ART.b_tc_b6 = `<defs><radialGradient id="mta_t6_bg" cx="50" cy="40" r="55" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5a3a8a" stop-opacity=".5"/><stop offset="1" stop-color="#0a0614" stop-opacity="0"/></radialGradient>
<linearGradient id="mta_t6_robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a4a"/><stop offset="1" stop-color="#0a0a1a"/></linearGradient>
<linearGradient id="mta_t6_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0"/><stop offset="1" stop-color="#b0701a"/></linearGradient></defs>
<rect width="100" height="100" rx="12" fill="url(#mta_t6_bg)"/>
<circle cx="50" cy="38" r="32" fill="none" stroke="url(#mta_t6_gold)" stroke-width="3"/>
<circle cx="50" cy="38" r="26" fill="none" stroke="url(#mta_t6_gold)" stroke-width=".8"/>
<g stroke="url(#mta_t6_gold)" stroke-width="1.6"><path d="M50 6 V 70 M 18 38 H 82 M 27 15 L 73 61 M 73 15 L 27 61"/></g>
<path d="M20 100 C 20 82, 32 72, 50 72 C 68 72, 80 82, 80 100 Z" fill="url(#mta_t6_robe)" stroke="#5a5a8a" stroke-width=".6"/>
<path d="M44 74 L 50 92 L 56 74" stroke="url(#mta_t6_gold)" stroke-width="1.6" fill="none"/>
<path d="M36 50 C 36 38, 64 38, 64 50 C 64 62, 58 70, 50 72 C 42 70, 36 62, 36 50 Z" fill="#d8d0e0" stroke="#2a2a4a" stroke-width=".7"/>
<path d="M36 46 C 38 36, 62 36, 64 46 L 62 44 C 56 40, 44 40, 38 44 Z" fill="#14142a"/>
<path d="M40 52 L 47 53 M 60 52 L 53 53" stroke="#14142a" stroke-width="1.8" stroke-linecap="round"/>
<path d="M46 63 h 8" stroke="#14142a" stroke-width="1.2"/>
<path d="M82 100 L 82 72" stroke="url(#mta_t6_gold)" stroke-width="2"/><circle cx="82" cy="68" r="5" fill="none" stroke="url(#mta_t6_gold)" stroke-width="1.6"/><path d="M82 63 v 10 M 77 68 h 10" stroke="url(#mta_t6_gold)" stroke-width=".8"/>`;
  ART.b_tc_b7 = `<defs><linearGradient id="mta_t7_bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a24"/><stop offset="1" stop-color="#0a0a08"/></linearGradient>
<linearGradient id="mta_t7_robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a3a"/><stop offset="1" stop-color="#14140e"/></linearGradient></defs>
<rect width="100" height="100" rx="12" fill="url(#mta_t7_bg)"/>
<g fill="#3a3a30"><path d="M4 100 L 6 70 h 10 l 2 30 Z"/><path d="M82 100 L 84 66 h 10 l 2 34 Z"/></g>
<path d="M8 76 h 6 M 8 80 h 6 M 8 84 h 6 M 86 72 h 6 M 86 76 h 6 M 86 80 h 6" stroke="#8a8a70" stroke-width=".8"/>
<g transform="rotate(-25 70 50)"><rect x="68" y="20" width="3" height="70" fill="#5a4a2a"/><path d="M60 20 C 62 12, 80 10, 82 20 L 72 24 Z" fill="#9aa0a8" stroke="#3a3a3a" stroke-width=".6"/></g>
<path d="M22 100 C 20 76, 30 60, 46 56 C 62 60, 70 76, 68 100 Z" fill="url(#mta_t7_robe)"/>
<path d="M28 60 C 26 40, 34 26, 46 24 C 58 26, 66 40, 64 60 C 58 52, 34 52, 28 60 Z" fill="url(#mta_t7_robe)"/>
<path d="M34 50 C 34 38, 58 38, 58 50 C 58 58, 52 62, 46 62 C 40 62, 34 58, 34 50 Z" fill="#e8e0c8"/>
<path d="M38 48 C 39 45, 43 45, 44 48 C 43 51, 39 51, 38 48 Z M 54 48 C 53 45, 49 45, 48 48 C 49 51, 53 51, 54 48 Z" fill="#14140e"/>
<circle cx="41" cy="48" r=".8" fill="#9aff8a"/><circle cx="51" cy="48" r=".8" fill="#9aff8a"/>
<path d="M45 53 l 1 2 l 1 -2" stroke="#14140e" stroke-width=".8" fill="none"/>
<path d="M40 57 h 12 M 42 57 v 2 M 45 57 v 2 M 48 57 v 2 M 51 57 v 2" stroke="#14140e" stroke-width=".8"/>
<path d="M30 100 C 40 92, 52 92, 62 100" stroke="#9aff8a" stroke-width=".8" fill="none" opacity=".5"/>`;
  ART.b_tc_b8 = `<defs><radialGradient id="mta_t8_bg" cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3a1a5a"/><stop offset="1" stop-color="#05020a"/></radialGradient>
<radialGradient id="mta_t8_iris" cx="50" cy="50" r="18" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff2b0"/><stop offset=".5" stop-color="#ffb81a"/><stop offset="1" stop-color="#8a3a0a"/></radialGradient></defs>
<rect width="100" height="100" rx="12" fill="url(#mta_t8_bg)"/>
<g stroke="#8a6ab8" stroke-width="2" fill="none" opacity=".7"><path d="M10 50 C 4 30, 14 14, 22 20 M 90 50 C 96 30, 86 14, 78 20 M 10 50 C 4 70, 14 86, 22 80 M 90 50 C 96 70, 86 86, 78 80"/></g>
<path d="M8 50 C 24 24, 76 24, 92 50 C 76 76, 24 76, 8 50 Z" fill="#f4ecff" stroke="#2a1a3a" stroke-width="1"/>
<circle cx="50" cy="50" r="18" fill="url(#mta_t8_iris)"/>
<ellipse cx="50" cy="50" rx="4" ry="14" fill="#0a0204"/>
<circle cx="56" cy="44" r="3" fill="#fff" opacity=".9"/>
<path d="M8 50 C 24 24, 76 24, 92 50" stroke="#2a1a3a" stroke-width="3" fill="none"/>
<path d="M20 36 l -4 -6 M 30 30 l -2 -7 M 40 27 l -1 -7 M 50 26 v -7 M 60 27 l 1 -7 M 70 30 l 2 -7 M 80 36 l 4 -6" stroke="#2a1a3a" stroke-width="1.6" stroke-linecap="round"/>`;
  ART.b_tc_b9 = `<defs><radialGradient id="mta_t9_sun" cx="50" cy="40" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffc84a" stop-opacity=".8"/><stop offset="1" stop-color="#3a1a06" stop-opacity="0"/></radialGradient>
<linearGradient id="mta_t9_robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a0" stop-opacity=".9"/><stop offset="1" stop-color="#b0701a" stop-opacity=".3"/></linearGradient>
<linearGradient id="mta_t9_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2b0"/><stop offset="1" stop-color="#b0701a"/></linearGradient></defs>
<circle cx="50" cy="45" r="49" fill="url(#mta_t9_sun)"/>
<g stroke="url(#mta_t9_gold)" stroke-width="2" opacity=".8"><path d="M50 2 v 10 M 14 16 l 7 7 M 86 16 l -7 7 M 2 44 h 10 M 88 44 h 10"/></g>
<path d="M18 100 C 18 78, 32 66, 50 66 C 68 66, 82 78, 82 100 Z" fill="url(#mta_t9_robe)" opacity=".85"/>
<path d="M50 66 v 34 M 40 70 C 42 80, 42 90, 40 100 M 60 70 C 58 80, 58 90, 60 100" stroke="#b0701a" stroke-width="1" opacity=".7"/>
<path d="M36 46 C 36 32, 64 32, 64 46 C 64 58, 58 66, 50 66 C 42 66, 36 58, 36 46 Z" fill="#fff6dc" opacity=".85" stroke="#b0701a" stroke-width=".7"/>
<path d="M40 48 h 7 M 53 48 h 7" stroke="#b0701a" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>
<path d="M44 58 q 6 2 12 0" stroke="#b0701a" stroke-width="1" fill="none" opacity=".7"/>
<path d="M30 34 L 34 16 L 40 28 L 45 10 L 50 24 L 55 10 L 60 28 L 66 16 L 70 34 C 60 30, 40 30, 30 34 Z" fill="url(#mta_t9_gold)" stroke="#7a4a06" stroke-width=".6"/>
<circle cx="50" cy="26" r="2.4" fill="#ff3a2a"/><circle cx="40" cy="28" r="1.3" fill="#5ac8ff"/><circle cx="60" cy="28" r="1.3" fill="#5ac8ff"/>
<path d="M30 34 C 22 44, 22 58, 18 66 M 70 34 C 78 44, 78 58, 82 66" stroke="#fff6dc" stroke-width="1.4" fill="none" opacity=".6"/>`;
  /* ---------- v2.3 · Vạn Giới Hành: 13 Thủ Hộ + 7 Thần Thú Du Hành ---------- */
  ART.vl_wg_luongha = `<defs>
  <linearGradient id="mta_ti_sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ad0c8"/><stop offset=".5" stop-color="#1e7a8a"/><stop offset="1" stop-color="#0a2a3a"/></linearGradient>
  <linearGradient id="mta_ti_sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a5a7a" stop-opacity="0"/><stop offset="1" stop-color="#0a3050"/></linearGradient>
  <linearGradient id="mta_ti_horn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#d8c08a"/><stop offset="1" stop-color="#fff4d0"/></linearGradient>
</defs>
<rect x="0" y="60" width="100" height="40" fill="url(#mta_ti_sea)"/>
<path d="M0 84 C 12 78, 22 90, 34 84 S 56 78, 66 84 S 88 90, 100 82 L 100 100 L 0 100 Z" fill="#0d4a6a" opacity=".9"/>
<path d="M0 90 C 14 86, 24 96, 38 90 S 60 86, 72 92 S 90 94, 100 90" stroke="#7ae0f0" stroke-width="1" fill="none" opacity=".6"/>
<path d="M30 100 C 26 76, 34 58, 50 52 C 66 58, 74 76, 70 100 Z" fill="url(#mta_ti_sc)" stroke="#06202a" stroke-width=".7"/>
<g fill="#0a2a3a" opacity=".45"><path d="M40 70 q 4 -3 8 0 q -4 3 -8 0 M 52 70 q 4 -3 8 0 q -4 3 -8 0 M 46 78 q 4 -3 8 0 q -4 3 -8 0 M 40 86 q 4 -3 8 0 q -4 3 -8 0 M 52 86 q 4 -3 8 0 q -4 3 -8 0"/></g>
<path d="M44 60 C 46 66, 54 66, 56 60 L 54 100 L 46 100 Z" fill="#c8e8d0" opacity=".5"/>
<path d="M34 30 C 18 20, 12 6, 20 2 C 22 12, 30 18, 38 22 Z M 66 30 C 82 20, 88 6, 80 2 C 78 12, 70 18, 62 22 Z" fill="url(#mta_ti_horn)" stroke="#6a5030" stroke-width=".6"/>
<path d="M16 50 C 6 40, 4 26, 14 22 C 14 32, 22 38, 30 42 Z M 84 50 C 94 40, 96 26, 86 22 C 86 32, 78 38, 70 42 Z" fill="#1e7a8a" stroke="#06202a" stroke-width=".6"/>
<path d="M30 40 C 30 22, 70 22, 70 40 C 72 50, 66 58, 62 62 L 58 72 C 54 74, 46 74, 42 72 L 38 62 C 34 58, 28 50, 30 40 Z" fill="url(#mta_ti_sc)" stroke="#06202a" stroke-width=".8"/>
<path d="M36 28 L 40 20 L 44 27 L 50 18 L 56 27 L 60 20 L 64 28" fill="#5ad0c8" stroke="#06202a" stroke-width=".6"/>
<path d="M34 42 C 38 37, 45 38, 47 43 C 43 45, 37 45, 34 42 Z M 66 42 C 62 37, 55 38, 53 43 C 57 45, 63 45, 66 42 Z" fill="#fff36a"/>
<path d="M40 40 v 5 M 60 40 v 5" stroke="#1a0a00" stroke-width="1.6" stroke-linecap="round"/>
<path d="M32 38 L 47 41 M 68 38 L 53 41" stroke="#06202a" stroke-width="1.6"/>
<path d="M42 62 C 46 66, 54 66, 58 62 L 56 70 C 52 72, 48 72, 44 70 Z" fill="#3a0a14"/>
<path d="M44 63 l 1 4 l 1.5 -3.6 l 1.5 3.8 l 2 -3.8 l 1.5 3.8 l 1.5 -3.6 l 1 3.4 l 1 -4" fill="#fff8e8"/>
<ellipse cx="46" cy="54" rx="1.2" ry="2" fill="#06202a"/><ellipse cx="54" cy="54" rx="1.2" ry="2" fill="#06202a"/>
<g fill="#ffe68a"><circle cx="50" cy="32" r="2"/><path d="M50 28 l 1 3 h -2 Z"/></g>
<g stroke="#9af0ff" stroke-width=".8" fill="none" opacity=".7"><path d="M10 66 c 4 -6 10 -6 12 0 M 78 64 c 4 -6 10 -6 12 0 M 4 76 c 3 -4 7 -4 9 0 M 88 76 c 3 -4 7 -4 9 0"/></g>`;
  ART.vl_wg_hylap = `<defs>
  <linearGradient id="mta_ty_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a3a"/><stop offset="1" stop-color="#4a4a5a" stop-opacity="0"/></linearGradient>
  <linearGradient id="mta_ty_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8aa070"/><stop offset="1" stop-color="#3a4a2a"/></linearGradient>
  <linearGradient id="mta_ty_sn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9ac06a"/><stop offset="1" stop-color="#2a4a1a"/></linearGradient>
</defs>
<rect width="100" height="60" fill="url(#mta_ty_sky)"/>
<path d="M4 20 C 14 8, 30 10, 34 18 M 66 14 C 76 4, 92 8, 96 18" stroke="#8a8aa0" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>
<path d="M14 38 l 6 -10 l -2 8 l 6 -6 l -4 12" stroke="#ffe65a" stroke-width="1.6" fill="none" stroke-linejoin="round"/>
<path d="M80 34 l -5 -10 l 1 8 l -6 -5 l 4 11" stroke="#ffe65a" stroke-width="1.6" fill="none" stroke-linejoin="round"/>
<g fill="url(#mta_ty_sn)" stroke="#1a2a0e" stroke-width=".6">
  <path d="M30 60 C 22 50, 10 50, 6 40 C 10 38, 14 42, 16 44 C 18 38, 12 34, 14 30 C 18 32, 18 38, 22 44 Z"/>
  <path d="M70 60 C 78 50, 90 50, 94 40 C 90 38, 86 42, 84 44 C 82 38, 88 34, 86 30 C 82 32, 82 38, 78 44 Z"/>
  <path d="M34 50 C 28 40, 24 28, 28 18 C 32 18, 32 24, 30 28 C 34 34, 36 42, 40 46 Z"/>
  <path d="M66 50 C 72 40, 76 28, 72 18 C 68 18, 68 24, 70 28 C 66 34, 64 42, 60 46 Z"/>
</g>
<g fill="#ff3a1a"><circle cx="8" cy="40" r=".9"/><circle cx="14" cy="31" r=".9"/><circle cx="92" cy="40" r=".9"/><circle cx="86" cy="31" r=".9"/><circle cx="28.5" cy="19.5" r=".9"/><circle cx="71.5" cy="19.5" r=".9"/></g>
<path d="M4 40 l -3 -1 M 12 30 l -3 -2 M 96 40 l 3 -1 M 88 30 l 3 -2 M 27 18 l -2 -3 M 73 18 l 2 -3" stroke="#ff4a4a" stroke-width=".7"/>
<path d="M14 100 C 14 76, 28 62, 50 60 C 72 62, 86 76, 86 100 Z" fill="url(#mta_ty_skin)" stroke="#1a2a0e" stroke-width=".8"/>
<path d="M30 74 C 38 80, 62 80, 70 74 M 34 86 C 42 90, 58 90, 66 86" stroke="#1a2a0e" stroke-width="1" fill="none" opacity=".6"/>
<path d="M34 42 C 34 26, 66 26, 66 42 C 66 56, 60 64, 50 64 C 40 64, 34 56, 34 42 Z" fill="url(#mta_ty_skin)" stroke="#1a2a0e" stroke-width=".8"/>
<path d="M30 36 C 32 22, 44 16, 50 16 C 56 16, 68 22, 70 36 C 64 30, 58 28, 50 30 C 42 28, 36 30, 30 36 Z" fill="#2a2a32"/>
<path d="M36 48 C 30 54, 30 66, 36 72 C 40 64, 44 62, 50 64 C 56 62, 60 64, 64 72 C 70 66, 70 54, 64 48 C 60 56, 40 56, 36 48 Z" fill="#3a3a44"/>
<path d="M38 42 C 41 38, 46 39, 47 43 C 44 45, 40 45, 38 42 Z M 62 42 C 59 38, 54 39, 53 43 C 56 45, 60 45, 62 42 Z" fill="#ffd04a"/>
<circle cx="42.5" cy="42" r="1.4" fill="#2a0a00"/><circle cx="57.5" cy="42" r="1.4" fill="#2a0a00"/>
<path d="M37 37 L 47 40 M 63 37 L 53 40" stroke="#1a1a20" stroke-width="2" stroke-linecap="round"/>
<path d="M44 57 C 47 60, 53 60, 56 57" stroke="#1a0a00" stroke-width="1.4" fill="none"/>
<path d="M40 100 L 42 84 M 60 100 L 58 84" stroke="#1a2a0e" stroke-width="1" opacity=".5"/>`;
  ART.vl_wg_anhquoc = `<defs>
  <radialGradient id="mta_ba_eye" cx="50" cy="38" r="22" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff8c0"/><stop offset=".3" stop-color="#ffb02a"/><stop offset=".7" stop-color="#e03a0a"/><stop offset="1" stop-color="#5a0a00"/></radialGradient>
  <radialGradient id="mta_ba_glow" cx="50" cy="38" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff6a1a" stop-opacity=".7"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_ba_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a8a7a"/><stop offset="1" stop-color="#4a3a32"/></linearGradient>
</defs>
<rect width="100" height="100" fill="url(#mta_ba_glow)"/>
<path d="M12 100 C 10 80, 26 66, 50 66 C 74 66, 90 80, 88 100 Z" fill="#3a2a22" stroke="#120a06" stroke-width=".8"/>
<path d="M20 86 C 30 80, 70 80, 80 86 M 22 94 L 78 94" stroke="#8a6a3a" stroke-width="1.6" fill="none"/>
<circle cx="30" cy="86" r="3" fill="#c8a050"/><circle cx="70" cy="86" r="3" fill="#c8a050"/>
<path d="M22 44 C 20 18, 80 18, 78 44 C 80 62, 68 74, 50 74 C 32 74, 20 62, 22 44 Z" fill="url(#mta_ba_skin)" stroke="#1a100a" stroke-width=".9"/>
<path d="M20 40 C 22 16, 40 8, 50 8 C 60 8, 78 16, 80 40 C 76 30, 70 24, 50 22 C 30 24, 24 30, 20 40 Z" fill="#4a3a2a"/>
<path d="M26 22 C 18 14, 16 6, 22 4 M 74 22 C 82 14, 84 6, 78 4" stroke="#4a3a2a" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M26 32 C 34 22, 66 22, 74 32 C 70 32, 66 30, 64 30 L 36 30 C 34 30, 30 32, 26 32 Z" fill="#6a5a4a" stroke="#1a100a" stroke-width=".7"/>
<path d="M30 38 C 34 26, 66 26, 70 38 C 70 50, 30 50, 30 38 Z" fill="#2a0a00"/>
<path d="M32 38 C 36 28, 64 28, 68 38 C 66 48, 34 48, 32 38 Z" fill="url(#mta_ba_eye)"/>
<ellipse cx="50" cy="38" rx="4" ry="8" fill="#2a0600"/><ellipse cx="50" cy="35" rx="1.4" ry="2.2" fill="#fff8c0"/>
<path d="M28 34 C 36 24, 64 24, 72 34" stroke="#1a100a" stroke-width="2.4" fill="none"/>
<g stroke="#ffcf5a" stroke-width="1.2" opacity=".8"><path d="M50 50 L 50 60 M 40 48 L 34 58 M 60 48 L 66 58 M 30 44 L 18 50 M 70 44 L 82 50"/></g>
<path d="M30 56 C 30 70, 70 70, 70 56 C 64 62, 36 62, 30 56 Z" fill="#5a4a3a"/>
<path d="M38 62 C 42 66, 58 66, 62 62" stroke="#1a100a" stroke-width="1.6" fill="none"/>
<path d="M40 63 l 2 4 l 2 -4 M 56 63 l 2 4 l 2 -4" fill="#efe6c8"/>`;
  ART.vl_wg_bacau = `<defs>
  <linearGradient id="mta_fe_fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8d0dc"/><stop offset=".5" stop-color="#6a7486"/><stop offset="1" stop-color="#2a3040"/></linearGradient>
  <linearGradient id="mta_fe_chain" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8af0ff"/><stop offset="1" stop-color="#3a8aaa"/></linearGradient>
  <radialGradient id="mta_fe_moon" cx="80" cy="18" r="16" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6d8"/><stop offset="1" stop-color="#d8a04a" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="80" cy="18" r="16" fill="url(#mta_fe_moon)"/><circle cx="80" cy="18" r="7" fill="#fff0c0"/>
<path d="M14 100 C 10 80, 22 62, 40 58 L 60 58 C 78 62, 90 80, 86 100 Z" fill="url(#mta_fe_fur)" stroke="#141a26" stroke-width=".8"/>
<path d="M22 80 l 4 -8 l 3 8 l 4 -9 l 3 9 M 64 80 l 4 -9 l 3 9 l 4 -8 l 3 8" stroke="#141a26" stroke-width="1" fill="none" opacity=".6"/>
<path d="M28 30 L 22 6 L 40 22 Z M 72 30 L 78 6 L 60 22 Z" fill="url(#mta_fe_fur)" stroke="#141a26" stroke-width=".7"/>
<path d="M28 26 L 25 12 L 35 22 Z M 72 26 L 75 12 L 65 22 Z" fill="#3a2a3a"/>
<path d="M26 40 C 24 24, 76 24, 74 40 C 74 48, 70 52, 66 56 L 62 76 C 58 82, 42 82, 38 76 L 34 56 C 30 52, 26 48, 26 40 Z" fill="url(#mta_fe_fur)" stroke="#141a26" stroke-width=".9"/>
<path d="M26 44 L 18 50 L 26 50 L 20 58 L 30 54 M 74 44 L 82 50 L 74 50 L 80 58 L 70 54" fill="#6a7486" stroke="#141a26" stroke-width=".6"/>
<path d="M33 40 C 37 35, 44 36, 46 41 C 42 43, 36 43, 33 40 Z M 67 40 C 63 35, 56 36, 54 41 C 58 43, 64 43, 67 40 Z" fill="#ffe24a"/>
<path d="M39 38 v 5 M 61 38 v 5" stroke="#1a0a00" stroke-width="1.4" stroke-linecap="round"/>
<path d="M30 34 L 47 39 M 70 34 L 53 39" stroke="#141a26" stroke-width="2"/>
<path d="M42 56 C 44 52, 56 52, 58 56 C 56 58, 44 58, 42 56 Z" fill="#141a26"/>
<path d="M38 64 C 44 60, 56 60, 62 64 L 60 78 C 54 84, 46 84, 40 78 Z" fill="#5a0a14"/>
<path d="M39 64 L 41 74 L 43 65 M 61 64 L 59 74 L 57 65 M 45 63 l 1.5 5 l 1.5 -5 M 52 63 l 1.5 5 l 1.5 -5" fill="#fffaf0"/>
<path d="M41 80 L 43 72 L 45 80 M 55 80 L 57 72 L 59 80" fill="#fffaf0"/>
<g fill="none" stroke="url(#mta_fe_chain)" stroke-width="2.4">
  <ellipse cx="18" cy="70" rx="5" ry="3"/><ellipse cx="26" cy="72" rx="3" ry="5"/><ellipse cx="34" cy="74" rx="5" ry="3"/>
  <ellipse cx="66" cy="74" rx="5" ry="3"/><ellipse cx="74" cy="72" rx="3" ry="5"/><ellipse cx="82" cy="70" rx="5" ry="3"/>
</g>
<path d="M84 70 L 98 64 M 16 70 L 2 64" stroke="url(#mta_fe_chain)" stroke-width="1.4" stroke-dasharray="2 2"/>
<g fill="#cfefff" opacity=".8"><circle cx="10" cy="20" r=".8"/><circle cx="20" cy="12" r=".6"/><circle cx="50" cy="8" r=".7"/><circle cx="60" cy="14" r=".5"/></g>`;
  ART.vl_wg_nga = `<defs>
  <linearGradient id="mta_ko_robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3a5a"/><stop offset="1" stop-color="#0a1020"/></linearGradient>
  <linearGradient id="mta_ko_bone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4eedc"/><stop offset="1" stop-color="#a89a80"/></linearGradient>
  <linearGradient id="mta_ko_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe48a"/><stop offset="1" stop-color="#a8701a"/></linearGradient>
</defs>
<g fill="#d8e8ff" opacity=".7"><circle cx="10" cy="14" r="1"/><circle cx="88" cy="20" r="1.2"/><circle cx="20" cy="40" r=".8"/><circle cx="84" cy="48" r=".9"/><circle cx="6" cy="60" r="1"/><circle cx="94" cy="70" r=".8"/></g>
<path d="M10 100 C 12 78, 28 66, 50 66 C 72 66, 88 78, 90 100 Z" fill="url(#mta_ko_robe)" stroke="#05080f" stroke-width=".8"/>
<path d="M20 74 C 30 68, 40 70, 50 76 C 60 70, 70 68, 80 74 L 76 82 C 68 78, 58 80, 50 86 C 42 80, 32 78, 24 82 Z" fill="#e8eef8" opacity=".85"/>
<path d="M50 76 V 100" stroke="url(#mta_ko_gold)" stroke-width="2"/><circle cx="50" cy="86" r="2.4" fill="url(#mta_ko_gold)"/><circle cx="50" cy="94" r="2" fill="url(#mta_ko_gold)"/>
<path d="M36 42 C 36 26, 64 26, 64 42 C 64 54, 58 66, 50 68 C 42 66, 36 54, 36 42 Z" fill="url(#mta_ko_bone)" stroke="#3a3020" stroke-width=".8"/>
<path d="M39 44 C 40 39, 46 39, 47 44 C 46 48, 40 48, 39 44 Z M 61 44 C 60 39, 54 39, 53 44 C 54 48, 60 48, 61 44 Z" fill="#0a0e1a"/>
<circle cx="43" cy="44" r="1.3" fill="#7ae0ff"/><circle cx="57" cy="44" r="1.3" fill="#7ae0ff"/>
<path d="M48 52 L 50 49 L 52 52 Z" fill="#3a3020"/>
<path d="M42 58 C 46 62, 54 62, 58 58 M 44 58 v 3 M 47 59 v 3 M 50 59.5 v 3 M 53 59 v 3 M 56 58 v 3" stroke="#3a3020" stroke-width=".8" fill="none"/>
<path d="M38 36 C 38 40, 40 52, 36 58 M 62 36 C 62 40, 60 52, 64 58" stroke="#3a3020" stroke-width=".7" fill="none" opacity=".5"/>
<path d="M44 64 C 40 72, 42 84, 46 92 M 56 64 C 60 72, 58 84, 54 92 M 50 66 V 96" stroke="#dfe6ef" stroke-width="1.6" fill="none" opacity=".75"/>
<path d="M32 34 L 34 20 L 40 28 L 44 14 L 50 26 L 56 14 L 60 28 L 66 20 L 68 34 C 60 30, 40 30, 32 34 Z" fill="url(#mta_ko_gold)" stroke="#6a4006" stroke-width=".6"/>
<circle cx="50" cy="24" r="2" fill="#3ad0ff"/><circle cx="40" cy="28" r="1.2" fill="#ff3a5a"/><circle cx="60" cy="28" r="1.2" fill="#ff3a5a"/>
<g transform="translate(80 30) rotate(20)"><ellipse cx="0" cy="0" rx="6" ry="8" fill="#f8f2e0" stroke="#a89a80" stroke-width=".6"/><path d="M0 -4 V 6" stroke="#c8a040" stroke-width="1"/><circle cx="0" cy="-5" r=".9" fill="#c8a040"/></g>
<path d="M76 46 l 3 -6 M 84 44 l -2 -5" stroke="#7ae0ff" stroke-width=".6" opacity=".8"/>`;
  ART.vl_wg_arap = `<defs>
  <radialGradient id="mta_if_fire" cx="50" cy="60" r="55" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe07a"/><stop offset=".4" stop-color="#ff7a1a"/><stop offset=".8" stop-color="#c0200a"/><stop offset="1" stop-color="#3a0600" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_if_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff5a2a"/><stop offset="1" stop-color="#7a0a04"/></linearGradient>
  <linearGradient id="mta_if_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset="1" stop-color="#c08010"/></linearGradient>
</defs>
<path d="M10 100 C 4 70, 20 60, 18 40 C 26 50, 28 30, 36 22 C 36 34, 44 30, 50 12 C 56 30, 64 34, 64 22 C 72 30, 74 50, 82 40 C 80 60, 96 70, 90 100 Z" fill="url(#mta_if_fire)"/>
<path d="M18 100 C 16 80, 30 68, 50 68 C 70 68, 84 80, 82 100 Z" fill="url(#mta_if_skin)" stroke="#3a0400" stroke-width=".8"/>
<path d="M30 76 C 36 84, 64 84, 70 76" stroke="#3a0400" stroke-width="1" fill="none" opacity=".6"/>
<path d="M44 68 L 50 100 L 56 68" fill="none" stroke="url(#mta_if_gold)" stroke-width="2"/>
<ellipse cx="22" cy="86" rx="5" ry="2.6" fill="none" stroke="url(#mta_if_gold)" stroke-width="2"/><ellipse cx="78" cy="86" rx="5" ry="2.6" fill="none" stroke="url(#mta_if_gold)" stroke-width="2"/>
<path d="M34 32 C 26 24, 24 12, 30 8 C 32 16, 36 22, 40 26 Z M 66 32 C 74 24, 76 12, 70 8 C 68 16, 64 22, 60 26 Z" fill="#2a0a06" stroke="#000" stroke-width=".5"/>
<path d="M34 42 C 34 28, 66 28, 66 42 C 66 56, 60 66, 50 68 C 40 66, 34 56, 34 42 Z" fill="url(#mta_if_skin)" stroke="#3a0400" stroke-width=".8"/>
<path d="M32 30 C 36 22, 64 22, 68 30 L 66 36 C 60 32, 40 32, 34 36 Z" fill="url(#mta_if_gold)" stroke="#6a4006" stroke-width=".6"/><circle cx="50" cy="30" r="2.6" fill="#3ae0a0"/>
<path d="M38 43 C 41 39, 46 40, 47 44 C 44 46, 40 46, 38 43 Z M 62 43 C 59 39, 54 40, 53 44 C 56 46, 60 46, 62 43 Z" fill="#fff6a0"/>
<path d="M36 38 L 47 42 M 64 38 L 53 42" stroke="#1a0000" stroke-width="2" stroke-linecap="round"/>
<path d="M42 56 C 46 60, 54 60, 58 56 C 56 62, 44 62, 42 56 Z" fill="#1a0000"/>
<path d="M43 57 L 44 60 L 45 58 M 55 57 L 56 60 L 57 58" fill="#fff"/>
<path d="M40 60 C 40 70, 46 76, 50 80 C 54 76, 60 70, 60 60 C 56 66, 44 66, 40 60 Z" fill="#2a0a06"/>
<g fill="#ffd060" opacity=".9"><circle cx="20" cy="30" r="1"/><circle cx="82" cy="24" r="1.2"/><circle cx="12" cy="56" r=".8"/><circle cx="90" cy="50" r=".9"/></g>`;
  ART.vl_wg_aicap = `<defs>
  <linearGradient id="mta_ap_sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a4a8a"/><stop offset=".6" stop-color="#2a1a40"/><stop offset="1" stop-color="#0a0614"/></linearGradient>
  <radialGradient id="mta_ap_sun" cx="78" cy="22" r="18" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff2a0"/><stop offset=".6" stop-color="#ffa02a"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_ap_belly" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8b06a"/><stop offset="1" stop-color="#6a4a1a"/></linearGradient>
</defs>
<rect width="100" height="100" fill="#0a0814" opacity=".3"/>
<circle cx="78" cy="22" r="18" fill="url(#mta_ap_sun)"/><circle cx="78" cy="22" r="8" fill="#ffe680"/>
<path d="M78 22 m -8 0 a 8 8 0 0 0 16 0 Z" fill="#1a0a2a" opacity=".85"/>
<path d="M0 92 C 20 70, 40 100, 60 84 S 90 70, 100 86 L 100 100 L 0 100 Z" fill="url(#mta_ap_sc)" stroke="#000" stroke-width=".6"/>
<path d="M4 94 C 22 76, 40 104, 60 88 S 88 76, 98 90" stroke="url(#mta_ap_belly)" stroke-width="3" fill="none" opacity=".7"/>
<path d="M30 100 C 22 76, 24 56, 36 44 C 44 36, 46 28, 42 20" stroke="url(#mta_ap_sc)" stroke-width="18" fill="none" stroke-linecap="round"/>
<path d="M36 100 C 30 80, 32 60, 42 48" stroke="url(#mta_ap_belly)" stroke-width="5" fill="none" opacity=".75"/>
<g stroke="#0a0614" stroke-width=".8" opacity=".6"><path d="M28 70 h 12 M 26 80 h 12 M 30 60 h 12 M 34 52 h 10"/></g>
<path d="M30 22 C 30 10, 62 6, 70 18 C 74 24, 70 30, 62 32 L 40 34 C 34 32, 30 28, 30 22 Z" fill="url(#mta_ap_sc)" stroke="#000" stroke-width=".7"/>
<path d="M44 30 C 52 34, 62 34, 70 28 L 74 36 C 64 44, 50 42, 44 36 Z" fill="#2a0a14"/>
<path d="M50 32 L 52 40 L 54 33 M 62 32 L 63 38 L 65 32" fill="#fffaf0"/>
<path d="M68 30 L 82 32 L 78 30 L 84 28" stroke="#ff3a5a" stroke-width="1" fill="none"/>
<path d="M50 16 C 53 13, 58 14, 59 18 C 56 20, 52 20, 50 16 Z" fill="#ff3a1a"/><path d="M54 14 v 6" stroke="#000" stroke-width="1.2"/>
<path d="M36 16 C 38 12, 42 10, 46 12" stroke="#9a7ac8" stroke-width="1" fill="none" opacity=".7"/>
<g fill="#b89ae0" opacity=".6"><circle cx="8" cy="10" r=".7"/><circle cx="18" cy="30" r=".6"/><circle cx="90" cy="54" r=".7"/><circle cx="60" cy="56" r=".5"/></g>`;
  ART.vl_wg_tayphi = `<defs>
  <linearGradient id="mta_nn_sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6aa04a"/><stop offset="1" stop-color="#1a3a14"/></linearGradient>
  <linearGradient id="mta_nn_crest" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff3a0a"/><stop offset=".6" stop-color="#ffa02a"/><stop offset="1" stop-color="#ffe680"/></linearGradient>
  <linearGradient id="mta_nn_sw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a4a2a" stop-opacity="0"/><stop offset="1" stop-color="#1a2a14"/></linearGradient>
</defs>
<rect y="56" width="100" height="44" fill="url(#mta_nn_sw)"/>
<path d="M4 100 V 62 M 8 100 V 70 M 92 100 V 64 M 96 100 V 72" stroke="#4a6a2a" stroke-width="1.4"/>
<path d="M2 62 c 2 -4 4 -4 4 0 M 90 64 c 2 -4 4 -4 4 0" stroke="#6a8a3a" stroke-width="1" fill="none"/>
<path d="M0 88 C 20 82, 30 92, 50 88 S 80 82, 100 88 L 100 100 L 0 100 Z" fill="#2a3a24" opacity=".9"/>
<path d="M28 100 C 24 78, 30 62, 42 56 L 58 56 C 70 62, 76 78, 72 100 Z" fill="url(#mta_nn_sc)" stroke="#0a1a08" stroke-width=".7"/>
<g fill="#0a1a08" opacity=".4"><path d="M38 70 q 4 -3 8 0 q -4 3 -8 0 M 54 70 q 4 -3 8 0 q -4 3 -8 0 M 46 80 q 4 -3 8 0 q -4 3 -8 0"/></g>
<path d="M32 30 C 26 16, 34 4, 40 8 C 40 14, 44 10, 46 4 C 50 10, 52 2, 56 4 C 58 10, 62 6, 64 2 C 68 8, 72 14, 68 30 Z" fill="url(#mta_nn_crest)" stroke="#7a1a00" stroke-width=".6"/>
<path d="M30 42 C 28 26, 72 26, 70 42 C 72 50, 68 56, 62 58 L 38 58 C 32 56, 28 50, 30 42 Z" fill="url(#mta_nn_sc)" stroke="#0a1a08" stroke-width=".8"/>
<path d="M36 50 C 40 64, 60 64, 64 50 C 66 58, 62 66, 50 68 C 38 66, 34 58, 36 50 Z" fill="url(#mta_nn_sc)" stroke="#0a1a08" stroke-width=".7"/>
<path d="M38 56 C 44 60, 56 60, 62 56" stroke="#0a1a08" stroke-width="1.2" fill="none"/>
<path d="M40 57 l 1 3 l 1 -3 M 58 57 l 1 3 l 1 -3" fill="#fff8e0"/>
<path d="M34 41 C 37 36, 44 37, 46 42 C 42 44, 37 44, 34 41 Z M 66 41 C 63 36, 56 37, 54 42 C 58 44, 63 44, 66 41 Z" fill="#ffe24a"/>
<path d="M40 38 v 6 M 60 38 v 6" stroke="#1a0a00" stroke-width="1.5" stroke-linecap="round"/>
<ellipse cx="46" cy="62" rx="1" ry=".7" fill="#0a1a08"/><ellipse cx="54" cy="62" rx="1" ry=".7" fill="#0a1a08"/>
<path d="M30 44 L 18 40 L 28 48 L 16 52 L 30 52 M 70 44 L 82 40 L 72 48 L 84 52 L 70 52" fill="#3a6a2a" stroke="#0a1a08" stroke-width=".5"/>
<g fill="#ffe680" opacity=".8"><circle cx="20" cy="22" r=".9"/><circle cx="80" cy="18" r="1"/><circle cx="14" cy="36" r=".6"/></g>`;
  ART.vl_wg_namphi = `<defs>
  <linearGradient id="mta_gs_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a8a7a"/><stop offset="1" stop-color="#3a3028"/></linearGradient>
  <linearGradient id="mta_gs_sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a6a50"/><stop offset="1" stop-color="#1a2018"/></linearGradient>
  <linearGradient id="mta_gs_dia" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#9af0ff"/><stop offset="1" stop-color="#3a8aca"/></linearGradient>
</defs>
<rect width="100" height="100" fill="#1a1410" opacity=".4"/>
<path d="M0 0 L 14 0 L 8 20 Z M 100 0 L 88 0 L 94 16 Z M 0 100 L 0 82 L 12 100 Z" fill="#3a2a1a"/>
<g fill="url(#mta_gs_dia)" stroke="#2a6a9a" stroke-width=".4"><path d="M10 80 l 4 -6 l 4 6 l -4 6 Z"/><path d="M84 84 l 3 -5 l 3 5 l -3 5 Z"/><path d="M90 30 l 3 -4 l 3 4 l -3 4 Z"/><path d="M6 40 l 2.5 -4 l 2.5 4 l -2.5 4 Z"/></g>
<path d="M60 100 C 80 96, 96 84, 92 70 C 88 58, 72 62, 70 72" stroke="url(#mta_gs_sc)" stroke-width="14" fill="none" stroke-linecap="round"/>
<path d="M30 100 C 28 82, 36 70, 50 66 C 62 70, 70 80, 70 100 Z" fill="url(#mta_gs_sc)" stroke="#0a0e08" stroke-width=".7"/>
<path d="M18 30 C 4 30, 2 52, 14 58 C 20 60, 26 54, 26 46 Z M 82 30 C 96 30, 98 52, 86 58 C 80 60, 74 54, 74 46 Z" fill="url(#mta_gs_sk)" stroke="#1a140e" stroke-width=".7"/>
<path d="M30 34 C 28 18, 72 18, 70 34 C 72 46, 64 54, 58 56 L 42 56 C 36 54, 28 46, 30 34 Z" fill="url(#mta_gs_sk)" stroke="#1a140e" stroke-width=".8"/>
<path d="M44 52 C 42 66, 44 78, 40 88 C 38 92, 42 96, 46 92 C 50 84, 52 72, 56 52 Z" fill="url(#mta_gs_sk)" stroke="#1a140e" stroke-width=".7"/>
<path d="M44 60 h 9 M 43 66 h 9 M 43 72 h 8 M 42 78 h 7 M 41 84 h 6" stroke="#1a140e" stroke-width=".6" opacity=".6"/>
<path d="M38 52 C 32 58, 26 66, 28 74 C 30 70, 34 64, 40 58 Z M 62 52 C 68 58, 74 66, 72 74 C 70 70, 66 64, 60 58 Z" fill="url(#mta_gs_dia)" stroke="#2a6a9a" stroke-width=".5"/>
<path d="M36 36 C 39 32, 44 33, 45 37 C 42 39, 38 39, 36 36 Z M 64 36 C 61 32, 56 33, 55 37 C 58 39, 62 39, 64 36 Z" fill="#9af0ff"/>
<path d="M40 34 v 4 M 60 34 v 4" stroke="#0a1a2a" stroke-width="1.6" stroke-linecap="round"/>
<path d="M34 30 L 45 34 M 66 30 L 55 34" stroke="#1a140e" stroke-width="1.6"/>
<path d="M44 24 l 6 -6 l 6 6 l -6 6 Z" fill="url(#mta_gs_dia)" stroke="#2a6a9a" stroke-width=".5"/>`;
  ART.vl_wg_amazon = `<defs>
  <linearGradient id="mta_mp_fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8603a"/><stop offset="1" stop-color="#5a1a0a"/></linearGradient>
  <linearGradient id="mta_mp_jg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a3a1a"/><stop offset="1" stop-color="#0a1a0a"/></linearGradient>
</defs>
<rect width="100" height="100" fill="url(#mta_mp_jg)" opacity=".5"/>
<path d="M0 30 C 8 20, 16 26, 14 36 C 22 30, 26 40, 18 46 L 0 50 Z M 100 24 C 92 16, 82 24, 86 32 C 78 30, 76 42, 84 44 L 100 48 Z" fill="#2a5a2a"/>
<path d="M4 34 l 6 4 M 92 30 l -6 4" stroke="#4a8a3a" stroke-width="1"/>
<path d="M12 100 C 8 70, 22 42, 50 40 C 78 42, 92 70, 88 100 Z" fill="url(#mta_mp_fur)" stroke="#2a0a04" stroke-width=".8"/>
<path d="M20 60 l 4 6 M 18 72 l 5 5 M 80 60 l -4 6 M 82 72 l -5 5 M 30 50 l 2 6 M 70 50 l -2 6" stroke="#3a0a04" stroke-width="1.4" stroke-linecap="round"/>
<path d="M10 70 C 4 76, 2 86, 6 92 L 10 88 L 12 94 L 16 88 Z M 90 70 C 96 76, 98 86, 94 92 L 90 88 L 88 94 L 84 88 Z" fill="#3a1a0e"/>
<path d="M6 92 l -2 4 M 10 94 l 0 4 M 94 92 l 2 4 M 90 94 l 0 4" stroke="#e8dcc0" stroke-width="1.4" stroke-linecap="round"/>
<path d="M36 34 C 36 18, 64 18, 64 34 C 64 44, 58 48, 50 48 C 42 48, 36 44, 36 34 Z" fill="url(#mta_mp_fur)" stroke="#2a0a04" stroke-width=".8"/>
<path d="M42 32 C 44 26, 56 26, 58 32 C 56 37, 44 37, 42 32 Z" fill="#fff0a0"/><circle cx="50" cy="32" r="2.6" fill="#2a0a00"/><circle cx="51" cy="31" r=".8" fill="#fff"/>
<path d="M40 27 C 44 24, 56 24, 60 27" stroke="#2a0a04" stroke-width="1.6" fill="none"/>
<path d="M46 42 C 48 44, 52 44, 54 42" stroke="#2a0a04" stroke-width="1" fill="none"/>
<path d="M32 64 C 34 56, 66 56, 68 64 C 68 78, 58 86, 50 86 C 42 86, 32 78, 32 64 Z" fill="#2a0408" stroke="#1a0004" stroke-width=".8"/>
<path d="M34 64 L 37 72 L 40 64 L 43 73 L 46 64 L 49 74 L 52 64 L 55 73 L 58 64 L 61 72 L 64 64 Z" fill="#fff6e0"/>
<path d="M38 84 L 41 77 L 44 84 M 50 86 L 52 78 L 54 86 M 58 84 L 60 77 L 63 83" fill="#fff6e0"/>
<path d="M44 72 C 46 78, 54 78, 56 72" stroke="#c8203a" stroke-width="2" fill="none" opacity=".7"/>`;
  ART.vl_wg_mexico = `<defs>
  <linearGradient id="mta_qz_f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5affb0"/><stop offset=".5" stop-color="#1aa070"/><stop offset="1" stop-color="#0a4a3a"/></linearGradient>
  <linearGradient id="mta_qz_sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3ac0a0"/><stop offset="1" stop-color="#0a4a40"/></linearGradient>
  <radialGradient id="mta_qz_sun" cx="50" cy="44" r="46" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd85a" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="50" cy="44" r="46" fill="url(#mta_qz_sun)"/>
<path d="M18 100 L 24 84 L 76 84 L 82 100 Z M 26 84 L 30 72 L 70 72 L 74 84 Z" fill="#6a5a3a" stroke="#2a2010" stroke-width=".6"/>
<path d="M30 78 h 40 M 22 92 h 56" stroke="#2a2010" stroke-width=".6"/>
<g fill="url(#mta_qz_f)" stroke="#063a2a" stroke-width=".5">
  <path d="M50 30 C 30 10, 10 14, 6 30 C 18 24, 28 26, 40 36 Z"/><path d="M50 30 C 70 10, 90 14, 94 30 C 82 24, 72 26, 60 36 Z"/>
  <path d="M44 34 C 26 30, 10 38, 8 52 C 20 42, 30 42, 42 44 Z"/><path d="M56 34 C 74 30, 90 38, 92 52 C 80 42, 70 42, 58 44 Z"/>
  <path d="M50 26 C 44 10, 46 2, 50 0 C 54 2, 56 10, 50 26 Z"/>
</g>
<g fill="#ff3a5a"><circle cx="12" cy="28" r="1.4"/><circle cx="88" cy="28" r="1.4"/><circle cx="12" cy="48" r="1.4"/><circle cx="88" cy="48" r="1.4"/><circle cx="50" cy="6" r="1.4"/></g>
<path d="M36 80 C 30 66, 34 56, 44 52 C 40 62, 46 70, 56 72 C 66 74, 70 66, 64 58" stroke="url(#mta_qz_sc)" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M36 46 C 34 32, 66 32, 64 46 C 64 52, 60 56, 56 58 L 44 58 C 40 56, 36 52, 36 46 Z" fill="url(#mta_qz_sc)" stroke="#063a2a" stroke-width=".8"/>
<path d="M40 54 C 44 64, 56 64, 60 54 L 58 60 C 54 64, 46 64, 42 60 Z" fill="#3a0a14"/>
<path d="M42 55 l 1.5 4 l 1.5 -3.5 M 58 55 l -1.5 4 l -1.5 -3.5" fill="#fffaf0"/>
<path d="M40 44 C 42 40, 47 41, 48 45 C 45 47, 41 47, 40 44 Z M 60 44 C 58 40, 53 41, 52 45 C 55 47, 59 47, 60 44 Z" fill="#ffe24a"/>
<path d="M44 42 v 4 M 56 42 v 4" stroke="#1a0a00" stroke-width="1.3" stroke-linecap="round"/>
<path d="M50 62 L 52 68 L 50 66 L 48 68 Z" fill="#ff3a5a"/>
<path d="M42 38 h 16" stroke="#ffd04a" stroke-width="1.4"/>`;
  ART.vl_wg_bacmy = `<defs>
  <linearGradient id="mta_tb_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1a3a"/><stop offset="1" stop-color="#3a3a5a"/></linearGradient>
  <linearGradient id="mta_tb_w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a4a"/><stop offset="1" stop-color="#0a0a14"/></linearGradient>
  <linearGradient id="mta_tb_red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e83a2a"/><stop offset="1" stop-color="#8a1a0a"/></linearGradient>
</defs>
<rect width="100" height="100" fill="url(#mta_tb_sky)" opacity=".7"/>
<path d="M0 20 C 10 10, 24 14, 26 22 C 32 16, 42 18, 42 26 L 0 30 Z M 100 18 C 90 10, 76 14, 74 22 C 68 16, 58 18, 58 26 L 100 30 Z" fill="#4a4a62" opacity=".8"/>
<path d="M50 50 C 34 36, 14 32, 0 40 L 6 46 L 0 52 L 8 54 L 2 62 L 14 60 L 10 68 L 24 62 C 34 60, 42 60, 50 64 Z" fill="url(#mta_tb_w)" stroke="#000" stroke-width=".5"/>
<path d="M50 50 C 66 36, 86 32, 100 40 L 94 46 L 100 52 L 92 54 L 98 62 L 86 60 L 90 68 L 76 62 C 66 60, 58 60, 50 64 Z" fill="url(#mta_tb_w)" stroke="#000" stroke-width=".5"/>
<g fill="none" stroke-width="1.6"><path d="M10 46 L 40 52" stroke="#e8e8f0"/><path d="M90 46 L 60 52" stroke="#e8e8f0"/><path d="M12 56 L 40 58" stroke="url(#mta_tb_red)"/><path d="M88 56 L 60 58" stroke="url(#mta_tb_red)"/></g>
<path d="M40 100 L 42 64 C 44 58, 56 58, 58 64 L 60 100 Z" fill="url(#mta_tb_w)" stroke="#000" stroke-width=".6"/>
<path d="M44 70 h 12 M 44 78 h 12 M 45 86 h 10" stroke="url(#mta_tb_red)" stroke-width="2"/>
<path d="M50 70 l -3 4 l 3 4 l 3 -4 Z M 50 84 l -3 4 l 3 4 l 3 -4 Z" fill="#ffe24a"/>
<path d="M38 30 C 38 18, 62 18, 62 30 C 62 40, 56 46, 50 48 C 44 46, 38 40, 38 30 Z" fill="url(#mta_tb_w)" stroke="#000" stroke-width=".6"/>
<path d="M36 22 L 32 10 L 40 18 L 42 6 L 46 18 L 50 4 L 54 18 L 58 6 L 60 18 L 68 10 L 64 22" fill="url(#mta_tb_red)" stroke="#3a0a00" stroke-width=".5"/>
<path d="M44 34 C 46 40, 50 50, 50 54 C 50 50, 54 40, 56 34 Z" fill="#e8b02a" stroke="#6a4006" stroke-width=".5"/>
<path d="M40 30 C 42 27, 46 27, 47 30 C 45 32, 42 32, 40 30 Z M 60 30 C 58 27, 54 27, 53 30 C 55 32, 58 32, 60 30 Z" fill="#fff"/>
<circle cx="44" cy="30" r="1" fill="#000"/><circle cx="56" cy="30" r="1" fill="#000"/>
<path d="M40 26 h 8 M 52 26 h 8" stroke="#e8e8f0" stroke-width="1"/>
<path d="M22 0 L 18 14 L 24 14 L 16 30" stroke="#ffe65a" stroke-width="1.8" fill="none" stroke-linejoin="round"/>
<path d="M80 0 L 84 12 L 78 12 L 86 28" stroke="#ffe65a" stroke-width="1.8" fill="none" stroke-linejoin="round"/>`;
  ART.vl_wg_uc = `<defs>
  <linearGradient id="mta_rs_b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff4a4a"/><stop offset=".17" stop-color="#ffa02a"/><stop offset=".33" stop-color="#ffe24a"/><stop offset=".5" stop-color="#4ad06a"/><stop offset=".67" stop-color="#3aa0ff"/><stop offset=".83" stop-color="#6a4aff"/><stop offset="1" stop-color="#c84aff"/></linearGradient>
  <linearGradient id="mta_rs_oc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8501a"/><stop offset="1" stop-color="#5a1a0a"/></linearGradient>
  <radialGradient id="mta_rs_glow" cx="50" cy="40" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffffff" stop-opacity=".25"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></radialGradient>
</defs>
<rect y="70" width="100" height="30" fill="url(#mta_rs_oc)"/>
<path d="M0 74 C 20 70, 40 76, 60 72 S 90 70, 100 74" stroke="#e8904a" stroke-width="1" fill="none"/>
<path d="M60 78 C 66 66, 82 66, 88 78 Z" fill="#a83a14"/>
<g fill="#fff4d0" opacity=".85"><circle cx="10" cy="86" r="1"/><circle cx="16" cy="90" r="1"/><circle cx="22" cy="86" r="1"/><circle cx="76" cy="92" r="1"/><circle cx="82" cy="88" r="1"/><circle cx="88" cy="92" r="1"/><circle cx="30" cy="94" r="1"/><circle cx="36" cy="96" r="1"/></g>
<circle cx="50" cy="40" r="50" fill="url(#mta_rs_glow)"/>
<path d="M4 96 C 10 70, 30 80, 36 60 C 42 40, 20 30, 30 18" stroke="url(#mta_rs_b)" stroke-width="16" fill="none" stroke-linecap="round"/>
<path d="M4 96 C 10 70, 30 80, 36 60 C 42 40, 20 30, 30 18" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="1 5" opacity=".25"/>
<path d="M24 22 C 26 6, 62 4, 70 16 C 76 24, 70 34, 60 36 L 36 34 C 28 32, 22 28, 24 22 Z" fill="url(#mta_rs_b)" stroke="#2a0a3a" stroke-width=".8"/>
<path d="M44 32 C 52 36, 62 36, 70 30 L 72 36 C 62 42, 50 40, 44 36 Z" fill="#2a0a3a"/>
<path d="M50 33 l 1.5 4 l 1.5 -3.5 M 62 33 l 1 3.5 l 1.5 -3.5" fill="#fff"/>
<g fill="#fff"><circle cx="46" cy="16" r="1"/><circle cx="52" cy="13" r="1"/><circle cx="58" cy="15" r="1"/><circle cx="40" cy="20" r="1"/><circle cx="64" cy="20" r="1"/></g>
<path d="M48 20 C 51 17, 56 18, 57 22 C 54 24, 50 24, 48 20 Z" fill="#fffbe0"/><circle cx="53" cy="21" r="1.4" fill="#1a0a2a"/>
<path d="M70 24 L 84 24 M 80 22 L 86 20 M 80 26 L 86 28" stroke="#ff4a8a" stroke-width="1"/>
<g stroke="#fff" stroke-width="1" opacity=".7"><path d="M80 50 v 6 M 77 53 h 6 M 14 40 v 4 M 12 42 h 4 M 90 10 v 4 M 88 12 h 4"/></g>`;
  ART.vl_ww_medusa = `<defs>
  <linearGradient id="mta_md_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8d0a0"/><stop offset="1" stop-color="#5a7a4a"/></linearGradient>
  <linearGradient id="mta_md_sn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ac04a"/><stop offset="1" stop-color="#1a4a14"/></linearGradient>
  <linearGradient id="mta_md_st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8e2d4"/><stop offset="1" stop-color="#8a8274"/></linearGradient>
</defs>
<path d="M6 100 V 60 h 10 V 100 Z M 84 100 V 56 h 10 V 100 Z" fill="url(#mta_md_st)" opacity=".6"/>
<path d="M4 60 h 14 M 82 56 h 14" stroke="#c8c0b0" stroke-width="2"/>
<path d="M20 100 C 20 80, 34 70, 50 70 C 66 70, 80 80, 80 100 Z" fill="#e8e2d4" stroke="#5a5244" stroke-width=".7"/>
<path d="M36 74 C 40 86, 44 92, 50 100 M 64 74 C 60 86, 56 92, 50 100" stroke="#a8a090" stroke-width="1" fill="none"/>
<circle cx="50" cy="74" r="2.6" fill="#d8a02a"/>
<g fill="none" stroke="url(#mta_md_sn)" stroke-width="4.2" stroke-linecap="round">
  <path d="M36 30 C 26 26, 22 14, 28 8"/><path d="M42 24 C 38 14, 42 6, 48 4"/><path d="M58 24 C 62 14, 58 6, 52 4"/><path d="M64 30 C 74 26, 78 14, 72 8"/>
  <path d="M34 38 C 22 38, 14 30, 14 22"/><path d="M66 38 C 78 38, 86 30, 86 22"/><path d="M34 48 C 22 52, 14 48, 10 40"/><path d="M66 48 C 78 52, 86 48, 90 40"/>
</g>
<g fill="#4a8a2a" stroke="#0a2a08" stroke-width=".4"><ellipse cx="28" cy="7" rx="3" ry="2.2"/><ellipse cx="48" cy="3.6" rx="3" ry="2.2"/><ellipse cx="52" cy="3.6" rx="3" ry="2.2"/><ellipse cx="72" cy="7" rx="3" ry="2.2"/><ellipse cx="14" cy="21" rx="2.2" ry="3"/><ellipse cx="86" cy="21" rx="2.2" ry="3"/><ellipse cx="10" cy="39" rx="2.2" ry="3"/><ellipse cx="90" cy="39" rx="2.2" ry="3"/></g>
<g fill="#ff2a2a"><circle cx="27" cy="6.4" r=".6"/><circle cx="47" cy="3" r=".6"/><circle cx="53" cy="3" r=".6"/><circle cx="73" cy="6.4" r=".6"/></g>
<path d="M36 42 C 36 28, 64 28, 64 42 C 64 56, 58 66, 50 68 C 42 66, 36 56, 36 42 Z" fill="url(#mta_md_sk)" stroke="#2a3a1a" stroke-width=".8"/>
<path d="M39 44 C 42 40, 46 41, 47 45 C 44 47, 41 47, 39 44 Z M 61 44 C 58 40, 54 41, 53 45 C 56 47, 59 47, 61 44 Z" fill="#ffe24a"/>
<path d="M43 42 v 4.4 M 57 42 v 4.4" stroke="#0a1a00" stroke-width="1.1" stroke-linecap="round"/>
<path d="M38 39 L 47 41 M 62 39 L 53 41" stroke="#2a3a1a" stroke-width="1.2"/>
<path d="M45 58 C 48 60, 52 60, 55 58" stroke="#5a1a2a" stroke-width="1.6" fill="none"/>
<path d="M48 50 L 50 53 L 52 50" stroke="#2a3a1a" stroke-width=".7" fill="none"/>`;
  ART.vl_ww_kraken = `<defs>
  <linearGradient id="mta_kr_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c85a6a"/><stop offset="1" stop-color="#5a1a2a"/></linearGradient>
  <linearGradient id="mta_kr_sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a4a6a"/><stop offset="1" stop-color="#0a1a2a"/></linearGradient>
</defs>
<rect width="100" height="100" fill="url(#mta_kr_sea)" opacity=".6"/>
<path d="M62 30 L 66 10 L 70 30 Z M 58 30 h 16 L 72 36 h -12 Z" fill="#3a2a1a" stroke="#120a04" stroke-width=".5"/><path d="M66 10 L 78 22 L 66 22" fill="#d8ccb0" opacity=".9"/>
<g fill="none" stroke="url(#mta_kr_sk)" stroke-width="7" stroke-linecap="round">
  <path d="M30 70 C 16 66, 8 50, 14 38 C 18 32, 24 36, 22 42"/><path d="M70 70 C 84 66, 94 52, 86 40"/>
  <path d="M38 76 C 30 86, 16 90, 8 84"/><path d="M62 76 C 72 86, 86 90, 94 82"/>
  <path d="M60 52 C 68 44, 70 36, 66 32"/>
</g>
<g fill="#f4c8d0" opacity=".85"><circle cx="13" cy="46" r="1.2"/><circle cx="15" cy="54" r="1.2"/><circle cx="20" cy="62" r="1.2"/><circle cx="86" cy="50" r="1.2"/><circle cx="82" cy="60" r="1.2"/><circle cx="20" cy="88" r="1.2"/><circle cx="80" cy="88" r="1.2"/></g>
<path d="M30 52 C 26 22, 74 22, 70 52 C 70 66, 62 78, 50 78 C 38 78, 30 66, 30 52 Z" fill="url(#mta_kr_sk)" stroke="#2a0a14" stroke-width=".8"/>
<path d="M34 34 C 40 28, 60 28, 66 34" stroke="#2a0a14" stroke-width=".8" fill="none" opacity=".5"/>
<path d="M36 54 C 38 48, 46 48, 47 54 C 45 58, 38 58, 36 54 Z M 64 54 C 62 48, 54 48, 53 54 C 55 58, 62 58, 64 54 Z" fill="#ffe24a"/>
<rect x="40" y="51" width="3.4" height="6" rx="1.4" fill="#1a0000"/><rect x="56.6" y="51" width="3.4" height="6" rx="1.4" fill="#1a0000"/>
<path d="M0 90 C 14 84, 24 96, 40 90 S 66 84, 80 92 S 96 90, 100 88 L 100 100 L 0 100 Z" fill="#14304a"/>
<path d="M0 92 C 16 88, 26 98, 42 92" stroke="#7ac0e0" stroke-width=".8" fill="none" opacity=".7"/>`;
  ART.vl_ww_babayaga = `<defs>
  <linearGradient id="mta_by_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8b89a"/><stop offset="1" stop-color="#6a5a44"/></linearGradient>
  <linearGradient id="mta_by_sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a2a2a"/><stop offset="1" stop-color="#3a0a0a"/></linearGradient>
  <linearGradient id="mta_by_wd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a4a2a"/><stop offset="1" stop-color="#3a2410"/></linearGradient>
</defs>
<g opacity=".7"><path d="M72 20 L 92 20 L 94 34 L 70 34 Z" fill="url(#mta_by_wd)"/><path d="M68 22 L 82 10 L 96 22 Z" fill="#4a3018"/><rect x="78" y="24" width="6" height="6" fill="#ffd060"/>
<path d="M76 34 L 74 44 L 70 46 M 74 44 L 76 47 M 88 34 L 90 44 L 94 46 M 90 44 L 88 47" stroke="#e8b040" stroke-width="1.2" fill="none"/></g>
<path d="M10 100 C 10 80, 26 70, 50 70 C 74 70, 90 80, 90 100 Z" fill="#3a2a3a" stroke="#120a12" stroke-width=".7"/>
<path d="M26 100 L 30 82 L 70 82 L 74 100 Z" fill="url(#mta_by_wd)" stroke="#1a1006" stroke-width=".6"/>
<path d="M30 84 h 40 M 28 92 h 44" stroke="#1a1006" stroke-width=".6"/>
<path d="M14 96 L 34 50" stroke="#5a3a1a" stroke-width="3" stroke-linecap="round"/>
<path d="M30 30 C 20 40, 18 64, 26 76 C 34 72, 66 72, 74 76 C 82 64, 80 40, 70 30 C 64 22, 36 22, 30 30 Z" fill="url(#mta_by_sc)" stroke="#1a0404" stroke-width=".7"/>
<g fill="#e8c040" opacity=".8"><circle cx="30" cy="50" r="1.4"/><circle cx="70" cy="50" r="1.4"/><circle cx="28" cy="62" r="1.4"/><circle cx="72" cy="62" r="1.4"/><path d="M48 28 l 2 -3 l 2 3 l -2 3 Z"/></g>
<path d="M38 44 C 38 32, 62 32, 62 44 C 62 58, 56 66, 50 66 C 44 66, 38 58, 38 44 Z" fill="url(#mta_by_sk)" stroke="#2a1a0a" stroke-width=".8"/>
<path d="M40 40 C 42 36, 46 36, 48 38 M 52 38 C 54 36, 58 36, 60 40 M 42 60 C 46 62, 54 62, 58 60" stroke="#4a3a24" stroke-width=".7" fill="none"/>
<circle cx="44" cy="45" r="2" fill="#fff6c0"/><circle cx="56" cy="45" r="2" fill="#fff6c0"/><circle cx="44" cy="45" r="1" fill="#1a3a0a"/><circle cx="56" cy="45" r="1" fill="#1a3a0a"/>
<path d="M50 44 C 52 50, 56 54, 52 56 C 50 57, 48 56, 49 54" fill="url(#mta_by_sk)" stroke="#2a1a0a" stroke-width=".7"/>
<path d="M44 59 C 46 62, 54 62, 56 59" stroke="#2a0a0a" stroke-width="1.2" fill="none"/><path d="M47 60 v 2 M 53 60 v 2" stroke="#e8e0c0" stroke-width="1"/>
<path d="M40 40 C 36 44, 34 52, 36 58 M 60 40 C 64 44, 66 52, 64 58" stroke="#d8d0c0" stroke-width="2" fill="none" opacity=".8"/>`;
  ART.vl_ww_sphinx = `<defs>
  <linearGradient id="mta_sp_st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c88a"/><stop offset="1" stop-color="#8a6a3a"/></linearGradient>
  <linearGradient id="mta_sp_ne" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a4aaa"/><stop offset=".5" stop-color="#e8c040"/><stop offset="1" stop-color="#2a4aaa"/></linearGradient>
  <linearGradient id="mta_sp_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a4a" stop-opacity=".5"/><stop offset="1" stop-color="#ff9a4a" stop-opacity="0"/></linearGradient>
</defs>
<rect width="100" height="70" fill="url(#mta_sp_sky)"/>
<path d="M70 70 L 86 40 L 100 70 Z M 0 70 L 10 52 L 22 70 Z" fill="#b08a4a" opacity=".6"/>
<path d="M12 100 C 12 80, 26 70, 50 70 C 74 70, 88 80, 88 100 Z" fill="url(#mta_sp_st)" stroke="#4a3a1a" stroke-width=".7"/>
<path d="M22 50 C 20 24, 80 24, 78 50 L 84 80 C 70 76, 64 72, 62 64 L 38 64 C 36 72, 30 76, 16 80 Z" fill="url(#mta_sp_ne)" stroke="#1a2a5a" stroke-width=".7"/>
<g stroke="#1a2a5a" stroke-width="2" opacity=".75"><path d="M22 56 L 18 74 M 28 54 L 26 72 M 78 56 L 82 74 M 72 54 L 74 72"/></g>
<path d="M36 44 C 36 30, 64 30, 64 44 C 64 58, 58 66, 50 66 C 42 66, 36 58, 36 44 Z" fill="url(#mta_sp_st)" stroke="#4a3a1a" stroke-width=".8"/>
<path d="M34 36 C 36 26, 64 26, 66 36 L 64 40 C 58 36, 42 36, 36 40 Z" fill="url(#mta_sp_ne)" stroke="#1a2a5a" stroke-width=".6"/>
<path d="M47 28 C 47 22, 53 22, 53 28 L 52 32 L 48 32 Z" fill="#e8c040" stroke="#6a4a06" stroke-width=".5"/>
<path d="M39 46 C 42 43, 46 43, 47 46 C 45 48, 41 48, 39 46 Z M 61 46 C 58 43, 54 43, 53 46 C 55 48, 59 48, 61 46 Z" fill="#fff"/>
<circle cx="43.5" cy="46" r="1.2" fill="#1a0a00"/><circle cx="56.5" cy="46" r="1.2" fill="#1a0a00"/>
<path d="M36 46 L 39 46 M 47 46 L 49 49 M 64 46 L 61 46" stroke="#1a2a5a" stroke-width="1.2"/>
<path d="M50 50 L 48 56 L 52 56" stroke="#4a3a1a" stroke-width=".7" fill="none"/>
<path d="M45 60 C 48 61, 52 61, 55 60" stroke="#5a2a1a" stroke-width="1.2" fill="none"/>
<path d="M47 66 L 46 76 L 54 76 L 53 66 Z" fill="url(#mta_sp_ne)" stroke="#1a2a5a" stroke-width=".5"/>
<path d="M44 40 L 48 38 M 56 38 L 60 40" stroke="#1a2a5a" stroke-width="1.2"/>`;
  ART.vl_ww_boitata = `<defs>
  <linearGradient id="mta_bt_f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset=".4" stop-color="#ff9a2a"/><stop offset="1" stop-color="#c0200a"/></linearGradient>
  <radialGradient id="mta_bt_g" cx="50" cy="40" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff7a1a" stop-opacity=".45"/><stop offset="1" stop-color="#ff7a1a" stop-opacity="0"/></radialGradient>
</defs>
<rect width="100" height="100" fill="#0a1a0a" opacity=".5"/>
<circle cx="50" cy="40" r="50" fill="url(#mta_bt_g)"/>
<path d="M0 60 C 6 50, 14 56, 12 66 L 0 70 Z M 100 56 C 94 46, 84 52, 88 62 L 100 66 Z M 0 100 V 80 C 10 76, 14 86, 10 100 Z" fill="#1a4a1a"/>
<path d="M90 100 C 70 98, 60 86, 72 78 C 84 70, 88 60, 76 54 C 64 48, 46 58, 36 50" stroke="url(#mta_bt_f)" stroke-width="13" fill="none" stroke-linecap="round"/>
<path d="M90 100 C 70 98, 60 86, 72 78 C 84 70, 88 60, 76 54 C 64 48, 46 58, 36 50" stroke="#fff6c0" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>
<g fill="#ffcf5a"><path d="M66 90 c -2 -6 2 -10 4 -12 c 0 4 4 6 2 12 Z"/><path d="M84 66 c -2 -6 2 -10 4 -12 c 0 4 4 6 2 12 Z"/><path d="M58 52 c -2 -6 2 -10 4 -12 c 0 4 4 6 2 12 Z"/></g>
<path d="M14 40 C 14 22, 50 18, 54 34 C 56 46, 46 54, 34 54 C 22 54, 14 50, 14 40 Z" fill="url(#mta_bt_f)" stroke="#6a1a00" stroke-width=".8"/>
<path d="M18 30 C 21 22, 32 22, 34 32 C 32 38, 22 38, 18 30 Z" fill="#fffbe0"/><circle cx="26" cy="30" r="4.2" fill="#3a0a00"/><circle cx="27.4" cy="28.6" r="1.4" fill="#fff"/>
<path d="M36 30 C 38 22, 50 24, 50 32 C 48 38, 38 38, 36 30 Z" fill="#fffbe0"/><circle cx="43" cy="31" r="3.6" fill="#3a0a00"/><circle cx="44.2" cy="29.8" r="1.2" fill="#fff"/>
<path d="M20 46 C 28 52, 44 52, 52 44" stroke="#6a1a00" stroke-width="1.4" fill="none"/>
<path d="M22 48 l 1.5 4 l 1.5 -3.5 M 46 48 l 1.5 3.5 l 1.5 -4" fill="#fff"/>
<path d="M14 20 c -2 -8 4 -12 6 -14 c 0 6 6 8 4 14 Z M 40 14 c -2 -8 4 -12 6 -14 c 0 6 6 8 4 14 Z" fill="#ffcf5a"/>`;
  ART.vl_ww_chupacabra = `<defs>
  <linearGradient id="mta_cc_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a8a7a"/><stop offset="1" stop-color="#2a3428"/></linearGradient>
  <linearGradient id="mta_cc_sp" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#4a2a5a"/><stop offset="1" stop-color="#c84aff"/></linearGradient>
  <radialGradient id="mta_cc_moon" cx="20" cy="18" r="14" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e8f0ff"/><stop offset="1" stop-color="#8aa0ff" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="20" cy="18" r="14" fill="url(#mta_cc_moon)"/><circle cx="20" cy="18" r="6" fill="#eef2ff"/>
<path d="M0 100 L 0 84 L 10 78 L 16 84 L 24 74 L 30 82 L 30 100 Z M 100 100 V 80 L 90 74 L 84 80 L 76 72 L 72 84 V 100 Z" fill="#3a5a3a" opacity=".7"/>
<path d="M14 100 C 14 80, 30 64, 50 62 C 70 64, 86 80, 86 100 Z" fill="url(#mta_cc_sk)" stroke="#0a0e08" stroke-width=".7"/>
<g fill="url(#mta_cc_sp)" stroke="#2a0a3a" stroke-width=".4"><path d="M34 66 L 30 48 L 40 62 Z"/><path d="M42 62 L 42 42 L 48 60 Z"/><path d="M52 60 L 58 42 L 58 62 Z"/><path d="M62 62 L 70 48 L 66 66 Z"/><path d="M26 74 L 18 58 L 30 70 Z"/><path d="M74 74 L 82 58 L 70 70 Z"/></g>
<path d="M30 46 L 22 30 L 36 38 Z M 70 46 L 78 30 L 64 38 Z" fill="url(#mta_cc_sk)" stroke="#0a0e08" stroke-width=".6"/>
<path d="M32 50 C 30 36, 70 36, 68 50 C 68 60, 62 68, 50 72 C 38 68, 32 60, 32 50 Z" fill="url(#mta_cc_sk)" stroke="#0a0e08" stroke-width=".8"/>
<path d="M36 48 C 38 42, 46 43, 47 49 C 44 52, 38 52, 36 48 Z M 64 48 C 62 42, 54 43, 53 49 C 56 52, 62 52, 64 48 Z" fill="#ff2a3a"/>
<ellipse cx="42" cy="48" rx="1" ry="2.6" fill="#1a0000"/><ellipse cx="58" cy="48" rx="1" ry="2.6" fill="#1a0000"/>
<path d="M42 62 C 46 66, 54 66, 58 62 C 56 70, 44 70, 42 62 Z" fill="#1a0408"/>
<path d="M44 63 L 45 70 L 46.5 63.6 M 56 63 L 55 70 L 53.5 63.6" fill="#fff"/>
<ellipse cx="47" cy="58" rx="1" ry=".7" fill="#0a0e08"/><ellipse cx="53" cy="58" rx="1" ry=".7" fill="#0a0e08"/>`;
  ART.vl_ww_wendigo = `<defs>
  <linearGradient id="mta_wg_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8eef4"/><stop offset="1" stop-color="#8a96a4"/></linearGradient>
  <linearGradient id="mta_wg_fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a44"/><stop offset="1" stop-color="#0e0e14"/></linearGradient>
  <linearGradient id="mta_wg_ant" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#6a5a4a"/><stop offset="1" stop-color="#c8b8a0"/></linearGradient>
</defs>
<g fill="#e8f2ff" opacity=".8"><circle cx="10" cy="60" r="1"/><circle cx="20" cy="80" r=".8"/><circle cx="88" cy="64" r="1"/><circle cx="80" cy="86" r=".8"/><circle cx="6" cy="90" r=".7"/><circle cx="94" cy="44" r=".7"/></g>
<path d="M4 100 V 60 L 8 70 L 12 56 L 16 100 Z M 96 100 V 58 L 92 68 L 88 54 L 84 100 Z" fill="#1a2a2a" opacity=".7"/>
<g fill="none" stroke="url(#mta_wg_ant)" stroke-width="2.8" stroke-linecap="round">
  <path d="M38 30 C 30 20, 22 14, 14 4 M 30 20 L 20 20 M 24 12 L 26 2 M 34 26 L 26 30"/>
  <path d="M62 30 C 70 20, 78 14, 86 4 M 70 20 L 80 20 M 76 12 L 74 2 M 66 26 L 74 30"/>
</g>
<path d="M18 100 C 18 78, 32 66, 50 66 C 68 66, 82 78, 82 100 Z" fill="url(#mta_wg_fur)" stroke="#000" stroke-width=".7"/>
<path d="M36 70 C 40 80, 44 90, 50 100 M 64 70 C 60 80, 56 90, 50 100 M 30 76 C 36 84, 38 92, 40 100 M 70 76 C 64 84, 62 92, 60 100" stroke="#8a96a4" stroke-width="1.2" fill="none" opacity=".6"/>
<path d="M38 36 C 36 26, 64 26, 62 36 L 60 56 C 58 64, 54 70, 50 70 C 46 70, 42 64, 40 56 Z" fill="url(#mta_wg_sk)" stroke="#2a3038" stroke-width=".8"/>
<path d="M41 40 C 42 36, 47 36, 48 41 C 47 45, 42 45, 41 40 Z M 59 40 C 58 36, 53 36, 52 41 C 53 45, 58 45, 59 40 Z" fill="#0a0e14"/>
<circle cx="44.5" cy="40.5" r="1.2" fill="#7affff"/><circle cx="55.5" cy="40.5" r="1.2" fill="#7affff"/>
<path d="M48 52 L 50 48 L 52 52 Z" fill="#2a3038"/>
<path d="M44 60 C 47 63, 53 63, 56 60 M 45 60 v 3 M 48 61 v 3 M 52 61 v 3 M 55 60 v 3" stroke="#2a3038" stroke-width=".8" fill="none"/>
<path d="M38 36 C 34 30, 30 30, 28 34 M 62 36 C 66 30, 70 30, 72 34" stroke="#c8d0d8" stroke-width="1.4" fill="none"/>`;
  /* ---------- v2.3 · Đông Nam Á: 8 boss khu vực ---------- */
  ART.b_thanve = `<defs>
  <linearGradient id="mta_av_st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8a888"/><stop offset="1" stop-color="#5a4a34"/></linearGradient>
  <linearGradient id="mta_av_moss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a9a4a"/><stop offset="1" stop-color="#2a4a1a"/></linearGradient>
</defs>
<path d="M0 100 V 40 L 10 30 L 20 40 V 100 Z M 80 100 V 40 L 90 28 L 100 40 V 100 Z" fill="#4a4030" opacity=".7"/>
<path d="M4 40 L 10 22 L 16 40 M 84 40 L 90 20 L 96 40" fill="#5a5040" opacity=".7"/>
<path d="M14 100 C 14 80, 28 68, 50 68 C 72 68, 86 80, 86 100 Z" fill="url(#mta_av_st)" stroke="#2a2014" stroke-width=".8"/>
<path d="M30 72 C 36 80, 64 80, 70 72 L 66 84 C 58 88, 42 88, 34 84 Z" fill="#8a7a5a" stroke="#2a2014" stroke-width=".6"/>
<g fill="#2a2014" opacity=".5"><circle cx="40" cy="80" r="1"/><circle cx="50" cy="82" r="1"/><circle cx="60" cy="80" r="1"/></g>
<path d="M32 34 L 50 4 L 68 34 Z" fill="url(#mta_av_st)" stroke="#2a2014" stroke-width=".7"/>
<path d="M38 26 h 24 M 42 18 h 16 M 46 11 h 8" stroke="#2a2014" stroke-width=".8"/>
<path d="M34 40 C 34 30, 66 30, 66 40 L 64 60 C 62 68, 56 72, 50 72 C 44 72, 38 68, 36 60 Z" fill="url(#mta_av_st)" stroke="#2a2014" stroke-width=".9"/>
<path d="M38 46 C 41 43, 46 44, 47 47 C 44 48, 40 48, 38 46 Z M 62 46 C 59 43, 54 44, 53 47 C 56 48, 60 48, 62 46 Z" fill="#ffd04a"/>
<path d="M37 42 C 41 40, 45 40, 47 43 M 63 42 C 59 40, 55 40, 53 43" stroke="#2a2014" stroke-width="1.2" fill="none"/>
<path d="M49 46 L 47 56 L 53 56 L 51 46" stroke="#2a2014" stroke-width=".8" fill="none"/>
<path d="M42 62 C 46 66, 54 66, 58 62" stroke="#2a2014" stroke-width="1.4" fill="none"/>
<path d="M34 50 C 30 56, 30 64, 34 70 M 66 50 C 70 56, 70 64, 66 70" stroke="url(#mta_av_moss)" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M58 34 C 64 40, 66 48, 64 54" stroke="url(#mta_av_moss)" stroke-width="2.4" fill="none"/>
<path d="M44 34 L 30 50 M 40 54 L 32 60" stroke="#2a2014" stroke-width=".6" opacity=".6"/>
<path d="M20 100 L 26 60 L 30 60 L 26 100 Z" fill="#6a5a40" stroke="#2a2014" stroke-width=".5"/><path d="M24 60 L 28 46 L 32 60 Z" fill="#c8b890"/>`;
  ART.b_natvuong = `<defs>
  <linearGradient id="mta_nv_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset="1" stop-color="#b07a10"/></linearGradient>
  <linearGradient id="mta_nv_skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c09a"/><stop offset="1" stop-color="#a87a54"/></linearGradient>
  <radialGradient id="mta_nv_halo" cx="50" cy="40" r="44" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe080" stop-opacity=".5"/><stop offset="1" stop-color="#ffe080" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="50" cy="40" r="44" fill="url(#mta_nv_halo)"/>
<path d="M14 100 C 14 80, 28 68, 50 68 C 72 68, 86 80, 86 100 Z" fill="#2a6a5a" stroke="#0a2a20" stroke-width=".8"/>
<path d="M24 72 C 30 78, 40 82, 50 82 C 60 82, 70 78, 76 72 L 72 66 C 64 72, 36 72, 28 66 Z" fill="url(#mta_nv_gold)" stroke="#6a4006" stroke-width=".6"/>
<path d="M50 82 V 100" stroke="url(#mta_nv_gold)" stroke-width="3"/>
<path d="M16 76 C 10 70, 8 62, 12 58 L 22 70 Z M 84 76 C 90 70, 92 62, 88 58 L 78 70 Z" fill="url(#mta_nv_gold)"/>
<path d="M36 46 C 36 34, 64 34, 64 46 C 64 58, 58 66, 50 66 C 42 66, 36 58, 36 46 Z" fill="url(#mta_nv_skin)" stroke="#5a3a1a" stroke-width=".8"/>
<path d="M34 38 C 38 30, 62 30, 66 38 L 64 42 C 58 38, 42 38, 36 42 Z" fill="url(#mta_nv_gold)" stroke="#6a4006" stroke-width=".6"/>
<path d="M40 36 L 44 20 L 50 30 L 56 20 L 60 36 Z" fill="url(#mta_nv_gold)" stroke="#6a4006" stroke-width=".6"/>
<path d="M46 22 C 46 10, 54 10, 54 22 L 52 28 L 48 28 Z" fill="url(#mta_nv_gold)" stroke="#6a4006" stroke-width=".6"/><path d="M50 10 V 2" stroke="url(#mta_nv_gold)" stroke-width="1.6"/>
<circle cx="50" cy="32" r="1.8" fill="#ff3a3a"/>
<path d="M30 40 C 28 46, 30 52, 34 54 M 70 40 C 72 46, 70 52, 66 54" stroke="url(#mta_nv_gold)" stroke-width="2" fill="none"/>
<path d="M40 48 C 42 45, 46 45, 47 48 M 53 48 C 54 45, 58 45, 60 48" stroke="#2a1a0a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
<path d="M49 50 L 48 56 L 52 56" stroke="#5a3a1a" stroke-width=".7" fill="none"/>
<path d="M45 60 C 48 62, 52 62, 55 60" stroke="#8a3a2a" stroke-width="1.2" fill="none"/>
<path d="M84 100 L 90 30" stroke="url(#mta_nv_gold)" stroke-width="2"/><path d="M90 30 l -4 -8 l 4 2 l 4 -2 Z" fill="url(#mta_nv_gold)"/>`;
  ART.b_suvuong = `<defs>
  <linearGradient id="mta_sv_mane" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd06a"/><stop offset="1" stop-color="#b0601a"/></linearGradient>
  <linearGradient id="mta_sv_tail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ad0e8"/><stop offset="1" stop-color="#1a5a8a"/></linearGradient>
  <linearGradient id="mta_sv_face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe8b0"/><stop offset="1" stop-color="#d8a05a"/></linearGradient>
</defs>
<path d="M0 82 C 14 76, 26 88, 40 82 S 70 76, 84 84 S 96 84, 100 80 L 100 100 L 0 100 Z" fill="#1a4a6a"/>
<path d="M20 100 C 16 80, 30 68, 50 66 C 70 68, 84 80, 80 100 Z" fill="url(#mta_sv_tail)" stroke="#0a2a4a" stroke-width=".7"/>
<g fill="#0a2a4a" opacity=".45"><path d="M34 78 q 4 -3 8 0 q -4 3 -8 0 M 46 74 q 4 -3 8 0 q -4 3 -8 0 M 58 78 q 4 -3 8 0 q -4 3 -8 0 M 40 88 q 4 -3 8 0 q -4 3 -8 0 M 52 88 q 4 -3 8 0 q -4 3 -8 0"/></g>
<path d="M78 92 C 92 86, 98 72, 92 62 C 90 70, 86 74, 80 74" fill="url(#mta_sv_tail)" stroke="#0a2a4a" stroke-width=".6"/>
<path d="M50 8 C 72 8, 86 24, 84 44 C 86 60, 74 72, 50 72 C 26 72, 14 60, 16 44 C 14 24, 28 8, 50 8 Z" fill="url(#mta_sv_mane)" stroke="#6a3006" stroke-width=".8"/>
<path d="M22 30 l -6 -4 M 20 44 l -8 0 M 22 58 l -7 4 M 78 30 l 6 -4 M 80 44 l 8 0 M 78 58 l 7 4 M 36 14 l -3 -6 M 64 14 l 3 -6" stroke="#b0601a" stroke-width="2" stroke-linecap="round"/>
<path d="M32 40 C 32 24, 68 24, 68 40 C 68 56, 60 64, 50 64 C 40 64, 32 56, 32 40 Z" fill="url(#mta_sv_face)" stroke="#6a3006" stroke-width=".8"/>
<path d="M37 40 C 40 36, 45 37, 46 41 C 43 43, 39 43, 37 40 Z M 63 40 C 60 36, 55 37, 54 41 C 57 43, 61 43, 63 40 Z" fill="#ffe24a"/>
<circle cx="41.5" cy="40" r="1.3" fill="#2a1000"/><circle cx="58.5" cy="40" r="1.3" fill="#2a1000"/>
<path d="M35 36 L 46 38 M 65 36 L 54 38" stroke="#6a3006" stroke-width="1.6"/>
<path d="M44 48 C 46 46, 54 46, 56 48 L 50 53 Z" fill="#6a2a1a"/>
<path d="M42 56 C 46 59, 54 59, 58 56" stroke="#6a3006" stroke-width="1.2" fill="none"/>
<path d="M50 53 V 57" stroke="#6a3006" stroke-width="1"/>
<path d="M36 50 l -8 -1 M 36 53 l -8 2 M 64 50 l 8 -1 M 64 53 l 8 2" stroke="#fff6e0" stroke-width=".7"/>`;
  ART.b_garuda = `<defs>
  <linearGradient id="mta_gd_w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd04a"/><stop offset=".5" stop-color="#e8701a"/><stop offset="1" stop-color="#8a1a0a"/></linearGradient>
  <linearGradient id="mta_gd_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff2a0"/><stop offset="1" stop-color="#b0800a"/></linearGradient>
  <linearGradient id="mta_gd_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8402a"/><stop offset="1" stop-color="#8a1a0a"/></linearGradient>
</defs>
<path d="M50 54 C 34 30, 14 24, 0 30 L 8 36 L 0 42 L 10 44 L 2 52 L 14 52 L 8 62 L 22 58 L 18 68 L 34 62 C 40 60, 46 60, 50 62 Z" fill="url(#mta_gd_w)" stroke="#5a1006" stroke-width=".5"/>
<path d="M50 54 C 66 30, 86 24, 100 30 L 92 36 L 100 42 L 90 44 L 98 52 L 86 52 L 92 62 L 78 58 L 82 68 L 66 62 C 60 60, 54 60, 50 62 Z" fill="url(#mta_gd_w)" stroke="#5a1006" stroke-width=".5"/>
<path d="M18 100 C 18 80, 32 66, 50 64 C 68 66, 82 80, 82 100 Z" fill="url(#mta_gd_sk)" stroke="#3a0600" stroke-width=".7"/>
<path d="M28 74 C 36 82, 64 82, 72 74 L 70 80 C 62 88, 38 88, 30 80 Z" fill="url(#mta_gd_gold)" stroke="#6a4006" stroke-width=".5"/>
<circle cx="50" cy="84" r="2.6" fill="#3ad0a0"/>
<path d="M38 34 C 38 20, 62 20, 62 34 C 62 46, 56 54, 50 56 C 44 54, 38 46, 38 34 Z" fill="url(#mta_gd_sk)" stroke="#3a0600" stroke-width=".7"/>
<path d="M34 28 L 38 10 L 44 22 L 50 4 L 56 22 L 62 10 L 66 28 C 58 24, 42 24, 34 28 Z" fill="url(#mta_gd_gold)" stroke="#6a4006" stroke-width=".6"/>
<circle cx="50" cy="20" r="2" fill="#3ad0a0"/>
<path d="M45 38 C 46 44, 50 52, 52 56 C 54 50, 56 42, 55 38 Z" fill="url(#mta_gd_gold)" stroke="#6a4006" stroke-width=".5"/>
<path d="M50 52 C 50 56, 54 58, 56 54" stroke="#6a4006" stroke-width=".8" fill="none"/>
<path d="M40 33 C 42 30, 46 30, 47 33 C 45 35, 42 35, 40 33 Z M 60 33 C 58 30, 54 30, 53 33 C 55 35, 58 35, 60 33 Z" fill="#fff6a0"/>
<circle cx="44" cy="33" r="1" fill="#000"/><circle cx="56" cy="33" r="1" fill="#000"/>
<path d="M39 30 L 47 31 M 61 30 L 53 31" stroke="#1a0000" stroke-width="1.4"/>
<path d="M30 40 C 26 44, 26 50, 30 54 M 70 40 C 74 44, 74 50, 70 54" stroke="url(#mta_gd_gold)" stroke-width="2" fill="none"/>`;
  ART.b_kinabalu_boss = `<defs>
  <linearGradient id="mta_kb_rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a8a7a"/><stop offset="1" stop-color="#3a3a30"/></linearGradient>
  <linearGradient id="mta_kb_moss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6ab04a"/><stop offset="1" stop-color="#2a5a1a"/></linearGradient>
  <linearGradient id="mta_kb_tusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbe8"/><stop offset="1" stop-color="#c8b088"/></linearGradient>
</defs>
<path d="M30 30 L 40 6 L 46 16 L 52 2 L 60 18 L 68 10 L 74 30 Z" fill="url(#mta_kb_rock)" stroke="#1a1a14" stroke-width=".6"/>
<path d="M40 6 L 42 12 L 46 16 M 52 2 L 54 10 M 68 10 L 66 16" stroke="#eef" stroke-width="1.2" fill="none" opacity=".8"/>
<path d="M8 100 C 6 64, 24 34, 52 30 C 80 34, 96 64, 92 100 Z" fill="url(#mta_kb_rock)" stroke="#1a1a14" stroke-width=".8"/>
<path d="M14 60 C 22 50, 30 52, 36 46 C 42 54, 60 54, 66 46 C 72 52, 80 50, 88 60 C 80 58, 74 62, 66 58 C 60 64, 42 64, 36 58 C 28 62, 22 58, 14 60 Z" fill="url(#mta_kb_moss)"/>
<path d="M10 80 C 18 76, 24 80, 30 76 M 70 76 C 76 80, 82 76, 90 80" stroke="url(#mta_kb_moss)" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M36 52 C 38 48, 44 48, 45 53 C 42 55, 38 55, 36 52 Z M 64 52 C 62 48, 56 48, 55 53 C 58 55, 62 55, 64 52 Z" fill="#ffcf4a"/>
<circle cx="40.5" cy="52" r="1.2" fill="#1a1000"/><circle cx="59.5" cy="52" r="1.2" fill="#1a1000"/>
<path d="M46 56 C 44 70, 46 82, 42 92 C 40 96, 44 99, 48 96 C 52 88, 54 74, 54 56 Z" fill="url(#mta_kb_rock)" stroke="#1a1a14" stroke-width=".7"/>
<path d="M46 62 h 7 M 45 68 h 8 M 45 74 h 7 M 44 80 h 7 M 43 86 h 6" stroke="#1a1a14" stroke-width=".6" opacity=".6"/>
<path d="M40 62 C 30 70, 22 82, 26 94 C 30 84, 36 76, 44 70 Z M 60 62 C 70 70, 78 82, 74 94 C 70 84, 64 76, 56 70 Z" fill="url(#mta_kb_tusk)" stroke="#6a5030" stroke-width=".6"/>
<path d="M16 50 C 6 44, 4 58, 14 66 Z M 84 50 C 94 44, 96 58, 86 66 Z" fill="url(#mta_kb_rock)" stroke="#1a1a14" stroke-width=".6"/>
<g fill="#e8ffb0" opacity=".8"><circle cx="24" cy="54" r="1"/><circle cx="76" cy="54" r="1"/><circle cx="50" cy="44" r="1"/></g>`;
  ART.b_bakunawa = `<defs>
  <linearGradient id="mta_bk_sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a7ac8"/><stop offset=".6" stop-color="#1a2a6a"/><stop offset="1" stop-color="#0a1030"/></linearGradient>
  <radialGradient id="mta_bk_moon" cx="70" cy="22" r="16" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fffbe8"/><stop offset=".7" stop-color="#e8e0c0"/><stop offset="1" stop-color="#e8e0c0" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_bk_fin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a8a"/><stop offset="1" stop-color="#8a1a4a"/></linearGradient>
</defs>
<rect width="100" height="100" fill="#0a0e20" opacity=".4"/>
<circle cx="70" cy="22" r="16" fill="url(#mta_bk_moon)"/>
<g fill="#fff" opacity=".7"><circle cx="10" cy="10" r=".7"/><circle cx="30" cy="20" r=".5"/><circle cx="90" cy="50" r=".6"/><circle cx="16" cy="40" r=".5"/></g>
<path d="M0 84 C 14 78, 26 90, 40 84 S 70 78, 84 86 S 96 84, 100 82 L 100 100 L 0 100 Z" fill="#0e2a4a"/>
<path d="M10 100 C 6 80, 20 64, 36 58 C 52 52, 56 40, 50 30" stroke="url(#mta_bk_sc)" stroke-width="16" fill="none" stroke-linecap="round"/>
<path d="M14 80 l -8 -4 l 6 8 M 22 66 l -8 -6 l 6 10 M 36 58 l -4 -8 l 0 10" fill="url(#mta_bk_fin)" stroke="url(#mta_bk_fin)" stroke-width="1.6"/>
<path d="M36 34 C 34 18, 64 14, 74 24 C 80 30, 78 38, 70 42 L 46 44 C 40 42, 36 40, 36 34 Z" fill="url(#mta_bk_sc)" stroke="#000" stroke-width=".7"/>
<path d="M52 42 C 60 46, 70 46, 78 38 L 82 46 C 72 56, 58 54, 52 48 Z" fill="#2a0a1a"/>
<path d="M56 44 l 1.5 4 l 1.5 -3.5 M 68 44 l 1 4 l 1.6 -4 M 76 42 l 0 4 l 2 -3" fill="#fff"/>
<path d="M46 26 L 40 14 L 50 22 L 52 10 L 56 22 L 62 14 L 60 26" fill="url(#mta_bk_fin)" stroke="#4a0a2a" stroke-width=".5"/>
<path d="M52 30 C 55 27, 60 28, 61 32 C 58 34, 54 34, 52 30 Z" fill="#ff3a3a"/><path d="M56.5 28 v 5" stroke="#000" stroke-width="1.2"/>
<path d="M44 36 C 40 40, 36 42, 30 42" stroke="#9ab0ff" stroke-width=".8" fill="none" opacity=".7"/>
<path d="M78 40 C 82 36, 84 32, 84 28" stroke="#ff8aa0" stroke-width="1" fill="none"/>`;
  ART.b_ngacthan = `<defs>
  <linearGradient id="mta_ng_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a7a4a"/><stop offset="1" stop-color="#2a3018"/></linearGradient>
  <linearGradient id="mta_ng_bel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8c890"/><stop offset="1" stop-color="#8a7a4a"/></linearGradient>
  <linearGradient id="mta_ng_w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a5a6a" stop-opacity="0"/><stop offset="1" stop-color="#0a2a3a"/></linearGradient>
</defs>
<rect y="50" width="100" height="50" fill="url(#mta_ng_w)"/>
<path d="M0 74 C 14 70, 26 78, 40 74 S 70 70, 84 76 S 96 74, 100 72" stroke="#6ac0d0" stroke-width="1" fill="none" opacity=".6"/>
<path d="M6 60 C 6 40, 30 30, 50 30 C 70 30, 94 40, 94 60 C 94 72, 80 80, 50 80 C 20 80, 6 72, 6 60 Z" fill="url(#mta_ng_sk)" stroke="#0a0e04" stroke-width=".8"/>
<g fill="#2a3018" stroke="#0a0e04" stroke-width=".4"><path d="M30 34 l 4 -6 l 4 6 Z"/><path d="M44 31 l 4 -7 l 4 7 Z"/><path d="M58 32 l 4 -6 l 4 6 Z"/><path d="M70 36 l 3 -5 l 3 5 Z"/></g>
<path d="M14 58 C 14 52, 86 52, 86 58 L 82 70 C 70 66, 30 66, 18 70 Z" fill="#3a0a0a"/>
<path d="M16 58 L 20 66 L 24 58 L 28 66 L 32 58 L 36 66 L 40 58 L 44 66 L 48 58 L 52 66 L 56 58 L 60 66 L 64 58 L 68 66 L 72 58 L 76 66 L 80 58 L 84 66" fill="#fff8e0" stroke="#8a7a50" stroke-width=".3"/>
<path d="M20 70 L 24 64 L 28 70 L 32 64 L 36 70 M 64 70 L 68 64 L 72 70 L 76 64 L 80 70" fill="#fff8e0"/>
<path d="M14 72 C 30 84, 70 84, 86 72 L 84 78 C 70 90, 30 90, 16 78 Z" fill="url(#mta_ng_bel)" stroke="#4a3a1a" stroke-width=".5"/>
<path d="M28 42 C 30 36, 40 36, 42 42 C 40 46, 30 46, 28 42 Z M 72 42 C 70 36, 60 36, 58 42 C 60 46, 70 46, 72 42 Z" fill="#ffe24a"/>
<ellipse cx="35" cy="42" rx="1.2" ry="3" fill="#1a0a00"/><ellipse cx="65" cy="42" rx="1.2" ry="3" fill="#1a0a00"/>
<ellipse cx="44" cy="52" rx="1.4" ry="1" fill="#0a0e04"/><ellipse cx="56" cy="52" rx="1.4" ry="1" fill="#0a0e04"/>
<path d="M42 4 L 46 18 L 50 8 L 54 18 L 58 4 L 56 22 L 44 22 Z" fill="#e8c040" stroke="#6a4006" stroke-width=".5"/>`;
  ART.b_thuytedv = `<defs>
  <linearGradient id="mta_tt2_robe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a8aa0"/><stop offset="1" stop-color="#0a2a40"/></linearGradient>
  <linearGradient id="mta_tt2_sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff0e8"/><stop offset="1" stop-color="#e8907a"/></linearGradient>
  <linearGradient id="mta_tt2_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8d8c0"/><stop offset="1" stop-color="#5a9a80"/></linearGradient>
</defs>
<g fill="none" stroke="#7ad8f0" stroke-width=".8" opacity=".6"><circle cx="14" cy="20" r="3"/><circle cx="20" cy="34" r="2"/><circle cx="86" cy="24" r="2.6"/><circle cx="80" cy="40" r="1.6"/></g>
<path d="M12 100 C 12 78, 28 66, 50 66 C 72 66, 88 78, 88 100 Z" fill="url(#mta_tt2_robe)" stroke="#06202a" stroke-width=".8"/>
<path d="M50 66 V 100 M 34 72 C 36 82, 36 92, 34 100 M 66 72 C 64 82, 64 92, 66 100" stroke="#7ad8f0" stroke-width="1" opacity=".6"/>
<path d="M24 80 C 18 72, 18 62, 26 60 C 30 66, 32 72, 30 80 Z M 76 80 C 82 72, 82 62, 74 60 C 70 66, 68 72, 70 80 Z" fill="url(#mta_tt2_sh)" stroke="#8a4a3a" stroke-width=".6"/>
<path d="M22 66 l 4 10 M 26 62 l 2 14 M 78 66 l -4 10 M 74 62 l -2 14" stroke="#8a4a3a" stroke-width=".5"/>
<path d="M36 42 C 36 30, 64 30, 64 42 C 64 56, 58 64, 50 64 C 42 64, 36 56, 36 42 Z" fill="url(#mta_tt2_sk)" stroke="#1a4a3a" stroke-width=".8"/>
<path d="M34 34 C 32 20, 40 12, 50 12 C 60 12, 68 20, 66 34 C 60 26, 40 26, 34 34 Z" fill="url(#mta_tt2_sh)" stroke="#8a4a3a" stroke-width=".6"/>
<path d="M38 30 L 42 14 M 44 27 L 46 12 M 50 26 V 12 M 56 27 L 54 12 M 62 30 L 58 14" stroke="#8a4a3a" stroke-width=".6"/>
<circle cx="50" cy="20" r="2.4" fill="#fff" stroke="#c8a0a0" stroke-width=".5"/>
<path d="M40 44 C 42 41, 46 41, 47 44 C 45 46, 42 46, 40 44 Z M 60 44 C 58 41, 54 41, 53 44 C 55 46, 58 46, 60 44 Z" fill="#fff"/>
<circle cx="43.5" cy="44" r="1.2" fill="#06202a"/><circle cx="56.5" cy="44" r="1.2" fill="#06202a"/>
<path d="M38 40 L 47 41 M 62 40 L 53 41" stroke="#1a4a3a" stroke-width="1.2"/>
<path d="M42 54 C 36 58, 32 66, 34 74 C 38 66, 44 62, 50 62 C 56 62, 62 66, 66 74 C 68 66, 64 58, 58 54 C 54 58, 46 58, 42 54 Z" fill="#e8f4f0" opacity=".9"/>
<path d="M44 52 C 47 54, 53 54, 56 52" stroke="#1a4a3a" stroke-width="1" fill="none"/>
<path d="M86 100 L 88 40" stroke="#e8c040" stroke-width="2"/><path d="M82 46 L 88 30 L 94 46 M 88 30 V 48" stroke="#e8c040" stroke-width="1.6" fill="none"/>`;
  /* ---------- v2.3 · Tam Giới (10) + Hồng Hoang (8) ---------- */
  ART.b_thienmontuong = `<defs>
  <linearGradient id="mta_nm_ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#9a6a10"/></linearGradient>
  <linearGradient id="mta_nm_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8b88a"/><stop offset="1" stop-color="#a87a50"/></linearGradient>
  <linearGradient id="mta_nm_cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#c8d8f0" stop-opacity=".3"/></linearGradient>
</defs>
<path d="M4 100 V 30 H 20 V 100 Z M 80 100 V 30 H 96 V 100 Z" fill="#c8302a" stroke="#5a0a06" stroke-width=".6"/>
<path d="M0 30 L 24 22 L 76 22 L 100 30 Z" fill="url(#mta_nm_ar)" stroke="#6a4006" stroke-width=".6"/>
<path d="M0 88 C 12 80, 22 92, 34 86 S 60 80, 70 88 S 90 92, 100 84 L 100 100 L 0 100 Z" fill="url(#mta_nm_cl)"/>
<path d="M16 100 C 16 80, 30 68, 50 68 C 70 68, 84 80, 84 100 Z" fill="url(#mta_nm_ar)" stroke="#6a4006" stroke-width=".8"/>
<g fill="none" stroke="#6a4006" stroke-width=".7"><path d="M24 80 h 52 M 22 88 h 56 M 26 74 C 36 78, 64 78, 74 74"/></g>
<circle cx="50" cy="80" r="5" fill="#c8302a" stroke="#6a4006" stroke-width=".8"/><path d="M50 76.5 l 3.5 3.5 l -3.5 3.5 l -3.5 -3.5 Z" fill="url(#mta_nm_ar)"/>
<path d="M18 74 C 10 70, 8 62, 14 58 L 26 70 Z M 82 74 C 90 70, 92 62, 86 58 L 74 70 Z" fill="url(#mta_nm_ar)" stroke="#6a4006" stroke-width=".6"/>
<path d="M36 46 C 36 34, 64 34, 64 46 C 64 58, 58 66, 50 66 C 42 66, 36 58, 36 46 Z" fill="url(#mta_nm_sk)" stroke="#5a3a1a" stroke-width=".8"/>
<path d="M32 40 C 34 24, 66 24, 68 40 L 64 42 C 60 34, 40 34, 36 42 Z" fill="url(#mta_nm_ar)" stroke="#6a4006" stroke-width=".7"/>
<path d="M50 26 V 10" stroke="#c8302a" stroke-width="3"/><path d="M46 12 C 48 4, 52 4, 54 12" fill="#c8302a"/>
<path d="M38 40 L 30 34 M 62 40 L 70 34" stroke="url(#mta_nm_ar)" stroke-width="2"/>
<path d="M39 47 C 42 44, 46 44, 47 47 C 45 49, 41 49, 39 47 Z M 61 47 C 58 44, 54 44, 53 47 C 55 49, 59 49, 61 47 Z" fill="#fff"/><circle cx="43" cy="47" r="1.1" fill="#1a0a00"/><circle cx="57" cy="47" r="1.1" fill="#1a0a00"/>
<path d="M38 43 L 47 45 M 62 43 L 53 45" stroke="#1a0a00" stroke-width="1.6"/>
<path d="M42 58 C 46 62, 54 62, 58 58 C 56 66, 44 66, 42 58 Z" fill="#2a1a10"/>
<path d="M88 100 V 34" stroke="#8a5a2a" stroke-width="2"/><path d="M84 36 L 88 22 L 92 36 Z" fill="#dfe6ef" stroke="#5a6a7a" stroke-width=".5"/><path d="M85 38 h 6" stroke="#c8302a" stroke-width="2"/>`;
  ART.b_nguudau = `<defs>
  <linearGradient id="mta_nd_ox" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a4a3a"/><stop offset="1" stop-color="#2a1610"/></linearGradient>
  <linearGradient id="mta_nd_hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a8a9a"/><stop offset="1" stop-color="#3a3a4a"/></linearGradient>
  <linearGradient id="mta_nd_fire" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3ad0a0"/><stop offset="1" stop-color="#3ad0a0" stop-opacity="0"/></linearGradient>
</defs>
<rect y="60" width="100" height="40" fill="url(#mta_nd_fire)" opacity=".4"/>
<path d="M0 100 C 2 80, 14 72, 28 72 C 42 72, 52 80, 52 100 Z" fill="#1a1a24"/>
<path d="M48 100 C 48 80, 58 72, 72 72 C 86 72, 98 80, 100 100 Z" fill="#2a1a1a"/>
<path d="M10 34 C 2 26, 0 14, 6 10 C 8 18, 12 22, 16 26 Z M 46 34 C 52 26, 52 14, 46 10 C 44 18, 40 22, 38 26 Z" fill="#e8dcc0" stroke="#6a5a3a" stroke-width=".5"/>
<path d="M12 40 C 12 26, 42 26, 42 40 C 42 52, 38 62, 34 66 C 30 70, 24 70, 20 66 C 16 62, 12 52, 12 40 Z" fill="url(#mta_nd_ox)" stroke="#0a0604" stroke-width=".7"/>
<path d="M18 58 C 18 52, 36 52, 36 58 C 36 66, 30 70, 27 70 C 24 70, 18 66, 18 58 Z" fill="#8a6a5a"/>
<ellipse cx="23" cy="60" rx="1.6" ry="2" fill="#1a0a06"/><ellipse cx="31" cy="60" rx="1.6" ry="2" fill="#1a0a06"/>
<path d="M27 64 C 22 66, 22 70, 27 70 C 32 70, 32 66, 27 64" fill="none" stroke="#e8c040" stroke-width="1.4"/>
<path d="M16 42 C 18 39, 22 39, 23 42 C 21 44, 18 44, 16 42 Z M 38 42 C 36 39, 32 39, 31 42 C 33 44, 36 44, 38 42 Z" fill="#ff3a2a"/>
<path d="M60 30 C 56 22, 58 14, 62 12 C 64 18, 66 22, 68 26 Z M 84 30 C 88 22, 86 14, 82 12 C 80 18, 78 22, 76 26 Z" fill="url(#mta_nd_hs)" stroke="#1a1a24" stroke-width=".5"/>
<path d="M60 36 C 60 24, 84 24, 84 36 C 86 48, 80 66, 72 70 C 64 66, 58 48, 60 36 Z" fill="url(#mta_nd_hs)" stroke="#1a1a24" stroke-width=".7"/>
<path d="M66 60 C 66 66, 78 66, 78 60" fill="#5a5a6a"/><ellipse cx="69" cy="62" rx="1.2" ry="1.6" fill="#1a1a24"/><ellipse cx="75" cy="62" rx="1.2" ry="1.6" fill="#1a1a24"/>
<path d="M62 38 C 64 35, 68 35, 69 38 C 67 40, 64 40, 62 38 Z M 82 38 C 80 35, 76 35, 75 38 C 77 40, 80 40, 82 38 Z" fill="#3ad0ff"/>
<path d="M70 26 C 72 16, 74 12, 72 6 M 74 26 C 76 18, 80 14, 80 8" stroke="#2a2a34" stroke-width="2" fill="none"/>
<path d="M8 100 L 26 50 M 22 48 L 30 54 M 20 56 L 28 60" stroke="#8a5a2a" stroke-width="2" fill="none"/><path d="M24 46 L 30 40 L 32 48 Z" fill="#c8d0dc"/>
<path d="M92 100 C 90 80, 88 66, 94 56" stroke="#c8c0b0" stroke-width="1.6" fill="none" stroke-dasharray="3 1.5"/>`;
  ART.b_ngantinh = `<defs>
  <linearGradient id="mta_nt_b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4aaa"/><stop offset="1" stop-color="#0a0a3a"/></linearGradient>
  <radialGradient id="mta_nt_sky" cx="50" cy="50" r="70" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2a1a5a"/><stop offset="1" stop-color="#05051a"/></radialGradient>
</defs>
<rect width="100" height="100" fill="url(#mta_nt_sky)"/>
<path d="M0 70 C 30 50, 60 80, 100 40" stroke="#c8b0ff" stroke-width="14" opacity=".15" fill="none"/>
<g fill="#fff"><circle cx="10" cy="10" r=".8"/><circle cx="30" cy="16" r=".6"/><circle cx="86" cy="12" r="1"/><circle cx="70" cy="24" r=".5"/><circle cx="14" cy="80" r=".7"/><circle cx="90" cy="86" r=".8"/><circle cx="50" cy="92" r=".6"/></g>
<path d="M8 58 C 10 36, 40 26, 70 34 C 84 38, 92 48, 94 56 C 96 64, 86 70, 70 70 C 50 72, 26 78, 8 58 Z" fill="url(#mta_nt_b)" stroke="#000" stroke-width=".7"/>
<path d="M14 62 C 30 72, 60 70, 92 58 C 88 68, 70 72, 50 72 C 34 74, 20 70, 14 62 Z" fill="#c8d0f0" opacity=".8"/>
<path d="M18 64 h 60 M 22 68 h 50" stroke="#8a90c0" stroke-width=".6"/>
<path d="M94 56 L 100 48 L 100 64 Z" fill="url(#mta_nt_b)"/>
<path d="M8 58 C 2 50, 0 40, 4 34 C 6 42, 10 48, 14 50 Z M 8 58 C 2 64, 0 74, 4 80 C 8 72, 12 66, 16 64 Z" fill="url(#mta_nt_b)" stroke="#000" stroke-width=".5"/>
<circle cx="80" cy="50" r="3" fill="#fff"/><circle cx="80.6" cy="50" r="1.6" fill="#0a0a3a"/><circle cx="81.2" cy="49.4" r=".5" fill="#fff"/>
<path d="M54 36 C 50 22, 56 12, 62 10 C 60 20, 62 28, 66 34" fill="none" stroke="#c8e0ff" stroke-width="1.4"/>
<g fill="#ffe680"><circle cx="58" cy="18" r="1.2"/><circle cx="62" cy="10" r="1"/><circle cx="52" cy="24" r=".9"/></g>
<g fill="#ffe680" opacity=".9"><circle cx="30" cy="44" r="1"/><circle cx="40" cy="40" r="1.2"/><circle cx="50" cy="42" r=".9"/><circle cx="60" cy="40" r="1.1"/><circle cx="70" cy="44" r=".8"/></g>
<path d="M30 44 L 40 40 L 50 42 L 60 40 L 70 44" stroke="#ffe680" stroke-width=".5" opacity=".7" fill="none"/>`;
  ART.b_thiencau = `<defs>
  <linearGradient id="mta_tc2_fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a3a"/><stop offset="1" stop-color="#0e0810"/></linearGradient>
  <radialGradient id="mta_tc2_moon" cx="50" cy="40" r="38" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6d8"/><stop offset=".8" stop-color="#e8c890"/><stop offset="1" stop-color="#e8c890" stop-opacity="0"/></radialGradient>
</defs>
<circle cx="50" cy="40" r="38" fill="url(#mta_tc2_moon)"/>
<path d="M12 40 C 12 20, 28 6, 50 4 C 30 14, 26 50, 50 76 C 28 74, 12 60, 12 40 Z" fill="#1a1020" opacity=".7"/>
<path d="M14 100 C 12 80, 26 66, 50 64 C 74 66, 88 80, 86 100 Z" fill="url(#mta_tc2_fur)" stroke="#000" stroke-width=".7"/>
<path d="M28 34 L 22 12 L 38 26 Z M 72 34 L 78 12 L 62 26 Z" fill="url(#mta_tc2_fur)" stroke="#000" stroke-width=".6"/>
<path d="M28 44 C 26 28, 74 28, 72 44 C 72 52, 68 56, 64 58 L 60 72 C 56 76, 44 76, 40 72 L 36 58 C 32 56, 28 52, 28 44 Z" fill="url(#mta_tc2_fur)" stroke="#000" stroke-width=".8"/>
<path d="M34 44 C 38 39, 44 40, 46 45 C 42 47, 37 47, 34 44 Z M 66 44 C 62 39, 56 40, 54 45 C 58 47, 63 47, 66 44 Z" fill="#ff3a3a"/>
<path d="M40 42 v 5 M 60 42 v 5" stroke="#000" stroke-width="1.3"/>
<path d="M44 58 C 46 55, 54 55, 56 58 C 54 60, 46 60, 44 58 Z" fill="#000"/>
<path d="M38 64 C 44 74, 56 74, 62 64 L 60 70 C 56 78, 44 78, 40 70 Z" fill="#5a0a14"/>
<path d="M40 65 L 42 72 L 44 66 M 60 65 L 58 72 L 56 66" fill="#fff"/>
<path d="M52 70 C 60 70, 66 76, 64 84 C 62 88, 56 88, 54 84" fill="#fff6d8" stroke="#a88a50" stroke-width=".5"/>
<g stroke="#e8c890" stroke-width=".8" opacity=".6"><path d="M20 80 l 6 -4 M 80 80 l -6 -4 M 22 90 l 6 -2 M 78 90 l -6 -2"/></g>`;
  ART.b_manhba = `<defs>
  <linearGradient id="mta_mb_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4a6a"/><stop offset="1" stop-color="#1a1424"/></linearGradient>
  <linearGradient id="mta_mb_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8dcd0"/><stop offset="1" stop-color="#a89888"/></linearGradient>
  <linearGradient id="mta_mb_soup" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7affd8"/><stop offset="1" stop-color="#1a8a6a"/></linearGradient>
</defs>
<path d="M0 74 C 20 70, 40 80, 60 74 S 90 70, 100 76 L 100 100 L 0 100 Z" fill="#1a2a3a" opacity=".8"/>
<path d="M0 78 C 20 74, 40 84, 60 78 S 90 74, 100 80" stroke="#6ab0c0" stroke-width=".8" fill="none" opacity=".5"/>
<path d="M14 100 C 14 80, 28 68, 50 68 C 72 68, 86 80, 86 100 Z" fill="url(#mta_mb_rb)" stroke="#0a0610" stroke-width=".7"/>
<path d="M50 68 V 100" stroke="#8a7aa0" stroke-width=".8"/>
<path d="M34 34 C 30 20, 70 20, 66 34 C 72 46, 70 62, 64 68 L 36 68 C 30 62, 28 46, 34 34 Z" fill="#e8e4ec" stroke="#8a8090" stroke-width=".6"/>
<path d="M30 30 C 36 16, 64 16, 70 30 C 64 24, 36 24, 30 30 Z" fill="#d8d0e0"/>
<circle cx="50" cy="16" r="6" fill="#e8e4ec" stroke="#8a8090" stroke-width=".6"/><path d="M44 16 h 12" stroke="#8a5aa0" stroke-width="1.6"/>
<path d="M38 42 C 38 32, 62 32, 62 42 C 62 54, 56 62, 50 62 C 44 62, 38 54, 38 42 Z" fill="url(#mta_mb_sk)" stroke="#5a4a40" stroke-width=".7"/>
<path d="M41 44 C 43 42, 46 42, 47 44 M 53 44 C 54 42, 57 42, 59 44" stroke="#3a2a20" stroke-width="1.2" fill="none" stroke-linecap="round"/>
<path d="M42 40 l 3 -1 M 58 40 l -3 -1 M 40 50 c 2 2 3 2 4 1 M 60 50 c -2 2 -3 2 -4 1" stroke="#7a6a5a" stroke-width=".6" fill="none"/>
<path d="M46 55 C 48 57, 52 57, 54 55" stroke="#7a3a3a" stroke-width="1" fill="none"/>
<path d="M36 84 C 36 78, 64 78, 64 84 C 64 92, 58 96, 50 96 C 42 96, 36 92, 36 84 Z" fill="#e8e0d0" stroke="#6a5a4a" stroke-width=".6"/>
<path d="M38 84 C 40 81, 60 81, 62 84 C 60 86, 40 86, 38 84 Z" fill="url(#mta_mb_soup)"/>
<path d="M44 80 C 42 74, 46 70, 44 64 M 52 80 C 54 74, 50 70, 52 64 M 58 80 C 56 76, 60 72, 58 68" stroke="#9affe0" stroke-width=".8" fill="none" opacity=".7"/>
<path d="M30 80 C 32 74, 38 72, 40 78 M 70 80 C 68 74, 62 72, 60 78" stroke="url(#mta_mb_sk)" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  ART.b_loicong = `<defs>
  <linearGradient id="mta_lc_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a8ac8"/><stop offset="1" stop-color="#1a3a6a"/></linearGradient>
  <linearGradient id="mta_lc_w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8e0f0"/><stop offset="1" stop-color="#6a6a8a"/></linearGradient>
  <linearGradient id="mta_lc_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset="1" stop-color="#b07a10"/></linearGradient>
</defs>
<rect width="100" height="100" fill="#141a2e" opacity=".5"/>
<path d="M50 50 C 34 30, 14 30, 2 40 L 10 44 L 4 50 L 14 52 L 10 60 L 24 56 C 34 56, 42 56, 50 60 Z M 50 50 C 66 30, 86 30, 98 40 L 90 44 L 96 50 L 86 52 L 90 60 L 76 56 C 66 56, 58 56, 50 60 Z" fill="url(#mta_lc_w)" stroke="#2a2a3a" stroke-width=".5"/>
<g fill="none" stroke="url(#mta_lc_gold)" stroke-width="2.4"><circle cx="8" cy="24" r="5"/><circle cx="20" cy="14" r="5"/><circle cx="80" cy="14" r="5"/><circle cx="92" cy="24" r="5"/></g>
<path d="M18 100 C 18 80, 32 66, 50 64 C 68 66, 82 80, 82 100 Z" fill="url(#mta_lc_sk)" stroke="#0a1a3a" stroke-width=".7"/>
<path d="M30 76 L 70 76 M 50 64 V 100" stroke="url(#mta_lc_gold)" stroke-width="2"/>
<path d="M36 44 C 36 30, 64 30, 64 44 C 64 52, 60 58, 58 62 L 54 72 L 50 70 L 46 72 L 42 62 C 40 58, 36 52, 36 44 Z" fill="url(#mta_lc_sk)" stroke="#0a1a3a" stroke-width=".8"/>
<path d="M44 56 L 50 72 L 56 56 Z" fill="url(#mta_lc_gold)" stroke="#6a4006" stroke-width=".5"/>
<path d="M39 44 C 42 41, 46 41, 47 44 C 45 46, 41 46, 39 44 Z M 61 44 C 58 41, 54 41, 53 44 C 55 46, 59 46, 61 44 Z" fill="#ffffa0"/>
<path d="M38 40 L 47 42 M 62 40 L 53 42" stroke="#0a1a3a" stroke-width="1.6"/>
<path d="M36 34 C 34 22, 42 16, 50 22 C 58 16, 66 22, 64 34" fill="#1a1a2a"/>
<path d="M50 22 l -3 -10 l 3 4 l 3 -4 Z" fill="url(#mta_lc_gold)"/>
<path d="M16 100 L 34 70 M 84 100 L 66 70" stroke="#8a5a2a" stroke-width="2"/><path d="M30 66 l 8 0 l 0 6 l -8 0 Z M 62 66 l 8 0 l 0 6 l -8 0 Z" fill="url(#mta_lc_gold)"/>
<path d="M50 0 L 46 12 L 52 12 L 46 26" stroke="#ffe65a" stroke-width="1.8" fill="none" stroke-linejoin="round"/>`;
  ART.b_diemvuong = `<defs>
  <linearGradient id="mta_dv_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a1a1a"/><stop offset="1" stop-color="#2a0404"/></linearGradient>
  <linearGradient id="mta_dv_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a4a"/><stop offset="1" stop-color="#2a1420"/></linearGradient>
  <linearGradient id="mta_dv_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe48a"/><stop offset="1" stop-color="#9a6a10"/></linearGradient>
  <linearGradient id="mta_dv_fire" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff5a1a" stop-opacity=".7"/><stop offset="1" stop-color="#ff5a1a" stop-opacity="0"/></linearGradient>
</defs>
<rect y="50" width="100" height="50" fill="url(#mta_dv_fire)"/>
<path d="M12 100 C 12 78, 28 66, 50 66 C 72 66, 88 78, 88 100 Z" fill="url(#mta_dv_rb)" stroke="#1a0000" stroke-width=".7"/>
<path d="M30 70 C 36 80, 64 80, 70 70" stroke="url(#mta_dv_gold)" stroke-width="2" fill="none"/>
<circle cx="50" cy="86" r="6" fill="none" stroke="url(#mta_dv_gold)" stroke-width="1.6"/><path d="M46 86 h 8 M 50 82 v 8 M 47 83 l 6 6" stroke="url(#mta_dv_gold)" stroke-width="1"/>
<path d="M36 44 C 36 30, 64 30, 64 44 C 64 58, 58 66, 50 66 C 42 66, 36 58, 36 44 Z" fill="url(#mta_dv_sk)" stroke="#0a0004" stroke-width=".8"/>
<path d="M36 52 C 34 62, 40 74, 50 78 C 60 74, 66 62, 64 52 C 58 60, 42 60, 36 52 Z" fill="#0e0408"/>
<path d="M28 32 H 72 L 70 38 H 30 Z" fill="url(#mta_dv_gold)" stroke="#6a4006" stroke-width=".6"/>
<path d="M30 26 H 70 V 32 H 30 Z" fill="#1a1010" stroke="url(#mta_dv_gold)" stroke-width=".8"/>
<g stroke="#e8e0c8" stroke-width="1"><path d="M32 32 V 44 M 36 32 V 46 M 40 32 V 44 M 60 32 V 44 M 64 32 V 46 M 68 32 V 44"/></g>
<g fill="#e8e0c8"><circle cx="32" cy="44" r="1"/><circle cx="36" cy="46" r="1"/><circle cx="40" cy="44" r="1"/><circle cx="60" cy="44" r="1"/><circle cx="64" cy="46" r="1"/><circle cx="68" cy="44" r="1"/></g>
<path d="M42 46 C 44 43, 47 43, 48 46 C 46 48, 43 48, 42 46 Z M 58 46 C 56 43, 53 43, 52 46 C 54 48, 57 48, 58 46 Z" fill="#ffcf3a"/>
<path d="M41 42 L 48 44 M 59 42 L 52 44" stroke="#000" stroke-width="1.6"/>
<path d="M45 56 C 48 58, 52 58, 55 56" stroke="#ff5a3a" stroke-width="1" fill="none"/>
<path d="M78 100 V 56" stroke="url(#mta_dv_gold)" stroke-width="1.6"/><path d="M72 54 h 12 v 10 h -12 Z" fill="#e8dcb0" stroke="#6a4006" stroke-width=".5"/><path d="M74 57 h 8 M 74 60 h 8" stroke="#8a1a1a" stroke-width=".6"/>`;
  ART.b_trutroithan = `<defs>
  <linearGradient id="mta_tt3_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8885a"/><stop offset="1" stop-color="#5a3a1a"/></linearGradient>
  <linearGradient id="mta_tt3_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a9ad8"/><stop offset="1" stop-color="#d8ecff"/></linearGradient>
</defs>
<rect width="100" height="100" fill="url(#mta_tt3_sky)" opacity=".5"/>
<path d="M0 0 H 100 V 14 C 80 20, 20 20, 0 14 Z" fill="#3a6aaa"/>
<path d="M0 14 C 20 20, 80 20, 100 14" stroke="#fff" stroke-width="1" fill="none" opacity=".6"/>
<path d="M0 90 C 10 80, 20 84, 28 78 L 40 90 L 60 82 L 74 92 C 84 82, 92 86, 100 80 V 100 H 0 Z" fill="#4a6a2a"/>
<path d="M22 100 C 22 76, 34 62, 50 60 C 66 62, 78 76, 78 100 Z" fill="url(#mta_tt3_sk)" stroke="#2a1606" stroke-width=".7"/>
<path d="M30 60 C 22 50, 18 34, 22 18 L 30 18 C 28 32, 32 44, 38 54 Z M 70 60 C 78 50, 82 34, 78 18 L 70 18 C 72 32, 68 44, 62 54 Z" fill="url(#mta_tt3_sk)" stroke="#2a1606" stroke-width=".7"/>
<path d="M18 18 h 16 v -4 h -16 Z M 66 18 h 16 v -4 h -16 Z" fill="#8a6a3a"/>
<path d="M38 46 C 38 34, 62 34, 62 46 C 62 56, 58 62, 50 62 C 42 62, 38 56, 38 46 Z" fill="url(#mta_tt3_sk)" stroke="#2a1606" stroke-width=".8"/>
<path d="M36 40 C 38 28, 62 28, 64 40 C 58 34, 42 34, 36 40 Z" fill="#2a1a0a"/>
<path d="M42 46 C 44 44, 47 44, 48 46 M 52 46 C 53 44, 56 44, 58 46" stroke="#1a0a00" stroke-width="1.4" fill="none"/>
<path d="M44 54 C 47 56, 53 56, 56 54" stroke="#1a0a00" stroke-width="1.2" fill="none"/>
<path d="M30 74 C 36 80, 64 80, 70 74" stroke="#4a8a3a" stroke-width="3" fill="none"/>
<g fill="#fff" opacity=".85"><ellipse cx="14" cy="34" rx="8" ry="3"/><ellipse cx="86" cy="40" rx="9" ry="3"/><ellipse cx="50" cy="26" rx="6" ry="2"/></g>`;
  ART.b_honmangthan = `<defs>
  <radialGradient id="mta_hm_core" cx="50" cy="46" r="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2a0a3a"/><stop offset=".6" stop-color="#0a0414"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_hm_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a4a"/><stop offset="1" stop-color="#0a0a10"/></linearGradient>
</defs>
<rect width="100" height="100" fill="#06040c" opacity=".6"/>
<circle cx="50" cy="46" r="44" fill="url(#mta_hm_core)"/>
<g fill="none" stroke="#8a5aff" stroke-width="1" opacity=".6"><path d="M50 46 m -36 0 a 36 14 20 1 0 72 0 a 36 14 20 1 0 -72 0"/><path d="M50 46 m -30 0 a 30 10 -30 1 0 60 0 a 30 10 -30 1 0 -60 0"/></g>
<path d="M14 100 C 14 78, 30 64, 50 64 C 70 64, 86 78, 86 100 Z" fill="url(#mta_hm_sk)" stroke="#000" stroke-width=".7"/>
<path d="M24 80 C 34 74, 66 74, 76 80 M 20 92 C 34 86, 66 86, 80 92" stroke="#6a4aaa" stroke-width="1" fill="none" opacity=".7"/>
<path d="M34 44 C 34 26, 66 26, 66 44 C 66 58, 58 66, 50 66 C 42 66, 34 58, 34 44 Z" fill="url(#mta_hm_sk)" stroke="#000" stroke-width=".8"/>
<path d="M30 30 L 34 14 L 40 26 L 46 8 L 50 22 L 54 8 L 60 26 L 66 14 L 70 30 C 62 26, 38 26, 30 30 Z" fill="#1a1424" stroke="#6a4aaa" stroke-width=".6"/>
<circle cx="42" cy="44" r="4" fill="#000"/><circle cx="58" cy="44" r="4" fill="#000"/>
<circle cx="42" cy="44" r="1.6" fill="#c84aff"/><circle cx="58" cy="44" r="1.6" fill="#c84aff"/>
<circle cx="50" cy="34" r="2.4" fill="#000" stroke="#c84aff" stroke-width=".6"/>
<path d="M44 56 C 47 58, 53 58, 56 56" stroke="#6a4aaa" stroke-width="1" fill="none"/>
<g fill="#c8a0ff"><circle cx="12" cy="20" r=".8"/><circle cx="88" cy="16" r=".7"/><circle cx="20" cy="66" r=".6"/><circle cx="82" cy="70" r=".8"/></g>`;
  ART.b_lyngu = `<defs>
  <linearGradient id="mta_ly_sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd04a"/><stop offset=".5" stop-color="#ff7a2a"/><stop offset="1" stop-color="#c0300a"/></linearGradient>
  <linearGradient id="mta_ly_w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5ac0e8"/><stop offset="1" stop-color="#0a3a6a"/></linearGradient>
</defs>
<rect width="100" height="100" fill="url(#mta_ly_w)" opacity=".5"/>
<path d="M30 100 V 60 H 70 V 100" fill="none" stroke="#c8302a" stroke-width="4"/><path d="M26 66 H 74" stroke="#c8302a" stroke-width="3"/><path d="M18 58 C 30 60, 70 60, 82 58 L 76 52 H 24 Z" fill="#2a6a5a" stroke="#0a2a20" stroke-width=".6"/><path d="M16 58 l 4 -3 M 84 58 l -4 -3" stroke="#2a6a5a" stroke-width="2"/><rect x="42" y="61" width="16" height="4" fill="#e8c040"/>
<path d="M0 80 C 14 72, 26 86, 40 80 S 70 72, 84 82 S 96 82, 100 78 L 100 100 L 0 100 Z" fill="#1a6a9a" opacity=".9"/>
<g fill="#fff" opacity=".8"><circle cx="20" cy="76" r="1.4"/><circle cx="76" cy="74" r="1.2"/><circle cx="60" cy="84" r="1"/></g>
<path d="M40 80 C 34 60, 40 40, 54 28 C 60 24, 66 26, 66 32 C 66 48, 60 64, 52 80 Z" fill="url(#mta_ly_sc)" stroke="#6a1a00" stroke-width=".7"/>
<g fill="none" stroke="#8a2a00" stroke-width=".6" opacity=".7"><path d="M46 70 q 4 -3 8 0 M 46 62 q 4 -3 8 0 M 48 54 q 4 -3 8 0 M 50 46 q 4 -3 8 0 M 54 38 q 4 -3 8 0"/></g>
<path d="M44 80 C 36 86, 30 94, 30 100 L 44 92 L 50 100 C 52 94, 52 86, 48 80 Z" fill="url(#mta_ly_sc)" stroke="#6a1a00" stroke-width=".6"/>
<path d="M54 28 C 50 18, 52 10, 60 8 C 64 12, 66 20, 64 28 Z" fill="url(#mta_ly_sc)" stroke="#6a1a00" stroke-width=".6"/>
<path d="M56 10 C 52 2, 46 2, 44 6 M 62 10 C 66 2, 72 2, 74 6" stroke="#ffe680" stroke-width="1.6" fill="none"/>
<path d="M58 16 C 59 14, 62 14, 62 17 C 61 18, 59 18, 58 16 Z" fill="#fff"/><circle cx="60.2" cy="16.2" r=".8" fill="#000"/>
<path d="M54 24 C 46 26, 40 22, 36 24 M 64 26 C 72 30, 76 26, 80 28" stroke="#ffe680" stroke-width="1" fill="none"/>
<path d="M66 34 C 74 36, 80 32, 86 36 M 38 52 C 30 54, 26 50, 20 52" stroke="url(#mta_ly_sc)" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  ART.b_hg_chuchiet = `<defs>
  <linearGradient id="mta_hz_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a2a"/><stop offset="1" stop-color="#8a1a04"/></linearGradient>
  <radialGradient id="mta_hz_fire" cx="50" cy="70" r="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe07a"/><stop offset=".5" stop-color="#ff6a1a" stop-opacity=".8"/><stop offset="1" stop-color="#5a0a00" stop-opacity="0"/></radialGradient>
</defs>
<rect width="100" height="100" fill="url(#mta_hz_fire)"/>
<path d="M0 100 V 84 C 10 76, 20 90, 30 82 S 50 74, 60 84 S 86 78, 100 86 V 100 Z" fill="#ff8a1a"/>
<path d="M16 100 C 16 80, 30 68, 50 68 C 70 68, 84 80, 84 100 Z" fill="url(#mta_hz_sk)" stroke="#3a0400" stroke-width=".7"/>
<path d="M28 74 l 6 10 l 4 -8 l 6 12 l 6 -12 l 6 12 l 6 -12 l 4 8 l 6 -10" stroke="#ffd04a" stroke-width="1.2" fill="none" opacity=".8"/>
<path d="M30 40 C 26 28, 30 14, 38 8 C 38 18, 42 20, 46 14 C 48 6, 54 4, 54 4 C 54 12, 58 16, 62 10 C 68 14, 74 28, 70 40 Z" fill="#ffb02a" stroke="#c0400a" stroke-width=".6"/>
<path d="M36 44 C 36 30, 64 30, 64 44 C 64 58, 58 66, 50 66 C 42 66, 36 58, 36 44 Z" fill="url(#mta_hz_sk)" stroke="#3a0400" stroke-width=".8"/>
<path d="M39 46 C 42 42, 46 43, 47 46 C 45 48, 41 48, 39 46 Z M 61 46 C 58 42, 54 43, 53 46 C 55 48, 59 48, 61 46 Z" fill="#fff8a0"/>
<path d="M38 41 L 47 43 M 62 41 L 53 43" stroke="#2a0000" stroke-width="1.8"/>
<path d="M43 57 C 46 60, 54 60, 57 57" stroke="#2a0000" stroke-width="1.4" fill="none"/>
<path d="M40 58 C 38 66, 44 74, 50 76 C 56 74, 62 66, 60 58 C 56 64, 44 64, 40 58 Z" fill="#ffb02a" opacity=".9"/>
<path d="M22 100 L 28 60 M 24 62 L 34 58" stroke="#3a1a0a" stroke-width="2.4"/><path d="M28 56 L 34 46 L 38 56 Z" fill="#ffd04a"/>`;
  ART.b_hg_thuto = `<defs>
  <linearGradient id="mta_tz_bk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a3018"/><stop offset=".5" stop-color="#7a5a34"/><stop offset="1" stop-color="#3a2410"/></linearGradient>
  <radialGradient id="mta_tz_lf" cx="50" cy="20" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#8ae05a"/><stop offset="1" stop-color="#1a5a1a"/></radialGradient>
</defs>
<path d="M0 30 C 0 6, 30 -4, 50 4 C 70 -4, 100 6, 100 30 C 100 44, 86 48, 76 42 C 70 50, 30 50, 24 42 C 14 48, 0 44, 0 30 Z" fill="url(#mta_tz_lf)"/>
<g fill="#c8ff8a" opacity=".6"><circle cx="20" cy="18" r="1.4"/><circle cx="40" cy="10" r="1"/><circle cx="70" cy="14" r="1.2"/><circle cx="86" cy="26" r="1"/></g>
<path d="M20 100 C 26 86, 30 70, 30 40 L 70 40 C 70 70, 74 86, 80 100 Z" fill="url(#mta_tz_bk)" stroke="#1a0e04" stroke-width=".7"/>
<path d="M30 100 C 32 80, 34 60, 36 44 M 64 44 C 66 60, 68 80, 70 100 M 50 60 V 100" stroke="#2a1806" stroke-width=".8" fill="none" opacity=".7"/>
<path d="M20 100 C 12 96, 6 98, 0 100 M 80 100 C 88 96, 94 98, 100 100" stroke="url(#mta_tz_bk)" stroke-width="4"/>
<path d="M36 52 C 38 48, 44 48, 45 53 C 42 56, 38 56, 36 52 Z M 64 52 C 62 48, 56 48, 55 53 C 58 56, 62 56, 64 52 Z" fill="#c8ff6a"/>
<circle cx="40.5" cy="52" r="1.2" fill="#1a3a00"/><circle cx="59.5" cy="52" r="1.2" fill="#1a3a00"/>
<path d="M34 46 C 38 44, 44 46, 46 48 M 66 46 C 62 44, 56 46, 54 48" stroke="#2a1806" stroke-width="1.6" fill="none"/>
<path d="M42 66 C 46 70, 54 70, 58 66 C 56 72, 44 72, 42 66 Z" fill="#1a0e04"/>
<path d="M40 70 C 38 80, 42 88, 40 96 M 50 72 V 92 M 60 70 C 62 80, 58 88, 60 96" stroke="#6ab04a" stroke-width="1.2" fill="none"/>
<path d="M30 60 C 20 56, 12 60, 8 66 M 70 60 C 80 56, 88 60, 92 66" stroke="url(#mta_tz_bk)" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M8 66 l -4 -2 M 8 66 l -2 4 M 92 66 l 4 -2 M 92 66 l 2 4" stroke="#4a3018" stroke-width="2"/>`;
  ART.b_hg_loide = `<defs>
  <linearGradient id="mta_ld_ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a7aff"/><stop offset="1" stop-color="#2a1a6a"/></linearGradient>
  <linearGradient id="mta_ld_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8e0ff"/><stop offset="1" stop-color="#9a90c8"/></linearGradient>
</defs>
<rect width="100" height="100" fill="#0e0a2a" opacity=".6"/>
<path d="M0 10 C 14 0, 30 8, 34 16 C 40 8, 60 8, 66 16 C 70 8, 86 0, 100 10 V 0 H 0 Z" fill="#3a3a5a"/>
<path d="M14 18 L 10 34 L 16 34 L 8 52" stroke="#c8b0ff" stroke-width="1.8" fill="none" stroke-linejoin="round"/><path d="M88 16 L 92 30 L 86 30 L 94 48" stroke="#c8b0ff" stroke-width="1.8" fill="none" stroke-linejoin="round"/>
<path d="M14 100 C 14 78, 30 66, 50 66 C 70 66, 86 78, 86 100 Z" fill="url(#mta_ld_ar)" stroke="#0a0624" stroke-width=".7"/>
<path d="M24 78 L 40 72 L 50 82 L 60 72 L 76 78" stroke="#ffe65a" stroke-width="2" fill="none"/>
<path d="M36 44 C 36 30, 64 30, 64 44 C 64 58, 58 66, 50 66 C 42 66, 36 58, 36 44 Z" fill="url(#mta_ld_sk)" stroke="#2a2050" stroke-width=".8"/>
<path d="M32 34 L 36 18 L 42 30 L 50 10 L 58 30 L 64 18 L 68 34 C 60 30, 40 30, 32 34 Z" fill="url(#mta_ld_ar)" stroke="#ffe65a" stroke-width=".8"/>
<path d="M50 14 L 47 22 L 51 22 L 48 30" stroke="#ffe65a" stroke-width="1.2" fill="none"/>
<path d="M39 46 C 42 42, 46 43, 47 46 C 45 48, 41 48, 39 46 Z M 61 46 C 58 42, 54 43, 53 46 C 55 48, 59 48, 61 46 Z" fill="#ffffff"/><circle cx="43" cy="46" r="1.2" fill="#6a4aff"/><circle cx="57" cy="46" r="1.2" fill="#6a4aff"/>
<path d="M38 41 L 47 43 M 62 41 L 53 43" stroke="#2a2050" stroke-width="1.6"/>
<path d="M44 58 C 47 60, 53 60, 56 58" stroke="#2a2050" stroke-width="1.2" fill="none"/>
<path d="M40 60 C 38 70, 44 78, 50 82 C 56 78, 62 70, 60 60 C 56 64, 44 64, 40 60 Z" fill="#f4f0ff"/>
<path d="M80 100 L 84 60" stroke="#ffe65a" stroke-width="1.6"/><path d="M84 60 L 78 52 L 86 54 L 90 46" stroke="#ffe65a" stroke-width="2.4" fill="none" stroke-linejoin="round"/>`;
  ART.b_hg_bangho = `<defs>
  <linearGradient id="mta_bh_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8f0ff"/><stop offset="1" stop-color="#3a7aaa"/></linearGradient>
  <linearGradient id="mta_bh_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4faff"/><stop offset="1" stop-color="#a8c8e0"/></linearGradient>
  <linearGradient id="mta_bh_ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#6ac8ff"/></linearGradient>
</defs>
<rect width="100" height="100" fill="#0a1a3a" opacity=".5"/>
<g fill="#fff" opacity=".8"><circle cx="10" cy="20" r="1"/><circle cx="90" cy="30" r="1.2"/><circle cx="20" cy="60" r=".8"/><circle cx="84" cy="70" r="1"/><circle cx="50" cy="8" r=".7"/></g>
<path d="M14 100 C 14 78, 30 66, 50 66 C 70 66, 86 78, 86 100 Z" fill="url(#mta_bh_rb)" stroke="#1a3a5a" stroke-width=".7"/>
<path d="M20 76 C 30 70, 40 74, 50 70 C 60 74, 70 70, 80 76" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>
<path d="M30 40 C 24 54, 26 70, 32 82 L 36 66 C 34 56, 36 48, 38 42 Z M 70 40 C 76 54, 74 70, 68 82 L 64 66 C 66 56, 64 48, 62 42 Z" fill="#e8f4ff" stroke="#8ab0d0" stroke-width=".5"/>
<path d="M36 44 C 36 30, 64 30, 64 44 C 64 58, 58 66, 50 66 C 42 66, 36 58, 36 44 Z" fill="url(#mta_bh_sk)" stroke="#5a7a9a" stroke-width=".7"/>
<g fill="url(#mta_bh_ice)" stroke="#3a8ac8" stroke-width=".5"><path d="M34 32 L 36 14 L 42 28 Z"/><path d="M42 28 L 46 8 L 50 26 Z"/><path d="M50 26 L 54 6 L 58 28 Z"/><path d="M58 28 L 64 14 L 66 32 Z"/></g>
<path d="M34 34 C 40 28, 60 28, 66 34" stroke="#3a8ac8" stroke-width="1.6" fill="none"/>
<path d="M40 46 C 42 43, 46 43, 47 46 C 45 48, 42 48, 40 46 Z M 60 46 C 58 43, 54 43, 53 46 C 55 48, 58 48, 60 46 Z" fill="#3ac8ff"/>
<path d="M39 42 L 47 43 M 61 42 L 53 43" stroke="#2a4a6a" stroke-width="1"/>
<path d="M46 57 C 48 58, 52 58, 54 57" stroke="#3a6a9a" stroke-width="1.4" fill="none"/>
<path d="M50 50 L 49 54" stroke="#7a9ab8" stroke-width=".6"/>
<path d="M74 100 L 80 40" stroke="url(#mta_bh_ice)" stroke-width="2"/><path d="M80 40 l -5 -6 l 5 -8 l 5 8 Z" fill="url(#mta_bh_ice)" stroke="#3a8ac8" stroke-width=".5"/>`;
  ART.b_hg_satho = `<defs>
  <linearGradient id="mta_sh_sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8b04a"/><stop offset="1" stop-color="#6a3a0a"/></linearGradient>
  <linearGradient id="mta_sh_sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".2"/><stop offset="1" stop-color="#c88a3a"/></linearGradient>
</defs>
<rect y="40" width="100" height="60" fill="url(#mta_sh_sand)"/>
<path d="M0 86 C 20 78, 40 90, 60 82 S 90 78, 100 84 V 100 H 0 Z" fill="#c88a3a"/>
<path d="M50 54 C 54 40, 62 26, 74 18 C 84 12, 92 16, 90 24 C 86 30, 80 30, 78 26" stroke="url(#mta_sh_sh)" stroke-width="8" fill="none" stroke-linecap="round"/>
<path d="M78 26 L 84 34 L 76 32 Z" fill="#3a1a04"/><path d="M84 34 L 86 40" stroke="#5aff3a" stroke-width="1.4"/>
<path d="M14 84 C 10 60, 30 48, 50 48 C 70 48, 90 60, 86 84 C 70 90, 30 90, 14 84 Z" fill="url(#mta_sh_sh)" stroke="#2a1404" stroke-width=".8"/>
<path d="M24 66 C 36 60, 64 60, 76 66 M 20 76 C 36 70, 64 70, 80 76" stroke="#2a1404" stroke-width=".8" fill="none" opacity=".6"/>
<path d="M18 62 C 6 54, 2 40, 8 32 C 12 40, 18 42, 22 40 L 14 36 C 18 30, 26 32, 28 40 C 28 48, 24 56, 18 62 Z M 82 62 C 94 54, 98 40, 92 32 C 88 40, 82 42, 78 40 L 86 36 C 82 30, 74 32, 72 40 C 72 48, 76 56, 82 62 Z" fill="url(#mta_sh_sh)" stroke="#2a1404" stroke-width=".6"/>
<path d="M16 86 l -8 8 M 24 88 l -6 10 M 84 86 l 8 8 M 76 88 l 6 10" stroke="#6a3a0a" stroke-width="2.4" stroke-linecap="round"/>
<g fill="#ff3a1a"><circle cx="40" cy="56" r="2.4"/><circle cx="60" cy="56" r="2.4"/><circle cx="46" cy="53" r="1.4"/><circle cx="54" cy="53" r="1.4"/></g>
<path d="M44 64 C 46 68, 54 68, 56 64" stroke="#2a1404" stroke-width="1.4" fill="none"/>
<path d="M42 30 l 8 -14 l 8 14 l -8 4 Z" fill="#e8c040" stroke="#6a4006" stroke-width=".5" opacity=".9"/>`;
  ART.b_hg_vucchu = `<defs>
  <linearGradient id="mta_vc2_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a6a7a"/><stop offset="1" stop-color="#0a1a24"/></linearGradient>
  <radialGradient id="mta_vc2_abyss" cx="50" cy="60" r="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0a2a3a"/><stop offset="1" stop-color="#000"/></radialGradient>
</defs>
<rect width="100" height="100" fill="url(#mta_vc2_abyss)"/>
<g fill="#5affe0" opacity=".6"><circle cx="12" cy="20" r="1"/><circle cx="86" cy="16" r=".8"/><circle cx="20" cy="80" r="1.2"/><circle cx="80" cy="84" r="1"/><circle cx="50" cy="8" r=".6"/></g>
<g fill="none" stroke="url(#mta_vc2_sk)" stroke-width="8" stroke-linecap="round">
  <path d="M30 66 C 14 70, 6 84, 10 96"/><path d="M40 74 C 34 86, 30 94, 22 100"/><path d="M60 74 C 66 86, 70 94, 78 100"/><path d="M70 66 C 86 70, 94 84, 90 96"/>
  <path d="M28 56 C 12 52, 4 40, 8 28"/><path d="M72 56 C 88 52, 96 40, 92 28"/>
</g>
<g fill="#5affe0" opacity=".8"><circle cx="11" cy="86" r="1"/><circle cx="89" cy="86" r="1"/><circle cx="8" cy="38" r="1"/><circle cx="92" cy="38" r="1"/></g>
<path d="M28 50 C 24 22, 76 22, 72 50 C 72 66, 62 76, 50 76 C 38 76, 28 66, 28 50 Z" fill="url(#mta_vc2_sk)" stroke="#000" stroke-width=".8"/>
<path d="M36 34 C 42 28, 58 28, 64 34" stroke="#5affe0" stroke-width=".8" fill="none" opacity=".5"/>
<circle cx="38" cy="52" r="5" fill="#000"/><circle cx="62" cy="52" r="5" fill="#000"/><circle cx="50" cy="42" r="3.4" fill="#000"/>
<circle cx="38" cy="52" r="2" fill="#5affe0"/><circle cx="62" cy="52" r="2" fill="#5affe0"/><circle cx="50" cy="42" r="1.4" fill="#5affe0"/>
<path d="M40 70 C 44 64, 56 64, 60 70 C 56 68, 44 68, 40 70 Z" fill="#000"/><path d="M43 68 l 1 4 l 1.5 -3.6 M 57 68 l -1 4 l -1.5 -3.6" fill="#cfffff"/>`;
  ART.b_hg_thanma = `<defs>
  <linearGradient id="mta_tm2_ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a5a"/><stop offset="1" stop-color="#14141c"/></linearGradient>
  <linearGradient id="mta_tm2_sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a1a2a"/><stop offset="1" stop-color="#1a0a10"/></linearGradient>
</defs>
<rect width="100" height="100" fill="url(#mta_tm2_sky)" opacity=".7"/>
<path d="M0 60 V 30 h 6 v -6 h 4 v 6 h 6 V 60 Z M 84 60 V 26 h 6 v -6 h 4 v 6 h 6 V 60 Z" fill="#1a1016"/>
<path d="M4 40 h 3 v 4 h -3 Z M 90 36 h 3 v 4 h -3 Z" fill="#ff8a3a"/>
<path d="M12 100 C 12 78, 28 64, 50 64 C 72 64, 88 78, 88 100 Z" fill="url(#mta_tm2_ar)" stroke="#000" stroke-width=".7"/>
<path d="M16 72 C 8 66, 6 58, 10 52 L 26 66 Z M 84 72 C 92 66, 94 58, 90 52 L 74 66 Z" fill="url(#mta_tm2_ar)" stroke="#000" stroke-width=".6"/>
<path d="M10 52 l -4 -6 M 90 52 l 4 -6" stroke="#6a6a7a" stroke-width="2" stroke-linecap="round"/>
<path d="M30 68 L 50 86 L 70 68" stroke="#8a1a2a" stroke-width="2.4" fill="none"/><circle cx="50" cy="86" r="2.4" fill="#ff3a2a"/>
<path d="M34 44 C 34 30, 66 30, 66 44 C 66 58, 58 66, 50 66 C 42 66, 34 58, 34 44 Z" fill="url(#mta_tm2_ar)" stroke="#000" stroke-width=".8"/>
<path d="M34 36 C 26 26, 24 14, 30 8 C 32 18, 36 24, 40 28 Z M 66 36 C 74 26, 76 14, 70 8 C 68 18, 64 24, 60 28 Z" fill="#2a2a34" stroke="#000" stroke-width=".5"/>
<path d="M36 44 L 64 44 L 62 50 L 38 50 Z" fill="#0a0a10"/>
<path d="M40 46 h 7 M 53 46 h 7" stroke="#ff3a2a" stroke-width="2" stroke-linecap="round"/>
<path d="M44 56 v 6 M 50 56 v 7 M 56 56 v 6" stroke="#0a0a10" stroke-width="1.6"/>
<path d="M88 100 L 76 44" stroke="#3a3a4a" stroke-width="3"/><path d="M76 44 L 70 34 L 82 38 Z" fill="#8a8a9a"/>`;
  ART.b_hg_tinhthan = `<defs>
  <radialGradient id="mta_tz2_core" cx="50" cy="40" r="30" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#ffd86a"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_tz2_tail" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680" stop-opacity="0"/><stop offset="1" stop-color="#ff8a3a"/></linearGradient>
  <linearGradient id="mta_tz2_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a6a"/><stop offset="1" stop-color="#0a0a24"/></linearGradient>
</defs>
<rect width="100" height="100" fill="#06061a" opacity=".7"/>
<g fill="#fff"><circle cx="10" cy="80" r=".7"/><circle cx="20" cy="10" r=".6"/><circle cx="90" cy="70" r=".8"/><circle cx="76" cy="90" r=".6"/></g>
<path d="M100 0 L 60 30 L 66 36 Z" fill="url(#mta_tz2_tail)" opacity=".8"/>
<path d="M92 0 L 56 32 M 100 10 L 64 38" stroke="#ffd86a" stroke-width="1" opacity=".6"/>
<path d="M14 100 C 14 78, 30 66, 50 66 C 70 66, 86 78, 86 100 Z" fill="url(#mta_tz2_rb)" stroke="#000" stroke-width=".7"/>
<g fill="#ffe680"><circle cx="30" cy="80" r="1"/><circle cx="40" cy="88" r=".8"/><circle cx="60" cy="84" r="1.2"/><circle cx="70" cy="92" r=".8"/><circle cx="50" cy="94" r=".9"/></g>
<path d="M30 80 L 40 88 L 50 94 L 60 84 L 70 92" stroke="#ffe680" stroke-width=".5" fill="none" opacity=".7"/>
<circle cx="50" cy="40" r="30" fill="url(#mta_tz2_core)"/>
<path d="M38 42 C 38 30, 62 30, 62 42 C 62 54, 56 62, 50 62 C 44 62, 38 54, 38 42 Z" fill="#fff6d8" stroke="#c88a2a" stroke-width=".7"/>
<path d="M41 44 C 43 42, 46 42, 47 44 C 45 46, 43 46, 41 44 Z M 59 44 C 57 42, 54 42, 53 44 C 55 46, 57 46, 59 44 Z" fill="#ffb02a"/>
<path d="M46 54 C 48 55, 52 55, 54 54" stroke="#c88a2a" stroke-width="1" fill="none"/>
<path d="M50 10 L 52 22 L 64 18 L 54 26 L 62 34 L 50 28 L 38 34 L 46 26 L 36 18 L 48 22 Z" fill="#ffe680" opacity=".85"/>`;
  /* ---------- v2.3 · boss chặn đường đầu game (7) ---------- */
  ART.b_sonxa = `<defs>
  <linearGradient id="mta_sx_sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8ab04a"/><stop offset="1" stop-color="#2a4a14"/></linearGradient>
  <linearGradient id="mta_sx_bel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0e0a0"/><stop offset="1" stop-color="#a8904a"/></linearGradient>
</defs>
<path d="M0 70 L 20 40 L 34 56 L 50 30 L 70 58 L 84 44 L 100 66 V 100 H 0 Z" fill="#3a4a3a" opacity=".6"/>
<path d="M14 100 C 6 80, 20 66, 40 70 C 60 74, 70 60, 60 48" stroke="url(#mta_sx_sc)" stroke-width="16" fill="none" stroke-linecap="round"/>
<path d="M18 98 C 12 82, 24 72, 40 76" stroke="url(#mta_sx_bel)" stroke-width="5" fill="none"/>
<path d="M44 40 C 40 22, 70 14, 80 26 C 86 34, 82 44, 72 46 L 52 48 C 46 46, 44 44, 44 40 Z" fill="url(#mta_sx_sc)" stroke="#0a1a04" stroke-width=".7"/>
<path d="M58 46 C 66 50, 76 50, 82 42 L 84 48 C 76 56, 64 54, 58 50 Z" fill="#3a0a0a"/>
<path d="M62 47 l 1.5 5 l 1.5 -4 M 76 46 l 1 5 l 1.6 -5" fill="#fff"/>
<path d="M82 46 L 92 50 M 90 48 L 96 46 M 90 50 L 94 54" stroke="#c82a3a" stroke-width="1.2"/>
<path d="M58 30 C 61 27, 66 28, 67 32 C 64 34, 60 34, 58 30 Z" fill="#ffe24a"/><path d="M62.5 28 v 5" stroke="#000" stroke-width="1.2"/>
<g fill="#0a1a04" opacity=".4"><path d="M50 32 l 3 -3 l 3 3 Z M 58 24 l 3 -3 l 3 3 Z M 68 22 l 3 -3 l 3 3 Z"/></g>`;
  ART.b_giaolong = `<defs>
  <linearGradient id="mta_gl_sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a5a6a"/><stop offset="1" stop-color="#0a0e18"/></linearGradient>
  <linearGradient id="mta_gl_w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2a3a" stop-opacity="0"/><stop offset="1" stop-color="#05080e"/></linearGradient>
</defs>
<rect y="40" width="100" height="60" fill="url(#mta_gl_w)"/>
<path d="M0 78 C 14 72, 26 84, 40 78 S 70 72, 84 80 S 96 80, 100 76" stroke="#5a8aaa" stroke-width="1" fill="none" opacity=".6"/>
<path d="M10 100 C 8 76, 26 62, 42 60 C 58 58, 64 46, 58 34" stroke="url(#mta_gl_sc)" stroke-width="14" fill="none" stroke-linecap="round"/>
<path d="M20 88 l -8 -2 l 6 6 M 30 72 l -6 -6 l 2 8 M 46 62 l -2 -8 l -2 8" stroke="#2a3a4a" stroke-width="2" fill="none"/>
<path d="M40 34 C 38 20, 68 16, 78 26 C 84 34, 80 42, 70 44 L 50 46 C 44 44, 40 40, 40 34 Z" fill="url(#mta_gl_sc)" stroke="#000" stroke-width=".7"/>
<path d="M50 22 C 46 14, 44 8, 46 4 C 50 10, 54 14, 56 20 M 62 20 C 64 12, 66 8, 70 6 C 70 12, 68 18, 66 22" stroke="#8a9aaa" stroke-width="2" fill="none"/>
<path d="M56 44 C 64 48, 74 48, 82 40 L 84 46 C 76 54, 64 52, 56 48 Z" fill="#1a0a14"/>
<path d="M60 45 l 1.5 4 l 1.5 -3.5 M 74 44 l 1 4 l 1.5 -4" fill="#fff"/>
<path d="M78 40 C 86 42, 90 46, 92 52 M 80 42 C 84 48, 84 54, 82 58" stroke="#8a9aaa" stroke-width=".8" fill="none"/>
<path d="M56 28 C 59 25, 64 26, 65 30 C 62 32, 58 32, 56 28 Z" fill="#7ad0ff"/><path d="M60.5 26 v 5" stroke="#000" stroke-width="1.2"/>`;
  ART.b_huyenquy = `<defs>
  <linearGradient id="mta_hq_sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a5a4a"/><stop offset="1" stop-color="#0e1a14"/></linearGradient>
  <linearGradient id="mta_hq_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a7a5a"/><stop offset="1" stop-color="#2a3420"/></linearGradient>
  <linearGradient id="mta_hq_sn" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a3a2a"/><stop offset="1" stop-color="#5a6a4a"/></linearGradient>
</defs>
<path d="M0 100 V 80 H 14 V 62 H 22 V 80 H 78 V 62 H 86 V 80 H 100 V 100 Z" fill="#3a3a34" opacity=".6"/>
<path d="M10 90 C 6 60, 30 40, 54 40 C 78 40, 96 60, 92 90 Z" fill="url(#mta_hq_sh)" stroke="#000" stroke-width=".8"/>
<g fill="none" stroke="#8ab08a" stroke-width=".9" opacity=".6"><path d="M40 46 l 10 -2 l 10 2 l 4 10 l -14 6 l -14 -6 Z M 26 58 l 10 -2 l 4 10 l -6 12 l -10 -4 Z M 78 58 l -10 -2 l -4 10 l 6 12 l 10 -4 Z M 50 62 v 20"/></g>
<path d="M88 72 C 96 64, 98 52, 92 46 C 90 54, 86 58, 82 60" fill="url(#mta_hq_sn)" stroke="#000" stroke-width=".5"/>
<circle cx="92" cy="47" r="1" fill="#ff3a3a"/>
<path d="M14 70 C 8 66, 6 58, 10 52 C 18 50, 26 56, 26 64 Z" fill="url(#mta_hq_sk)" stroke="#000" stroke-width=".6"/>
<path d="M4 58 C 2 50, 8 44, 14 46 C 18 48, 18 54, 14 58 C 10 62, 6 62, 4 58 Z" fill="url(#mta_hq_sk)" stroke="#000" stroke-width=".6"/>
<path d="M7 52 C 8 50, 11 50, 12 52 C 11 54, 8 54, 7 52 Z" fill="#ffd04a"/><circle cx="9.5" cy="52" r=".7" fill="#000"/>
<path d="M4 57 C 6 58, 9 58, 11 57" stroke="#000" stroke-width=".8" fill="none"/>
<path d="M20 90 v 8 M 34 90 v 8 M 70 90 v 8 M 84 90 v 8" stroke="url(#mta_hq_sk)" stroke-width="6" stroke-linecap="round"/>
<path d="M50 30 l -4 -8 h 8 Z" fill="#e8c040" opacity=".7"/>`;
  ART.b_hondon = `<defs>
  <radialGradient id="mta_hd2_b" cx="50" cy="56" r="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e8a04a"/><stop offset=".6" stop-color="#a0401a"/><stop offset="1" stop-color="#3a0a04"/></radialGradient>
  <linearGradient id="mta_hd2_w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd86a"/><stop offset="1" stop-color="#c8501a"/></linearGradient>
</defs>
<rect width="100" height="100" fill="#140a14" opacity=".5"/>
<g fill="none" stroke="#8a5aff" stroke-width=".8" opacity=".4"><circle cx="50" cy="56" r="44"/><circle cx="50" cy="56" r="38"/></g>
<path d="M50 40 C 34 22, 16 22, 6 32 L 14 36 L 6 42 L 16 44 C 26 46, 36 50, 44 54 Z M 50 40 C 66 22, 84 22, 94 32 L 86 36 L 94 42 L 84 44 C 74 46, 64 50, 56 54 Z" fill="url(#mta_hd2_w)" stroke="#5a1a04" stroke-width=".5"/>
<path d="M18 60 C 18 34, 82 34, 82 60 C 82 82, 68 92, 50 92 C 32 92, 18 82, 18 60 Z" fill="url(#mta_hd2_b)" stroke="#1a0402" stroke-width=".8"/>
<g fill="none" stroke="#ffd86a" stroke-width="1.2" opacity=".7"><path d="M40 52 c 6 -6 14 -2 12 4 c -2 6 -10 6 -10 0"/><path d="M58 72 c -6 6 -14 2 -12 -4 c 2 -6 10 -6 10 0"/><path d="M30 70 c 4 -4 8 -2 8 2"/><path d="M70 52 c -4 4 -8 2 -8 -2"/></g>
<path d="M28 92 v 6 M 40 92 v 6 M 60 92 v 6 M 72 92 v 6" stroke="#a0401a" stroke-width="4" stroke-linecap="round"/>
<path d="M26 92 l -2 3 M 30 92 l 1 3 M 70 92 l -1 3 M 74 92 l 2 3" stroke="#3a0a04" stroke-width="1"/>`;
  ART.b_longto = `<defs>
  <linearGradient id="mta_lt_sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd86a"/><stop offset=".5" stop-color="#c88a1a"/><stop offset="1" stop-color="#5a3006"/></linearGradient>
  <linearGradient id="mta_lt_hn" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#8a6a3a"/><stop offset="1" stop-color="#fff4d0"/></linearGradient>
  <radialGradient id="mta_lt_pearl" cx="50" cy="88" r="8" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#7ad0ff"/></radialGradient>
</defs>
<path d="M0 30 C 10 20, 20 26, 18 36 C 26 30, 30 40, 22 46 L 0 48 Z M 100 30 C 90 20, 80 26, 82 36 C 74 30, 70 40, 78 46 L 100 48 Z" fill="#e8e8f0" opacity=".3"/>
<path d="M30 24 C 22 12, 22 4, 28 0 C 30 8, 34 12, 38 16 M 70 24 C 78 12, 78 4, 72 0 C 70 8, 66 12, 62 16" stroke="url(#mta_lt_hn)" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M26 18 l -6 -2 M 74 18 l 6 -2" stroke="url(#mta_lt_hn)" stroke-width="2.4" stroke-linecap="round"/>
<path d="M24 40 C 22 20, 78 20, 76 40 C 78 54, 70 62, 66 66 L 62 80 C 56 86, 44 86, 38 80 L 34 66 C 30 62, 22 54, 24 40 Z" fill="url(#mta_lt_sc)" stroke="#3a1a04" stroke-width=".9"/>
<path d="M24 46 C 12 44, 6 50, 4 58 C 12 54, 18 56, 26 58 Z M 76 46 C 88 44, 94 50, 96 58 C 88 54, 82 56, 74 58 Z" fill="url(#mta_lt_sc)" stroke="#3a1a04" stroke-width=".6"/>
<path d="M32 40 C 36 34, 44 35, 46 41 C 42 44, 36 44, 32 40 Z M 68 40 C 64 34, 56 35, 54 41 C 58 44, 64 44, 68 40 Z" fill="#ff3a1a"/>
<path d="M39 37 v 6 M 61 37 v 6" stroke="#1a0000" stroke-width="1.5" stroke-linecap="round"/>
<path d="M30 34 L 46 38 M 70 34 L 54 38" stroke="#3a1a04" stroke-width="2"/>
<path d="M42 56 C 44 52, 56 52, 58 56 C 56 58, 44 58, 42 56 Z" fill="#3a1a04"/>
<path d="M38 66 C 44 62, 56 62, 62 66 L 60 76 C 54 80, 46 80, 40 76 Z" fill="#5a0a0a"/>
<path d="M40 66 l 2 6 l 2 -5 M 60 66 l -2 6 l -2 -5" fill="#fff"/>
<path d="M36 62 C 24 66, 14 76, 12 90 M 64 62 C 76 66, 86 76, 88 90" stroke="#fff4d0" stroke-width="1.4" fill="none"/>
<circle cx="50" cy="90" r="7" fill="url(#mta_lt_pearl)"/>
<g fill="#3a1a04" opacity=".35"><path d="M40 28 q 4 -3 8 0 q -4 3 -8 0 M 52 28 q 4 -3 8 0 q -4 3 -8 0"/></g>`;
  ART.b_tuyetvien = `<defs>
  <linearGradient id="mta_tv_fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#a8b8c8"/></linearGradient>
  <linearGradient id="mta_tv_face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8aa0b8"/><stop offset="1" stop-color="#4a5a6a"/></linearGradient>
</defs>
<path d="M0 60 L 20 30 L 34 48 L 52 20 L 70 44 L 84 32 L 100 54 V 100 H 0 Z" fill="#c8d8e8" opacity=".4"/>
<g fill="#fff"><circle cx="10" cy="14" r="1"/><circle cx="30" cy="8" r=".8"/><circle cx="80" cy="12" r="1.2"/><circle cx="92" cy="30" r=".8"/></g>
<path d="M8 100 C 6 74, 22 54, 50 52 C 78 54, 94 74, 92 100 Z" fill="url(#mta_tv_fur)" stroke="#5a6a7a" stroke-width=".7"/>
<path d="M14 70 l -6 4 l 4 2 M 86 70 l 6 4 l -4 2 M 24 60 l -4 -4 M 76 60 l 4 -4" stroke="#8a9aaa" stroke-width="1.4" fill="none"/>
<path d="M28 42 C 24 20, 76 20, 72 42 C 74 56, 64 64, 50 64 C 36 64, 26 56, 28 42 Z" fill="url(#mta_tv_fur)" stroke="#5a6a7a" stroke-width=".8"/>
<path d="M36 42 C 36 32, 64 32, 64 42 C 64 54, 58 60, 50 60 C 42 60, 36 54, 36 42 Z" fill="url(#mta_tv_face)" stroke="#2a3a4a" stroke-width=".6"/>
<path d="M34 36 C 42 30, 58 30, 66 36" stroke="#2a3a4a" stroke-width="2.4" fill="none"/>
<circle cx="43" cy="42" r="2.4" fill="#fff"/><circle cx="57" cy="42" r="2.4" fill="#fff"/><circle cx="43" cy="42" r="1.2" fill="#c82a2a"/><circle cx="57" cy="42" r="1.2" fill="#c82a2a"/>
<ellipse cx="47" cy="50" rx="1.2" ry="1" fill="#1a2a3a"/><ellipse cx="53" cy="50" rx="1.2" ry="1" fill="#1a2a3a"/>
<path d="M42 54 C 46 52, 54 52, 58 54 C 56 58, 44 58, 42 54 Z" fill="#2a0a14"/><path d="M44 54 l 1 3 l 1 -3 M 54 54 l 1 3 l 1 -3" fill="#fff"/>
<path d="M14 100 C 12 90, 18 84, 24 86 M 86 100 C 88 90, 82 84, 76 86" stroke="url(#mta_tv_fur)" stroke-width="8" stroke-linecap="round"/>`;
  ART.b_longtrung = `<defs>
  <linearGradient id="mta_lg_sc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a9a"/><stop offset="1" stop-color="#2a1a34"/></linearGradient>
  <radialGradient id="mta_lg_cave" cx="50" cy="50" r="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#2a1a14"/><stop offset="1" stop-color="#05030a"/></radialGradient>
</defs>
<rect width="100" height="100" fill="url(#mta_lg_cave)"/>
<path d="M0 0 L 10 0 L 6 16 Z M 24 0 L 30 0 L 27 10 Z M 70 0 L 78 0 L 74 14 Z M 92 0 L 100 0 L 98 12 Z" fill="#3a2a20"/>
<g fill="url(#mta_lg_sc)" stroke="#0a0410" stroke-width=".6">
  <ellipse cx="20" cy="90" rx="14" ry="10"/><ellipse cx="34" cy="78" rx="14" ry="11"/><ellipse cx="48" cy="68" rx="15" ry="12"/>
</g>
<g stroke="#3a2a44" stroke-width="2" stroke-linecap="round"><path d="M14 98 l -4 4 M 26 98 l 2 4 M 28 88 l -4 6 M 40 88 l 2 6 M 42 79 l -4 6 M 56 79 l 2 6"/></g>
<path d="M44 52 C 40 30, 80 26, 84 44 C 86 56, 78 62, 68 62 L 56 62 C 48 62, 44 58, 44 52 Z" fill="url(#mta_lg_sc)" stroke="#0a0410" stroke-width=".8"/>
<path d="M60 30 C 56 20, 58 12, 62 10 M 72 30 C 76 20, 80 16, 84 16" stroke="#c8a0e0" stroke-width="1.4" fill="none"/>
<circle cx="62" cy="10" r="1.6" fill="#ffd04a"/><circle cx="84" cy="16" r="1.6" fill="#ffd04a"/>
<circle cx="58" cy="44" r="3" fill="#ffd04a"/><circle cx="72" cy="42" r="3" fill="#ffd04a"/><circle cx="58" cy="44" r="1.2" fill="#2a0a00"/><circle cx="72" cy="42" r="1.2" fill="#2a0a00"/>
<path d="M60 56 C 64 60, 74 58, 78 52 L 80 58 C 76 64, 64 66, 60 60 Z" fill="#1a0410"/>
<path d="M64 58 L 62 66 M 74 56 L 78 64" stroke="#e8dcc0" stroke-width="2" stroke-linecap="round"/>
<g fill="#a0ffb0" opacity=".5"><circle cx="20" cy="40" r="1"/><circle cx="88" cy="70" r="1.2"/><circle cx="10" cy="60" r=".8"/></g>`;
  /* ---------- v2.3 · boss chặn đường giữa game (7) + tầng Hồng Hoang (12) + tầng Thái Cổ (10) ---------- */
  ART.b_cuuu = `<defs>
  <linearGradient id="mta_cu_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3a4a"/><stop offset="1" stop-color="#05080e"/></linearGradient>
  <linearGradient id="mta_cu_bone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8f0e8"/><stop offset="1" stop-color="#8a9a8a"/></linearGradient>
  <radialGradient id="mta_cu_fog" cx="50" cy="90" r="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3affa0" stop-opacity=".45"/><stop offset="1" stop-color="#3affa0" stop-opacity="0"/></radialGradient>
</defs>
<rect width="100" height="100" fill="#05080a" opacity=".5"/><rect width="100" height="100" fill="url(#mta_cu_fog)"/>
<g fill="#3affa0" opacity=".8"><circle cx="12" cy="30" r="2"/><circle cx="88" cy="24" r="2.4"/><circle cx="20" cy="70" r="1.6"/><circle cx="82" cy="66" r="1.8"/></g>
<path d="M10 100 C 10 76, 26 62, 50 62 C 74 62, 90 76, 90 100 Z" fill="url(#mta_cu_rb)" stroke="#000" stroke-width=".7"/>
<path d="M30 26 C 20 40, 18 64, 26 78 L 34 66 L 36 40 Z M 70 26 C 80 40, 82 64, 74 78 L 66 66 L 64 40 Z" fill="url(#mta_cu_rb)" stroke="#000" stroke-width=".6"/>
<path d="M30 30 C 32 12, 68 12, 70 30 C 60 22, 40 22, 30 30 Z" fill="#1a2430"/>
<path d="M38 42 C 38 30, 62 30, 62 42 C 62 52, 58 60, 50 62 C 42 60, 38 52, 38 42 Z" fill="url(#mta_cu_bone)" stroke="#2a3a2a" stroke-width=".7"/>
<path d="M41 43 C 42 39, 47 39, 48 43 C 47 47, 42 47, 41 43 Z M 59 43 C 58 39, 53 39, 52 43 C 53 47, 58 47, 59 43 Z" fill="#05080a"/>
<circle cx="44.5" cy="43" r="1.3" fill="#3affa0"/><circle cx="55.5" cy="43" r="1.3" fill="#3affa0"/>
<path d="M48 51 L 50 48 L 52 51 Z" fill="#2a3a2a"/>
<path d="M43 56 C 47 59, 53 59, 57 56 M 45 56 v 3 M 48 57 v 3 M 52 57 v 3 M 55 56 v 3" stroke="#2a3a2a" stroke-width=".8" fill="none"/>
<path d="M36 28 L 40 16 L 44 26 L 50 12 L 56 26 L 60 16 L 64 28" fill="none" stroke="#3affa0" stroke-width="1.2"/>
<path d="M26 100 L 30 70 M 74 100 L 70 70" stroke="#3affa0" stroke-width="1" opacity=".5"/>
<path d="M84 100 L 88 46" stroke="#6a5a4a" stroke-width="2"/><path d="M82 44 C 82 36, 94 36, 94 44 C 94 50, 82 50, 82 44 Z" fill="url(#mta_cu_bone)" stroke="#2a3a2a" stroke-width=".5"/>`;
  ART.b_mator = `<defs>
  <linearGradient id="mta_mt_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a2a4a"/><stop offset="1" stop-color="#2a0614"/></linearGradient>
  <radialGradient id="mta_mt_void" cx="50" cy="40" r="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3a0a3a"/><stop offset="1" stop-color="#05000a"/></radialGradient>
</defs>
<rect width="100" height="100" fill="url(#mta_mt_void)"/>
<g fill="#ff6aff" opacity=".6"><circle cx="10" cy="10" r=".8"/><circle cx="90" cy="20" r="1"/><circle cx="20" cy="50" r=".6"/><circle cx="80" cy="56" r=".7"/></g>
<path d="M50 52 C 30 30, 10 30, 0 44 L 8 50 L 2 58 L 14 58 C 26 60, 38 62, 46 66 Z M 50 52 C 70 30, 90 30, 100 44 L 92 50 L 98 58 L 86 58 C 74 60, 62 62, 54 66 Z" fill="#1a0614" stroke="#5a0a3a" stroke-width=".6"/>
<path d="M12 100 C 12 78, 28 64, 50 64 C 72 64, 88 78, 88 100 Z" fill="#14040e" stroke="#000" stroke-width=".7"/>
<path d="M28 72 L 50 90 L 72 72" stroke="#c82a8a" stroke-width="2" fill="none"/>
<path d="M30 30 C 22 20, 22 6, 30 2 C 30 12, 34 18, 40 22 Z M 70 30 C 78 20, 78 6, 70 2 C 70 12, 66 18, 60 22 Z" fill="#2a0a1a" stroke="#000" stroke-width=".5"/>
<path d="M36 42 C 36 28, 64 28, 64 42 C 64 56, 58 64, 50 66 C 42 64, 36 56, 36 42 Z" fill="url(#mta_mt_sk)" stroke="#000" stroke-width=".8"/>
<path d="M38 42 C 41 38, 46 39, 47 43 C 44 45, 40 45, 38 42 Z M 62 42 C 59 38, 54 39, 53 43 C 56 45, 60 45, 62 42 Z" fill="#ffd04a"/>
<path d="M42.5 39 v 5 M 57.5 39 v 5" stroke="#000" stroke-width="1.2"/>
<path d="M36 37 L 47 41 M 64 37 L 53 41" stroke="#000" stroke-width="2"/>
<path d="M42 54 C 46 60, 54 60, 58 54 C 56 58, 44 58, 42 54 Z" fill="#000"/>
<path d="M44 55 l 1 3 l 1 -2.6 M 56 55 l -1 3 l -1 -2.6" fill="#fff"/>
<path d="M50 30 l -3 -5 l 3 -3 l 3 3 Z" fill="#c82a8a"/>`;
  ART.b_vodanh = `<defs>
  <radialGradient id="mta_vd_eye" cx="50" cy="44" r="18" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#8af0ff"/><stop offset="1" stop-color="#1a3a6a"/></radialGradient>
  <linearGradient id="mta_vd_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8d0c0"/><stop offset="1" stop-color="#5a5244"/></linearGradient>
</defs>
<rect width="100" height="100" fill="#0e0e1a" opacity=".6"/>
<g fill="none" stroke="#8af0ff" stroke-width=".6" opacity=".4"><circle cx="50" cy="44" r="28"/><circle cx="50" cy="44" r="36"/><path d="M50 4 V 84 M 10 44 H 90"/></g>
<path d="M14 100 C 14 76, 30 62, 50 62 C 70 62, 86 76, 86 100 Z" fill="url(#mta_vd_rb)" stroke="#2a2418" stroke-width=".7"/>
<path d="M30 30 C 26 50, 30 70, 34 76 C 40 70, 60 70, 66 76 C 70 70, 74 50, 70 30 C 64 14, 36 14, 30 30 Z" fill="url(#mta_vd_rb)" stroke="#2a2418" stroke-width=".7"/>
<path d="M36 40 C 36 28, 64 28, 64 40 C 64 56, 58 66, 50 68 C 42 66, 36 56, 36 40 Z" fill="#14141e"/>
<ellipse cx="50" cy="44" rx="11" ry="7" fill="url(#mta_vd_eye)"/><circle cx="50" cy="44" r="3" fill="#05050a"/>
<path d="M38 44 C 42 36, 58 36, 62 44" stroke="#8af0ff" stroke-width=".8" fill="none"/>
<g stroke="#8af0ff" stroke-width=".6" opacity=".6"><path d="M46 56 v 4 M 50 57 v 5 M 54 56 v 4"/></g>`;
  ART.b_tamma = `<defs>
  <linearGradient id="mta_tm3_mi" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8f0ff"/><stop offset=".5" stop-color="#8a9ac8"/><stop offset="1" stop-color="#3a4a7a"/></linearGradient>
  <linearGradient id="mta_tm3_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c8d8"/><stop offset="1" stop-color="#9a7a8a"/></linearGradient>
</defs>
<rect width="100" height="100" fill="#14081a" opacity=".6"/>
<ellipse cx="50" cy="48" rx="38" ry="44" fill="#2a1a3a" stroke="#c8a040" stroke-width="2.4"/>
<ellipse cx="50" cy="48" rx="34" ry="40" fill="url(#mta_tm3_mi)" opacity=".35"/>
<path d="M50 8 V 88" stroke="#e8f0ff" stroke-width=".8" opacity=".6"/>
<path d="M30 46 C 30 30, 50 26, 50 26 V 74 C 40 74, 30 64, 30 46 Z" fill="url(#mta_tm3_sk)" stroke="#5a3a4a" stroke-width=".6"/>
<path d="M70 46 C 70 30, 50 26, 50 26 V 74 C 60 74, 70 64, 70 46 Z" fill="#3a1a3a" stroke="#000" stroke-width=".6"/>
<path d="M36 46 C 39 43, 43 43, 45 46 C 43 48, 39 48, 36 46 Z" fill="#fff"/><circle cx="40.5" cy="46" r="1.2" fill="#3a2a4a"/>
<path d="M64 46 C 61 42, 57 42, 55 46 C 57 49, 61 49, 64 46 Z" fill="#ff3a5a"/><path d="M59.5 43 v 6" stroke="#000" stroke-width="1"/>
<path d="M40 62 C 44 64, 48 64, 50 62" stroke="#7a3a4a" stroke-width="1.2" fill="none"/>
<path d="M50 62 C 54 66, 60 64, 62 60" stroke="#ff3a5a" stroke-width="1.4" fill="none"/><path d="M54 63 l 1 3 l 1 -2.6" fill="#fff"/>
<path d="M30 40 C 32 30, 40 26, 50 24 M 70 40 C 68 30, 60 26, 50 24" stroke="#c8a040" stroke-width="1" fill="none"/>
<g stroke="#e8f0ff" stroke-width="1" opacity=".7"><path d="M22 20 l 6 6 M 74 70 l 6 6"/></g>`;
  ART.b_thienloi = `<defs>
  <linearGradient id="mta_tl_ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#9a6a10"/></linearGradient>
  <linearGradient id="mta_tl_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8b88a"/><stop offset="1" stop-color="#a87a50"/></linearGradient>
</defs>
<rect width="100" height="100" fill="#141430" opacity=".6"/>
<path d="M8 0 L 4 14 L 10 14 L 2 30 M 92 0 L 96 12 L 90 12 L 98 28" stroke="#ffe65a" stroke-width="1.8" fill="none"/>
<path d="M14 100 C 14 78, 30 66, 50 66 C 70 66, 86 78, 86 100 Z" fill="url(#mta_tl_ar)" stroke="#5a3a06" stroke-width=".7"/>
<path d="M14 74 C 6 68, 4 58, 10 52 L 26 68 Z M 86 74 C 94 68, 96 58, 90 52 L 74 68 Z" fill="url(#mta_tl_ar)" stroke="#5a3a06" stroke-width=".6"/>
<path d="M44 76 L 50 66 L 56 76 L 52 76 L 56 86 L 46 74 L 50 74 Z" fill="#3a3aff"/>
<path d="M36 44 C 36 30, 64 30, 64 44 C 64 58, 58 66, 50 66 C 42 66, 36 58, 36 44 Z" fill="url(#mta_tl_sk)" stroke="#5a3a1a" stroke-width=".8"/>
<path d="M32 38 C 34 22, 66 22, 68 38 L 64 40 C 60 32, 40 32, 36 40 Z" fill="url(#mta_tl_ar)" stroke="#5a3a06" stroke-width=".6"/>
<path d="M40 30 L 34 14 L 44 26 M 60 30 L 66 14 L 56 26" fill="url(#mta_tl_ar)" stroke="#5a3a06" stroke-width=".5"/>
<path d="M39 46 C 42 43, 46 43, 47 46 C 45 48, 41 48, 39 46 Z M 61 46 C 58 43, 54 43, 53 46 C 55 48, 59 48, 61 46 Z" fill="#ffffa0"/>
<path d="M38 42 L 47 44 M 62 42 L 53 44" stroke="#1a0a00" stroke-width="1.8"/>
<path d="M42 56 C 46 60, 54 60, 58 56 C 56 64, 44 64, 42 56 Z" fill="#2a1a10"/>
<path d="M84 100 L 88 40" stroke="#5a3a1a" stroke-width="2.4"/><path d="M82 30 C 82 40, 94 40, 94 30 M 88 42 V 22" stroke="url(#mta_tl_ar)" stroke-width="2" fill="none"/>`;
  ART.b_daila = `<defs>
  <radialGradient id="mta_dl_hole" cx="50" cy="44" r="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#000"/><stop offset=".55" stop-color="#14062a"/><stop offset=".8" stop-color="#ff7a2a"/><stop offset="1" stop-color="#ff7a2a" stop-opacity="0"/></radialGradient>
  <linearGradient id="mta_dl_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a4a"/><stop offset="1" stop-color="#0a0614"/></linearGradient>
</defs>
<rect width="100" height="100" fill="#05030a"/>
<circle cx="50" cy="44" r="40" fill="url(#mta_dl_hole)"/>
<g fill="none" stroke="#ffb04a" stroke-width=".8" opacity=".7"><path d="M14 44 C 30 34, 70 34, 86 44 C 70 54, 30 54, 14 44 Z"/></g>
<path d="M14 100 C 14 80, 30 68, 50 68 C 70 68, 86 80, 86 100 Z" fill="url(#mta_dl_sk)" stroke="#000" stroke-width=".7"/>
<path d="M18 80 C 10 74, 8 64, 12 56 M 82 80 C 90 74, 92 64, 88 56" stroke="url(#mta_dl_sk)" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M38 50 C 38 38, 62 38, 62 50 C 62 62, 56 68, 50 68 C 44 68, 38 62, 38 50 Z" fill="url(#mta_dl_sk)" stroke="#000" stroke-width=".7"/>
<path d="M41 50 C 43 47, 47 47, 48 50 C 46 52, 43 52, 41 50 Z M 59 50 C 57 47, 53 47, 52 50 C 54 52, 57 52, 59 50 Z" fill="#ff8a2a"/>
<path d="M44 60 C 47 62, 53 62, 56 60" stroke="#ff8a2a" stroke-width="1" fill="none"/>
<path d="M36 44 L 40 32 L 44 40 L 50 28 L 56 40 L 60 32 L 64 44" fill="none" stroke="#ffb04a" stroke-width="1.2"/>
<g fill="#ffb04a"><circle cx="20" cy="20" r=".8"/><circle cx="80" cy="16" r="1"/><circle cx="88" cy="76" r=".7"/></g>`;
  ART.b_thienma = `<defs>
  <linearGradient id="mta_tm4_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2a4a"/><stop offset="1" stop-color="#0e0814"/></linearGradient>
  <linearGradient id="mta_tm4_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a89ab8"/><stop offset="1" stop-color="#5a4a6a"/></linearGradient>
  <radialGradient id="mta_tm4_halo" cx="50" cy="38" r="30" gradientUnits="userSpaceOnUse"><stop offset=".6" stop-color="#6a2a8a" stop-opacity="0"/><stop offset=".8" stop-color="#a04aff" stop-opacity=".6"/><stop offset="1" stop-color="#a04aff" stop-opacity="0"/></radialGradient>
</defs>
<rect width="100" height="100" fill="#0a0610" opacity=".6"/>
<circle cx="50" cy="38" r="30" fill="url(#mta_tm4_halo)"/>
<path d="M8 100 C 8 84, 22 72, 50 72 C 78 72, 92 84, 92 100 Z" fill="url(#mta_tm4_rb)" stroke="#000" stroke-width=".7"/>
<path d="M30 92 C 36 84, 64 84, 70 92 C 64 96, 36 96, 30 92 Z" fill="url(#mta_tm4_sk)"/>
<path d="M30 74 C 34 60, 66 60, 70 74" stroke="url(#mta_tm4_rb)" stroke-width="6" fill="none"/>
<g fill="#e8d8f0"><circle cx="34" cy="72" r="1.6"/><circle cx="40" cy="76" r="1.6"/><circle cx="46" cy="78" r="1.6"/><circle cx="54" cy="78" r="1.6"/><circle cx="60" cy="76" r="1.6"/><circle cx="66" cy="72" r="1.6"/></g>
<path d="M38 40 C 38 28, 62 28, 62 40 C 62 54, 56 62, 50 62 C 44 62, 38 54, 38 40 Z" fill="url(#mta_tm4_sk)" stroke="#2a1a3a" stroke-width=".7"/>
<path d="M41 42 C 43 41, 46 41, 47 42 M 53 42 C 54 41, 57 41, 59 42" stroke="#1a0a2a" stroke-width="1.4" stroke-linecap="round"/>
<circle cx="50" cy="34" r="1.6" fill="#a04aff"/>
<path d="M45 54 C 48 55, 52 55, 55 54" stroke="#4a2a5a" stroke-width="1" fill="none"/>
<path d="M36 30 C 36 22, 64 22, 64 30" stroke="#1a1020" stroke-width="2" fill="none"/>
<g fill="none" stroke="#a04aff" stroke-width="1" opacity=".7"><path d="M20 60 c -4 -6 0 -12 4 -10 M 80 60 c 4 -6 0 -12 -4 -10"/></g>`;
  ART.b_hh1 = `<defs><linearGradient id="mta_h1_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c88a5a"/><stop offset="1" stop-color="#6a3a1a"/></linearGradient>
<radialGradient id="mta_h1_ch" cx="50" cy="20" r="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6d8"/><stop offset=".4" stop-color="#8a6aaa"/><stop offset="1" stop-color="#14081a"/></radialGradient></defs>
<rect width="100" height="100" fill="url(#mta_h1_ch)"/>
<path d="M50 0 L 46 30 L 54 30 Z" fill="#fff" opacity=".8"/>
<path d="M10 100 C 10 74, 28 60, 50 60 C 72 60, 90 74, 90 100 Z" fill="url(#mta_h1_sk)" stroke="#2a1006" stroke-width=".8"/>
<path d="M30 70 C 36 76, 44 76, 50 72 C 56 76, 64 76, 70 70 M 40 84 h 20" stroke="#2a1006" stroke-width="1" fill="none" opacity=".6"/>
<path d="M36 40 C 36 26, 64 26, 64 40 C 64 54, 58 62, 50 62 C 42 62, 36 54, 36 40 Z" fill="url(#mta_h1_sk)" stroke="#2a1006" stroke-width=".8"/>
<path d="M32 32 C 30 20, 42 12, 50 14 C 58 12, 70 20, 68 32 C 62 26, 38 26, 32 32 Z" fill="#2a1a10"/>
<path d="M40 42 C 42 40, 46 40, 47 42 M 53 42 C 54 40, 58 40, 60 42" stroke="#1a0a00" stroke-width="1.6" fill="none"/>
<path d="M38 50 C 36 60, 42 70, 50 72 C 58 70, 64 60, 62 50 C 58 56, 42 56, 38 50 Z" fill="#2a1a10"/>
<path d="M14 100 L 24 46" stroke="#5a3a1a" stroke-width="3"/><path d="M24 46 C 12 40, 10 30, 16 26 C 22 34, 28 38, 32 40 Z" fill="#c8d0dc" stroke="#3a4a5a" stroke-width=".6"/>`;
  ART.b_hh2 = `<defs><linearGradient id="mta_h2_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a4a"/><stop offset="1" stop-color="#8a2a0a"/></linearGradient>
<radialGradient id="mta_h2_lava" cx="50" cy="100" r="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd04a"/><stop offset=".5" stop-color="#ff4a0a"/><stop offset="1" stop-color="#2a0400" stop-opacity="0"/></radialGradient></defs>
<rect width="100" height="100" fill="url(#mta_h2_lava)"/>
<path d="M14 100 C 14 78, 30 66, 50 66 C 70 66, 86 78, 86 100 Z" fill="url(#mta_h2_sk)" stroke="#3a0800" stroke-width=".7"/>
<path d="M50 66 V 100 M 30 74 C 36 82, 44 84, 50 84 C 56 84, 64 82, 70 74" stroke="#ffd04a" stroke-width="1.2" fill="none" opacity=".8"/>
<path d="M30 38 C 24 52, 26 70, 30 80 L 36 64 Z M 70 38 C 76 52, 74 70, 70 80 L 64 64 Z" fill="#ff6a1a" stroke="#8a2a0a" stroke-width=".5"/>
<path d="M36 44 C 36 30, 64 30, 64 44 C 64 58, 58 66, 50 66 C 42 66, 36 58, 36 44 Z" fill="url(#mta_h2_sk)" stroke="#3a0800" stroke-width=".8"/>
<path d="M32 38 C 30 22, 44 12, 50 14 C 56 12, 70 22, 68 38 C 62 30, 38 30, 32 38 Z" fill="#ffb02a"/>
<path d="M40 46 C 42 44, 46 44, 47 46 M 53 46 C 54 44, 58 44, 60 46" stroke="#3a0800" stroke-width="1.4" fill="none"/>
<path d="M45 57 C 48 59, 52 59, 55 57" stroke="#3a0800" stroke-width="1.2" fill="none"/>
<circle cx="50" cy="36" r="2" fill="#ffe680"/>
<g fill="#fff" opacity=".7"><path d="M20 30 c 2 -4 4 -4 4 0 M 76 26 c 2 -4 4 -4 4 0 M 14 50 c 2 -4 4 -4 4 0"/></g>`;
  ART.b_hh3 = `<defs><linearGradient id="mta_h3_st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8a0b0"/><stop offset="1" stop-color="#4a4450"/></linearGradient></defs>
<rect width="100" height="100" fill="#1a1a2a" opacity=".5"/>
<path d="M0 100 L 20 50 L 34 70 L 50 20 L 66 70 L 80 50 L 100 100 Z" fill="url(#mta_h3_st)" stroke="#1a1820" stroke-width=".8"/>
<path d="M50 20 L 44 36 L 50 32 L 56 36 Z M 20 50 L 16 60 L 22 58 Z M 80 50 L 84 60 L 78 58 Z" fill="#fff"/>
<path d="M38 64 C 38 54, 62 54, 62 64 C 62 74, 56 80, 50 80 C 44 80, 38 74, 38 64 Z" fill="#6a6474" stroke="#1a1820" stroke-width=".7"/>
<path d="M41 64 C 43 61, 47 61, 48 64 C 46 66, 43 66, 41 64 Z M 59 64 C 57 61, 53 61, 52 64 C 54 66, 57 66, 59 64 Z" fill="#ffd04a"/>
<path d="M44 74 h 12" stroke="#1a1820" stroke-width="1.4"/>
<path d="M28 100 C 30 88, 36 82, 42 80 M 72 100 C 70 88, 64 82, 58 80" stroke="#4a4450" stroke-width="6" fill="none"/>
<g fill="#fff" opacity=".85"><ellipse cx="20" cy="30" rx="10" ry="3"/><ellipse cx="80" cy="24" rx="9" ry="3"/></g>`;
  ART.b_hh4 = `<defs><linearGradient id="mta_h4_b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a6a9a"/><stop offset="1" stop-color="#0a1a3a"/></linearGradient></defs>
<rect width="100" height="100" fill="#0a2a4a" opacity=".6"/>
<path d="M0 70 C 14 64, 26 76, 40 70 S 70 64, 84 72 S 96 72, 100 68 V 100 H 0 Z" fill="#0e3a5a"/>
<path d="M6 60 C 6 34, 40 24, 70 30 C 88 34, 96 46, 94 58 C 92 70, 70 74, 50 74 C 30 74, 6 74, 6 60 Z" fill="url(#mta_h4_b)" stroke="#000" stroke-width=".7"/>
<path d="M12 64 C 30 72, 70 72, 92 62 C 88 70, 70 76, 50 76 C 30 76, 16 72, 12 64 Z" fill="#c8e0f0"/>
<path d="M16 66 h 60 M 20 70 h 52" stroke="#8ab0c8" stroke-width=".6"/>
<circle cx="78" cy="50" r="3" fill="#fff"/><circle cx="78.6" cy="50" r="1.6" fill="#0a1a3a"/>
<path d="M40 30 C 38 18, 42 10, 46 6 M 44 30 C 46 20, 52 14, 56 12" stroke="#c8f0ff" stroke-width="1.6" fill="none"/>
<g fill="#c8f0ff"><circle cx="46" cy="6" r="1.4"/><circle cx="56" cy="12" r="1.4"/><circle cx="36" cy="14" r="1"/></g>
<path d="M6 60 C 0 52, 0 42, 4 36 C 6 44, 10 50, 14 52 Z" fill="url(#mta_h4_b)"/>
<path d="M30 38 l 6 -4 M 50 34 l 6 -4" stroke="#8ab0c8" stroke-width="1" opacity=".6"/>`;
  ART.b_hh5 = `<defs><radialGradient id="mta_h5_sun" cx="50" cy="50" r="48" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6c0"/><stop offset=".4" stop-color="#ffb02a"/><stop offset="1" stop-color="#c0300a" stop-opacity="0"/></radialGradient>
<linearGradient id="mta_h5_cr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1a0a"/><stop offset="1" stop-color="#0a0400"/></linearGradient></defs>
<circle cx="50" cy="50" r="48" fill="url(#mta_h5_sun)"/>
<g fill="#ffb02a" opacity=".8"><circle cx="12" cy="14" r="5"/><circle cx="88" cy="14" r="5"/><circle cx="8" cy="50" r="4"/><circle cx="92" cy="50" r="4"/><circle cx="14" cy="86" r="4"/><circle cx="86" cy="86" r="4"/></g>
<path d="M50 60 C 34 44, 16 44, 6 54 L 14 58 L 8 64 L 20 64 C 30 64, 40 66, 48 70 Z M 50 60 C 66 44, 84 44, 94 54 L 86 58 L 92 64 L 80 64 C 70 64, 60 66, 52 70 Z" fill="url(#mta_h5_cr)" stroke="#000" stroke-width=".5"/>
<path d="M40 90 C 40 74, 44 62, 50 60 C 56 62, 60 74, 60 90 Z" fill="url(#mta_h5_cr)"/>
<path d="M44 90 L 42 98 M 50 90 V 100 M 56 90 L 58 98" stroke="#3a1a0a" stroke-width="2.4" stroke-linecap="round"/>
<path d="M40 44 C 40 32, 60 32, 60 44 C 60 52, 56 58, 50 60 C 44 58, 40 52, 40 44 Z" fill="url(#mta_h5_cr)" stroke="#000" stroke-width=".6"/>
<path d="M58 44 L 70 46 L 58 48 Z" fill="#ffd04a"/>
<circle cx="53" cy="42" r="2" fill="#ff3a1a"/>
<path d="M44 34 L 40 24 L 48 32 L 50 22 L 52 32" stroke="#ffd04a" stroke-width="1.4" fill="none"/>`;
  ART.b_hh6 = `<defs><radialGradient id="mta_h6_m" cx="50" cy="56" r="34" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#000"/><stop offset=".7" stop-color="#1a0a2a"/><stop offset="1" stop-color="#6a2aaa"/></radialGradient></defs>
<rect width="100" height="100" fill="#05030a"/>
<g fill="#fff"><circle cx="10" cy="10" r=".7"/><circle cx="90" cy="14" r=".9"/><circle cx="14" cy="88" r=".6"/><circle cx="88" cy="86" r=".8"/></g>
<path d="M0 20 C 30 30, 40 44, 50 56 M 100 24 C 70 32, 60 44, 50 56 M 4 90 C 30 80, 40 66, 50 56 M 96 90 C 70 80, 60 66, 50 56" stroke="#c8a0ff" stroke-width="2" fill="none" opacity=".5"/>
<g fill="#ffe680"><circle cx="18" cy="26" r="2"/><circle cx="82" cy="28" r="1.6"/><circle cx="20" cy="84" r="1.8"/><circle cx="80" cy="84" r="2"/></g>
<path d="M20 56 C 20 30, 80 30, 80 56 C 80 80, 66 92, 50 92 C 34 92, 20 80, 20 56 Z" fill="#3a1a5a" stroke="#000" stroke-width=".8"/>
<circle cx="50" cy="56" r="26" fill="url(#mta_h6_m)"/>
<path d="M26 54 L 30 62 L 34 54 L 38 64 L 42 54 M 58 54 L 62 64 L 66 54 L 70 62 L 74 54" fill="none" stroke="#fff" stroke-width="1.2"/>
<path d="M32 28 L 46 34 M 68 28 L 54 34" stroke="#ff3a5a" stroke-width="3" stroke-linecap="round"/>`;
  ART.b_hh7 = `<defs><linearGradient id="mta_h7_cl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4a3a"/><stop offset="1" stop-color="#1a140e"/></linearGradient>
<linearGradient id="mta_h7_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8b08a"/><stop offset="1" stop-color="#8a6a4a"/></linearGradient></defs>
<rect width="100" height="100" fill="#1a1a2a" opacity=".5"/>
<g fill="none" stroke="#c8a040" stroke-width=".7" opacity=".5"><circle cx="78" cy="22" r="14"/><path d="M78 8 V 36 M 64 22 H 92 M 68 12 L 88 32 M 88 12 L 68 32"/></g>
<path d="M12 100 C 12 76, 28 64, 50 64 C 72 64, 88 76, 88 100 Z" fill="url(#mta_h7_cl)" stroke="#000" stroke-width=".7"/>
<path d="M30 70 L 22 100 M 70 70 L 78 100" stroke="#3a2a1a" stroke-width="1.4"/>
<path d="M38 46 C 38 34, 62 34, 62 46 C 62 58, 56 64, 50 64 C 44 64, 38 58, 38 46 Z" fill="url(#mta_h7_sk)" stroke="#3a2a1a" stroke-width=".7"/>
<path d="M22 40 C 30 34, 70 34, 78 40 C 70 42, 30 42, 22 40 Z" fill="#3a2a1a"/><path d="M34 38 C 34 22, 66 22, 66 38 Z" fill="#4a3a2a" stroke="#1a140e" stroke-width=".6"/>
<path d="M41 48 C 43 46, 46 46, 47 48 M 53 48 C 54 46, 57 46, 59 48" stroke="#1a0a00" stroke-width="1.4" fill="none"/>
<path d="M40 54 C 40 62, 46 68, 50 68 C 54 68, 60 62, 60 54 C 56 58, 44 58, 40 54 Z" fill="#8a8a8a"/>
<path d="M84 100 L 82 44" stroke="#6a4a2a" stroke-width="2.4"/><circle cx="82" cy="42" r="3" fill="#7ad0ff"/>
<path d="M18 80 C 22 76, 30 76, 32 82 L 26 90 Z" fill="#c8a060" stroke="#3a2a1a" stroke-width=".5"/>`;
  ART.b_hh8 = `<defs><radialGradient id="mta_h8_h" cx="50" cy="40" r="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6d8" stop-opacity=".9"/><stop offset="1" stop-color="#ffd86a" stop-opacity="0"/></radialGradient>
<linearGradient id="mta_h8_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4eedc"/><stop offset="1" stop-color="#a89a7a"/></linearGradient></defs>
<circle cx="50" cy="40" r="40" fill="url(#mta_h8_h)"/>
<path d="M14 100 C 14 78, 30 66, 50 66 C 70 66, 86 78, 86 100 Z" fill="url(#mta_h8_rb)" stroke="#5a4a2a" stroke-width=".7" opacity=".9"/>
<path d="M50 66 V 100 M 36 70 C 38 82, 38 92, 36 100 M 64 70 C 62 82, 62 92, 64 100" stroke="#c8a040" stroke-width="1" opacity=".7"/>
<path d="M38 44 C 38 32, 62 32, 62 44 C 62 56, 56 64, 50 64 C 44 64, 38 56, 38 44 Z" fill="#fff6e0" opacity=".85" stroke="#c8a040" stroke-width=".7"/>
<path d="M41 46 C 43 45, 46 45, 47 46 M 53 46 C 54 45, 57 45, 59 46" stroke="#8a6a2a" stroke-width="1.2" stroke-linecap="round"/>
<path d="M46 56 C 48 57, 52 57, 54 56" stroke="#8a6a2a" stroke-width="1" fill="none"/>
<path d="M38 36 C 40 26, 60 26, 62 36 L 58 34 C 54 30, 46 30, 42 34 Z" fill="#2a2a2a" opacity=".7"/>
<path d="M18 80 H 34 V 100 H 18 Z" fill="#e8d8a8" stroke="#8a6a2a" stroke-width=".5"/><path d="M20 84 h 12 M 20 88 h 12 M 20 92 h 10" stroke="#8a6a2a" stroke-width=".5"/>
<path d="M16 80 h 20 M 16 100 h 20" stroke="#8a5a2a" stroke-width="2"/>`;
  ART.b_hh9 = `<defs><linearGradient id="mta_h9_bone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4eedc"/><stop offset="1" stop-color="#9a8a70"/></linearGradient>
<linearGradient id="mta_h9_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe48a"/><stop offset="1" stop-color="#9a6a10"/></linearGradient></defs>
<rect width="100" height="100" fill="#14100a" opacity=".6"/>
<path d="M14 100 C 14 78, 30 66, 50 66 C 70 66, 86 78, 86 100 Z" fill="#2a1a24" stroke="#000" stroke-width=".7"/>
<g stroke="url(#mta_h9_bone)" stroke-width="2.4" stroke-linecap="round"><path d="M34 74 C 40 78, 60 78, 66 74 M 32 82 C 40 86, 60 86, 68 82 M 32 90 C 40 94, 60 94, 68 90 M 50 70 V 100"/></g>
<path d="M36 44 C 36 28, 64 28, 64 44 C 64 54, 60 60, 56 62 L 56 68 H 44 L 44 62 C 40 60, 36 54, 36 44 Z" fill="url(#mta_h9_bone)" stroke="#3a2a1a" stroke-width=".8"/>
<path d="M40 44 C 41 39, 47 39, 48 44 C 47 49, 41 49, 40 44 Z M 60 44 C 59 39, 53 39, 52 44 C 53 49, 59 49, 60 44 Z" fill="#0a0604"/>
<circle cx="44" cy="44" r="1.4" fill="#ff8a2a"/><circle cx="56" cy="44" r="1.4" fill="#ff8a2a"/>
<path d="M48 54 L 50 50 L 52 54 Z" fill="#3a2a1a"/><path d="M45 62 v 5 M 48 62 v 6 M 52 62 v 6 M 55 62 v 5" stroke="#3a2a1a" stroke-width=".8"/>
<path d="M32 32 L 34 16 L 42 26 L 50 10 L 58 26 L 66 16 L 68 32 C 60 28, 40 28, 32 32 Z" fill="url(#mta_h9_gold)" stroke="#6a4006" stroke-width=".6"/>
<circle cx="50" cy="24" r="2" fill="#7a2aff"/>`;
  ART.b_hh10 = `<defs><radialGradient id="mta_h10_b" cx="50" cy="50" r="46" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3a3a4a"/><stop offset="1" stop-color="#05050a"/></radialGradient></defs>
<rect width="100" height="100" fill="#000"/>
<g fill="none" stroke-width="1.2" opacity=".7"><path d="M50 50 m -40 0 a 40 40 0 0 1 80 0" stroke="#fff"/><path d="M50 50 m 40 0 a 40 40 0 0 1 -80 0" stroke="#5a5a6a"/></g>
<path d="M50 6 C 26 6, 8 26, 8 50 C 8 74, 26 94, 50 94 C 74 94, 92 74, 92 50 C 92 26, 74 6, 50 6 Z" fill="url(#mta_h10_b)"/>
<path d="M30 34 C 22 24, 22 12, 28 8 C 30 16, 34 22, 40 26 Z M 70 34 C 78 24, 78 12, 72 8 C 70 16, 66 22, 60 26 Z" fill="#1a1a24" stroke="#5a5a6a" stroke-width=".6"/>
<path d="M34 46 C 34 30, 66 30, 66 46 C 66 64, 58 74, 50 76 C 42 74, 34 64, 34 46 Z" fill="#0a0a10" stroke="#5a5a6a" stroke-width=".8"/>
<path d="M38 46 C 41 42, 46 42, 47 47 C 44 49, 40 49, 38 46 Z" fill="#fff"/><path d="M62 46 C 59 42, 54 42, 53 47 C 56 49, 60 49, 62 46 Z" fill="#ff2a2a"/>
<path d="M36 40 L 47 44 M 64 40 L 53 44" stroke="#5a5a6a" stroke-width="1.6"/>
<path d="M42 62 C 46 66, 54 66, 58 62 C 56 70, 44 70, 42 62 Z" fill="#000"/><path d="M44 63 l 1 3 l 1 -2.6 M 56 63 l -1 3 l -1 -2.6" fill="#fff"/>`;
  ART.b_hh11 = `<defs><linearGradient id="mta_h11_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8b0ff"/><stop offset="1" stop-color="#4a2a8a"/></linearGradient>
<radialGradient id="mta_h11_bg" cx="50" cy="44" r="56" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3a1a6a"/><stop offset="1" stop-color="#05020e"/></radialGradient></defs>
<rect width="100" height="100" fill="url(#mta_h11_bg)"/>
<g fill="#fff"><path d="M14 20 l 1 3 l 3 1 l -3 1 l -1 3 l -1 -3 l -3 -1 l 3 -1 Z"/><path d="M84 14 l 1 3 l 3 1 l -3 1 l -1 3 l -1 -3 l -3 -1 l 3 -1 Z"/><circle cx="20" cy="70" r=".8"/><circle cx="80" cy="74" r="1"/></g>
<path d="M10 100 C 10 80, 28 66, 50 66 C 72 66, 90 80, 90 100 Z" fill="url(#mta_h11_sk)" opacity=".75" stroke="#2a0a5a" stroke-width=".7"/>
<g opacity=".35"><path d="M24 46 C 24 32, 44 32, 44 46 C 44 58, 40 64, 34 64 C 28 64, 24 58, 24 46 Z M 56 46 C 56 32, 76 32, 76 46 C 76 58, 72 64, 66 64 C 60 64, 56 58, 56 46 Z" fill="url(#mta_h11_sk)"/></g>
<path d="M38 44 C 38 30, 62 30, 62 44 C 62 58, 56 66, 50 66 C 44 66, 38 58, 38 44 Z" fill="url(#mta_h11_sk)" stroke="#2a0a5a" stroke-width=".8"/>
<path d="M41 45 C 43 42, 47 42, 48 45 C 46 47, 43 47, 41 45 Z M 59 45 C 57 42, 53 42, 52 45 C 54 47, 57 47, 59 45 Z" fill="#fff"/><circle cx="44.5" cy="45" r="1.2" fill="#ff3aff"/><circle cx="55.5" cy="45" r="1.2" fill="#ff3aff"/>
<path d="M44 57 C 47 60, 53 60, 56 57" stroke="#2a0a5a" stroke-width="1.2" fill="none"/>
<path d="M50 30 L 47 20 L 50 14 L 53 20 Z" fill="#ffe680"/>
<path d="M50 14 C 30 0, 10 20, 20 30 M 50 14 C 70 0, 90 20, 80 30" stroke="#ffe680" stroke-width=".8" fill="none" opacity=".6"/>`;
  ART.b_hh12 = `<defs><linearGradient id="mta_h12_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a6a4a"/><stop offset="1" stop-color="#0a2a1a"/></linearGradient>
<radialGradient id="mta_h12_h" cx="50" cy="40" r="44" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e8ffd8" stop-opacity=".7"/><stop offset="1" stop-color="#e8ffd8" stop-opacity="0"/></radialGradient>
<linearGradient id="mta_h12_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe48a"/><stop offset="1" stop-color="#9a6a10"/></linearGradient></defs>
<circle cx="50" cy="40" r="44" fill="url(#mta_h12_h)"/>
<g fill="none" stroke="url(#mta_h12_gold)" stroke-width="1" opacity=".7"><circle cx="50" cy="40" r="30"/><circle cx="50" cy="40" r="34" stroke-dasharray="2 3"/></g>
<path d="M12 100 C 12 78, 28 66, 50 66 C 72 66, 88 78, 88 100 Z" fill="url(#mta_h12_rb)" stroke="#000" stroke-width=".7" opacity=".85"/>
<path d="M30 70 C 36 80, 64 80, 70 70" stroke="url(#mta_h12_gold)" stroke-width="2" fill="none"/>
<circle cx="50" cy="86" r="6" fill="none" stroke="url(#mta_h12_gold)" stroke-width="1.4"/><circle cx="50" cy="86" r="2" fill="url(#mta_h12_gold)"/>
<path d="M38 44 C 38 32, 62 32, 62 44 C 62 56, 56 64, 50 64 C 44 64, 38 56, 38 44 Z" fill="#f4eedc" opacity=".8" stroke="#8a7a4a" stroke-width=".7"/>
<path d="M41 46 C 43 44, 46 44, 47 46 M 53 46 C 54 44, 57 44, 59 46" stroke="#5a4a2a" stroke-width="1.2" fill="none"/>
<path d="M46 56 C 48 57, 52 57, 54 56" stroke="#5a4a2a" stroke-width="1" fill="none"/>
<path d="M36 36 C 36 24, 64 24, 64 36 L 60 34 C 56 30, 44 30, 40 34 Z" fill="#1a1a1a" opacity=".8"/>
<path d="M44 26 L 50 16 L 56 26 Z" fill="url(#mta_h12_gold)"/>
<path d="M20 30 C 14 40, 14 54, 22 62 M 80 30 C 86 40, 86 54, 78 62" stroke="#7ad0a0" stroke-width="1.6" fill="none" opacity=".7"/>`;
  ART.b_tc1 = `<defs><linearGradient id="mta_c1_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a6a4a"/><stop offset="1" stop-color="#2a2014"/></linearGradient></defs>
<rect width="100" height="100" fill="#1a1410" opacity=".5"/>
<path d="M0 70 L 16 50 L 30 62 L 46 40 L 62 60 L 80 46 L 100 66 V 100 H 0 Z" fill="#3a2a1a" opacity=".6"/>
<path d="M10 100 C 6 74, 24 58, 44 60 L 60 60 C 80 64, 94 78, 90 100 Z" fill="url(#mta_c1_sk)" stroke="#0a0604" stroke-width=".8"/>
<g fill="#2a2014" stroke="#0a0604" stroke-width=".5"><path d="M30 60 l 4 -10 l 4 10 Z"/><path d="M42 58 l 4 -12 l 4 12 Z"/><path d="M54 58 l 4 -10 l 4 10 Z"/></g>
<path d="M26 40 C 24 22, 70 18, 82 30 C 90 38, 88 50, 80 54 L 60 64 C 46 66, 32 58, 26 40 Z" fill="url(#mta_c1_sk)" stroke="#0a0604" stroke-width=".8"/>
<path d="M44 52 C 56 60, 72 60, 86 48 L 88 56 C 74 70, 54 70, 44 60 Z" fill="#3a0a0a"/>
<path d="M48 54 l 2 6 l 2 -5 l 2 6 l 2 -6 l 2 6 l 2 -6 l 2 6 l 2 -6 l 2 6 l 2 -6 l 2 5 l 2 -6 l 2 4" fill="#fff6e0"/>
<path d="M58 34 C 61 30, 67 31, 68 35 C 65 38, 60 38, 58 34 Z" fill="#ffcf3a"/><path d="M63 31 v 6" stroke="#000" stroke-width="1.3"/>
<path d="M54 30 L 70 30" stroke="#0a0604" stroke-width="2"/>
<path d="M28 74 l -6 10 l 6 -2 l -2 8 M 80 76 l 4 10 l -6 -2 l 2 8" stroke="#e8dcc0" stroke-width="1.6" fill="none"/>`;
  ART.b_tc2 = `<defs><radialGradient id="mta_c2_eye" cx="50" cy="50" r="30" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#5affe0"/><stop offset=".7" stop-color="#1a5aaa"/><stop offset="1" stop-color="#0a1a3a"/></radialGradient>
<linearGradient id="mta_c2_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe48a"/><stop offset="1" stop-color="#9a6a10"/></linearGradient></defs>
<rect width="100" height="100" fill="#05081a"/>
<g fill="none" stroke="url(#mta_c2_gold)" stroke-width="1.2" opacity=".8"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="38" stroke-dasharray="3 3"/></g>
<g stroke="url(#mta_c2_gold)" stroke-width="1.4"><path d="M50 2 v 10 M 50 88 v 10 M 2 50 h 10 M 88 50 h 10 M 16 16 l 7 7 M 84 16 l -7 7 M 16 84 l 7 -7 M 84 84 l -7 -7"/></g>
<path d="M14 50 C 26 26, 74 26, 86 50 C 74 74, 26 74, 14 50 Z" fill="#f4f0e8" stroke="url(#mta_c2_gold)" stroke-width="1.6"/>
<circle cx="50" cy="50" r="18" fill="url(#mta_c2_eye)"/><ellipse cx="50" cy="50" rx="3" ry="11" fill="#05081a"/><circle cx="45" cy="44" r="2.4" fill="#fff"/>
<path d="M14 50 C 26 30, 74 30, 86 50" stroke="#1a1a2a" stroke-width="2.4" fill="none"/>`;
  ART.b_tc3 = `<defs><linearGradient id="mta_c3_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a4a"/><stop offset="1" stop-color="#0a0a1a"/></linearGradient>
<linearGradient id="mta_c3_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe48a"/><stop offset="1" stop-color="#9a6a10"/></linearGradient></defs>
<rect width="100" height="100" fill="#0e0e1e" opacity=".6"/>
<path d="M12 100 C 12 78, 28 66, 50 66 C 72 66, 88 78, 88 100 Z" fill="url(#mta_c3_rb)" stroke="#000" stroke-width=".7"/>
<path d="M50 66 V 100 M 30 70 L 50 82 L 70 70" stroke="url(#mta_c3_gold)" stroke-width="1.6" fill="none"/>
<path d="M38 44 C 38 32, 62 32, 62 44 C 62 56, 56 64, 50 64 C 44 64, 38 56, 38 44 Z" fill="#c8b8a0" stroke="#3a2a1a" stroke-width=".7"/>
<path d="M34 36 H 66 L 64 30 H 36 Z M 30 30 H 70 V 26 H 30 Z" fill="url(#mta_c3_gold)" stroke="#6a4006" stroke-width=".5"/>
<path d="M41 46 h 6 M 53 46 h 6" stroke="#1a0a00" stroke-width="1.8" stroke-linecap="round"/>
<path d="M45 57 h 10" stroke="#1a0a00" stroke-width="1.2"/>
<path d="M40 56 C 40 66, 46 72, 50 74 C 54 72, 60 66, 60 56 C 56 60, 44 60, 40 56 Z" fill="#e8e8e8"/>
<g stroke="url(#mta_c3_gold)" stroke-width="1.4" fill="none"><path d="M50 4 V 20 M 30 10 H 70"/><path d="M30 10 L 24 22 H 36 Z M 70 10 L 64 22 H 76 Z"/></g>`;
  ART.b_tc4 = `<defs><linearGradient id="mta_c4_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8c040"/><stop offset="1" stop-color="#8a5a06"/></linearGradient>
<linearGradient id="mta_c4_sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a6a"/><stop offset="1" stop-color="#14141e"/></linearGradient></defs>
<rect width="100" height="100" fill="#14141e" opacity=".6"/>
<path d="M12 100 C 12 78, 28 66, 50 66 C 72 66, 88 78, 88 100 Z" fill="url(#mta_c4_rb)" stroke="#3a2006" stroke-width=".7" opacity=".85"/>
<g fill="none" stroke="#c8302a" stroke-width="1.4"><path d="M36 80 c 4 -6 10 -6 14 0 c 4 -6 10 -6 14 0"/><path d="M40 90 c 4 -4 8 -4 10 0 c 2 -4 6 -4 10 0"/></g>
<path d="M38 44 C 38 32, 62 32, 62 44 C 62 56, 56 64, 50 64 C 44 64, 38 56, 38 44 Z" fill="url(#mta_c4_sh)" stroke="#000" stroke-width=".7"/>
<path d="M41 46 C 43 44, 46 44, 47 46 C 45 48, 43 48, 41 46 Z M 59 46 C 57 44, 54 44, 53 46 C 55 48, 57 48, 59 46 Z" fill="#ffd04a"/>
<path d="M28 30 H 72 V 34 H 28 Z" fill="url(#mta_c4_rb)" stroke="#3a2006" stroke-width=".5"/>
<path d="M30 30 L 32 22 H 68 L 70 30 Z" fill="#1a1a1a"/>
<g stroke="#e8c040" stroke-width=".8"><path d="M32 34 V 46 M 36 34 V 48 M 40 34 V 46 M 60 34 V 46 M 64 34 V 48 M 68 34 V 46"/></g>
<path d="M45 57 C 48 58, 52 58, 55 57" stroke="#ffd04a" stroke-width="1" fill="none"/>`;
  ART.b_tc5 = `<defs><radialGradient id="mta_c5_h" cx="50" cy="42" r="40" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff0c0" stop-opacity=".6"/><stop offset="1" stop-color="#fff0c0" stop-opacity="0"/></radialGradient>
<linearGradient id="mta_c5_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8783a"/><stop offset="1" stop-color="#5a2a0a"/></linearGradient></defs>
<circle cx="50" cy="42" r="40" fill="url(#mta_c5_h)"/>
<path d="M12 100 C 12 78, 28 66, 50 66 C 72 66, 88 78, 88 100 Z" fill="url(#mta_c5_rb)" opacity=".6" stroke="#2a1006" stroke-width=".7"/>
<path d="M30 72 C 36 82, 64 82, 70 72" stroke="#5a3a1a" stroke-width="3" fill="none" opacity=".7"/>
<g fill="#8a5a2a" opacity=".85"><circle cx="32" cy="74" r="2"/><circle cx="38" cy="78" r="2"/><circle cx="44" cy="80" r="2"/><circle cx="50" cy="81" r="2"/><circle cx="56" cy="80" r="2"/><circle cx="62" cy="78" r="2"/><circle cx="68" cy="74" r="2"/></g>
<path d="M38 44 C 38 32, 62 32, 62 44 C 62 56, 56 64, 50 64 C 44 64, 38 56, 38 44 Z" fill="#f4e8d0" opacity=".6" stroke="#c8a060" stroke-width=".7"/>
<path d="M41 46 C 43 45, 46 45, 47 46 M 53 46 C 54 45, 57 45, 59 46" stroke="#5a3a1a" stroke-width="1.2" stroke-linecap="round"/>
<circle cx="50" cy="38" r="1.4" fill="#c8302a"/>
<path d="M46 56 C 48 57, 52 57, 54 56" stroke="#5a3a1a" stroke-width="1" fill="none"/>
<g fill="#fff6d0" opacity=".7"><circle cx="20" cy="30" r="1.2"/><circle cx="82" cy="26" r="1"/><circle cx="16" cy="60" r=".8"/><circle cx="86" cy="62" r="1"/></g>`;
  ART.b_tc6 = `<defs><linearGradient id="mta_c6_sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a4aff"/><stop offset=".5" stop-color="#3a1a8a"/><stop offset="1" stop-color="#0a0424"/></linearGradient></defs>
<rect width="100" height="100" fill="#05030e"/>
<path d="M50 50 C 30 20, 6 30, 10 50 C 14 70, 40 70, 50 50 C 60 30, 86 30, 90 50 C 94 70, 70 80, 50 50" stroke="url(#mta_c6_sk)" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M50 50 C 30 20, 6 30, 10 50 C 14 70, 40 70, 50 50 C 60 30, 86 30, 90 50" stroke="#c8a0ff" stroke-width="1" fill="none" stroke-dasharray="2 4" opacity=".8"/>
<path d="M78 72 C 72 66, 76 56, 86 58 C 96 60, 98 72, 90 78 C 86 80, 80 78, 78 72 Z" fill="url(#mta_c6_sk)" stroke="#000" stroke-width=".6"/>
<path d="M84 66 C 86 64, 89 64, 90 67 C 88 69, 85 69, 84 66 Z" fill="#ffe24a"/>
<path d="M90 74 L 98 76 L 92 72" fill="#fff"/>
<g fill="#fff"><circle cx="20" cy="14" r=".8"/><circle cx="80" cy="12" r=".7"/><circle cx="50" cy="90" r=".9"/></g>`;
  ART.b_tc7 = `<defs><linearGradient id="mta_c7_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a2a"/><stop offset="1" stop-color="#050505"/></linearGradient>
<radialGradient id="mta_c7_fl" cx="80" cy="30" r="14" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#bfffff"/><stop offset="1" stop-color="#3affff" stop-opacity="0"/></radialGradient></defs>
<rect width="100" height="100" fill="#000" opacity=".6"/>
<path d="M12 100 C 12 74, 28 60, 50 60 C 72 60, 88 74, 88 100 Z" fill="url(#mta_c7_rb)" stroke="#3a3a3a" stroke-width=".7"/>
<path d="M30 30 C 22 46, 22 66, 30 80 L 38 64 Z M 70 30 C 78 46, 78 66, 70 80 L 62 64 Z" fill="url(#mta_c7_rb)"/>
<path d="M28 34 C 30 14, 70 14, 72 34 C 64 26, 36 26, 28 34 Z" fill="#141414" stroke="#3a3a3a" stroke-width=".5"/>
<path d="M38 42 C 38 30, 62 30, 62 42 C 62 54, 56 62, 50 62 C 44 62, 38 54, 38 42 Z" fill="#c8c8c8" stroke="#2a2a2a" stroke-width=".7"/>
<path d="M40 44 C 43 40, 46 40, 47 44 C 45 46, 42 46, 40 44 Z M 60 44 C 57 40, 54 40, 53 44 C 55 46, 58 46, 60 44 Z" fill="#000"/>
<circle cx="43.5" cy="43" r="1" fill="#3affff"/><circle cx="56.5" cy="43" r="1" fill="#3affff"/>
<path d="M45 55 h 10" stroke="#2a2a2a" stroke-width="1.2"/>
<circle cx="80" cy="30" r="14" fill="url(#mta_c7_fl)"/>
<path d="M78 40 h 4 v 20 h -4 Z" fill="#e8e8e0"/><path d="M80 40 C 76 34, 80 28, 80 24 C 82 30, 84 34, 80 40 Z" fill="#bfffff"/>
<path d="M80 60 V 100" stroke="#3a3a3a" stroke-width="2"/>`;
  ART.b_tc8 = `<defs><linearGradient id="mta_c8_f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset=".4" stop-color="#ff8a2a"/><stop offset="1" stop-color="#c0200a"/></linearGradient>
<radialGradient id="mta_c8_sun" cx="50" cy="80" r="50" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe680"/><stop offset="1" stop-color="#ff6a1a" stop-opacity="0"/></radialGradient></defs>
<rect width="100" height="100" fill="url(#mta_c8_sun)"/>
<path d="M50 50 C 34 30, 12 26, 0 36 L 10 40 L 2 48 L 14 48 L 8 58 L 22 54 C 32 54, 42 56, 50 60 Z M 50 50 C 66 30, 88 26, 100 36 L 90 40 L 98 48 L 86 48 L 92 58 L 78 54 C 68 54, 58 56, 50 60 Z" fill="url(#mta_c8_f)" stroke="#8a2a06" stroke-width=".5"/>
<path d="M42 100 C 40 80, 44 64, 50 58 C 56 64, 60 80, 58 100 Z" fill="url(#mta_c8_f)"/>
<path d="M44 92 C 38 96, 34 100, 30 100 M 56 92 C 62 96, 66 100, 70 100 M 50 92 V 100" stroke="#ff6a1a" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M42 40 C 42 28, 58 28, 58 40 C 58 50, 54 56, 50 58 C 46 56, 42 50, 42 40 Z" fill="url(#mta_c8_f)" stroke="#8a2a06" stroke-width=".6"/>
<path d="M56 38 L 66 40 L 56 43 Z" fill="#ffd04a"/>
<circle cx="52" cy="37" r="1.8" fill="#3a0a00"/><circle cx="52.6" cy="36.4" r=".6" fill="#fff"/>
<path d="M46 28 C 40 18, 42 10, 46 6 C 48 14, 50 18, 52 22 C 54 14, 58 10, 62 10 C 60 18, 56 24, 52 28" fill="url(#mta_c8_f)"/>`;
  ART.b_tc9 = `<defs><linearGradient id="mta_c9_sc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d8c8a0"/><stop offset=".5" stop-color="#8a7a5a"/><stop offset="1" stop-color="#2a2414"/></linearGradient>
<linearGradient id="mta_c9_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe48a"/><stop offset="1" stop-color="#9a6a10"/></linearGradient></defs>
<rect width="100" height="100" fill="#14120a" opacity=".6"/>
<g fill="none" stroke="url(#mta_c9_gold)" stroke-width="1.2" opacity=".7"><circle cx="50" cy="50" r="40"/><path d="M50 10 v 6 M 50 84 v 6 M 10 50 h 6 M 84 50 h 6 M 50 50 L 50 24 M 50 50 L 68 58"/></g>
<path d="M10 90 C 4 70, 20 56, 34 60 C 48 64, 54 52, 48 40" stroke="url(#mta_c9_sc)" stroke-width="12" fill="none" stroke-linecap="round"/>
<path d="M38 34 C 36 20, 66 16, 74 26 C 80 34, 76 42, 68 44 L 48 46 C 42 44, 38 40, 38 34 Z" fill="url(#mta_c9_sc)" stroke="#000" stroke-width=".7"/>
<path d="M48 22 C 44 12, 46 6, 50 4 M 60 20 C 62 12, 66 8, 70 8" stroke="url(#mta_c9_gold)" stroke-width="2" fill="none"/>
<path d="M54 44 C 62 48, 72 48, 80 40 L 82 46 C 74 54, 62 52, 54 48 Z" fill="#2a1a0a"/>
<path d="M58 45 l 1.5 4 l 1.5 -3.5 M 72 44 l 1 4 l 1.5 -4" fill="#fff"/>
<path d="M54 28 C 57 25, 62 26, 63 30 C 60 32, 56 32, 54 28 Z" fill="#7affe0"/><path d="M58.5 26 v 5" stroke="#000" stroke-width="1.2"/>
<path d="M78 74 L 90 74 L 84 82 Z M 78 90 L 90 90 L 84 82 Z" fill="url(#mta_c9_gold)" stroke="#6a4006" stroke-width=".5"/>`;
  ART.b_tc10 = `<defs><radialGradient id="mta_c10_bg" cx="50" cy="40" r="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#3a2a6a"/><stop offset=".6" stop-color="#0e0a24"/><stop offset="1" stop-color="#000"/></radialGradient>
<linearGradient id="mta_c10_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0a0"/><stop offset="1" stop-color="#b07a10"/></linearGradient>
<linearGradient id="mta_c10_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2a5a"/><stop offset="1" stop-color="#05051a"/></linearGradient></defs>
<rect width="100" height="100" fill="url(#mta_c10_bg)"/>
<g fill="#fff"><circle cx="10" cy="20" r=".8"/><circle cx="90" cy="16" r="1"/><circle cx="14" cy="70" r=".6"/><circle cx="86" cy="74" r=".9"/><circle cx="30" cy="8" r=".5"/><circle cx="70" cy="6" r=".6"/></g>
<g fill="none" stroke="#8a7aff" stroke-width=".6" opacity=".5"><ellipse cx="50" cy="40" rx="44" ry="12"/><ellipse cx="50" cy="40" rx="40" ry="20" transform="rotate(30 50 40)"/></g>
<path d="M10 100 C 10 78, 28 64, 50 64 C 72 64, 90 78, 90 100 Z" fill="url(#mta_c10_rb)" stroke="#000" stroke-width=".7"/>
<g fill="#ffe680" opacity=".9"><circle cx="30" cy="80" r="1"/><circle cx="40" cy="88" r="1.2"/><circle cx="60" cy="84" r="1"/><circle cx="70" cy="90" r="1.2"/><circle cx="50" cy="94" r=".8"/></g>
<path d="M38 44 C 38 32, 62 32, 62 44 C 62 56, 56 64, 50 64 C 44 64, 38 56, 38 44 Z" fill="#14142a" stroke="url(#mta_c10_gold)" stroke-width=".8"/>
<path d="M41 46 C 43 43, 46 43, 47 46 C 45 48, 43 48, 41 46 Z M 59 46 C 57 43, 54 43, 53 46 C 55 48, 57 48, 59 46 Z" fill="#fff6c0"/>
<path d="M30 32 L 34 14 L 42 26 L 50 6 L 58 26 L 66 14 L 70 32 C 60 28, 40 28, 30 32 Z" fill="url(#mta_c10_gold)" stroke="#6a4006" stroke-width=".6"/>
<circle cx="50" cy="22" r="2.4" fill="#8a7aff"/>
<path d="M46 56 C 48 57, 52 57, 54 56" stroke="url(#mta_c10_gold)" stroke-width="1" fill="none"/>`;
  /* ---------- v2.3 · 7 Đạo Cảnh Chủ Vô Cực (vocuc10..40) ---------- */
  ART.b_vocuc10 = `<defs><linearGradient id="mta_v10_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3a8a"/><stop offset="1" stop-color="#1a0a2a"/></linearGradient>
<radialGradient id="mta_v10_orb" cx="78" cy="40" r="10" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#8affd0"/><stop offset="1" stop-color="#8affd0" stop-opacity="0"/></radialGradient></defs>
<rect width="100" height="100" fill="#0e0a1a" opacity=".6"/>
<g fill="none" stroke="#c8a0ff" stroke-width=".6" opacity=".5"><circle cx="50" cy="44" r="34"/><path d="M50 44 m -30 0 a 30 30 0 0 0 60 0 a 15 15 0 0 0 -30 0 a 15 15 0 0 1 -30 0"/></g>
<path d="M12 100 C 12 78, 28 66, 50 66 C 72 66, 88 78, 88 100 Z" fill="url(#mta_v10_rb)" stroke="#000" stroke-width=".7"/>
<path d="M50 66 V 100 M 30 72 C 36 84, 44 90, 50 92 C 56 90, 64 84, 70 72" stroke="#e8c040" stroke-width="1.2" fill="none"/>
<path d="M38 44 C 38 32, 62 32, 62 44 C 62 56, 56 64, 50 64 C 44 64, 38 56, 38 44 Z" fill="#e8c8a8" stroke="#5a3a2a" stroke-width=".7"/>
<path d="M38 52 C 36 66, 42 80, 50 88 C 58 80, 64 66, 62 52 C 58 58, 42 58, 38 52 Z" fill="#f4f0f8"/>
<path d="M36 40 C 40 34, 46 36, 48 40 M 52 40 C 54 36, 60 34, 64 40" stroke="#f4f0f8" stroke-width="2" fill="none"/>
<path d="M41 45 C 43 44, 46 44, 47 45 M 53 45 C 54 44, 57 44, 59 45" stroke="#2a1a1a" stroke-width="1.2" stroke-linecap="round"/>
<path d="M40 30 C 40 18, 60 18, 60 30 Z" fill="#f4f0f8"/><path d="M46 20 L 50 10 L 54 20" fill="#e8c040"/>
<circle cx="78" cy="40" r="10" fill="url(#mta_v10_orb)"/><path d="M80 50 L 84 100" stroke="#8a6a3a" stroke-width="2"/>`;
  ART.b_vocuc15 = `<defs><linearGradient id="mta_v15_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8af0d0"/><stop offset="1" stop-color="#1a6a5a"/></linearGradient>
<linearGradient id="mta_v15_mane" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd86a"/><stop offset="1" stop-color="#c8501a"/></linearGradient></defs>
<rect width="100" height="100" fill="#0a1a1a" opacity=".5"/>
<g fill="#fff" opacity=".7"><ellipse cx="14" cy="84" rx="12" ry="4"/><ellipse cx="86" cy="88" rx="14" ry="4"/></g>
<path d="M50 8 C 52 14, 54 24, 52 30" stroke="#ffe680" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M16 100 C 14 78, 30 62, 50 60 C 70 62, 86 78, 84 100 Z" fill="url(#mta_v15_sk)" stroke="#0a2a24" stroke-width=".7"/>
<g fill="#0a2a24" opacity=".4"><path d="M30 76 q 4 -3 8 0 q -4 3 -8 0 M 46 72 q 4 -3 8 0 q -4 3 -8 0 M 62 76 q 4 -3 8 0 q -4 3 -8 0 M 38 86 q 4 -3 8 0 q -4 3 -8 0 M 54 86 q 4 -3 8 0 q -4 3 -8 0"/></g>
<path d="M24 50 C 14 40, 16 26, 24 22 C 26 30, 30 34, 34 36 Z M 76 50 C 86 40, 84 26, 76 22 C 74 30, 70 34, 66 36 Z" fill="url(#mta_v15_mane)"/>
<path d="M32 44 C 30 28, 70 28, 68 44 C 70 56, 62 64, 50 66 C 38 64, 30 56, 32 44 Z" fill="url(#mta_v15_sk)" stroke="#0a2a24" stroke-width=".8"/>
<path d="M30 36 C 34 24, 66 24, 70 36 C 64 30, 36 30, 30 36 Z" fill="url(#mta_v15_mane)"/>
<path d="M37 44 C 40 40, 45 41, 46 45 C 43 47, 39 47, 37 44 Z M 63 44 C 60 40, 55 41, 54 45 C 57 47, 61 47, 63 44 Z" fill="#ffe24a"/>
<circle cx="41.5" cy="44" r="1.2" fill="#000"/><circle cx="58.5" cy="44" r="1.2" fill="#000"/>
<path d="M42 56 C 46 58, 54 58, 58 56 M 46 52 h 2 M 52 52 h 2" stroke="#0a2a24" stroke-width="1.2" fill="none"/>
<path d="M32 58 C 24 62, 20 70, 22 76 M 68 58 C 76 62, 80 70, 78 76" stroke="url(#mta_v15_mane)" stroke-width="2" fill="none"/>`;
  ART.b_vocuc20 = `<defs><linearGradient id="mta_v20_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8eef8"/><stop offset="1" stop-color="#6a7a9a"/></linearGradient>
<linearGradient id="mta_v20_bl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#8ac8ff"/></linearGradient></defs>
<rect width="100" height="100" fill="#0e1424" opacity=".6"/>
<g stroke="url(#mta_v20_bl)" stroke-width="1.4" opacity=".7"><path d="M8 20 L 30 30 M 92 18 L 70 30 M 6 50 L 26 50 M 94 52 L 74 50"/></g>
<path d="M12 100 C 12 78, 28 66, 50 66 C 72 66, 88 78, 88 100 Z" fill="url(#mta_v20_rb)" stroke="#2a3a5a" stroke-width=".7"/>
<path d="M50 66 V 100 M 36 70 L 50 80 L 64 70" stroke="#3a5a8a" stroke-width="1.2" fill="none"/>
<path d="M38 44 C 38 32, 62 32, 62 44 C 62 56, 56 64, 50 64 C 44 64, 38 56, 38 44 Z" fill="#e8d0b8" stroke="#5a3a2a" stroke-width=".7"/>
<path d="M34 40 C 34 22, 66 22, 66 40 C 60 32, 40 32, 34 40 Z" fill="#14141e"/><path d="M34 40 C 30 50, 30 62, 34 70 M 66 40 C 70 50, 70 62, 66 70" stroke="#14141e" stroke-width="3" fill="none"/>
<path d="M44 26 h 12 l -6 -8 Z" fill="#c8d8f0"/>
<path d="M40 45 L 47 46 M 60 45 L 53 46" stroke="#1a0a00" stroke-width="1.8" stroke-linecap="round"/>
<path d="M46 56 h 8" stroke="#5a2a1a" stroke-width="1"/>
<path d="M86 96 L 70 10" stroke="url(#mta_v20_bl)" stroke-width="3"/><path d="M82 82 l 8 -2" stroke="#c8a040" stroke-width="3"/><path d="M70 10 l -1 -6 l 3 5 Z" fill="#fff"/>`;
  ART.b_vocuc25 = `<defs><radialGradient id="mta_v25_h" cx="50" cy="40" r="44" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffd8f0" stop-opacity=".8"/><stop offset="1" stop-color="#ff8ac8" stop-opacity="0"/></radialGradient>
<linearGradient id="mta_v25_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9ad0"/><stop offset="1" stop-color="#8a2a6a"/></linearGradient></defs>
<circle cx="50" cy="40" r="44" fill="url(#mta_v25_h)"/>
<g fill="#ff6ab0" opacity=".85"><path d="M14 24 c 4 -6 10 -2 6 4 c 6 2 2 8 -4 6 c -2 6 -8 2 -6 -4 c -6 -2 -2 -8 4 -6 Z"/><path d="M84 30 c 3 -5 8 -2 5 3 c 5 2 2 7 -3 5 c -2 5 -7 2 -5 -3 c -5 -2 -2 -7 3 -5 Z"/><path d="M18 70 c 3 -5 8 -2 5 3 c 5 2 2 7 -3 5 c -2 5 -7 2 -5 -3 c -5 -2 -2 -7 3 -5 Z"/></g>
<path d="M12 100 C 12 78, 28 66, 50 66 C 72 66, 88 78, 88 100 Z" fill="url(#mta_v25_rb)" stroke="#4a0a3a" stroke-width=".7"/>
<path d="M30 40 C 24 56, 26 74, 32 86 L 38 64 Z M 70 40 C 76 56, 74 74, 68 86 L 62 64 Z" fill="#2a0a2a"/>
<path d="M38 44 C 38 32, 62 32, 62 44 C 62 56, 56 64, 50 64 C 44 64, 38 56, 38 44 Z" fill="#fbe4ec" stroke="#8a4a6a" stroke-width=".7"/>
<path d="M34 38 C 34 22, 66 22, 66 38 C 60 30, 40 30, 34 38 Z" fill="#2a0a2a"/>
<path d="M50 28 c -3 -5 -8 -4 -8 0 c 0 4 8 8 8 8 c 0 0 8 -4 8 -8 c 0 -4 -5 -5 -8 0 Z" fill="#ff4a9a"/>
<path d="M41 46 C 43 44, 46 44, 47 46 M 53 46 C 54 44, 57 44, 59 46" stroke="#4a1a3a" stroke-width="1.2" fill="none"/>
<path d="M46 56 C 48 57, 52 57, 54 56" stroke="#c82a6a" stroke-width="1.2" fill="none"/>`;
  ART.b_vocuc30 = `<defs><linearGradient id="mta_v30_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe48a"/><stop offset="1" stop-color="#9a6a10"/></linearGradient>
<linearGradient id="mta_v30_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a5a"/><stop offset="1" stop-color="#0a0a1a"/></linearGradient></defs>
<rect width="100" height="100" fill="#0e0e1a" opacity=".6"/>
<g fill="none" stroke="url(#mta_v30_gold)" stroke-width="2"><circle cx="50" cy="40" r="34"/><circle cx="50" cy="40" r="10"/></g>
<g stroke="url(#mta_v30_gold)" stroke-width="1.6"><path d="M50 6 V 30 M 50 50 V 74 M 16 40 H 40 M 60 40 H 84 M 26 16 L 43 33 M 57 47 L 74 64 M 74 16 L 57 33 M 43 47 L 26 64"/></g>
<path d="M12 100 C 12 78, 28 66, 50 66 C 72 66, 88 78, 88 100 Z" fill="url(#mta_v30_rb)" stroke="#000" stroke-width=".7"/>
<path d="M30 72 C 36 82, 64 82, 70 72" stroke="url(#mta_v30_gold)" stroke-width="2" fill="none"/>
<path d="M40 48 C 40 38, 60 38, 60 48 C 60 58, 56 64, 50 66 C 44 64, 40 58, 40 48 Z" fill="#c8b8a8" stroke="#3a2a2a" stroke-width=".7"/>
<path d="M43 50 C 45 49, 47 49, 48 50 M 52 50 C 53 49, 55 49, 57 50" stroke="#1a0a0a" stroke-width="1.2" stroke-linecap="round"/>
<path d="M46 59 h 8" stroke="#3a2a2a" stroke-width="1"/>`;
  ART.b_vocuc35 = `<defs><linearGradient id="mta_v35_rb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a6a8a"/><stop offset="1" stop-color="#0a1424"/></linearGradient>
<linearGradient id="mta_v35_sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#c88a2a"/></linearGradient></defs>
<rect width="100" height="100" fill="#0a1424" opacity=".6"/>
<g fill="none" stroke="#8ac8ff" stroke-width=".7" opacity=".6"><circle cx="50" cy="44" r="38"/><path d="M50 6 v 6 M 50 76 v 6 M 12 44 h 6 M 82 44 h 6 M 23 17 l 4 4 M 77 17 l -4 4"/></g>
<path d="M12 100 C 12 78, 28 66, 50 66 C 72 66, 88 78, 88 100 Z" fill="url(#mta_v35_rb)" stroke="#000" stroke-width=".7"/>
<path d="M40 78 h 20 L 52 88 L 60 98 H 40 L 48 88 Z" fill="none" stroke="#c8d8f0" stroke-width="1.4"/><path d="M43 80 h 14 L 50 86 Z M 44 96 h 12 L 50 91 Z" fill="url(#mta_v35_sand)"/>
<path d="M38 44 C 38 32, 62 32, 62 44 C 62 56, 56 64, 50 64 C 44 64, 38 56, 38 44 Z" fill="#d8d8e8" stroke="#3a4a5a" stroke-width=".7"/>
<path d="M36 40 C 36 26, 64 26, 64 40 C 58 32, 42 32, 36 40 Z" fill="#e8eef8"/>
<path d="M40 46 C 42 44, 46 44, 47 46 C 45 48, 42 48, 40 46 Z M 60 46 C 58 44, 54 44, 53 46 C 55 48, 58 48, 60 46 Z" fill="#8ac8ff"/>
<path d="M46 56 C 48 57, 52 57, 54 56" stroke="#3a4a5a" stroke-width="1" fill="none"/>
<path d="M38 52 C 36 64, 42 72, 50 74 C 58 72, 64 64, 62 52 C 58 58, 42 58, 38 52 Z" fill="#f4f8ff"/>`;
  ART.b_vocuc40 = `<defs><linearGradient id="mta_v40_sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c82a2a"/><stop offset="1" stop-color="#3a0404"/></linearGradient>
<radialGradient id="mta_v40_bg" cx="50" cy="60" r="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#5a0a0a"/><stop offset="1" stop-color="#05000a"/></radialGradient>
<linearGradient id="mta_v40_gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe48a"/><stop offset="1" stop-color="#9a6a10"/></linearGradient></defs>
<rect width="100" height="100" fill="url(#mta_v40_bg)"/>
<path d="M50 54 C 30 30, 8 30, 0 44 L 10 50 L 2 58 L 16 58 C 28 60, 40 62, 48 66 Z M 50 54 C 70 30, 92 30, 100 44 L 90 50 L 98 58 L 84 58 C 72 60, 60 62, 52 66 Z" fill="#1a0404" stroke="#8a0a0a" stroke-width=".6"/>
<path d="M12 100 C 12 78, 28 64, 50 64 C 72 64, 88 78, 88 100 Z" fill="#140404" stroke="#000" stroke-width=".7"/>
<path d="M26 72 L 50 92 L 74 72" stroke="url(#mta_v40_gold)" stroke-width="2" fill="none"/>
<path d="M30 30 C 20 20, 18 6, 26 2 C 28 12, 32 18, 38 22 Z M 70 30 C 80 20, 82 6, 74 2 C 72 12, 68 18, 62 22 Z" fill="#2a0404" stroke="url(#mta_v40_gold)" stroke-width=".6"/>
<path d="M36 42 C 36 28, 64 28, 64 42 C 64 56, 58 64, 50 66 C 42 64, 36 56, 36 42 Z" fill="url(#mta_v40_sk)" stroke="#000" stroke-width=".8"/>
<path d="M38 42 C 41 38, 46 39, 47 43 C 44 45, 40 45, 38 42 Z M 62 42 C 59 38, 54 39, 53 43 C 56 45, 60 45, 62 42 Z" fill="#ffe24a"/>
<path d="M42.5 39 v 5 M 57.5 39 v 5" stroke="#000" stroke-width="1.2"/>
<path d="M36 37 L 47 41 M 64 37 L 53 41" stroke="#000" stroke-width="2"/>
<path d="M42 54 C 46 60, 54 60, 58 54 C 56 58, 44 58, 42 54 Z" fill="#000"/><path d="M44 55 l 1 3 l 1 -2.6 M 56 55 l -1 3 l -1 -2.6" fill="#fff"/>
<path d="M38 30 L 42 20 L 46 28 L 50 16 L 54 28 L 58 20 L 62 30" fill="url(#mta_v40_gold)" stroke="#6a4006" stroke-width=".5"/>`;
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
