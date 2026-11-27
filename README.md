# 洗車王 — 每小時自動優化骨架（使用步驟）

## 呢個 zip 入面有咩
- `.github/workflows/auto-improve.yml` — 你貼嗰個完整版（只加 `npm ci || npm install` 同 push fallback）
- `package.json` — 含 `build` 同 `test:smoke`
- `scripts/build.mjs` — 零依賴 build（src → dist）
- `scripts/smoke.mjs` — 煙霧測試
- `scripts/improve.mjs` — 每輪拎一項 BACKLOG、寫 PROGRESS / REPORT
- `src/index.html` — 佔位首頁（之後換成你嘅 Three.js 遊戲）
- `BACKLOG.md` — 27 項改進清單

## 設定步驟（第一次做一次，約 10 分鐘）
1. GitHub 開新 repo（**Public** 免費／**Private** 都得），唔使㩒 Add README
2. 入 repo → `uploading an existing file` → 將呢個 zip 解壓後**所有檔同資料夾**拖上去 → Commit
   （注意：`.github` 係隱藏資料夾，要連埋一齊上；最穩陣係用 `git push`）
3. 頂部撳 **Actions** → 首次㩒 **I understand my workflows, go ahead and enable them**
4. 左邊揀 **Auto Improve** → 右邊 **Run workflow** → 㩒綠色掣
5. 等 2–5 分鐘 → 見到 **綠剔 ✅** 即係成功
6. 之後每小時第 17 分自動跑；你瞓 9 個鐘，醒嚟開 `PROGRESS.md` 就見到約 9 輪記錄

## 點知佢做咗咩
- `PROGRESS.md` — 每輪一行（第幾輪、時間、改咗咩）
- `REPORT.md` — 最新一輪報告
- `BACKLOG.md` — `[x]` 係做完，`[ ]` 係排緊隊

## 換成真正嘅 3D 遊戲
將你嘅 Vite/Three.js 專案放落 `src/`，再將 `scripts/build.mjs` 入面改成行你嘅 bundler（例如 `execSync('vite build')`），
同 `npm install` 加返 `three`、`vite` 等依賴。workflow 唔使改。

## 小提醒
- 免費額度：Public repo 無限；Private repo 每月 2,000 分鐘，每小時一輪約用得完，要留意。
- cron 係 UTC，香港 = UTC+8，`17 * * * *` 即係每個鐘 17 分（香港時間都係每小時一次）。
- 跑滿 12 輪會自動停低等你睇，想繼續就清走 PROGRESS.md 或改 `MAX_ROUNDS`。
- 公開 repo 60 日冇活動會停排程，呢個 bot 每輪有 commit，所以唔會中招。
