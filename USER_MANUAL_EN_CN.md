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

# v1.7.44 Delete / WhatsApp update

- Delete requires the delete password before confirmation. Default: `KG2026`.
- WhatsApp Copy output uses English headings only.

# KG Ceiling Calendar v1.7.44 — User Manual / 用户手册

## Delivery and Clear Site status / 送货及清场状态

If a job is on 09/09/2026 and Clear Site is entered as 12/09/2026, the **09/09 work job itself** shows the yellow Clear Site bar. The app does not create another status-only job on 12/09. Material and Delivery Sent work the same way: their status bars stay on the original work job even when their service date is different. / 如果工作日期是 09/09/2026，而清场日期填写为 12/09/2026，**09/09 的原工作本身**会显示黄色清场状态条，不会另外在 12/09 建立状态工作。料单和已送货也是一样，即使服务日期不同，状态条仍显示在原工作上。



## Strict job-only Delivery / Clear Site / 送货与清场只属于当前工作

Delivery / 送货 and Clear Site / 清场 are stored only on the exact job where you enter them. Same-address history is only for viewing previous date/vehicle records. It never copies the status to another job. Copy/Duplicate and extra Continue Job periods start blank for Delivery/Clear Site.

送货和清场只会保存在您输入资料的那一个工作记录。相同地址的历史只用于查看之前的日期和车辆，不会把状态复制到其他工作。复制工作和额外的继续工作时段，送货/清场都会保持空白。

## Clear Site / 清场 removal

To remove a Clear Site record, edit that job/date, untick **Clear Site / 清场**, and save. The yellow bar will be removed after synchronization.

如需删除清场记录，请编辑该工作/日期，取消勾选 **Clear Site / 清场**，然后保存。同步后黄色状态条会消失。

## Day View / 日视图

Tablet/Desktop / 平板和电脑：

- Left side: Calendar default / 日历默认 jobs.
- Right side order: Tangerine / 橙色 → Basil / 深绿色 → Grape / 葡萄紫 → remaining Google Calendar colours / 其他谷歌日历颜色.
- Inside the same colour: same Installer / 安装人员 are grouped together, then sorted by Address / 地址.
- Time groups still run from earlier to later.

Phone / 手机：

- The same order is used, but the two sides stack vertically so there is no sideways scrolling.


## v1.7.27 Vehicle / 车辆
Vehicle dropdowns now include **Other / 其他**. Choose it to enter a vehicle number manually. The manual vehicle number is saved and synced the same way as the fixed vehicle list.


## v1.7.38 Clear Site / 清场

- Delivery / 送货 is saved only on this job. / 送货只保存于当前工作。
- Clear Site / 清场 is saved only on this job. / 清场只保存于当前工作。
- Copy / 复制 does not copy Delivery or Clear Site. / 复制工作时不会复制送货或清场资料。
- Clearing the delivery/clear-site fields and saving keeps them cleared. / 清除送货或清场资料并保存后，不会自动恢复。
- Clear Site / 清场 stays attached to the original work job. / 清场状态保留在原工作记录。
- Yellow 5 mm bar stays visible on that work job even when the clear-site date is different. / 即使清场日期不同，黄色 5 毫米标记仍显示在原工作上。
- Site history shows the Clear Site date only. / 工地历史的清场记录只显示日期。
- The Clear Site vehicle is still stored in the job record. / 清场车辆仍会保存在工作记录中。


## Same address history / 同地址记录
When the same address had Delivery or Clear Site before, Add/Edit Job can show the previous date and vehicle. This is only a record and does not copy the Delivery/Clear Site status to the current job.

如果同一个地址以前有送货或清场记录，新增/编辑工作时会显示之前的日期和车辆。这里只是历史记录，不会把送货或清场状态复制到当前工作。


## v1.7.38 Vehicle list update / 车辆列表更新
Added **YQ6653R** to the fixed Vehicle / 车辆 dropdown. / 已把 **YQ6653R** 加入固定车辆下拉列表。

## Printing colours / 打印颜色

The calendar now asks the browser to print Google Calendar colours and the Material / Delivery Sent / Clear Site colour bars exactly. If Chrome or Edge print preview still removes colours, open **More settings / 更多设置** and enable **Background graphics / 背景图形**.


## Day View Billing / 日视图开单号码
- You can type the Billing number directly in the small Billing column.
- Press Enter or tap/click outside to save.
- 可直接在日视图的小开单栏输入开单号码，按 Enter 或点到外面即可保存。
