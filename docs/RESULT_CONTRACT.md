## 2026-12-17 專用候選分支

新連線契約見 [PROJECT_STATE](../PROJECT_STATE.md)。Google SDK v1 的 global 片段省略 location，本版沿用載入器明示 global，已由網路及日誌確認。由新 Default Start Flow 原生搜尋。SDK defaults 僅設定時區，請求移除殘留頁面與 Playbook，無補送。維持下方既有題答卡片、官方來源及查無結果判斷。

# 通用回答 normalized model

## FAQ true-zero display — 2026-10-19 candidate

`answer` 保留原始完整文字。只有完整符合已核定固定兩段 zero 文字（允許
換行、空行與各行首尾空白），且無 raw／parsed info card（含壞卡）、items、
來源、FAQ metadata、extension answer 或矛盾 parsed text，才加上
`isFaqZero: true`。完整 raw true-zero 存在時，parsed 可只含依原順序出現的部分文字片段；
片段須逐字符合原文（沿用換行／行首尾空白處理），額外、重複、逆序或矛盾
文字仍保守 fallback。沒有完整 raw 時，parsed-only 仍須完整符合固定兩段。Extension-only 文字不視為正式 zero 契約。
Renderer 再核對完整兩段文字，只替換第一段為核定文案，沿用 `appendText`
的「出租專區」連結。一般空結果／error／timeout／expiry 仍由既有 app／
transport 分流，不新增 retry 或查詢。此為待審候選，尚未部署；完整規格見
[2026-10-19 計畫](1999_FAQ_ZERO_RESULT_FRONTEND_COPY_PLAN_2026-10-19.md)。

```json
{
  "answer": "CX 回傳的主要文字（必要）",
  "items": [{"title": "官方原問題", "answer": "完整官方答案", "url": "https://tpctax.gov.taipei/..."}],
  "itemSource": "richContent 或 text；只供前端證據，不送 GA4",
  "leadingText": "原始開頭說明（optional）",
  "trailingText": "原始結尾及出租專區導引（optional）",
  "sources": [{"url": "https://example.org/", "title": "可省略"}],
  "faqMetadata": {"kind": "official1999Faq", "title": "明確 FAQ 標題", "url": "https://tpctax.gov.taipei/..."}
}
```

`answer` 保留完整原始 text string，不因逐筆呈現而改寫；沒有非空 answer
也沒有有效 items 才進入 empty state，不合成稅務回答。`items` 是 optional
1～5 筆 enhancement；存在時逐筆呈現，否則沿用完整 text renderer。
完整 card-only response 可呈現。沒有 FAQ metadata 仍是有效回答；有額外
來源才顯示一般「參考資料」。

## FAQ presentation adapter — 2026-10-09

既有 Production raw evidence 已確認 `responseMessages[].payload.richContent`
為巢狀陣列，每筆 `type=info` 的 `title` 是官方原問題、`subtitle` 是完整
答案、`actionLink` 是官方 URL。實際 SDK 的 `df-response-received` 保留
`detail.raw`；parsed shape 為 `type=customCard`、`richElements=[info,...]`。
依原順序優先取 raw cards，必要時取 parsed cards；不要求 backend 修改。
證據來源、SDK SHA 和 22 個封存 Production cases 的核對結果見
[FAQ presentation](FAQ_RESULT_PRESENTATION_2026-10-09.md)。

每筆同時需非空原題目、完整答案及 `safeUrl()` 通過且位於明確
`officialFaqOrigins` 的 absolute HTTP(S) URL。不從 diagnosticInfo、任意
metadata、官方 hostname 或網址 pattern 猜 FAQ。

存在 text 時先核對既有 envelope：固定 intro、1～5 個獨立 text 訊息／
array item、固定 outro、固定 Rental note。每個完整 FAQ block 必須逐字等於
`N. title\nsubtitle\nactionLink`，且 card 筆數一致；才採用 cards，避免 card
截短答案或隱藏額外文字。完整 cards 且沒有 text 時可直接建立 items。

