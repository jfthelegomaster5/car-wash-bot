// scripts/smoke.mjs —— 煙霧測試：檢查 build 產物同關鍵檔存在。
// 唔依賴任何測試框架，純 Node，一定跑得通。失敗就 exit 1 令 workflow 紅剔。
import { existsSync, readFileSync } from 'node:fs';

let fail = 0;
function check(name, cond) {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${name}`);
  if (!cond) fail++;
}

check('dist/ 存在', existsSync('dist'));
check('dist/index.html 存在', existsSync('dist/index.html'));
check('BACKLOG.md 存在', existsSync('BACKLOG.md'));
check('package.json 可解析', (() => { try { JSON.parse(readFileSync('package.json','utf8')); return true; } catch { return false; } })());

if (fail > 0) {
  console.error(`[smoke] ${fail} 項失敗`);
  process.exit(1);
}
console.log('[smoke] 全部通過');
