/* ============================================================
 * HUYỀN VIỆT — CHỈNH ICON BOSS TRÙNG (v2.2.6)
 * Đổi emoji cho các boss bị trùng icon với boss khác. Boss có tranh vẽ tay (mtart.js) thì tranh đè lên.
 * Nạp TRƯỚC mathu.js để loài Ma Thú lấy đúng icon mới. Thiếu file này game vẫn chạy (chỉ trùng icon).
 * ============================================================ */
(function (G) {
  const HV = G.HV;
  const FIX = {
    hh7: '🧭', hh9: '☠', tc2: '🧿', loicong: '🌩', hg_loide: '⛈', hh2: '♨', thotsakan: '🎭',
    tc9: '⌛', trutroithan: '🏛', hh3: '🗻', tc4: '🤴', ngantinh: '💫', hh6: '💥', hh10: '⚫', tc8: '🌅',
    bakunawa: '🌘', thuytedv: '🐚', hg_thanma: '🏚',
  };
  HV.BOSSES.forEach((b) => { if (FIX[b.id]) b.icon = FIX[b.id]; });
})(typeof window !== 'undefined' ? window : globalThis);
