#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');
const OUT_DIR = path.join(process.cwd(), 'docs', 'seo');
const OUT_FILE = path.join(OUT_DIR, 'title-audit.csv');

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind') continue;
      walkHtml(full, list);
    } else if (entry.name.endsWith('.html')) {
      list.push(full);
    }
  }
  return list;
}

function csvEscape(val) {
  const s = String(val ?? '').replace(/\r?\n/g, ' ').trim();
  if (s.includes(',') || s.includes('"')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function inferPrimaryKeyword(urlPath, h1) {
  if (urlPath === '/') return '机场推荐';
  if (urlPath.includes('2026-tizi-tuijian')) return '2026梯子推荐';
  if (urlPath.includes('2026-jichang-paihang')) return '2026机场排行榜';
  if (urlPath.includes('clash-jichang-jianrong')) return 'Clash机场';
  if (urlPath.includes('shadowrocket-xiaohuojian')) return '小火箭机场';
  if (urlPath.startsWith('/reviews/') && urlPath !== '/reviews/') return h1.split('（')[0].split('：')[0];
  return h1.split('：')[0].split('｜')[0].slice(0, 20);
}

const files = walkHtml(DIST);
const rows = [['URL', 'HTML Title', 'H1', 'Meta Description', 'Canonical', 'Primary Keyword', 'Status']];
const seenTitles = new Set();

for (const file of files) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  if (rel === '404.html') continue;
  const html = fs.readFileSync(file, 'utf8');
  const urlPath = rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, '');

  const title = (html.match(/<title>([^<]*)<\/title>/i)?.[1] || '').trim();
  const h1Raw = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] || '';
  const h1 = h1Raw.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1] || '').trim();
  const canonical = (html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)?.[1] || '').trim();
  const h1Count = (html.match(/<h1[\s>]/gi) || []).length;

  let status = 'PASS';
  if (!title || !h1 || !desc || !canonical || h1Count !== 1 || seenTitles.has(title)) {
    status = 'FAIL';
  }
  seenTitles.add(title);

  rows.push([
    `https://tizinews.homes${urlPath}`,
    title,
    h1,
    desc,
    canonical,
    inferPrimaryKeyword(urlPath, h1),
    status,
  ]);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, rows.map((r) => r.map(csvEscape).join(',')).join('\n') + '\n', 'utf8');
console.log(`Generated ${OUT_FILE} with ${rows.length - 1} pages.`);
