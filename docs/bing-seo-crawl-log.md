# Bing Webmaster Tools 与 IndexNow 接入及抗降权（防K站）操作日志

更新时间：2026-12-23（UTC+8）  
适用站点：`https://tizibang.best`

> **合规与预期声明**
> - **IndexNow 提交成功（HTTP 200/202）不代表已经被 Bing 收录或建库**，仅表示变更 URL 已成功送达搜索引擎待抓取通知队列。
> - **XML Sitemap 存在且无错误不代表已经获得任何搜索排名**，抓取、索引与排序取决于页面质量、真实意图满足度及搜索引擎独立评估。
> - 本文档及全站优化工作**不对搜索排名位置或自然流量做任何承诺**。

---

## 一、2026-12-23 升级：梯子榜品牌去重命名、48 家重构与抗降权（防“两三天掉权”）加固

1. **按域名「梯子榜 tizibang.best」重写全站标题与差异化品牌定位**：
   - 全站 `<title>` 更名为差异化品牌结构（`2026-2027机场推荐与梯子推荐｜48家天梯排行榜、三网晚高峰专线实测与避坑 - 梯子榜`），去除与其他站点雷同的「客观核验选购指南与每GB成本排行」表述，同时自然覆盖 `2026-2027机场推荐` 与 `2026-2027梯子推荐`，杜绝同词重复堆砌（`verify:seo` 自动校验 `<title>` 关键词重复度与双年份损坏串）。
   - 顶栏、Hero 与各页文案回归本站实际特色：`2026–2027 天梯榜`、`48 家天梯排行榜`、`三网晚高峰 IEPL 专线实测` 与 `梯子选型决策树`，不虚构站内并不存在的“每GB成本排行”。
2. **48 家新排序与 204 档套餐真实对齐**：
   - 修复原 39 家数据中 #22–#37 名称/域名错位问题，完整扩充至 **48 家（46 家在营收录 + 2 家高危/跑路预警 `#39 奈云` / `#40 隐云`）**，共 **204 档公开套餐** 档案。
   - 保留旧有 8 篇历史别名文章页面并添加「档案并轨更新提示」，避免产生突然的 404/大规模删页触发 Bing 降权。
3. **降低全站模板化推广链接足迹（抗 K 关键）**：
   - 移除全站 `<header>` 导航栏中的硬编码推广外链（替换为内部 `/rankings/` 总榜入口）；
   - 将非评测/纯科普教程（`clients-guides`、`wiki-safety`）侧边栏中的硬编码推广卡片替换为内部梯子榜导航，降低全站重复推广链接密度，同时严格维持 100% 推广外链 `rel="sponsored nofollow noopener noreferrer"`。
4. **GEO / AEO 增强**：
   - 在首页与 `/rankings/` 输出 `Dataset` Schema（含 48 家机场、204 档公开套餐）、`ItemList`、`FAQPage` 与 `SpeakableSpecification`；
   - 同步更新 `public/llms.txt` 与动态 `src/pages/llms-full.txt.ts` 全量结构化档案。

---

## 二、Bing Webmaster Tools 接入状态与防降权 IndexNow 规范

| 项目 | 当前状态 | 说明 / 位置 |
|---|---|---|
| 站点主域名与 HTTPS 规范化 | 已就绪 | `https://tizibang.best`（[`astro.config.mjs`](../astro.config.mjs) `trailingSlash: 'always'`） |
| `robots.txt` 爬虫策略 | 已线上就绪（HTTP 200） | [`public/robots.txt`](../public/robots.txt) 允许 `Bingbot`、`OAI-SearchBot`、`PerplexityBot`、`ClaudeBot` 等 |
| XML Sitemap 索引 | 已线上就绪（HTTP 200） | `https://tizibang.best/sitemap-index.xml` → `sitemap-0.xml`（190 个可索引 URL，均带真实 `lastmod`） |
| 所有权验证 Meta 钩子 | 已代码预埋（待填验证码） | [`BaseLayout.astro`](../src/layouts/BaseLayout.astro) 支持 `PUBLIC_BING_VERIFICATION` |
| IndexNow 密钥验证文件 | 已线上就绪 | `https://tizibang.best/c708b53429f8fffba766da7cb768fba6.txt` |

### 防“两三天就降权重”的上线操作纪律
1. **禁止高频全量刷屏提交 IndexNow**：每次部署后**仅执行一次**增量提交，例如 `node scripts/submit-indexnow.mjs --since=2026-12-23 --all-engines`，不要对未修改页面伪造 `updatedDate` 反复提交全站 URL。
2. **保持链接与内容结构稳定**：不频繁大改已收录 URL 的 slug；如果未来品牌更名或停运，保留旧页并做档案说明或 301，不要直接删除返回 404。
3. **尽早完成 Bing Webmaster Tools 所有权验证**：在 Bing 后台绑定 `msvalidate.01`（或 DNS TXT）并提交 `sitemap-index.xml`，以便持续监控抓取异常与手动降权通知。