cards 不可靠／缺少時，僅在相同已確認 envelope 和訊息邊界下，讀每個
block 的第一行連續題號及原問題、最後一行 safe official URL，全部中間
行保留為答案。**不在合併文字的數字或換行處猜分界**，因此答案自帶
`1.`／`2.` 或換行不會誤切。任何一筆不合格、未知 envelope、合併文字
或 0-result 都保留完整 text-first fallback，不丟內容、不造 FAQ。

逐筆 DOM 為 `ol.faq-results > li.faq-result`；每筆 `h3 > a` 使用原問題
作 link label、官方 URL 作 href，完整答案在 `.faq-result-answer`。
FAQ 來源末尾的裸 URL 不再另列；答案自身內容仍完整保留。原 intro、
outro 和 Rental guidance 放在清單外，Rental link label 為「出租專區」。
來源去重、安全 text node／最小 Markdown parser 仍適用；不用 `innerHTML`。
未知 text fallback 仍保留原字句與安全 linkify，不強制剝除無法辨識的網址。
新結果會清除舊 items／fallback／metadata；純 text 結果也移除 items CSS state。

## Extractor

1. 優先完整 raw `event.detail.raw.queryResult.responseMessages[].text.text[]`，所有 message／array item 按 response 順序以空行連接，保留原字句、編號與內部換行。直接 queryResult shape 同樣支援。
2. raw 無非空文字時才讀 Messenger `event.detail.data.messages` 的所有 `type=text`、string `text`。避免 SDK 只 parsed 第一段時漏掉後續 FAQ；不把 parsed/raw 重複合併。
3. 僅採用明確 citation message／citation list 或以下 versioned extension 的 sources。答案原文中的安全 HTTP(S) URL／Markdown link 可在答案內點擊；若該 URL 已在答案內呈現，不再重複列入下方一般「參考資料」。只有額外且未在答案內呈現的 structured source 才另列。沒有猜測來源 title；僅有額外 URL 時用實際 hostname 作 link label。
4. 不讀 diagnosticInfo 作 FAQ metadata，不從 active Playbook、question、官方 domain 或 URL pattern 推定 FAQ。

可選未來 extension：`responseMessages[].payload.universalAnswer`，`schemaVersion=1`，含 optional `answer`、`sources[]`、`faqMetadata`。只有主要 text 缺少時才採用 extension answer。這不是已觀察的 Production 契約，也不要求更改任何 CX resource。

舊單筆 `faqMetadata` card 仍需 versioned extension、明確
`kind=official1999Faq`、非空 title、absolute safe URL 且 origin 在明確
`officialFaqOrigins` allowlist；缺一即省略。逐筆 items 使用上面已驗證的
info adapter；items 存在時不重複顯示舊單筆 card。URL 必須 HTTP(S)，
不能含 username/password；拒絕 javascript/data／相對 URL。新增其他
response shape 必須先有實際 evidence，不猜欄位。

## Grounding 與呈現

已驗證歷史 Phase7C Drive archive `1bW4PwMhsAAZSilbqRTgYDWUug8_0bYa4`（SHA-256 `c9af5e71aaa30950dddd6e3ec0339d0a818bfd5b3549733bd277d915455436fc`）；其中 `041_response.json` 的 primary responseMessages 只有「銀錢收據之印花稅稅率為每件按金額千分之四計算。」文字，並無 FAQ title/source structured message。本輪沒有重新向 CX 查詢。

Renderer 仍禁止插入或執行 response HTML，但允許以 DOM node 安全呈現已明確核准的最小 Markdown 子集：`**粗體**` 與 `[連結文字](HTTP(S) URL)`；不使用 `innerHTML`，不執行任意 HTML／script，也不擴充圖片、表格等完整 Markdown。裸 HTTP(S) URL 保留安全自動連結。Markdown link 只顯示 link label，不顯示目的 URL 文字；相同 URL 若已在 answer inline 呈現，下方普通 sources 不重複顯示。每次新結果清除舊的 answer／FAQ／sources，只顯示最新 query；無完整 conversation transcript。metadata 驗證僅檢查格式與允許 origin，不宣稱 FAQ 存在或其內容已人工驗證。

