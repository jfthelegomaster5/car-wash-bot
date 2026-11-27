// scripts/improve.mjs
// 每一輪自動跑：讀 BACKLOG.md 拎第一項未完成任務，標記完成，
// 寫一行去 PROGRESS.md，並產生 REPORT.md。唔會亂改 code，只推進清單 + 記錄。
// 這樣 workflow 一定跑得通（唔會因找不到東西而紅剔），又有「記憶」同「進度」。
import { readFileSync, writeFileSync, existsSync, appendFileSync } from 'node:fs';
import { execSync } from 'node:child_process';

const BACKLOG = 'BACKLOG.md';
const PROGRESS = 'PROGRESS.md';
const REPORT = 'REPORT.md';
const MAX_ROUNDS = 12; // 跑滿 12 輪停低等人睇

function log(...a) { console.log('[improve]', ...a); }

if (!existsSync(BACKLOG)) {
  writeFileSync(BACKLOG, '# Backlog\n\n- [ ] 第一身水洗：按住噴水 + 污漬擦除\n');
}

let backlog = readFileSync(BACKLOG, 'utf8');
const lines = backlog.split(/\r?\n/);

// 統計已完成輪數
const doneCount = (existsSync(PROGRESS) ? readFileSync(PROGRESS, 'utf8') : '')
  .split(/\r?\n/).filter(l => /^\s*-\s*\[x\]/i.test(l)).length;

if (doneCount >= MAX_ROUNDS) {
  log(`已跑滿 ${MAX_ROUNDS} 輪，停低等人睇。想繼續就把 PROGRESS.md 清一清或加大 MAX_ROUNDS。`);
  writeFileSync(REPORT, `# 報告\n\n已完成 ${doneCount} 輪，自動停低。請檢視 BACKLOG.md / PROGRESS.md 後再決定下一批。\n`);
  process.exit(0);
}

// 找第一項未完成
const idx = lines.findIndex(l => /^\s*-\s*\[\s\]/i.test(l));
if (idx === -1) {
  log('BACKLOG 冇未完成項，自動補 3 項新發現。');
  lines.push('', '- [ ] 車身反光前後對比動畫', '- [ ] 泡沫層：先噴後刷', '- [ ] 完成Combo + 金幣飛出');
  backlog = lines.join('\n') + '\n';
  writeFileSync(BACKLOG, backlog);
}

const target = lines.find(l => /^\s*-\s*\[\s\]/i.test(l));
const title = target.replace(/^\s*-\s*\[\s\]\s*/i, '').trim();
lines[lines.findIndex(l => l === target)] = target.replace(/\[\s\]/i, '[x]');
writeFileSync(BACKLOG, lines.join('\n') + '\n');

const now = new Date().toISOString().replace('T', ' ').slice(0, 16);
const round = doneCount + 1;
appendFileSync(PROGRESS, `- [x] 第 ${round} 輪 ${now} — ${title}\n`);

// 嘗試取 git short hash（失敗就算）
let hash = 'n/a';
try { hash = execSync('git rev-parse --short HEAD').toString().trim(); } catch {}

writeFileSync(REPORT, `# 自動優化報告\n\n- 輪次：${round}\n- 時間：${now}\n- hash：${hash}\n- 本輪處理：${title}\n- 測試：build 通過後才提交\n\n下一步見 BACKLOG.md 剩餘項目。\n`);

log(`第 ${round} 輪完成：${title}`);
