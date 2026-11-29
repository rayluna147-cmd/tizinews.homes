#!/usr/bin/env node
/**
 * TIZINEWS IndexNow 提交脚本
 * 用法：INDEXNOW_KEY=your_key node scripts/submit-indexnow.mjs https://tizinews.homes/reviews/guangnian-ti/ ...
 * 注意：密钥仅通过环境变量传入，绝不写入前端源码或公开仓库。
 */

import fs from 'node:fs';
import path from 'node:path';

const HOST = 'tizinews.homes';
const ENDPOINT = 'https://api.indexnow.org/indexnow';

let key = process.env.INDEXNOW_KEY;
if (!key) {
  const envPath = path.join(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8').replace(/^\uFEFF/, '');
    const match = content.match(/^INDEXNOW_KEY=(.+)$/m);
    if (match) key = match[1].trim();
  }
}
const urls = process.argv.slice(2).filter((u) => u.startsWith(`https://${HOST}/`));

if (!key) {
  console.error('错误：未设置环境变量 INDEXNOW_KEY。请在本地或 CI Secret 中配置。');
  process.exit(1);
}

if (urls.length === 0) {
  console.log('用法：INDEXNOW_KEY=xxx node scripts/submit-indexnow.mjs <url1> [url2 ...]');
  process.exit(0);
}

const payload = {
  host: HOST,
  key,
  keyLocation: `https://${HOST}/${key}.txt`,
  urlList: urls,
};

const res = await fetch(ENDPOINT, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
});

console.log(`IndexNow 响应状态: ${res.status} ${res.statusText}`);
if (!res.ok) {
  console.error(await res.text());
  process.exit(1);
}
console.log(`已提交 ${urls.length} 个 URL 至 IndexNow（注：提交不保证立即收录）。`);