## Messenger 與 session

Custom form → `df-messenger.sendQuery(query)` → `df-request-sent` mutates
requestBody.queryParams → `df-response-received` → normalized result。
每個 accepted text query 固定 `currentPage=config.faqCurrentPage` 與
`timeZone=Asia/Taipei`，明確刪除舊 currentPlaybook；SDK defaults 初始化／
每次 sendQuery 前／內部 recovery 後都設定相同參數，不在第一題後解除。
固定 resource 與 Production binding 見 `CX_BACKEND_FLOW_HANDOFF_2026-10-09.md`。

每題獨立 semantic search，最新 query/result 取代前次畫面，無聊天 transcript
或使用者 reset。Accepted boundary 清空輸入／counter，保留 submit handler
captured query 作標題；接受前失敗保留文字，新打的草稿不被晚到回答抹除。
GA4 與清空共用 accepted boundary；同 pending duplicate notification 只計一次。

任一時間只接受一個 request；timeout 不 retry，SDK 未 settle 前保持 locked，
晚到 response 不顯示。Session expiry 中斷 query，等 operation settle 後以
`startNewSession({retainHistory:false})` 技術恢復並重新設定 FAQ defaults，不重送
原問題。Recovery 無公開 UI／analytics event。沒有 entry_context 或 Rental
內部切換。零結果 fallback 是有效 backend text；service/timeout 不偽裝成零結果。

官方 API/event 參考（2026-10-07 閱讀）：

- https://docs.cloud.google.com/dialogflow/cx/docs/concept/integration/dialogflow-messenger/javascript-functions
- https://docs.cloud.google.com/dialogflow/cx/docs/concept/integration/dialogflow-messenger/javascript-events
- https://docs.cloud.google.com/dialogflow/cx/docs/concept/integration/dialogflow-messenger/html
- https://docs.cloud.google.com/dialogflow/cx/docs/concept/integration/dialogflow-messenger

Offline fixtures 不是稅務品質測試，不能證明 live SDK／Production 回答或路由；FAQ metadata fixture 明確標示合成。

## 安全呈現實作與測試 — 2026-10-08

`answerParts()` 是 normalization 的 inline URL 清單與 DOM renderer 共用的
最小 parser。它只建立文字、`strong` 與安全 `a` 節點；Markdown 連結中的
URL 可含成對括號，連結 label 可有粗體，粗體中可有安全連結。不建立巢狀
anchor。未閉合、不安全或空 label 的連結保留原文；`![image](URL)` 保留
原文，不載入圖片。不支援其他 Markdown 語法或 HTML 解譯。

安全裸網址保留原字串作 link label，href 依 `safeUrl()` 正規化；移除句末
標點與未配對的右括號時，標點仍保留為答案文字。所有 ordinary structured
sources 以同一正規化 URL 與 inline 清單比對，在 normalizer 和 renderer
兩處抑制重複項目；未重複的額外 citation 與 optional FAQ metadata 不變。
`answer` 原文在 normalized model 中保持完整，呈現時僅移除核准格式的 delimiters。

Node 與真實 Chromium DOM tests 覆蓋粗體／label／換行、裸 URL、去重、額外
structured source、惡意／未閉合目的 URL、raw HTML/script 不執行，以及後續
一般回答清除前次格式。Screenshot scenario 使用明確合成格式 fixture，
不代表 live 回答或稅務品質證據；歷史 session/reset/currentPlaybook regression
已由 2026-10-09 per-query currentPage／內部 recovery tests 取代。結果見 `NEXT_TASK.md` 與 `RENDERER_PARITY.md`。
