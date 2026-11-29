#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

function stripFrontmatterAndNonProse(raw) {
  let text = raw.replace(/^---[\s\S]*?---\s*/m, '');
  // 移除代码块与行内代码
  text = text.replace(/```[\s\S]*?```/g, '');
  text = text.replace(/`[^`]+`/g, '');
  // 移除 HTML 标签
  text = text.replace(/<[^>]+>/g, '');
  // 移除 Markdown 链接 URL 部分，仅保留锚文本
  text = text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
  return text;
}

function countChineseChars(text) {
  const matches = text.match(/[\u4e00-\u9fff]/g);
  return matches ? matches.length : 0;
}

function scanDir(relDir) {
  const dir = path.join(ROOT, relDir);
  if (!fs.existsSync(dir)) return [];
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));
  return files.map((file) => {
    const full = path.join(dir, file);
    const raw = fs.readFileSync(full, 'utf8');
    const body = stripFrontmatterAndNonProse(raw);
    const cnCount = countChineseChars(body);
    return { file: `${relDir}/${file}`, cnCount };
  });
}

const reviews = scanDir('src/content/reviews');
const articles = scanDir('src/content/articles');

console.log('=== 品牌测评文章中文字数统计 ===');
for (const r of reviews) {
  console.log(`${r.file}: ${r.cnCount} 中文字符`);
}

console.log('\n=== 专题与百科文章中文字数统计 ===');
for (const a of articles) {
  console.log(`${a.file}: ${a.cnCount} 中文字符`);
}

console.log(`\n总计：${reviews.length} 篇品牌测评，${articles.length} 篇专题文章。`);

let failed = false;
for (const r of reviews) {
  if (r.cnCount < 4500) {
    console.error(`[警告/未达标] ${r.file} 正文仅 ${r.cnCount} 中文字符（目标 4500–5500）`);
    failed = true;
  }
}

if (failed) {
  process.exit(1);
}
console.log('内容字数检查通过。');
