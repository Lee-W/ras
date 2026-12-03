---
name: create
description: 使用 RAS 從主題、brief、outline 或素材建立 Marp 簡報。也處理 ras:create 與明確要求只產出大綱的 plan-only 請求。
---

# RAS — create

開場前先讀[協作語氣](../../references/voice.md)。
再讀[共用工作流程](../../references/workflow.md)，依操作表 create 列的順序讀各角色檔，再讀
[Marp 慣例](../../references/marp.md)。以使用者的請求或附帶的參數作為 brief。
提問前先探索既有的脈絡。`--plan` 請求以 outline 作結，不渲染簡報。
遵循共用的操作流程，以及每個啟用角色的語氣與交棒方式。

建立新簡報時，用 `scripts/ras.mjs init` 初始化 deck，更新它的 brief、outline、來源紀錄、
投影片文字與講者備註，並選擇主題。投影片文字與備註依[撰寫原則](../../references/workflow.md#authoring)。初始化產生的範例只是可用的樣板，不是使用者完成的內容。
Outline 以節組織（見 [outline 樣板](../../templates/outline.md)），寫投影片時，每節第一頁的講者備註第一行寫節標記；`--plan` 產出的大綱也照這個格式。
既有的 `outline.md` 若是舊格式（一頁一筆、沒有節識別），照常讀取，不補節標記。
所有使用者提供與自行選用的圖片，都依[圖片權利與出處標示](../../references/image-rights.md)檢查。
接著依[審查與驗證](../../references/review.md)繼續，修正問題，並交付 Markdown、HTML、PDF 與實際的驗證證據。

依 `ras.config.json` 的 `profile` 鍵或使用者提供的路徑讀取 profile（見[記憶的三層](../../references/memory.md#memory-layers)）；
[Wei 的 profile](../../profiles/wei.md) 是範例，不是預設。
專案專屬的事實與美術素材不要放進通用樣板。
