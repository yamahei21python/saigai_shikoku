// 停電情報（四国電力送配電）
// 出典: 四国電力送配電 停電地図 topoJSON (teidenchizushikoku.com)
// 生成: tools/fetch_teiden.py（10分間隔リロード対象）
// 取得時刻: 2026-12-14 07:53
window.OUTAGE_DATA = [
  {
    "id": "out-768c8964",
    "pref": "愛媛県",
    "city": "上浮穴郡　久万高原町",
    "area": "下畑野川",
    "lat": 33.671859,
    "lon": 132.937584,
    "households": 3,
    "startTime": "2026/12/14 04:20:25",
    "status": "outage",
    "reason": "調査中",
    "note": "現在、停電地域において故障箇所と原因を特定中です。"
  },
  {
    "id": "out-17aa13c9",
    "pref": "愛媛県",
    "city": "上浮穴郡　久万高原町",
    "area": "笠方",
    "lat": 33.734401,
    "lon": 133.022152,
    "households": 14,
    "startTime": "2026/12/14 05:02:00",
    "status": "restoring",
    "reason": "弊社設備への樹木の接触",
    "note": "現在、復旧作業中です。復旧は１７時頃を見込んでいます。"
  }
];
window.OUTAGE_SUMMARY = {"total": 17, "updated": "2026-12-14 07:53"};
