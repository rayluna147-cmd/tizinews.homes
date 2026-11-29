#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.join(process.cwd(), 'dist');
if (!fs.existsSync(DIST)) {
  console.error('错误：dist 目录不存在，请先运行 npm run build');
  process.exit(1);
}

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

const htmlFiles = walkHtml(DIST);
const titles = new Map();
const errors = [];
const allRoutes = new Set();

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  if (rel === 'index.html') allRoutes.add('/');
  else if (rel.endsWith('/index.html')) allRoutes.add('/' + rel.slice(0, -'index.html'.length));
  else allRoutes.add('/' + rel);
}

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/');
  if (rel === '404.html') continue;
  const html = fs.readFileSync(file, 'utf8');

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`${rel}: 缺少 <title>`);
  } else {
    const t = titleMatch[1].trim();
    if (titles.has(t)) {
      errors.push(`${rel}: 标题与 ${titles.get(t)} 重复 (${t})`);
    } else {
      titles.set(t, rel);
    }
  }

  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`${rel}: 缺少 meta description`);
  }

  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="https:\/\/tizinews\.homes\/[^"]*"/i);
  if (!canonMatch) {
    errors.push(`${rel}: 缺少规范的 canonical`);
  }

  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`${rel}: H1 数量为 ${h1Matches.length}（应为 1）`);
  }

  // 检查站内链接是否有效
  const hrefRegex = /href="(\/[^"#?]*)"/g;
  let m;
  while ((m = hrefRegex.exec(html)) !== null) {
    const href = m[1];
    if (
      href.startsWith('/pagefind/') ||
      href.startsWith('/_astro/') ||
      href.endsWith('.svg') ||
      href.endsWith('.xml') ||
      href.endsWith('.txt') ||
      href.endsWith('.css') ||
      href.endsWith('.js')
    ) {
      continue;
    }
    const normalized = href.endsWith('/') ? href : `${href}/`;
    if (!allRoutes.has(normalized) && !allRoutes.has(href)) {
      errors.push(`${rel}: 发现失效站内链接 ${href}`);
    }
  }
}

// 检查 robots.txt 与 sitemap-index.xml
if (!fs.existsSync(path.join(DIST, 'robots.txt'))) {
  errors.push('缺少 dist/robots.txt');
}
if (!fs.existsSync(path.join(DIST, 'sitemap-index.xml'))) {
  errors.push('缺少 dist/sitemap-index.xml');
}
if (!fs.existsSync(path.join(DIST, 'rss.xml'))) {
  errors.push('缺少 dist/rss.xml');
}

console.log(`已检查 ${htmlFiles.length} 个 HTML 页面。`);
if (errors.length > 0) {
  console.error('SEO 与链接检查发现以下问题：');
  for (const e of errors) console.error(' - ' + e);
  process.exit(1);
}
console.log('SEO、Canonical、唯一 H1、Sitemap、Robots 与站内链接检查全部通过。');
