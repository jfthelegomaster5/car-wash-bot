// scripts/build.mjs —— 零依賴 build：把 src/ 複製到 dist/，保證一定成功。
// 之後你把真正嘅 Three.js 遊戲放落 src/，再喺呢度改成你嘅 bundler（vite build）就得。
import { cpSync, mkdirSync, existsSync, rmSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
if (existsSync('src')) {
  cpSync('src', 'dist', { recursive: true });
}
console.log('[build] done -> dist/');
