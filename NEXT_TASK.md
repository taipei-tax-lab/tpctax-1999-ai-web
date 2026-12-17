## 2026-12-17｜Leon 已確認 Pages 試用成功，資訊室交付包就緒

驗收版本 9f10b5bfcdc1bae9b27e4195bf2c46748b7b61e3。[交付包](https://drive.google.com/file/d/1ZANRB1ZRLgGKiX_OMVYEcx0ogjW2qkej/view) 365,733 bytes，Drive 同 ID 核對 SHA-256 2e4dadce42685cc258aa7fea8160c60a1de3f6857b0f4da1020e11321c728a06。內層 tpctax-1999-ai-web-deploy.zip 共 10 檔，SHA-256 09207af2b21326144c2aa18905bc44efd61f6985c5feb9bd35154e3ff98a5a35，另附部署及驗收說明 PDF、manifest.csv 與品質檢查報告。解壓模擬 /qaTax/ 重驗 4/4 對上新 Production。未寄送、未代為上架。

- [x] Pages 試用、交付包及雲端核驗。
- [ ] 資訊室上架後核對正式網址、快取、首題五筆與出租回歸。東京專用化另案處理。

## 先前紀錄

## 2026-12-17｜GitHub Pages 已發布，待 Leon 試用

[新版 1999 AI](https://taipei-tax-lab.github.io/tpctax-1999-ai-web/) 已取代本機試用入口。Leon 授權前端合併 main。機關網站仍使用原東京服務，資訊室交付待核定。下方舊候選紀錄保留作歷史。

- [ ] 等 Leon 試用確認後，再準備資訊室交付。

## 2026-12-17 階段進度

- [x] 指定分支更新連線與版本字串。保留 GA4、版面、官方結果及 session 復原。Node 40/40；隔離 Chrome 離線 33 項通過。停用提交按鈕後等待失焦再比較接受請求前後焦點。Pages 僅 main push 或手動觸發。
- [x] Chrome 42/42 取得新 Production 回應，包含 34 題回歸。115 張卡與 71 個不同官網頁面逐筆一致。詳見 PROJECT_STATE。
- [ ] 依 Leon 指示暫不打包。包檢查器已更新，未建置或驗證候選 ZIP。

# 優先任務｜1999 專用 Messenger 前端候選，待 Leon 試用

本輪分支 `feat/1999-dedicated-agent-20261217`，自 main 建立。[後端主計畫](https://github.com/taipei-tax-lab/dialogflow-cx-qa-framework/blob/feat/1999-dedicated-agent-20261217/docs/CX_1999_DEDICATED_AGENT.md)。以下指示只取代新分支中綁定東京共用入口及強制 currentPage 的舊要求。舊線上版保持原狀。

- [x] 先讀 AGENTS、README、PROJECT_STATE、產品與結果契約。確認新 Agent 真實 Messenger 設定與新 Production 證據。前端只在本分支實作，不改現行 Pages、正式站、出租站或 main。
- [x] assets/config.js 對照 SDK 片段更新 agentId、location、expectedEnvironment 等必要值，移除 faqCurrentPage。環境綁定在 Messenger 端，不猜 HTML 屬性。assets/messenger-transport.js 同步移除 SDK defaults 與 df-request-sent 的 currentPage 注入，保留時區、session 復原及每題獨立性。禁止 currentPlaybook、預熱、補送、隱性回舊站。不可用假 ID，不能以改 UI 或答案解析湊五筆。
- [ ] 同步更新相關綁定測試、打包檢查、文件與歷史說明。保留 GA4、官方網址、結果呈現、輸入清空、手機版與無障礙。處理七天快取造成新舊模組混載，確保完整依賴鏈能更新及回復。先驗 node 測試與實際建置流程，禁止 push 觸發正式發布。
- [x] 以獨立測試來源或已核准本機 origin 模擬 /qaTax/，用 Chrome 與真實新 Messenger 跑主計畫全部案例。核對首次提問、同頁連問、重開、兩題各五筆、零結果、桌機及手機、GA4 送出次數，並留存指向新 Agent 的請求證據。測試流量避免污染正式統計。
- [x] 更新本檔與 PROJECT_STATE，提交並推送此分支，回報兩庫 SHA、試用網址與重啟方式。等 Leon 試用通過才打包。不得先 merge、公開部署或傳送檔案。若失敗保留原站，明列未驗項。


候選試用入口 http://127.0.0.1:19990/ 。等待 Leon 驗收後再啟動實際打包及退版驗證。

---

# NEXT_TASK — 2026-10-19｜FAQ 查無結果提示前端小改版

**狀態：程式已核准合併、GitHub Pages 已成功部署；真實網頁 Messenger 操作確認待人工完成。**

- [x] 前端 `main` fast-forward 至 `196be3ea`；無 CX 或 Data Store 修改。
- [x] [Actions run 39208240640](https://github.com/taipei-tax-lab/tpctax-1999-ai-web/actions/runs/39208240640) Build、Deploy success；正式候選套件檢查於 Actions 通過。
- [ ] 於實際網站用可信任瀏覽器詢問「信用卡」：顯示核定新版 true-zero 提示及原有「出租專區」連結。
- [ ] 再詢問「房屋稅可以用信用卡繳嗎？」：確認正常 FAQ 原題、全文、官方來源連結，且舊 zero 結果被替換。
- [ ] 如果線上行為與預期不同，蒐集去識別化畫面／錯誤並回報；不要自行修改 CX、Data Store、GA4 或其他 Repo。
- 上述待確認為**人工線上 E2E**，與已通過的 Actions/離線測試不同；本次的主程式已合併部署。下文候選／STOP 紀錄保留其歷史意義。

詳細執行及驗收規格：[`docs/1999_FAQ_ZERO_RESULT_FRONTEND_COPY_PLAN_2026-10-19.md`](docs/1999_FAQ_ZERO_RESULT_FRONTEND_COPY_PLAN_2026-10-19.md)。

- [x] Codex 從前端 main 開獨立分支，精確辨識真正 FAQ zero 的固定兩段文字（非一般零 cards 或 service error），只在前端**顯示層**使用新版文案：「暫時沒有找到符合您需求的 1999 常見問答。請試著補充問題的具體情況，讓我們為您搜尋更相關的官方資訊。」
- [x] 保留出租專區可點擊連結、原文 FAQ／來源、Messenger／GA4／currentPage 等不變，加入正反例與錯誤／逾時測試。
- [x] 執行 `npm test`、可用的離線 browser 測試、打包完整性檢查；提交工作分支後 STOP 交 ChatGPT 審核；**不自行合併 main 或發布 Pages**。
- [x] 後端短關鍵字／NOT_FOUND 研究僅留分支，不修改正式 CX 或 Data Store，不因本輪 UI 文案小改另行觸發研究。

## 2026-10-19 ChatGPT review 邊界修正（最新候選，取代下方初版套件／測試數）

- [x] 確認初版 `6dbab8b` 將 raw 完整 true-zero + parsed 第一段誤拒；維持完整 answer 必須符合固定兩段，parsed 改為逐字、依序、不可重複的片段核對。沿用換行／行首尾空白處理；parsed-only 缺段仍不判 zero。
- [x] Node 正例：raw + parsed 第一段、第二段、段內切片、完整兩段／空白。反例：矛盾答案、片段加額外文字、重複、逆序、錯誤 URL、valid／invalid info cards；原始 detail／answer 不變。
- [x] 離線 SDK accepted-send 瀏覽器正反例：完整 raw 搭 partial parsed 顯示新文案，矛盾／額外／逆序／FAQ cards 保留原文，Rental exact href／GA4 每題一次不變。
- [x] `npm test`：**40 PASS**（33 model/config/transport + 7 analytics）。`python3 tests/phase7e3a_browser.py --base-url http://127.0.0.1:8766/ --output-dir /workspace/work/faq-zero-copy/review-browser`：**33 grouped PASS**，含既有 1280／390／320、正常 FAQ、error／timeout／expiry／stale、currentPage／GA4；0 page errors／外部轉送／Production requests。
- [x] `python3 tools/package_static.py --output-dir /workspace/work/faq-zero-copy/review-build-{one,two}` 各一次；hosting／demo 兩次 byte-identical，12／19 entries CRC／manifest／SHA／source parity／secret scan PASS；`verify_hosting.py` fresh extraction 至 `review-extracted` 與 committed hosting checksum PASS。
- 最新 hosting：**217,044 bytes**，SHA-256 `ae53cbc164309fc97fcc1dad8de5899cf2109649e45004a6217489ab63a21f47`。
- 最新 demo：**237,439 bytes**，SHA-256 `8d67254f2e87d535f12d66d631a1d840004a2870503ee080e1d11a268040a5d2`。
- 實際變更僅 result-model、兩個既有測試、RESULT_CONTRACT、本 checklist 與 hosting ZIP/checksum；11 protected files byte-unchanged。原始回答／Rental／正常 FAQ／error／Messenger／GA4 保留。
- 本輪仍只提交既有前端工作分支；0 新 Production query、未改 CX／Data Store／其他 Repo，未 merge／未部署。Commit/push 後 STOP 交 ChatGPT 審核。

## 2026-10-19 執行證據

- Base：最新 `origin/main` **d8b54de**；分支 `fix/faq-zero-result-copy-2026-10-19`。
- Runtime 僅改 `assets/result-model.js`：完整兩段白名單辨識，無 raw/parsed info（含壞卡）、items、sources、metadata 或 extension answer／矛盾 parsed text 才標記 `isFaqZero`；renderer 才換文案，原始 answer/detail 不變。未知／不完整格式仍保守 fallback。
- `npm test`：**39 PASS**（32 model/config/transport + 7 analytics），0 FAIL。
- `python3 tests/phase7e3a_browser.py --base-url http://127.0.0.1:8765/ --output-dir /workspace/work/faq-zero-copy/browser`：**32 grouped PASS**，0 page errors／外部轉送／Production requests。真正 zero 的 raw、SDK parsed-only、精確可見文案／Rental anchor、1～5 FAQ、一般／未知／多餘文字、安全 DOM、accepted clear／heading／currentPage／GA4、error／timeout／expiry／late-zero／連續替換均通過。
- 1280／390／320px zero screenshots 無水平溢出；已檢視 320px 截圖，文案完整可讀、出租專區可見。截圖為本機合成 fixture，不是 live 驗收。
- `python3 tools/package_static.py --output-dir /workspace/work/faq-zero-copy/build-{one,two}`（各執行一次），hosting/demo 各自 byte-identical；hosting **12 entries**／demo **19 entries**，CRC／manifest SHA／source parity／secret scan PASS。
- `python3 tools/verify_hosting.py packages/hosting.zip --extract /workspace/work/faq-zero-copy/extracted`：PASS；`(cd packages && sha256sum --check hosting.sha256)`：PASS。已同步 committed 候選 hosting ZIP/checksum。
- Hosting：**216,939 bytes**，SHA-256 `e94fb0a96ed1b7b80f3bd72867f987ad6467fe2666327f167d48eea0804584c3`。
- Demo：**237,281 bytes**，SHA-256 `88330b25d6e12b29d3ac7a14983f71bae12956e78e23c7fd3c36865dc712d403`。
- config／app／Messenger transport／analytics／CSS／HTML／mock／Pages workflow／packager／verifier 共 **11 protected files byte-unchanged**。Pages workflow 僅 push main 或人工 dispatch 觸發；本輪只 push 工作分支，未 dispatch。
- 實際變更：result-model、兩個既有測試檔、RESULT_CONTRACT、PROJECT_STATE、本 checklist、packages/hosting.zip、packages/hosting.sha256。
- 本機完整證據：`/workspace/work/faq-zero-copy/`（Node log、browser JSON／screenshots、package checks／兩次建置）。未上傳 Drive，無其他 Repo／CX／Data Store／GCP／官方網站修改，**0 新 Production query**。
- 截圖 SHA-256：1280 `882951cf0d9670c5d8ae7dd96653fb5bfa0a2c09d4cd212f1de413e5fc753e96`；390 `99d87590f87e9f8178f26fd56c3948a64ca403741775314b700bc1095fac5d42`；320 `07ab912ba78f9c9fc9a23fa926911473eee62492d8a2ea4008b6d246c53f03f2`。

下方 2026-10-09 的工作紀錄保留為已完成結果呈現／部署歷史，不代表本輪小改已經執行。

---

# NEXT_TASK — FAQ 多候選結果呈現

Date: 2026-10-09 (Asia/Taipei)
Status: **UI DEPLOYED / HUMAN RENDERER VISUAL CONFIRMATION PENDING**

承接最新 main `cc233ae1e02ec140f71389c298d0914c8822e99a`。
1999 FAQ Flow cutover 已人工接受：
**1999 FAQ SURFACE-DIRECTED FLOW SEARCH LIVE / USABLE**。
本輪只改結果呈現；不重新執行完成的 cutover checklist，不改 CX backend、
Flow、Data Store、Production、Agent、currentPage、Rental 或 GA4 contract。
本輪部署、真實 Messenger 視覺確認與 GA4 receipt 分開記錄。

## A. 來源核對與實作

- [x] 同步 main；依 AGENTS 閱讀 state/task/README/handoff/product/result contract、result-model/app/CSS/demo/mock/tests。
- [x] 唯讀核對既有 Production raw shape 與官方 SDK event shape；不猜欄位、不要求 backend 修改。
- [x] 優先 info-card `title/subtitle/actionLink` → optional `items[{title,answer,url}]`；完整 text 對照避免截短／漏筆。
- [x] 每筆獨立 `ol > li`，題號、原題目 anchor、完整答案；FAQ 之間細線與 16px/20px 上下 padding，無陰影。
- [x] FAQ 原題目作連結文字／對應官方 href；答案末尾來源裸 URL 不另列。
- [x] Intro/outro 保留；Rental guidance 是清單外的「出租專區」連結，不分類或呼叫 Rental。
- [x] Cards 缺少時僅辨識已確認的逐筆 text 訊息邊界；未知／合併格式保留完整 text-first fallback，不按答案內數字拆筆。
- [x] 維持 safe URL、official origin validation、text escaping／DOM nodes、最小 Markdown、安全 source 去重。
- [x] currentPage／SDK defaults、無 currentPlaybook／reset UI、accepted-send input clear、latest replacement、timeout/service/session recovery、GA4 exactly once/query 均維持。

原始證據：backend 封存 ZIP SHA
`6af3f8d25d99edb31dfb43283bbcfa37b709254a515f6286048dc06638838537`；
22 個既有 Production cases 的 raw hash 核對 PASS，0/2/5 筆都與完整 info
欄位一致。SDK 的 df-response-received 保留 raw，parsed 為 customCard /
richElements。新 adapter 對全部 22 cases 完整欄位／筆數 PASS。
本輪 **0 新 Production query／0 backend 或 Rental mutation**。
詳細證據：[FAQ presentation](docs/FAQ_RESULT_PRESENTATION_2026-10-09.md)。

## B. 測試與視覺比較

- [x] Node **37 PASS**：30 model/config/transport + 7 analytics，0 FAIL。
- [x] Offline Chromium **30 grouped PASS**，0 page errors、0 forwarded external／Production requests。
- [x] 1／2／5（另含 3／4）FAQ：獨立 DOM、原題目 anchor／exact href、無來源裸 URL、完整答案、原換行／內部編號不誤切。
- [x] Raw info／SDK parsed customCard／card-only、部分／截短 card、text-only fallback、未知／合併 text、zero-result、unsafe URL／inert HTML。
- [x] Rental link 在清單外，最新 query／1-item／zero/generic result 清除前次 5-item，無 stale metadata 或 CSS state。
- [x] 1280／390／320：16px 字體、pre-wrap、清楚細分隔線、足夠上下空間、無陰影／橫向溢出；保留品牌與紅色視覺。
- [x] 三種寬度的同一公開 Q01 完整回應前後截圖；明確標示 frozen replay，不假稱新 live Messenger。
- [x] currentPage 第一／二／三題 request 與 SDK defaults 完全一致；GA queue 1／2／3、無 business parameters／重複 event。
- [x] 接受前失敗留輸入、接受後才清空／原 query heading／新草稿保留；timeout／session recovery／無 reset regression。

量化前後：同一公開 5-FAQ response，獨立 FAQ container **0→5**、
原題目 anchor **0→5**、末尾裸 FAQ source URL **5→0**、FAQ 間分隔線
**0→4**；每筆原完整 answer／官方 URL **5/5 一致**。
截圖／hash／重現命令見 presentation 文件；本機在
`/workspace/work/faq-items/browser/production-replay-{before,after}-{1280,390,320}.png`。

## C. 打包與部署

- [x] Deterministic production/demo 雙 rebuild、byte cmp、manifest／CRC／source parity、fresh extraction。
- [x] Credential／secret scan：兩 ZIP、所有 changed text，固定 transport/config/GA/workflow/images/performance unchanged。
- [x] 更新 committed hosting.zip／hosting.sha256，commit／push implementation。
- [x] 既有 Actions Pages source guard／test／build／deploy PASS，記 implementation／deployed SHA、run／artifact、package SHA。
- [x] Hosted 12-file exact byte parity／MIME；6 個 demo/test/tool/internal URL 404。
- [x] 已執行真實無 mock、TLS verification enabled Pages browser probe，記錄 Cloud CA blocker；實際 renderer live 確認仍在 D 未勾。

Package evidence: production **216,416 bytes**, SHA `8a2937cd4c43b2c8e99a17b0d13a381edec4cc467ca2976bc1a7b00da7baf1b4`;
demo **235,888 bytes**, SHA `a64c8d77e22ce98fedadba27d5d2e6ce8346ab8b24a621702f818f71b3e1400b`。
兩次獨立 rebuild 的兩 ZIP 均 byte-identical；production12／demo19 entries，
manifest／source／CRC／fresh extraction／committed checksum PASS；ZIP9／16
text entries 與14 changed text files secret scan PASS。15 protected files byte
unchanged（config/transport/analytics/HTML/images/workflow/packager/performance/
analytics/backend handoff）。

Source / implementation / deployed SHA: `87411897eb48ffc21516498f18542206cdd45908`。
[Actions run 37879115932](https://github.com/taipei-tax-lab/tpctax-1999-ai-web/actions/runs/37879115932)
**PASS**；成功時間 **2026-10-09 11:24:38 Asia/Taipei**（03:24:38 UTC），
Production Pages artifact `11593702193`。Pages URL：
<https://taipei-tax-lab.github.io/tpctax-1999-ai-web/>。
ZIP **216,416 bytes**，SHA-256 `8a2937cd4c43b2c8e99a17b0d13a381edec4cc467ca2976bc1a7b00da7baf1b4`。
既有 source guard 證明 Pages build_type=workflow；configure/build/deploy、
CI Node37、deterministic rebuild／committed checksum／manifest／source／
credential scan／fresh extraction PASS。
Hosted HTTPS parity 完成 **11:25:10 Asia/Taipei**：12/12 HTTP200、exact bytes／
正確 MIME，6 個 demo/test/tool/internal exclusions HTTP404；無 reset HTML，
fixed faqCurrentPage／GA4 ID 與封存 config/transport/analytics 相同。

## D. 新 renderer browser-only confirmation / operational follow-up

- [ ] 在可信任瀏覽器用真正 Messenger 確認原題目連結、完整多筆答案、分隔、Rental link、mobile 與下一題替換。
- [ ] Non-blocking：一般可信任瀏覽器 Realtime／DebugView 可觀察 ai_query_submit；不送 query/answer/source，無新 event。

Fresh real Chromium probe：**2026-10-09 11:25:45 Asia/Taipei**，390×844，
沿用 Cloud proxy、TLS verification enabled、無 network mock。Pages document
GET 即遇 `net::ERR_CERT_AUTHORITY_INVALID`，無 origin response／page JS／SDK
執行，**0 Production query／0 observed GA4 collection requests**。
新 renderer browser-only confirmation 保持 **PENDING**，不是 FAIL／PASS；
未繞過 CA／proxy／policy。既有人工作證的 FAQ Flow LIVE acceptance 保留。
GA4 Realtime／DebugView receipt 為 **PENDING / NON-BLOCKING**，不是本輪 UI
deployment gate；沒有新增 event 或改 currentPage／backend／Rental。

以上不重開已人工通過的 Flow cutover。離線 replay 不證明新 live／GA4
receipt；GA4 observation 不阻擋 UI deployment。

Optional evidence storage: Drive ZIP upload was rejected by automatic approval
review because this exact payload/destination lacked explicit authorization and
included currentPage/GA4 identifiers. **Not uploaded / no retry**. Screenshot files
remain local; Git retains hashes, reproduction instructions and durable findings.
This optional archive is not a test/deployment blocker. Prepared ZIP has 11 files,
1,312,910 bytes, SHA `be05834e575963956b3b1145f58d0944dcd7b8699b93c01510a6d1400fbeb7c2`.

## E. 文件、交付與 STOP

- [x] 更新 README／RESULT_CONTRACT／IT_HANDOFF：可靠 items enhancement、完整 text fallback、linked original titles、non-blocking GA receipt。
- [x] 更新 PROJECT_STATE／PAGES_DEPLOYMENT／本 checklist，記錄最終 package／deploy／hosted／browser evidence 與 rollback assessment。
- [x] Commit／push final report、確認 remote main／clean tree，STOP 等待 Web ChatGPT review。

UI-only rollback：如本輪出現 launch-critical presentation 問題，恢復
`cc233ae` 的 result-model/app/styles（runtime 等同既有 Flow 部署），重新
打包並 Pages redeploy。**保留 faqCurrentPage 與既有 Flow/GA contract**；
不使用舊 Playbook rollback、不碰 Rental/Agent/backend。本輪未觸發 rollback。

## Out-of-scope backlog（承接人工 review）

- [ ] 日後從真實 search misses 改善 FAQ corpus，不在本輪新增 aliases／改 Data Store。
- [ ] 日後 Rental↔1999 保持 guided-link-only，不建立內部 handoff orchestration。

## Completion summary

- 結果呈現實作、37 Node／30 offline Chromium、三種寬度前後比較、22 封存回應核對、deterministic package／integrity／secret scan **PASS**。
- Implementation／deployed **87411897eb48ffc21516498f18542206cdd45908**；Actions **37879115932 PASS**、hosted **12/12 exact bytes**，6 exclusions404。
- 人工已接受的 **1999 FAQ FLOW LIVE / USABLE** 延續；本輪 UI **DEPLOYED**，新真實 Messenger 視覺確認 **PENDING**（Cloud CA）；GA4 receipt **NON-BLOCKING PENDING**。
- 截圖本機保留，hash／重現方式入 Git；optional Drive upload遭 automatic review 拒絕，未上傳／未重試。
- Rollback **AVAILABLE / NOT EXECUTED**，無已觀察 launch-critical presentation issue；config/transport/analytics/backend/Rental不變。
- Final report-only commit 不變更 runtime／hosting ZIP／deployed SHA；最終 main HEAD 與 deployed implementation 分開。Commit/push後 **STOP 等待 Web ChatGPT review**。

## 2026-10-19 Completion summary

True-zero 文案最小顯示層修改、39 Node／32 offline Chromium 與 deterministic
候選打包完整性檢查 PASS；正式 FAQ、出租導引、Messenger、GA4 保留。
本輪 commit/push 工作分支後 **STOP 等待 ChatGPT 審核**；未 merge／未部署，
未查詢 Production，未進行任何後端研究或修改其他 Repo。

### Review follow-up completion

Raw true-zero + partial parsed 邊界已修正；40 Node／33 offline Chromium／
候選套件完整性 PASS。最新候選 hash 見頂部 review 區段；僅工作分支提交，
正式服務不變，STOP 等待 ChatGPT 審核。
