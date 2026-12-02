# v1.7.46 update — Fixed red calendar default / 默认日历颜色固定为红色

- Calendar default / 日历默认 always appears red in the KG app for every user.
- All explicit Google event colours remain unchanged. Day View colour grouping stays the same.
- This is a display-only change. It does not change personal Google Calendar colours or saved event colour IDs.
- KG 应用中的默认日历颜色统一为红色，不修改谷歌日历中的个人颜色设置或事项颜色。

# v1.7.45 update

- Edit Job / 编辑工作 now has **Copy Job / 复制工作** beside Delete.
- Choose the target start date in the copy-date dialog.
- Multi-day duration is preserved.
- The copied job opens for review before saving.
- Delivery / Clear Site / Billing stay blank on the copied job, following the existing copy rule.

# v1.7.44 update

- Day View Billing box now matches the compact time field in both total width and total height.
- The fixed outside size includes border and padding, so Billing does not stretch or shift the Day View row.

# v1.7.44 update

- Day View Billing field total width now matches the compact small/time-sized field.
- The entire Billing box is fixed width, including border and padding.
- Billing no longer expands or pushes the Address / WhatsApp layout.
- Billing remains editable with Enter or blur to save.

# v1.7.44 update

- Day View Billing field is now a compact fixed-size box, similar to the small time field.
- Long billing numbers stay inside the input and do not widen or disturb the Day View row layout.
- Month View and all sorting/grouping are unchanged.

# v1.7.44 update

- Day View now shows a small Billing column after the Address.
- It reads the existing Billing number / 开单号码 field.
- Blank billing number shows —.
- Month View and all sorting/grouping are unchanged.

# v1.7.44 update

- Delete Job now asks for password `KG2026` before the normal delete confirmation.
- Change the password in `config.js` under `DELETE_PASSWORD` if required.
- This password is only to prevent accidental deletion; GitHub Pages source is public.
- WhatsApp exported headings are English only.

# KG Ceiling Calendar v1.7.44 — Delete Password + English WhatsApp Export

## v1.7.38 Print colour fix

- Google Calendar event colours are forced to print in Month and Day views.
- Material light-blue, Delivery Sent dark-blue, and Clear Site yellow 5 mm bars are forced to print.
- For Chrome/Edge, if the printer preview still removes backgrounds, open **More settings** and tick **Background graphics**.

## v1.7.38 update

- Delivery / 送货 and Clear Site / 清场 stay attached to the original work job.
- Their 5 mm status bars show on that work job even when the delivery/clear-site date is different from the work date.
- Example: work is 09/09/2026 and Clear Site is 12/09/2026. The 09/09 work job shows the yellow Clear Site bar. The app does not create another status-only job on 12/09.
- Material / 料单 = light-blue 5 mm bar.
- Delivery Sent / 已送货 = dark-blue 5 mm bar.
- Clear Site / 清场 = yellow 5 mm bar.
- The latest Delivery row controls the blue status; Clear Site remains independent.
- Copy / Duplicate starts blank for Delivery and Clear Site.
- Same-address history remains read-only and can show prior service date + vehicle without applying status to another job.

## Upload to GitHub Pages

1. Back up your current KGcall repository.
2. Unzip this file.
3. Upload/replace the files in the repository root.
4. Open the KG Calendar website.
5. Go to Settings / 设置 → Reset Cache / 重置缓存 once.
6. Confirm the app shows v1.7.44.


## Same-address history
- Delivery and Clear Site remain job-specific only.
- The Add/Edit Job form can show previous Delivery and Clear Site records for the same address.
- History shows the date and vehicle used.
- This history is read-only and does not copy blue/yellow bars to the current job.
- Search/Site History also shows the Clear Site vehicle beside the Clear Site date.


## v1.7.38 Vehicle update
Added **YQ6653R** to the fixed Vehicle / 车辆 dropdown list.


## v1.7.44 — Editable billing in Day View
- Billing number can be typed directly in the Day View billing column.
- Press Enter or click outside the field to save and sync to the same Google Calendar job.
- Month View is unchanged.
