# TIZINEWS｜梯子观察 (`tizinews.homes`)

中文梯子推荐、机场排行榜、品牌测评、套餐价格对比、客户端教程、线路与协议知识独立媒体平台。

- 正式域名：`https://tizinews.homes`
- 品牌口号：选之前，先看资料；买之前，先看测评。
- 技术栈：Astro 5 + TypeScript + Markdown + JSON 数据库 + Pagefind + Astro Sitemap + RSS

---

## 1. 本地开发与验证

```bash
npm install
npm run dev
```

完整校验（类型检查 + 内容字数检查 + 生产构建 + Pagefind 索引 + SEO 与站内链接检查）：

```bash
npm run verify
```

---

## 2. 如何新增品牌（动态扩展）

本站品牌数据库位于 `src/data/brands/`，通过 `import.meta.glob` 动态加载，**不限制品牌数量**。

新增品牌只需：
1. 在 `src/data/brands/` 新建 `<slug>.json`（参考 `guangnian-ti.json` 字段结构）。
2. 在 `src/data/packages/packages.json` 与 `src/data/packages/price-history.json` 追加对应套餐和建档记录。
3. 在 `src/content/reviews/` 新建 `<slug>.md` 独立品牌测评文章。
4. 运行 `npm run verify`，新品牌将自动生成详情页、进入品牌数据库、关联排行榜、关联套餐与优惠码、加入 Pagefind 搜索并更新 Sitemap。

---

## 3. 如何更新套餐价格与优惠码

1. 修改 `src/data/brands/<slug>.json` 与 `src/data/packages/packages.json` 中的最新价格、流量或优惠码。
2. 在 `src/data/packages/price-history.json` **追加**一条变更记录（记录 `oldPrice`、`newPrice`、`changedAt`、`note`），**切勿覆盖历史记录**。
3. 未经结算页独立核验折扣比例时，保持 `discountVerified: false`，不计算折后价。

---

## 4. GitHub 仓库与代码提交

```bash
git init
git branch -M main
git add .
git commit -m "feat: initial build of tizinews.homes"
git remote add origin <你的 GitHub 仓库地址>
git push -u origin main
```

---

## 5. Cloudflare Pages 部署配置

1. 登录 Cloudflare Dashboard -> **Workers & Pages** -> **Create** -> **Pages** -> **Connect to Git**。
2. 选择对应的 GitHub 仓库。
3. 填写构建配置：
   - **Framework preset**: `Astro`
   - **Production branch**: `main`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version**: 建议在环境变量中设置 `NODE_VERSION = 22`
4. 点击 **Save and Deploy**。

---

## 6. 域名绑定、DNS 与 HTTPS

1. 在 Cloudflare Pages 项目的 **Custom domains** 中添加 `tizinews.homes`。
2. 若域名已托管在 Cloudflare DNS，系统会自动配置 CNAME 记录并签发免费 Universal SSL 证书。
3. 在 Cloudflare SSL/TLS 设置中开启 **Always Use HTTPS** 与 **Full (strict)** 模式。
4. 建议将 `www.tizinews.homes` 通过 Redirect Rules 301 重定向至 `https://tizinews.homes`，保持 Canonical 统一。

---

## 7. Sitemap、Bing Webmaster Tools 与 IndexNow

- Sitemap 索引：`https://tizinews.homes/sitemap-index.xml`
- Robots 文件：`https://tizinews.homes/robots.txt`
- RSS 订阅：`https://tizinews.homes/rss.xml`
- 详细配置与日常操作流程见 [docs/bing-webmaster-tools.md](docs/bing-webmaster-tools.md)。
