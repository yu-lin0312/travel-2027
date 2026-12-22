# 開發與維護慣例（NOTICE）

1. **所有固定資料集中於 `js/data.js`**
   - 更新航班、飯店、每日行程、三餐、預設行李／購物項目或打卡地點時，只修改 `js/data.js`，不要把數字寫死在 HTML 或 `js/app.js`。
   - 費用總覽的金額全部由 `js/data.js` 的明細動態加總產生。
   - 若原始資料缺少某項資訊（例如退房時間、住宿稅金額），請標記「資料未提供」，不要自行推測補填。

2. **視覺與介面原則（拼貼手帳 & 實體票券風）**
   - 介面圖示、和紙膠帶、登機證撕票缺口、郵戳與「済」印章統一使用 `js/icons.js` 中的 inline SVG，**禁止使用 Emoji**。
   - 顏色統一定義於 `css/style.css` 的 `:root` CSS 變數（北海道雪景藍為主色，福岡區段為柿子暖橘點綴，搭配牛皮票根與朱紅印章色）。
   - 不使用漸層（`linear-gradient`、`radial-gradient`、`conic-gradient`），方格紙底紋改用 inline SVG Data URI；卡片維持四邊完整閉合細框（不做單獨左粗框或上粗框）；無互動功能的元素不加 hover 效果。
   - Google Fonts（`Zen Maru Gothic`、`Noto Sans TC`、`DM Mono`）僅作排版強化，必須保留離線系統字體 fallback。
   - 登機證、郵戳、印章不得編造假登機門、假座位號或無意義裝飾標語。

3. **瀏覽器本機儲存（`localStorage`）**
   - 所有 key 必須加上 `trip2027_` 前綴（統一寫在 `js/storage.js`）。
   - `JSON.parse` 必須放在 `try/catch` 內，資料異常時退回預設值。

4. **相容性、版次與安全性**
   - 不使用 ES modules（`import`／`export`）或 `fetch`，確保直接以 `file://` 開啟也能正常運作。
   - 每次更新內容並推送到 GitHub Pages 時，同步更新 `js/data.js` 的 `meta.version`／`meta.updatedAt`，以及 `index.html` 引用 `css`／`js` 的 `?v=...` 參數，避免手機瀏覽器快取舊版內容。
   - 所有使用者輸入與動態文字在插入 HTML 前，必須經過 `escapeHtml`。
   - 所有檔案一律使用 UTF-8（無 BOM）編碼。
