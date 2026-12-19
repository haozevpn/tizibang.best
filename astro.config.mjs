import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fsSync from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LEGACY_REDIRECTS } from './src/data/site.ts';
import { AFFILIATE_REL, AFFILIATE_TARGET, isAffiliateUrl } from './src/utils/affiliate.ts';

function buildPostMetaForSitemap() {
  const postsDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), 'src/content/posts');
  const postLastmodMap = new Map();
  const tagCounts = new Map();

  for (const filename of fsSync.readdirSync(postsDir)) {
    if (!filename.endsWith('.md') && !filename.endsWith('.mdx')) continue;
    const slug = filename.replace(/\.(md|mdx)$/, '');
    const raw = fsSync.readFileSync(path.join(postsDir, filename), 'utf-8');
    const fmMatch = raw.match(/^---\s*\n([\s\S]*?)\n---/);
    if (!fmMatch) continue;
    const fm = fmMatch[1];

    const updMatch = fm.match(/^updatedDate:\s*["']?(\d{4}-\d{2}-\d{2})["']?/m);
    const pubMatch = fm.match(/^pubDate:\s*["']?(\d{4}-\d{2}-\d{2})["']?/m);
    const dateStr = updMatch?.[1] ?? pubMatch?.[1];
    if (dateStr) {
      postLastmodMap.set(`/posts/${slug}/`, new Date(dateStr));
    }

    const tagsMatch = fm.match(/^tags:\s*\[(.*?)\]/m);
    if (tagsMatch) {
      for (const m of tagsMatch[1].matchAll(/["']([^"']+)["']/g)) {
        const tag = m[1];
        tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
      }
    }
  }

  return { postLastmodMap, tagCounts };
}

const { postLastmodMap, tagCounts } = buildPostMetaForSitemap();

async function collectHtmlFiles(dirPath) {
  const entries = await fs.readdir(dirPath, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectHtmlFiles(full)));
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      files.push(full);
    }
  }
  return files;
}

