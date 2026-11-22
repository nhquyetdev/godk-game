
(function (G) {
  const HV = (G.HV = G.HV || {});
  HV.CONFIG = {
    FIREBASE_DB_URL: 'https://huyen-viet-default-rtdb.asia-southeast1.firebasedatabase.app/',
    LEADERBOARD_SIZE: 50,
    SAVE_KEY: 'huyenviet_save_v1',
    // Nút "Ủng hộ" — sửa link tại đây
    SUPPORT_LINKS: [
      { icon: '☕', label: 'Ko-fi', url: 'https://ko-fi.com/lichstream', cls: 'kofi' },
      { icon: '▶', label: 'YouTube · LichStream', url: 'https://www.youtube.com/@LichStream', cls: 'yt' },
    ],
  };
})(typeof window !== 'undefined' ? window : globalThis);
