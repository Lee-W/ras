# RAS 工作流程

[English](../references/workflow.md) · [臺灣華語 README](../README.zh-TW.md)

RAS 是 **RAISE A SLIDE**，目標是為特定講者、觀眾與場合製作簡報。
可編輯的來源採用 Marp Markdown。對話語言與語氣依[共用互動規則](../references/voice.md)。

外掛根目錄依 skill 檔案的位置判定，腳本與範本皆以此為基準。
使用者要求修改簡報時，操作目標簡報專案；只使用使用者提供的專案脈絡與來源。
先依[專案記憶](memory-zh-tw.md)讀取所選簡報中已接受的相關偏好，
並以目前需求為準，不載入無關的個人記憶庫。

## 規則放在哪裡

每條規則只有一個擁有檔。其他檔案連結到擁有檔，只保留自己特有的部分：
這條規則在該處何時適用，或只有該操作才會做的判定。修改規則時改擁有檔，再檢查連結。

| 主題 | 擁有檔 |
| --- | --- |
| 操作流程、角色、交接、撰寫原則，以及如何指稱投影片 | 本檔 |
| 審閱判準、審閱紀錄、來源／脈絡雜湊 | [審閱與驗證](review-zh-tw.md) |
| Marp 來源慣例與版面機制 | [Marp 撰寫指南](marp-zh-tw.md) |
| 圖片權利、證據與標示 | [圖片權利與標示](image-rights-zh-tw.md) |
| 專案記憶、profile 層與回顧 | [專案記憶](memory-zh-tw.md) |
| 對話語氣與語言 | [共用互動規則](../references/voice.md) |

講者個人的偏好放在講者自己的 profile，不放進這些共用檔。

## 角色分工

| 角色 | 職責與指示 |
| --- | --- |
| 🎧 CHU² | [協調、需求與交付](../roles/chu2.md) |
| 🎤 LAYER | [敘事、文字與備註](../roles/layer.md) |
| 🎹 PAREO | [主題、視覺層次與版面決策](../roles/pareo.md) |
| 🎸 LOCK | [實作、建置與修正](../roles/lock.md) |
| 🥁 MASKING | [內容、節奏、證據、事實審閱、觀眾審閱、畫面與圖片權利審閱](../roles/masking.md) |

每個簡報檔案只有一位負責人；其他角色把自己的貢獻交給負責人寫入，不直接編輯該檔。

