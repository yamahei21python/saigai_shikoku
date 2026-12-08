// 停電情報（四国電力送配電）
// 出典: 四国電力送配電 停電地図 topoJSON (teidenchizushikoku.com)
// 生成: tools/fetch_teiden.py（10分間隔リロード対象）
// 取得時刻: 2026-12-08 11:52
window.OUTAGE_DATA = [
  {
    "id": "out-0bbb3443",
    "pref": "高知県",
    "city": "須崎市",
    "area": "久通",
    "lat": 33.39559,
    "lon": 133.335918,
    "households": 55,
    "startTime": "2026/12/08 09:04:00",
    "status": "restoring",
    "reason": "倒木による影響",
    "note": "現在、復旧作業中です。復旧は１４時頃を見込んでいます。"
  },
  {
    "id": "out-02d3e61b",
    "pref": "高知県",
    "city": "須崎市",
    "area": "浦ノ内　西分",
    "lat": 33.427452,
    "lon": 133.342619,
    "households": 1,
    "startTime": "2026/12/08 09:04:00",
    "status": "restoring",
    "reason": "倒木による影響",
    "note": "現在、復旧作業中です。復旧は１４時頃を見込んでいます。"
  }
];
window.OUTAGE_SUMMARY = {"total": 56, "updated": "2026-12-08 11:52"};
