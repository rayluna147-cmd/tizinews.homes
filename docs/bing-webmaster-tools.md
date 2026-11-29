# Bing Webmaster Tools 与 IndexNow 配置操作文档

本文档用于指导 `https://tizinews.homes` 完成 Microsoft Bing Webmaster Tools（BWT）接入、Sitemap 提交、IndexNow 推送及日常 SEO 监测。

> 注意：提交 Sitemap 或使用 IndexNow 仅用于帮助搜索引擎更快发现和抓取 URL，不保证立即收录，也不构成任何排名加权。

## 1. 网站验证

1. 登录 [Bing Webmaster Tools](https://www.bing.com/webmasters)。
2. 添加站点 `https://tizinews.homes`。
3. 推荐使用 **DNS TXT 记录验证**（在 Cloudflare DNS 中添加 Bing 提供的 TXT 记录），或在 `src/layouts/BaseLayout.astro` 的 `<head>` 中添加 `msvalidate.01` Meta 标签。

## 2. Sitemap 提交

- 本站构建后生成的 Sitemap 索引地址为：
  `https://tizinews.homes/sitemap-index.xml`
- 在 BWT 左侧菜单选择 **Sitemaps** -> **Submit sitemap**，填入上述完整 URL。
- `public/robots.txt` 中已声明 `Sitemap: https://tizinews.homes/sitemap-index.xml`。

## 3. URL Inspection（URL 检查）

- 每次发布核心专题或新增品牌测评后，可在 BWT **URL Inspection** 中输入目标 URL，检查：
  - 是否允许 Bingbot 抓取；
  - 初始 HTML 是否完整包含正文与 H1；
  - Canonical 是否指向 `https://tizinews.homes/...`。

## 4. Site Explorer 与 Site Scan

- 使用 **Site Explorer** 定期查看已收录目录结构（`/recommend/`、`/reviews/`、`/brands/`、`/clients/`、`/routes/`、`/guides/`、`/news/`）。
- 每月运行一次 **Site Scan**，排查 404、重复 Title、缺失 Meta Description 或重定向链问题。

## 5. Search Performance、Keyword Research 与 Backlinks

- 在 **Search Performance** 中导出展示量、点击量与平均排名 CSV，定期同步更新到 `seo/keyword-map.csv`（严禁虚构数据）。
- 使用 **Keyword Research** 发现长尾需求，记录到 `seo/keyword-backlog.csv`。
- 在 **Backlinks** 中观察自然引用来源，登记到 `seo/backlink-log.csv`。

## 6. IndexNow 配置与使用

1. 生成 32 位随机十六进制密钥（例如 `openssl rand -hex 16`）。
2. 在部署环境或 `public/` 根目录放置 `<KEY>.txt`（文件内容为该密钥本身），**不要将密钥硬编码在前端 JS 中**。
3. 在本地或 GitHub Actions Secret 中设置 `INDEXNOW_KEY`。
4. 当新增文章、新增品牌、更新套餐或删除页面时，执行：

```bash
INDEXNOW_KEY=你的密钥 node scripts/submit-indexnow.mjs https://tizinews.homes/reviews/guangnian-ti/
```