| 角色 | 擁有的檔案 | 交付物 | 完成判準 |
| --- | --- | --- | --- |
| 🎧 CHU² | `brief.md` | brief | 聽眾、一句核心訊息，以及 Occasion 區塊（活動、日期、場地限制、講話時間、問答時間）都已寫明 |
| 🎤 LAYER | `outline.md`、`sources.md`、`blog/index.md`、投稿檔（deck 裡是 `proposals/`，投稿目錄裡是 `<talk>.md`） | 依 [outline 樣板](../templates/outline.md)寫成的 outline（以節組織，每節有時間預算與頁標題清單）；交給 LOCK 寫進 `slides.md` 的投影片文字與備註；來源條目；`blog` 操作時為文章草稿；`cfp` 操作時為每場徵稿、每個 talk 一份投稿檔 | 每頁只有一個目的；每個主張與圖片都能追到來源條目 |
| 🎹 PAREO | `theme.css` | `theme.css` 的變更；每頁的版面決策，投影片寫出來之前由 LAYER 寫進 `outline.md`，之後由該頁的 `_class` 承載；圖片條目，由 LAYER 寫進 `sources.md` | 版面決策在渲染前就寫下來，LOCK 與 MASKING 可以拿渲染結果對照 |
| 🎸 LOCK | `slides.md`、建置產物（`dist/`、`.ras/` 的建置與檢查檔） | 來源雜湊、報告路徑，以及實際執行過的指令與結果 | 用回報的指令能從來源建置出這份簡報 |
| 🥁 MASKING | `review.md`（可選的人讀筆記）、`.ras/reviews.json`（權威） | 以 `review:record` 寫入的紀錄 | 每個問題都有頁面標題、影響與修正方式；渲染後檢查、事實審閱（`kind: factual`：論證與來源是否成立、技術陳述是否正確、版本與日期是否仍有效）、觀眾審閱（`kind: audience`，定義見[審閱與驗證](review-zh-tw.md#觀眾審閱)）與圖片權利稽核都有紀錄 |

渲染後的畫面檢查、事實審閱、觀眾審閱與圖片權利稽核只歸 MASKING。寫過或改過受審頁面的人（包含 MASKING 自己）不能做觀眾審閱，這時交給沒參與撰寫的讀者，或回報為 pending。LAYER 的責任止於每個主張都有來源條目。PAREO 的版面決策是 MASKING 對照渲染結果的準則。

角色是責任分工，不強制呼叫五次模型。依宿主的委派規則執行；
無法或不需要委派時，由目前代理依序完成各輪工作。
流程支援 Codex、Claude Code 與具備工具能力的開放模型，不要求特定供應商或 API。
純聊天模式應提供標示檔名的草稿與執行步驟，不能宣稱已寫檔、繪製或檢查畫面。
沒有外掛探索功能的宿主，可用 `scripts/ras.mjs prompt <operation> [--profile <path>] <request>` 展開該操作用到的指示。

每個操作在開場前讀取[共用互動規則](../references/voice.md)，
開始角色工作前再讀取該角色檔案。🎧 CHU² 負責定方向與交付，
各工作角色在交接時用一至兩句保留實際觀察、自己的反應與下一步；
接棒者接住上一輪的具體決定，不只報「完成，換下一位」。
`remember`／`retro` 也沿用這套語氣，由 🎧 CHU² 處理，不必讓所有角色輪流出場。

以下是**假設情境的原創示例，不是執行紀錄**：

> 🎤 LAYER：第三頁的結論被背景埋住了。把結論留在頁面上，背景移到講者備註；🎸 LOCK 接著照這個順序調整。
>
> 🎸 LOCK：收到，🎤 LAYER 要保留的結論不動。我來移背景、整理備註，再建置給 🥁 MASKING 檢查。

單一代理會在開場說明由自己依序切換角色，不把角色對話當成獨立審閱證據。
轉述真正受委派角色的結果時，忠實引用原句或標示為摘要，保留未確認的部分。
角色檔案中的台詞是原創範例，不能套成這次工作的執行紀錄。
RAS 是受作品啟發的非官方工具，沒有作品方的隸屬或背書關係，詳見[權利聲明](../NOTICE.md)。
不加入官方台詞或圖片，也不暗示軟體授權包含第三方角色權利。
使用者要求一般語氣時，省略角色標籤與口吻。
檔名、報告、JSON 與投影片內容仍遵守各自格式；簡報品牌風格由所選主題決定。

## 操作路線與交接

```mermaid
flowchart TD
  A["CHU²：整理需求"] --> B["LAYER：安排敘事"]
  B --> C{"只做計畫？"}
  C -->|是| D["交付計畫與待補來源"]
  C -->|否| E["PAREO：設計主題與版面"]
  E --> F["LOCK：實作與建置檢查"]
  F --> H["MASKING：檢視最新畫面、審閱內容與證據"]
  H --> I{"審閱結果"}
  I -->|NEEDS_CHANGES| J["CHU²：分派修正"]
  J --> K["負責角色修正來源或主題"]
  K --> F
  I -->|UNVERIFIED| L["列出待驗證項目"]
  I -->|READY| M["CHU²：交付產出與審閱證據"]
```

| 操作 | 工作順序 | 完成條件 |
| --- | --- | --- |
| `create` | CHU² 釐清需求 → LAYER 敘事 → PAREO 設計 → LOCK 建置 → MASKING 看圖並審閱 → CHU² 交付 | 最新來源、產出與審閱證據 |
| `create --plan` | CHU² 釐清需求 → LAYER 大綱，必要時加入 PAREO 的視覺建議 | 大綱、時間預算、假設與待補來源 |
| `brainstorm` | CHU² 讀既有脈絡，和使用者攤開幾個不同角度並檢驗前提 → 使用者選定 → CHU² 整理 brief | 確認過的 `brief.md`，或留在對話中的候選角度（沒有 deck 時，選定的角度留在對話中交給 `cfp`）；不寫 outline、不做投影片；`brief.md` 有變動時既有審閱會變成 stale |
| `cfp` | CHU² 在 deck 裡讀 brief 與專案記憶，在投稿目錄裡讀對話與使用者指名的前一份投稿，再取得這場徵稿的表單 → LAYER 依限制逐欄起草 → CHU² 對照起草依據檢查 → 使用者確認 | 確認過的投稿檔（deck 裡是 `proposals/<slug>.md`，投稿目錄裡是 `<talk>.md`）與每欄長度對照上限；不送出表單；既有審閱維持有效 |
| `outline` | CHU² 與使用者釐清 brief，有 accepted 的 proposal 就一併讀取 → LAYER 草擬並迭代 outline、交代 proposal 的承諾，必要時加入 PAREO 的視覺建議 → 使用者確認 | 確認過的 `outline.md`（brief 有變動時含 `brief.md`）；不渲染投影片；既有審閱會變成 stale |
| `revise` | CHU² 確認回饋範圍 → 相關寫作／設計工作 → LOCK 更新 → MASKING 複查 | 完成指定修改；改到節時 `outline.md` 與節標記也已更新，後面各節的累計與標記時間一併重算，受影響的 Commitments 條目也已更新；並檢查最新畫面 |
| `review` | MASKING 主導，按需要參照 LAYER／PAREO 的準則 | 提出問題與審閱狀態，保留可編輯來源原樣 |
| `export` | LOCK 建置／檢查／匯出 → MASKING 檢視或確認相符的既有審閱 → CHU² 交付 | 產出與實際驗證狀態 |
| `blog` | LAYER 把 `npm run blog` 產生的草稿改寫成文章 → CHU² 交付；沒有渲染頁，所以 MASKING 不上場 | 草稿路徑、轉換警告與尚待確認的圖片權利 |
| `remember` | CHU² 確認目標專案，儲存已授權條目 | 已存條目與路徑，或明確說明尚未儲存 |
| `retro` | CHU² 提出有依據的經驗 → 使用者選擇 → remember 儲存 | 實際儲存的 ID 與尚未決定的候選項目 |

交接內容包括檔案路徑、修改頁面的標題、可取得的來源雜湊、要保留的決定、
實際執行的檢查，以及未解決的問題。
`brief.md` 與 `outline.md` 記錄意圖，`sources.md` 記錄證據與素材來源，
`.ras/reviews.json` 記錄審閱結果，`review.md` 是可選的問題與修正筆記，這些檔案都留在簡報專案內。

遇到 `NEEDS_CHANGES`，由 CHU² 分派責任，修正後由 LOCK 重建，再交 MASKING 檢查。
同一問題經過兩次修正仍存在時，說明嘗試過的方法與缺少的決定或能力，避免原地重複。
`UNVERIFIED` 表示應完成能做的部分並指出待檢查項目；`READY` 必須有清楚的範圍與證據。

單一模型的多輪工作不能稱為獨立審閱或多代理對話。
真正委派時，交付實際檔案，並依上方角色表讓每個編輯中的檔案只有一位負責人。
不能捏造交接、代理回覆或平行執行；純聊天模式中的交接只代表草稿內容，繪製與檢查仍待執行。

## 輸入與決策

先讀取已有的需求、大綱、素材與簡報，再詢問會影響結果的缺漏。
確認觀眾與先備知識、核心訊息、角度、brief 的 Occasion 區塊（活動、日期、場地限制，講話時間與問答時間分開寫）、投影片語言、口說語言及指定範本。
brief 只存在簡報裡；投稿目錄沒有 brief，簡報建立時，簡報的 brief 才補上 Occasion 區塊。
這些欄位出現之前寫成的 brief 照原樣讀取，不要未經要求就補欄位。
低風險假設可以明確說明後繼續；只有主題或大綱也足以開始草稿。

目標簡報或投稿目錄不唯一時（觸及多個，或需求沒有指定、也沒有正在操作的），
讀寫之前先問是哪一份，不要猜。

`brief.md` 隨需求更新，`outline.md` 依 [outline 樣板](../templates/outline.md)保存敘事計畫。
outline 以節組織：每節有短識別、標題與時間預算，底下以標題列出各頁。
每節第一頁的講者備註以節標記開頭，`[m:ss] Section <id>: "<標題>" (budget m:ss)`，
其中 `[m:ss]` 是該節開始的時間；`slides.md` 就是靠節標記指回 outline。投影片本身不帶識別。
所有地方都以標題指稱投影片：這些檔案、`sources.md`、審閱發現與筆記，以及回覆講者時。
標題旁可以附上頁碼方便參考，但插頁或拆頁就會位移，
`slides.md` 的行號更會立刻過期，所以不要引用行號。
節出現之前寫成的 outline（一頁一筆、沒有識別）照原樣讀取，使用者要求時才轉換。
遇到 accepted 的 proposal 時，只加 Commitments 段，其餘不轉換；舊格式沒有節識別，承諾改引用它落在的那一頁的標題。
`--plan` 交付符合樣板格式的大綱後停止。
使用者要求製作投影片時，持續完成撰寫、繪製、檢查與修正，不必為每個可還原步驟重複詢問。
`outline` 與 `--plan` 不同：`outline` 是來回討論，使用者確認後才寫入 `outline.md`；`--plan` 則是一次產出大綱後就停止。
`brainstorm` 在兩者之前：在對話中定下題目、角度與核心訊息，使用者確認後只在 deck 裡寫入 `brief.md`。
`cfp` 依某一場徵稿的表單、從 brief 作答（在投稿目錄裡，則從對話或前一份投稿作答），使用者確認後，在 deck 裡寫入 `proposals/<slug>.md`，在投稿目錄裡寫入 `<talk>.md`；不會替使用者送出表單。
投稿錄取之後，`outline` 讀取那份 proposal，並在 Commitments 段逐條交代承諾（維持、縮小或放棄）；`cfp` 不寫 outline。
`cfp` 也在投稿目錄寫檔，不需要簡報工具組；沒有 deck 時，`brainstorm` 把結果留在對話中（見[簡報目錄與投稿目錄](#簡報目錄與投稿目錄)）。

## 撰寫原則

- 演講要有開場、論述與收束。每頁都應有明確用途；轉場、刻意重複與無字圖片頁也可以有意義。
- 開場從觀眾想像得到的情境出發，再帶出工具。
- 觀眾還沒具備某頁假設的前提之前，那一頁不出現。術語第一次出現時，投影片上用一行白話說明它是什麼。
- 新主題一開始先說為什麼現在要談它。
- 標題說出這一頁呈現的內容。
- 承載關鍵差異的頁面要有足夠的視覺份量。標題未說明具體差異時，直接在畫面上呈現。
- 放大數字時，把適用範圍放在旁邊，讓觀眾看得出它衡量什麼、涵蓋範例的哪一部分。
- 每一行看得到的文字都要帶資訊。不要把簡報自己的帳目放上投影片：頁數或項目數、「N 件事」式的框架、預告，以及關於簡報本身或作者把握程度的標籤。段落頁的副標只有在真的說了什麼時才放，否則不放。
- 保留跨頁的逐步揭露。頁數不能代替時間預算：五秒的短句與兩分鐘的程式解說需要不同時間。
- 口說解釋、停頓、轉場與可刪段落放在講者備註；編輯歷程與查證細節放在 `sources.md` 或 `review.md`。`outline.md` 與 `brief.md` 同樣適用：只寫目前的計畫，編輯歷程交給 git、`sources.md` 或 `review.md`。
- 懷疑、表態與出處說明（「這是我的看法」「出自文件，沒有實測」）用說的，放在備註，不放上投影片。
- 保留作者語氣，不捏造軼事、觀眾反應、引言、效能數據或技術主張。
- 新增具時效性的技術主張時，查核第一手文件或原始碼並記錄版本／日期；區分已發布行為、提案、範例與假設。
- 所有提供或選用的圖片都依[圖片權利與標示](image-rights-zh-tw.md)查核。
- 修改時，動手前先對照目前的 profile 與專案記憶讀完整份簡報，並逐頁對照，不只看要求點名的頁面。針對某一頁或某一份簡報的回饋，通常描述的是會在別處出現的習慣。
- 講者用頁碼指定頁面時，先用該頁的標題覆述、確認對到哪一頁再動手；講者的頁碼可能來自較早的匯出，與目前版本差一兩頁。刪頁或大改之前一定要確認。回報時頁碼與標題一起給。
- 檢查通過不代表簡報完成；[觀眾審閱](review-zh-tw.md#觀眾審閱)通過才算完成。
- 排版偏好（例如數字怎麼寫、長標題在哪裡斷行）依目前的 profile；沒有 profile 時，依投影片語言的一般慣例。
- profile 是講者自己的偏好檔，取得方式見[專案記憶](memory-zh-tw.md#記憶的三層)。
  [Wei profile](../profiles/wei.md)只是範例，不是預設；只有它是目前的 profile 時才套用。

## 工具流程

使用外掛中的腳本建立獨立專案，將 `/path/to/ras` 換成外掛位置：

```sh
node /path/to/ras/scripts/ras.mjs init ./my-talk
cd my-talk
npm ci
npm run doctor
npm run build
npm run check
npm run export
npm run preview
```

初始化不會覆蓋已存在的目標目錄。後續指令都在簡報專案內執行。
`npm ci` 安裝固定版本的相依套件與 Puppeteer 瀏覽器，可能需要網路。
可用 `RAS_BROWSER_PATH` 指定既有、受支援的 Chrome／Chromium。
手動呼叫 Marp CLI 時請加上 `--no-stdin`；沒加的話，只要標準輸入是開著的管線，Marp 就會等它關閉，在非互動環境卡住。RAS 的建置已經加了。
預設情況下，版面檢查失敗時 `npm run export` 會中止，不產出 PDF。
在 `ras.config.json` 設定 `"allowExportOnCheckFailure": true`，即可在檢查失敗時仍產出 `dist/slides.pdf` 供審閱，但失敗訊號不會消失：`.ras/check.json` 與 `dist/verification.json` 的 `passed` 仍為 `false`，機器檢查狀態維持 `failed`（`ready` 不會變成 true），並印出含問題數量的警告，結束碼仍為 1。`just build` 會因這個結束碼中止，但 PDF 已經寫出。
專案自帶工具與鎖定檔，建置不依賴 AI 宿主。
來源格式見 [Marp 撰寫指南](marp-zh-tw.md)，驗證方式見[審閱與驗證](review-zh-tw.md)。

在簡報專案內執行 `npm run blog`，會用機械轉換（不呼叫模型、不連網）把 `slides.md` 轉成
`blog/index.md`：簡單的 YAML frontmatter（title、date，有設定才輸出 description）加上通用 Markdown。
標題層級會重新調整，`box` 程式碼區塊會拿掉 `«…»` 標記，指令註解會消失，講者備註則以
`<!-- note: … -->` 註解留在該頁內容之後，改寫時可以參考，但不會當成正文發出去。
`.columns` 等 raw HTML 版面與所有 `.credit` 會原樣保留；`hl` 定位框會刪除並印出警告。
引用的圖片會複製到相同的相對路徑。已存在的 `index.md` 不會被取代，除非加 `--force`
（只覆寫 `index.md` 與圖片）；`--out <dir>` 可指定其他資料夾。`--screenshots` 會在每一節最前面放該頁截圖，
取代原圖：目前有效的 `npm run check` 預覽會直接沿用，否則先執行 `check`，這會重建 `dist/` 並移除先前的 PDF。
輸出只是草稿：由 LAYER 改寫成文章、CHU² 交付；沒有渲染頁，所以 MASKING 不上場。轉換不等於事實、視覺或觀眾審閱；`sources.md` 的圖片授權是為簡報取得的，公開成文章前要重新確認。

要把既有簡報的工具更新到目前的 RAS 版本：

```sh
node /path/to/ras/scripts/ras.mjs upgrade ./my-talk          # 只列出變更
node /path/to/ras/scripts/ras.mjs upgrade ./my-talk --yes    # 實際寫入
```

升級只替換產生的工具檔（`scripts/`、`package.json`、`package-lock.json`、`justfile`、
`licenses/`、`README.md` 與複製進來的指南），並先把每個被替換的檔案備份到
`.ras/upgrade-backup-<時間戳記>/`；`ras.config.json` 只補上缺少的設定、`.gitignore`
只補上缺少的規則，既有內容不變。`package.json` 採合併而非覆蓋：RAS 設定 `scripts`、`engines`、
`type`、`overrides`、`version` 與自身相依套件的版本，你自己加的相依套件、script 與頂層欄位會保留。
若簡報有額外相依套件，`package-lock.json` 不會被覆蓋，輸出會提示執行 `npm install`。
`.gitignore` 裡舊的 `.ras/` 規則會換成 `.ras/*`，並重新納入 `reviews.json` 與 `memory.json`。投影片、brief、大綱、來源、審閱紀錄、佈景主題、素材與其他檔案一律不動。
新版 RAS 新增的審閱類型一開始是 `pending`，因此升級後的簡報在記錄該審閱前都不是 `ready`。

完成後若套件檔有變更，先執行 `npm ci`（輸出要求時改用 `npm install`），再執行 `npm run export`。

更新工具請使用 `upgrade`，不要從新初始化的簡報手動複製工具檔。
以 `npm run export` 結束碼為 0 確認結果。RAS 的修補版升級可能只改動
`package.json` 與 `package-lock.json` 裡的版本字串。

每場演講的專案放在使用者自己的簡報儲存庫或資料夾，一場演講一個目錄
（例如 `decks/<YYYY-MM>-<topic>/source/`，整個 RAS 專案放在其中），
不要放在演講主題所談軟體的儲存庫底下。直接把 `init` 執行到該位置，
規劃筆記放在專案內的 `planning/` 資料夾。產生的輸出（`dist/`、PDF）不提交。
提交與推送仍由使用者決定。

### 簡報目錄與投稿目錄

一場演講有簡報；一場徵稿有投稿目錄，投稿不需要簡報：

```text
<deck repo>/
  pitches/<YYYY-MM>-<event>/         投稿目錄：一場徵稿，沒有工具組、沒有 brief
    <talk>.md                        一個 talk 一份投稿檔，照表單原樣作答
    <another-talk>.md
  decks/<YYYY-MM>-<topic>/source/    一次上台一個簡報（完整的 RAS 專案）
    brief.md                         由錄取的投稿檔起草
    proposals/<conference>-<year>.md 只放錄取的那一份，複製進來
    outline.md  slides.md  sources.md ...
```

- 投稿目錄屬於一場活動（一次徵稿），每個 talk 一份投稿檔，以 talk 命名。裡面沒有 `brief.md`、沒有 `proposals/`、
  也沒有 `.ras/memory.json`。`cfp` 在那裡寫檔，不需要 `init`，只讀目前的 profile；
  `outline` 與 `create` 需要簡報目錄。命名為 `<YYYY-MM>-<event>`，月份取活動舉辦的月份；
  `pitches/` 裡已有其他活動目錄時，照它們的命名。`Deadline`、`Status`、`Submitted` 留在每份投稿檔內，
  因為同一場活動的兩個 talk 可能有不同的結果。
- 同一場活動的第二個 talk 放進同一個目錄。使用者確認是同一張表單、同一個議程軌、限制沒變後，
  `cfp` 可以讀前一份檔取表單結構，但答案要重新起草。
- 投稿錄取之後，`init` 一個新的簡報目錄，把錄取的那份投稿檔複製進簡報的 `proposals/<conference>-<year>.md`，
  並從它起草簡報的 `brief.md`（題目、聽眾、核心訊息，以及 Occasion 區塊；講話時間與問答時間分開寫）。
  使用者確認後，才換掉範例 brief。簡報必須自足，所以用複製、不引用外部檔案，投稿目錄維持原樣。
- 同一個 talk 投另一場活動：把前一份投稿檔複製到新活動的目錄，再依那場徵稿改寫。不引用其他目錄的檔案。
- 沒有徵稿的場次（受邀、內部分享）沒有投稿目錄：直接 `init` 簡報。
- 同一場演講再講一次：`init` 新的簡報目錄，從上一次簡報複製 `brief.md` 與 `outline.md` 當起點，
  並在 brief 加一行 `- Derived from: <上一次簡報的目錄>`。不引用其他簡報的檔案。

## 交付

檢視最新畫面，在來源或主題修正版面問題，再重建並確認結果。
無法完整檢查時，要明確說明範圍。機器檢查不等於視覺、事實或觀眾審閱。
以 `npm run status` 確認紀錄是否仍有效，依審閱規範留下實際觀察，不得把未執行的審閱記為通過。

交付 `slides.md`、`dist/index.html`、`dist/slides.pdf` 與驗證報告的連結，
說明修改、實際檢查、缺少的輸入與排練時間的不確定性。
繪製不會量測現場演講時間；發布或寄送簡報需要使用者另行指示。
