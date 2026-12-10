---
name: revise
description: 依內容、節奏或視覺回饋修改既有的 Marp 投影片與講者備註。處理 ras:revise，不做不必要的整份重寫。
---

# RAS — revise

開場前先讀[協作語氣](../../references/voice.md)。
再讀[共用工作流程](../../references/workflow.md)與
[Marp 慣例](../../references/marp.md)。讀 deck、brief 與要求的修改。
目標 deck 不唯一時，依[共用工作流程的規則](../../references/workflow.md#inputs-and-decisions)先問。
保留不相關的內容、揭露順序、備註與使用者自己的編輯。
修改既有 deck 時，不要默認大幅刪頁或重寫；先保留原本的故事與份量，將修改限於使用者要求的範圍。若認為需要縮短，先列出建議刪減的內容和理由，等使用者確認後再刪。
使用共用的修訂流程，並在每個啟用角色進場前先讀它的角色檔。
動手前與修改時都依[撰寫原則](../../references/workflow.md#authoring)。

修改可編輯的原始檔與主題。當範圍或事實主張改變時，讓 brief 與來源紀錄保持正確。
改到節（加節、刪節、改節名、改預算、把頁移進或移出 `backup`）時，同步更新 `outline.md` 與該節首頁的節標記（格式見 [outline 樣板](../../templates/outline.md)）；只改頁內文字不必。
節標題的累計（`cum.`）與各節節標記的起始時間 `[m:ss]` 都由前面各節的預算累加而來，所以改預算、加節、刪節或搬進搬出 `backup` 時，後面每一節的累計與標記時間一併重算。
`outline.md` 的 `## Commitments` 若有承諾指向被動到的節（刪除、改節 id、併節、移到 `backup`），一併更新那一條：只是節 id 改了、承諾仍成立，就改指向新的節 id；
節被刪除或移到 `backup` 時，改記為縮小或放棄。縮小與放棄一律請使用者確認，並記下確認日期（與 [outline 的規則](../outline/SKILL.md)一致）。
回寫 `outline.md` 前先經使用者確認，檔案仍由 LAYER 寫；舊格式的 outline（一頁一筆、沒有節識別）不轉換，使用者要求時才轉。
新增、變更、裁切或移動圖片，或發佈／使用情境改變時，依[圖片權利與出處標示](../../references/image-rights.md)重新檢查。
迭代期間重新建置並檢查受影響的頁面；
交付更新後的成品前，要完成最終的[審查](../../references/review.md)。
說明重大的內容變更，並回報仍然存在的不確定性。