function enforceAffiliateAttrsInHtml(html) {
  let patchedCount = 0;
  const updated = html.replace(/<a\s+([^>]*?)>/gi, (full, attrs) => {
    const hrefMatch = attrs.match(/href\s*=\s*(["'])(.*?)\1/i);
    if (!hrefMatch) return full;
    const href = hrefMatch[2];
    if (!isAffiliateUrl(href)) return full;

    const targetMatch = attrs.match(/target\s*=\s*(["'])(.*?)\1/i);
    const relMatch = attrs.match(/rel\s*=\s*(["'])(.*?)\1/i);
    if (targetMatch?.[2] === AFFILIATE_TARGET && relMatch?.[2] === AFFILIATE_REL) {
      return full;
    }

    patchedCount++;
    const cleaned = attrs
      .replace(/\s*target\s*=\s*(["']).*?\1/gi, '')
      .replace(/\s*rel\s*=\s*(["']).*?\1/gi, '')
      .trim();
    return cleaned
      ? `<a ${cleaned} target="${AFFILIATE_TARGET}" rel="${AFFILIATE_REL}">`
      : `<a target="${AFFILIATE_TARGET}" rel="${AFFILIATE_REL}">`;
  });
  return { updated, patchedCount };
}

function legacyRedirectsAndAffiliateGuardIntegration() {
  return {
    name: 'legacy-redirects-and-affiliate-guard',
    hooks: {
      'astro:server:setup': ({ server }) => {
        server.middlewares.use((req, res, next) => {
          const rawUrl = req.url?.split('?')[0];
          if (rawUrl && rawUrl in LEGACY_REDIRECTS) {
            res.statusCode = 301;
            res.setHeader('Location', LEGACY_REDIRECTS[rawUrl]);
            res.end();
            return;
          }
          next();
        });
      },
      'astro:build:done': async ({ dir, logger }) => {
        const outDir = fileURLToPath(dir);

        // 1. 兜底扫描全部生产 HTML，保障 Markdown 或组件输出的商业推广链接 100% 合规
        const builtHtmlFiles = await collectHtmlFiles(outDir);
        let totalPatched = 0;
        for (const filePath of builtHtmlFiles) {
          const raw = await fs.readFile(filePath, 'utf-8');
          const { updated, patchedCount } = enforceAffiliateAttrsInHtml(raw);
          if (patchedCount > 0) {
            await fs.writeFile(filePath, updated, 'utf-8');
            totalPatched += patchedCount;
          }
        }
        logger.info(`推广链接构建后审计完成：扫描 ${builtHtmlFiles.length} 个 HTML 文件，自动补齐 ${totalPatched} 处属性`);

        // 2. 生成旧版 .html 兼容静态跳转页与 Cloudflare _redirects
        const redirectLines = [];
        for (const [legacyPath, targetPath] of Object.entries(LEGACY_REDIRECTS)) {
          const relPath = legacyPath.replace(/^\//, '');
          const absOut = path.join(outDir, relPath);
          await fs.mkdir(path.dirname(absOut), { recursive: true });

          const fullTarget = `https://tizibang.best${targetPath}`;
          const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="robots" content="noindex, follow">
<meta http-equiv="refresh" content="0;url=${targetPath}">
<link rel="canonical" href="${fullTarget}">
<title>页面已迁移 — 梯子榜</title>
<script>window.location.replace(${JSON.stringify(targetPath)});</script>
</head>
<body>
<p>页面已迁移至新地址：<a href="${targetPath}">${fullTarget}</a></p>
</body>
</html>
`;
          await fs.writeFile(absOut, html, 'utf-8');
          redirectLines.push(`${legacyPath} ${targetPath} 301`);
        }

        await fs.writeFile(
          path.join(outDir, '_redirects'),
          redirectLines.join('\n') + '\n',
          'utf-8'
        );
        logger.info(`已生成 ${Object.keys(LEGACY_REDIRECTS).length} 条旧 .html 兼容重定向与 _redirects`);
      },
    },
  };
}

const P0_POST_PATHS = new Set([
  '/posts/jichang-tuijian-2026/',
  '/posts/tizi-tuijian-2026/',
  '/posts/jichang-tianti-bang-2026/',
  '/posts/wending-jichang-2026/',
  '/posts/pianyi-jichang-2026/',
  '/posts/cheap-airport-2026/',
  '/posts/zhuanxian-jichang-2026/',
]);

const HIGH_VALUE_PATHS = new Set([
  '/coupons/',
  '/tools/',
  '/faq/',
  '/posts/jilianyun-review-2026/',
  '/posts/youzhi-jichang-paihang-2026/',
  '/posts/ai-online-2026/',
  '/posts/tutorials-2026/',
  '/posts/clients-guide-2026/',
  '/posts/jichang-shi-shenme/',
]);

const TRUST_PATHS = new Set(['/about/', '/methodology/', '/privacy/']);

export default defineConfig({
  site: 'https://tizibang.best',
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      filter(page) {
        const pathname = new URL(page).pathname;
        if (pathname === '/404/') return false;
        if (pathname.startsWith('/tags/') && pathname !== '/tags/') {
          const encodedTag = pathname.slice('/tags/'.length).replace(/\/$/, '');
          const tag = decodeURIComponent(encodedTag);
          return (tagCounts.get(tag) ?? 0) >= 3;
        }
        return true;
      },
      serialize(item) {
        const pathname = new URL(item.url).pathname;
        const postLastmod = postLastmodMap.get(pathname);
        const authenticLastmod = postLastmod ?? new Date('2026-12-19');

        if (pathname === '/') {
          return { ...item, priority: 1.0, changefreq: 'daily', lastmod: new Date('2026-12-19') };
        }
        if (pathname === '/rankings/') {
          return { ...item, priority: 0.95, changefreq: 'daily', lastmod: new Date('2026-12-19') };
        }
        if (P0_POST_PATHS.has(pathname)) {
          return { ...item, priority: 0.9, changefreq: 'weekly', lastmod: authenticLastmod };
        }
        if (HIGH_VALUE_PATHS.has(pathname) || pathname.startsWith('/categories/')) {
          return { ...item, priority: 0.85, changefreq: 'weekly', lastmod: authenticLastmod };
        }
        if (TRUST_PATHS.has(pathname)) {
          return { ...item, priority: 0.7, changefreq: 'monthly', lastmod: new Date('2026-12-19') };
        }
        if (pathname.startsWith('/tags/')) {
          return { ...item, priority: 0.6, changefreq: 'monthly', lastmod: new Date('2026-12-19') };
        }
        return { ...item, priority: 0.75, changefreq: 'weekly', lastmod: authenticLastmod };
      },
    }),
    legacyRedirectsAndAffiliateGuardIntegration(),
  ],
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
