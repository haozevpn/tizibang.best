# Bing Webmaster Tools 与 IndexNow 接入及抓取索引状态记录

更新时间：2026-12-19（UTC+8）  
适用站点：`https://tizibang.best`

> **合规与预期声明**
> - **IndexNow 提交成功（HTTP 200/202）不代表已经被 Bing 收录或建库**，仅表示变更 URL 已成功送达搜索引擎待抓取通知队列。
> - **XML Sitemap 存在且无错误不代表已经获得任何搜索排名**，抓取、索引与排序取决于页面质量、真实意图满足度及搜索引擎独立评估。
> - 本文档及全站优化工作**不对搜索排名位置或自然流量做任何承诺**。

---

## 一、Bing Webmaster Tools 接入准备状态

| 项目 | 当前状态 | 说明 / 位置 |
|---|---|---|
| 站点主域名与 HTTPS 规范化 | 已就绪 | `https://tizibang.best`（[`astro.config.mjs`](../astro.config.mjs) `trailingSlash: 'always'`） |
| `robots.txt` Bingbot 策略 | 已线上就绪（HTTP 200） | [`public/robots.txt`](../public/robots.txt) 显式允许 `Bingbot`、`OAI-SearchBot` 等抓取并声明 Sitemap |
| XML Sitemap 索引 | 已线上就绪（HTTP 200） | `https://tizibang.best/sitemap-index.xml` → `sitemap-0.xml`（当前本地新构建为 173 个可索引规范 URL，均带真实 `lastmod`） |
| 所有权验证 Meta 钩子 | 已代码预埋（待填验证码） | [`BaseLayout.astro`](../src/layouts/BaseLayout.astro) 支持通过环境变量 `PUBLIC_BING_VERIFICATION` 或 [`SITE.bingSiteVerification`](../src/data/site.ts) 输出 `<meta name="msvalidate.01" ...>` |
| 所有权验证 XML 文件 | 未放置（线上当前返回 HTTP 404） | 如需 XML 验证，需从 Bing Webmaster Tools 下载 `BingSiteAuth.xml` 放入 `public/` 并部署 |

### 站长后续在 Bing Webmaster Tools 后台操作清单
1. 登录 [Bing Webmaster Tools](https://www.bing.com/webmasters) 添加站点 `https://tizibang.best/`。
2. 选择以下任一方式完成所有权验证（目前尚未配置线上验证码，无法自动化代为登录完成）：
   - **DNS TXT 验证（推荐）**：在域名 DNS 解析中添加 Bing 提供的 TXT 记录；
   - **HTML Meta 验证**：将获得的 `msvalidate.01` 验证码配置到部署环境 `PUBLIC_BING_VERIFICATION`（或写入 [`src/data/site.ts`](../src/data/site.ts)）后重新构建；
   - **XML 文件验证**：将下载的 `BingSiteAuth.xml` 放置到 [`public/`](../public/) 目录并部署。
3. 验证通过后，在 **Sitemaps** 菜单提交 `https://tizibang.best/sitemap-index.xml`，并开启 **Site Scan** 与 **URL Inspection** 监控。

---

## 二、IndexNow 接入状态

- **密钥配置**：`c708b53429f8fffba766da7cb768fba6`（[`src/data/site.ts`](../src/data/site.ts)）
- **线上密钥验证文件**：`https://tizibang.best/c708b53429f8fffba766da7cb768fba6.txt`（实测返回 `HTTP 200`，内容匹配 32 位密钥）
- **提交脚本**：[`scripts/submit-indexnow.mjs`](../scripts/submit-indexnow.mjs)（`npm run indexnow`）
  - 默认自动过滤 `/tags/` 目录；
  - 支持 `--since=YYYY-MM-DD` 与 `--posts-only` 增量提交，避免无关页面重复全量刷屏触及 Bing 抓取质量管控；
  - 支持 `--verify-only` 与 `--dry-run` 预检。

---

## 三、技术 SEO 与爬虫预算优化记录

1. **消除批量低价值标签页爬虫浪费**：将标签实体页生成阈值统一收口为 `TAG_MIN_POSTS = 3`（保留 39 个高价值专题标签页 + `/tags/` 索引页），清理了低价值单篇/双篇 `noindex` 薄标签页及其全站内部链接；非专题标签改为纯展示型徽章 `<span class="tag-chip">`。
2. **每页唯一 Meta 与语义化结构**：174 个静态内容页（173 个可索引页 + `404`）均具备唯一 `<title>`、唯一 `<meta name="description">`、唯一 `<h1>`、规范 `canonical`、完整 Open Graph 与无跳级标题层级（含全部 39 家机场独立深度评测/预警档案）。
3. **结构化数据与页面可见内容一致**：全站输出 `Organization`、`WebSite`、`BreadcrumbList`、`Article`（118 篇）、`ItemList`（首页、排行榜、优惠码、工具箱）与 `FAQPage`（114 个真正包含 >= 2 条可见 Q&A 的页面，跨页零重复问题，并与页面正文及 `<nav class="breadcrumbs">` 一一对应）。
4. **Answer-First 内容结构**：首页、排行榜、优惠码、工具箱、FAQ、关于、评测方法论、分类页、专题标签页及全部 118 篇文章均在首屏核心位置提供 `.aeo-quick-answer` 结论摘要；收紧 3 篇标题中重复超过 3 次的关键词堆砌表达。
5. **真实 `lastmod`、资源压缩与 Core Web Vitals**：[`astro.config.mjs`](../astro.config.mjs) 按文章实际 `updatedDate ?? pubDate`、分类与标签内文章最大日期以及 Git 最近提交日期生成 `lastmod`；OG 封面图 `public/og-cover.png`（1200×630）无损量化压缩由 `95,962 B` 降至 `29,968 B`（降幅 68.8%）。本地移动端（`390×844`）无头 Chrome 实测 CWV：首页 `FCP 344ms / LCP 344ms / CLS 0`（CSS 压缩传输 `6.6 KB`、首屏 JS `2.1 KB`）、`/rankings/` `FCP 196ms / LCP 196ms / CLS 0`、`/posts/jichang-tuijian-2026/` `FCP 276ms / LCP 276ms / CLS 0`，横向溢出均为 `0px`。

---

## 四、抓取与索引状态基线记录

| 检查日期 | 检查项 | 实测结果 | 备注 |
|---|---|---|---|
| 2026-12-19 | `GET https://tizibang.best/robots.txt` | HTTP 200 | 允许 Bingbot/Googlebot/AI 爬虫，指向 Sitemap |
| 2026-12-19 | `GET https://tizibang.best/sitemap-index.xml` | HTTP 200 | 指向 `sitemap-0.xml`（当前本地新构建为 173 个可索引 URL） |
| 2026-12-19 | `GET https://tizibang.best/c708b53429f8fffba766da7cb768fba6.txt` | HTTP 200 | IndexNow 线上密钥文件就绪 |
| 2026-12-19 | `GET https://tizibang.best/BingSiteAuth.xml` | HTTP 404 | 待站点所有者接入 Bing Webmaster Tools 后按需添加或改用 DNS/Meta 验证 |
| 2026-12-19 | 本地 `npm run verify:seo` | 通过（0 错误） | 174 个内容页、173 个可索引 URL、1,597 个商业推广链接全数合规 |
| 待部署后执行 | `node scripts/submit-indexnow.mjs --since=YYYY-MM-DD --all-engines` | 待提交 | 需待最新构建推送至 Cloudflare Pages / GitHub 线上生效后仅提交本次变更 URL |
