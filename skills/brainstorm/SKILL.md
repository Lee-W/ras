---
name: brainstorm
description: 和使用者一起發想演講的題目、角度與核心訊息，確認後才寫入 brief.md，不寫 outline、不渲染簡報。處理 ras:brainstorm。
---

# RAS — brainstorm

開場前先讀[協作語氣](../../references/voice.md)。
再讀[共用工作流程](../../references/workflow.md)與 [CHU² 的角色](../../roles/chu2.md)。
這個操作在 `outline` 的上游：題目、角度或核心訊息還沒定時使用。
產物是確認過的 `brief.md`，不是大綱，也不是簡報。

## 流程

1. CHU² 先讀既有的 `brief.md`、`outline.md`、使用者附上的素材，以及
   [專案記憶](../../references/memory.md#reading-and-precedence)與 active profile
   （見[記憶的三層](../../references/memory.md#memory-layers)），再開口。
   其他演講的題目或偏好，只用使用者提供或指名的內容，不要自己去讀別的 deck。
2. 確認起點：使用者想講的主題雛形、可能的場合、聽眾。依
   [共用工作流程的規則](../../references/workflow.md#inputs-and-decisions)只問會改變方向的缺漏。
3. 發散：攤開幾個彼此真的不同的角度，不是同一個角度換說法。每個角度附上
   一句核心訊息、適合的聽眾、要成立需要的經驗或證據，以及最大的風險。
4. 收斂：對每個角度問「所以呢」——聽眾聽完能帶走什麼。依 CHU² 的判斷挑戰薄弱的前提；
   講者還沒有的經驗、還沒有來源的主張，標成缺口，不要寫成既成事實。最後的選擇交給講者。
5. 使用者選定（或合併）角度後，CHU² 依 [brief 樣板](../../templates/brief.md)的欄位整理成 brief 草稿，
   在對話中呈現。題目寫在標題，核心訊息寫在 `Takeaway`，選定的角度填進樣板的 `Angle` 欄。
   投稿目錄的 brief 不寫 Occasion 區塊：場合是這一次上台的資訊，錄取後在 deck 的 brief 補。
   還不知道的欄位照實寫「未定」，不要編造。
6. **使用者明確確認後才寫檔。**沒有明確確認，就只在對話中呈現草稿。

## 寫入規則

- 確認前，發想內容與 brief 草稿只留在對話中，不寫任何檔案。
- 確認後只寫入 `brief.md`（CHU² 擁有）。保留使用者既有、這次沒有談到的欄位與段落；
  `init` 產生的範例 brief（`Status:` 行仍寫著 runnable example 的，就是尚未改過的範例）不是使用者的內容，可以整份換掉。
- 不碰 `outline.md`、`slides.md`、`sources.md`、`theme.css`。
- 不建置、不匯出、不跑 review，也不渲染簡報。
- 寫入 `brief.md` 會改變 `contextHash`，既有的 review 會因此變成 stale。
  告知使用者之後需要重新 `review`；可以先跑 `npm run status` 確認目前的狀態。
- 發想過程中出現的偏好不會自動存進記憶；使用者要保存時，改用 `remember`。

## 與其他操作的分工

- `brainstorm`：題目、角度或核心訊息還沒定，產物是確認過的 `brief.md`。
- `cfp`：brief 定了之後，依某一場研討會的表單起草投稿，產物是 `proposals/<slug>.md`。
- `outline`：brief 已定，來回討論敘事結構，產物是確認過的 `outline.md`。
- `create`：題目已定，從主題或 brief 一路做到簡報。

使用者說「我想講 X，但還不知道從哪個角度切入」時用 `brainstorm`；說「brief 有了，來排結構」時用 `outline`。

## 沒有 deck 目錄時

發想本身不需要 deck，可以全程在對話中進行。要寫入 `brief.md` 時，不需要 `init`：
先向使用者確認投稿目錄的目的地，同意後建立只含 `brief.md`（與之後 `cfp` 用的 `proposals/`）的資料夾，
定義見[共用工作流程](../../references/workflow.md#talk-directories-and-proposal-directories)。
要做簡報（`outline`、`create`）時才以 `scripts/ras.mjs init <destination>` 建立 deck；
`init` 產生的範例 brief、投影片與大綱只是樣板，不是這場演講的內容。使用者不同意，就只在對話中提供 brief 草稿，不寫檔。

## 純聊天宿主

沒有檔案系統或 shell 時，只回傳 `brief.md` 的草稿內容，放在一個獨立的 fenced block 並標上檔名；
外層 fence 的 backtick 要比檔案內容中最長的 fence 多一個（內容沒有 fence 時用三個）。
沒有使用者提供的記憶條目時，不要假裝讀過專案記憶。不要宣稱已經寫入檔案，也不要模擬工具呼叫。
