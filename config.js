window.KG_CONFIG = {
  // Google OAuth Web Client ID. A client ID is public and safe to place in browser code.
  // 谷歌 OAuth 网页客户端 ID。客户端 ID 可以安全地放在网页代码中。
  GOOGLE_CLIENT_ID: "1003316566308-c54h3bdag8bf6jocsc6g17rgb4kj098n.apps.googleusercontent.com",

  // Paste the shared “KG Work” Calendar ID here. Do not use "primary" when everyone must share one calendar.
  // 在这里粘贴共享“KG Work”日历 ID。所有人共用一个日历时，不要使用 "primary"。
  CALENDAR_ID: "161afc2b39c63d9e0cb766d21e1b544e9c7d3d03fcdce363bf1f194a79ad034e@group.calendar.google.com",

  // Existing Google permissions retained. Explicit event colours come from Google; the KG app default is fixed red.
  // 保留现有谷歌权限。指定事项颜色来自谷歌；KG 应用默认颜色固定为红色。
  GOOGLE_SCOPE: "https://www.googleapis.com/auth/calendar.events https://www.googleapis.com/auth/calendar.calendarlist.readonly",

  // The app refreshes automatically while it is open.
  // 应用打开时自动刷新。
  AUTO_REFRESH_SECONDS: 60,

  // Shared calendar timezone. All timed jobs are saved and shown in Singapore time.
  // 共享日历时区。所有定时工作都使用新加坡时间保存和显示。
  TIME_ZONE: "Asia/Singapore",
  UTC_OFFSET: "+08:00",

  // Address-history search range. Change only when you need older or later records.
  // 地址历史搜索范围。只有需要更早或更后的记录时才更改。
  HISTORY_START: "2026-01-01",
  HISTORY_END: "2051-01-01",

  // Delete confirmation password. Used only to prevent accidental deletion.
  // This value is visible in the public GitHub Pages source, so it is not a security control.
  DELETE_PASSWORD: "KG2026"
};
