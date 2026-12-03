---
name: cfp
description: 依各場研討會自己的徵稿表單，從 brief、對話或前一份投稿起草投稿內容，確認後才寫入投稿檔。處理 ras:cfp；不預設任何欄位，也不會替使用者送出表單。
---

# RAS — cfp

開場前先讀[協作語氣](../../references/voice.md)。
再讀[共用工作流程](../../references/workflow.md)，依操作表 cfp 列的順序讀
[CHU² 的角色](../../roles/chu2.md)與 [LAYER 的角色](../../roles/layer.md)。
產物是一場徵稿、一個 talk 一份確認過的投稿檔：deck 內是 `proposals/<slug>.md`，投稿目錄內是 `<talk>.md`。這個操作不做投影片，也不送出表單。

## 流程

1. CHU² 先讀起草依據，依所在位置而定：
   - 在 deck 裡：讀 `brief.md`，以及有的話 `outline.md`，再讀
     [專案記憶](../../references/memory.md#reading-and-precedence)與 active profile
     （見[記憶的三層](../../references/memory.md#memory-layers)）。
   - 在投稿目錄裡：沒有 `brief.md`、`outline.md` 與專案記憶，這是正常的，不必提醒。
     讀 active profile、使用者在這次對話中確認的題目、核心訊息、聽眾與時長，
     以及使用者指名作為起點的那份前一場投稿檔（只讀，有才讀）。
     同一個投稿目錄裡已有另一個 talk 的投稿檔時，只取它的表單結構（見下方〈投稿檔格式〉；
     先請使用者確認是同一張表單、同一個議程軌、限制沒變）。
     其他投稿目錄的投稿，只讀使用者指名的那一份。

   目標 deck 或投稿目錄不唯一時，依
   [共用工作流程的規則](../../references/workflow.md#inputs-and-decisions)先問。
2. 取得這一場的表單：每個欄位的原文標題、字數或字元限制（含計算單位）、作答語言、評選標準與截止日。
   RAS 不預設任何欄位；沒拿到表單就先請使用者貼上。使用者給網址而宿主能讀取時可以讀，讀不到就請使用者貼上。
3. 在 deck 裡沒有 brief 時——包括 `brief.md` 仍是 `init` 產生的範例（`Status:` 行仍寫著 runnable example 的，就是尚未改過的範例）——建議先用 `brainstorm`。
   在投稿目錄裡沒有 brief 是正常的：只有對話與指名的前一份投稿都定不出題目或核心訊息時，才建議先在對話中 `brainstorm`。
   使用者想直接起草，就只問表單需要、而現有內容判斷不了的缺漏。
4. LAYER 依表單順序逐欄起草：答案語言照表單要求，與對話語言分開；不超過限制；
   選擇題照原選項文字作答。每欄回報目前長度與上限，單位照表單（中日韓文字多半以字元計）；
   表單沒寫單位就先問，或同時列出字數與字元數。有 shell 時實際計算；沒有時標明是估計。
5. CHU² 對照這份投稿的起草依據檢查：核心訊息、聽眾與時長是否一致，評選標準是否都有回應。
   - 在 deck 裡，依據是 `brief.md`（與非範例的 `outline.md`）。
     brief 有 Occasion 區塊時，時長對照它的講話時間與問答時間（兩者分開看）；沒有就對照 brief 其他寫到時長的地方。
     有 `outline.md` 且不是 `init` 產生的範例（標題仍是樣板的「Plan a talk around one takeaway」就是範例）時，表單有大綱欄位就對照它的節與預算。
   - 在投稿目錄裡，依據是使用者在對話中確認的題目、核心訊息、聽眾與時長，加上指名的前一份投稿檔（有的話）。

   表單與依據衝突（例如這場只有 25 分鐘、前一份寫 40 分鐘）時只回報，由使用者決定；
   兩種位置都不改依據本身：不改 `brief.md`、`outline.md`，也不改作為起點的前一份投稿檔。
6. 講者經歷、過往演講、所屬單位與成果，只用使用者提供或 profile 寫明的內容；缺了就問，不要編造。
   新的技術主張依[撰寫原則](../../references/workflow.md#authoring)處理，沒有來源的就縮小說法或標成待確認。
7. **使用者明確確認後才寫檔。**沒有明確確認，就只在對話中呈現草稿。

## 投稿檔格式

一場徵稿、一個 talk 一個檔，位置依所在處而定：

- 在 deck 裡：放在 `proposals/<slug>.md`。slug 只用小寫英數與連字號，
  格式為 `<研討會簡稱>-<年份>`，同一場有多個議程軌時再加 `-<軌名>`，例如 `example-conf-2027.md`。
- 在投稿目錄裡（一場活動一個目錄）：直接放 `<talk>.md`。slug 是這個 talk 的小寫英數連字號簡稱，例如 `retry-budgets.md`；
  活動已經由目錄區分，不必再帶研討會名稱。

名稱不是英數字時，請使用者決定簡稱。檔案開頭是極小的檔頭，接著每個欄位一段：

```markdown
# CFP: Example Conference 2027

- Deadline: 2027-03-31 23:59 UTC+8
- Status: draft
- Submitted: not yet

## Title
<!-- limit: 80 characters -->
答案原文

## Abstract
<!-- limit: 300 words -->
答案原文
```

- 標題寫研討會名稱與年份；`Deadline` 照表單寫，含時區。
- `Status` 只用 `draft`、`submitted`、`accepted`、`rejected`、`withdrawn`；`Submitted` 寫送出日期，未送出寫 `not yet`。
- `##` 段落標題照表單欄位原文，限制寫在 HTML 註解，答案原樣記錄，方便直接貼回表單。
- 電子郵件、電話、身分證件這類個人聯絡資料不寫進檔案，留給使用者在表單上自行填寫。
- `Deadline`、`Status`、`Submitted` 是每份投稿檔各自的：同一場活動的兩個 talk 可能一個錄取、一個沒有。
  `# CFP:` 標題寫活動名稱與年份，同一個投稿目錄裡的多份檔標題相同是預期的，talk 由 `## Title` 欄區分；
  這樣錄取後複製進 deck 也不必改檔內任何一行。
- 為同一個投稿目錄裡的第二個 talk 起草時，可以讀已有的那份，沿用它的表單結構（`##` 欄位原文標題、
  `<!-- limit: ... -->` 註解、`Deadline`），但要先請使用者確認是同一張表單、同一個議程軌、限制沒變；
  答案一律重新起草，不從另一個 talk 抄。表單不同（例如另一個議程軌）時，照使用者貼上的新表單。

## 寫入規則

- 確認前，草稿只留在對話中，不寫任何檔案。
- 確認後只寫入這一份投稿檔（LAYER 擁有）。不同研討會、不同年份、不同 talk 一定是不同檔，互不覆蓋。
- 同一場徵稿改稿時，更新同一個檔：先列出要改的欄位，取得確認後才覆寫，不另存新版本檔。
- 只有使用者說已經自己送出，才把 `Status` 改成 `submitted` 並寫入送出日期；之後的結果也由使用者告知才更新。
  RAS 不會替使用者送出表單，不可宣稱已送出。
- 不碰 `brief.md`、`outline.md`、`slides.md`、`sources.md`、`theme.css`，也不改作為起點的其他投稿檔；不建置、不匯出、不跑 review。
- 在 deck 裡，`proposals/` 不是 review 的雜湊輸入，寫入投稿檔不會讓既有的 review 變成 stale；投稿目錄沒有 review。

## 與其他操作的分工

- `brainstorm`：題目、角度或核心訊息還沒定。在 deck 裡產物是 `brief.md`；沒有 deck 時結論留在對話中，cfp 可以直接接著起草。
- `cfp`：依某一場徵稿的表單作答，產物是投稿檔（deck 內 `proposals/<slug>.md`，投稿目錄內 `<talk>.md`）。
- `outline`：brief 已定，討論投影片的敘事結構。錄取之後由 `outline` 讀 accepted 的 proposal，把承諾對應到節；`cfp` 不寫 outline。

使用者說「這場研討會的徵稿要截止了，幫我寫投稿」時用 `cfp`；題目都還沒想好時先用 `brainstorm`。

## 沒有 deck 目錄時

投稿不需要 deck 的建置工具，也不需要 brief。沒有 deck 時，先向使用者確認這場活動的投稿目錄的目的地
（例如 `pitches/<YYYY-MM>-<event>/`，`<YYYY-MM>` 取活動舉辦的月份；`pitches/` 已有其他投稿目錄時，照它們的命名），
使用者同意後建立這個只放投稿檔的資料夾，**不執行 `init`、不建 `brief.md`、不建 `proposals/`**，再寫入 `<talk>.md`。
投稿目錄的定義見[共用工作流程](../../references/workflow.md#talk-directories-and-pitch-directories)。
投稿目錄沒有 `.ras/memory.json`，只讀 active profile。
投稿目錄是空的、也沒有前一份投稿時，表單與對話就是全部依據，缺的資訊照常詢問。
同一個 talk 投另一場活動時，把前一份投稿檔複製到新的投稿目錄再改寫，不引用其他目錄的檔案。
使用者不同意建立目錄，就只在對話中提供投稿草稿，不寫檔。

## 純聊天宿主

沒有檔案系統或 shell 時，只回傳投稿檔（deck 內 `proposals/<slug>.md`，投稿目錄內 `<talk>.md`）的草稿內容，放在一個獨立的 fenced block 並標上檔名；
外層 fence 的 backtick 要比檔案內容中最長的 fence 多一個（內容沒有 fence 時用三個）。
字數標明是估計。沒有使用者提供的記憶條目時，不要假裝讀過專案記憶。不要宣稱已經寫入檔案或送出表單，也不要模擬工具呼叫。
