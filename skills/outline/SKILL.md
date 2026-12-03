---
name: outline
description: 與使用者來回討論簡報的 brief 與 outline，確認後才寫入 outline.md（必要時 brief.md），不渲染簡報。處理 ras:outline。
---

# RAS — outline

開場前先讀[協作語氣](../../references/voice.md)。
再讀[共用工作流程](../../references/workflow.md)、[CHU² 的角色](../../roles/chu2.md)與
[LAYER 的角色](../../roles/layer.md)；只有在需要視覺建議時，才讀 PAREO 的角色檔。
以使用者的請求或附帶的參數作為討論起點。這個操作的產物是確認過的 `outline.md`，不是簡報。

## 流程

1. CHU² 先讀既有的 `brief.md`、`outline.md`、素材，以及 `proposals/` 裡 `Status: accepted` 的那份（沒有就是沒有），再提問。只問會影響結構的缺漏：
   受眾、時長、核心訊息、投影片語言與口說語言。已經能從現有內容判斷的事，不要重複問。
2. LAYER 依 [outline 樣板](../../templates/outline.md)提出草稿：以節為單位，每節一段，節底下列出頁標題。
3. 有 accepted 的 proposal 時，LAYER 逐條抄錄它對審稿人說過的話（範圍見 [outline 樣板](../../templates/outline.md)的 Commitments 說明），
   並對應到草稿的節：落在哪一節、縮小成什麼、放棄。縮小與放棄一律請使用者確認，並記下確認日期。
   proposal 的大綱欄位若有巢狀層級，只有頂層對應到節。沒有 `proposals/`，或沒有任何一份 accepted，Commitments 寫 `none`。
   proposal 的 `Status` 不是 `draft`、`submitted`、`accepted`、`rejected`、`withdrawn` 其中之一時，當成非 accepted 並回報給使用者；
   有兩份 accepted（分軌、改期重投）時，以使用者指定的那份為準。
4. 使用者給回饋，雙方迭代草稿，直到使用者滿意。
5. **使用者明確確認後才寫檔。**沒有明確確認，就只在對話中呈現草稿。

## 寫入規則

- 確認前，草稿只留在對話中，不寫任何檔案。
- 確認後寫入 `outline.md`（LAYER 擁有）。只有在 brief 本身有經過確認的變動時，才修改 `brief.md`（CHU² 擁有）。
- 保留使用者既有的編輯與這次沒有提到的段落。
- 既有的 `outline.md` 若是舊格式（一頁一筆、沒有節識別），照常讀取，使用者要求才轉成節的格式。
  遇到 accepted 的 proposal 時，只在第一個頁條目之前加一段 `## Commitments`（它不是頁），其餘不轉換，除非使用者要求。
  舊格式沒有節 id，所以每條承諾改引用它落在的那一頁：寫該頁條目 `## ` 後的標題，取代節 id；縮小與放棄的寫法不變。
- `outline.md` 依[共用工作流程的規則](../../references/workflow.md#inputs-and-decisions)以頁面標題指稱投影片。
- 不碰 `slides.md`、`sources.md`、`theme.css`，也不改 proposal 檔（`proposals/` 由 `cfp` 寫）；只讀 accepted 的那份。
- 不建置、不匯出、不跑 review，也不渲染簡報。若共用工作流程要求渲染或匯出，本操作不執行。
- 寫入 `outline.md`（或 `brief.md`）會改變 `contextHash`，既有的 review 會因此變成 stale。
  告知使用者之後需要重新 `review`；可以先跑 `npm run status` 確認目前的狀態。

## 與其他操作的分工

- `brainstorm`：題目、角度或核心訊息還沒定時先用它，產物是確認過的 `brief.md`。
- `outline`：討論並迭代敘事結構，產物是確認過的 `outline.md`。
- `create --plan`：一次產出大綱後就停止，不做來回討論。
- `create`：從主題或 brief 一路做到簡報。
- `revise`：修改既有簡報的投影片與講者備註，不是重新討論結構。

使用者說「我想先聊聊結構」時用 `outline`；說「給我一份大綱就好」時用 `create --plan`；還不知道要講什麼角度時用 `brainstorm`。

## 沒有 deck 目錄時

先向使用者確認 deck 目錄的目的地，因為 `outline.md` 要存放在那裡。使用者同意後，以
`scripts/ras.mjs init <destination>` 建立，再寫入 `outline.md`。使用者不同意，就只在對話中提供草稿，不寫檔。
目前在投稿目錄（只有 `brief.md` 與 `proposals/`）時，依
[共用工作流程的錄取之後流程](../../references/workflow.md#talk-directories-and-proposal-directories)：
先 `init` 新 deck，把投稿目錄的 `brief.md` 與錄取的那份 proposal 複製進去，再寫 `outline.md`。

## 純聊天宿主

沒有檔案系統或 shell 時，只回傳 `outline.md`（必要時加上 `brief.md`）的草稿內容，
每份各放在一個獨立的 fenced block，並標上檔名；外層 fence 的 backtick 要比檔案內容中最長的 fence 多一個（內容沒有 fence 時用三個）。不要宣稱已經寫入檔案，也不要模擬工具呼叫。
