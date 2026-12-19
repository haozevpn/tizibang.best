#!/usr/bin/env node
import { execFile } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const MAX_URLS_PER_BATCH = 10_000;
const DEFAULT_ENDPOINT = 'https://api.indexnow.org/indexnow';

/**
 * 解析命令行参数。
 * 支持:
 *   --dry-run            仅检查密钥与待提交 URL，不发送网络请求
 *   --posts-only         仅提交首页、核心频道页与文章页 (/posts/)
 *   --since=YYYY-MM-DD   仅提交 sitemap 中 lastmod >= 指定日期的 URL（强烈建议日常更新使用，避免全量刷屏触发 Bing 降权）
 *   --verify-only        仅校验线上密钥验证文件是否已部署就绪
 *   --url=<URL>          追加单个指定 URL（可多次传入，优先于 sitemap）
 *   --endpoint=<URL>     自定义 IndexNow 提交端点（默认 https://api.indexnow.org/indexnow）
 *   --all-engines        依次向 api.indexnow.org、www.bing.com、yandex.com 提交
 */
function parseArgs(argv) {
  const opts = {
    dryRun: false,
    postsOnly: false,
    verifyOnly: false,
    since: null,
    urls: [],
    endpoints: [DEFAULT_ENDPOINT],
  };

  for (const arg of argv) {
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--posts-only') opts.postsOnly = true;
    else if (arg === '--verify-only') opts.verifyOnly = true;
    else if (arg.startsWith('--since=')) {
      const val = arg.slice('--since='.length).trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(val)) opts.since = val;
    } else if (arg === '--all-engines') {
      opts.endpoints = [
        'https://api.indexnow.org/indexnow',
        'https://www.bing.com/indexnow',
        'https://yandex.com/indexnow',
      ];
    } else if (arg.startsWith('--url=')) {
      const value = arg.slice('--url='.length).trim();
      if (value) opts.urls.push(value);
    } else if (arg.startsWith('--endpoint=')) {
      const value = arg.slice('--endpoint='.length).trim();
      if (value) opts.endpoints = [value];
    }
  }
  return opts;
}

/** 从 src/data/site.ts 与 public/<key>.txt 读取并校验 IndexNow 配置 */
async function loadSiteConfig() {
  const siteTs = await fs.readFile(path.join(ROOT_DIR, 'src/data/site.ts'), 'utf-8');
  const domain = siteTs.match(/domain:\s*'([^']+)'/)?.[1];
  const siteUrl = siteTs.match(/url:\s*'([^']+)'/)?.[1];
  const key = siteTs.match(/indexNowKey:\s*'([^']+)'/)?.[1];

  if (!domain || !siteUrl || !key) {
    throw new Error('未能从 src/data/site.ts 解析到 domain / url / indexNowKey');
  }
  if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) {
    throw new Error(`IndexNow 密钥格式不合规（需为 8-128 位字母数字或短横线）：${key}`);
  }

  const publicKeyPath = path.join(ROOT_DIR, 'public', `${key}.txt`);
  const publicContent = (await fs.readFile(publicKeyPath, 'utf-8')).trim();
  if (publicContent !== key) {
    throw new Error(`密钥文件 ${publicKeyPath} 内容与 indexNowKey 不一致`);
  }

  return {
    host: domain,
    siteUrl: siteUrl.replace(/\/+$/, ''),
    key,
    keyLocation: `${siteUrl.replace(/\/+$/, '')}/${key}.txt`,
  };
}

/** 从 dist/sitemap-*.xml 提取全站规范 URL 列表 */
async function collectUrlsFromDist(siteUrl, postsOnly, sinceDate) {
  const distDir = path.join(ROOT_DIR, 'dist');
  const entries = await fs.readdir(distDir).catch(() => null);
  if (!entries) {
    throw new Error('未找到 dist/ 目录，请先执行 npm run build');
  }

  const sitemapFiles = entries
    .filter((name) => /^sitemap-\d+\.xml$/.test(name))
    .sort();

  if (sitemapFiles.length === 0) {
    throw new Error('dist/ 中未找到 sitemap-*.xml，请检查 @astrojs/sitemap 配置');
  }

  const collected = new Set();
  for (const filename of sitemapFiles) {
    const xml = await fs.readFile(path.join(distDir, filename), 'utf-8');
    for (const block of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const loc = block[1].match(/<loc>(.*?)<\/loc>/)?.[1]?.trim();
      if (!loc) continue;
      if (!loc.startsWith(`${siteUrl}/`) && loc !== siteUrl) continue;
      const rel = loc.slice(siteUrl.length);
      if (rel.startsWith('/tags/')) continue;
      if (sinceDate) {
        const lastmod = block[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1]?.trim()?.slice(0, 10);
        if (!lastmod || lastmod < sinceDate) continue;
      }
      if (postsOnly) {
        const keep =
          rel === '/' ||
          ['/rankings/', '/coupons/', '/tools/', '/faq/', '/archives/', '/about/', '/methodology/', '/privacy/'].includes(rel) ||
          rel.startsWith('/posts/');
        if (!keep) continue;
      }
      collected.add(loc);
    }
  }
  return [...collected];
}

/** 通过 curl 作为代理环境兼容兜底执行 HTTP 请求 */
async function requestViaCurl(targetUrl, { method = 'GET', headers = {}, body } = {}) {
  const args = ['-sS', '-X', method, '--max-time', '25', '-w', '\n%{http_code}'];
  for (const [k, v] of Object.entries(headers)) {
    args.push('-H', `${k}: ${v}`);
  }
  if (body !== undefined) {
    args.push('--data-raw', body);
  }
  args.push(targetUrl);

  const { stdout } = await execFileAsync('curl', args, { maxBuffer: 4 * 1024 * 1024 });
  const splitIdx = stdout.lastIndexOf('\n');
  const responseText = splitIdx >= 0 ? stdout.slice(0, splitIdx) : '';
  const status = Number(splitIdx >= 0 ? stdout.slice(splitIdx + 1).trim() : stdout.trim());
  return { status, text: responseText };
}

/** 发送 HTTP 请求（优先原生 fetch，存在代理变量且直连失败时回退至 curl） */
async function httpRequest(targetUrl, init = {}) {
  try {
    const res = await fetch(targetUrl, {
      method: init.method ?? 'GET',
      headers: init.headers,
      body: init.body,
      signal: AbortSignal.timeout(20_000),
    });
    return { status: res.status, text: await res.text() };
  } catch (err) {
    const hasProxy = Boolean(process.env.HTTPS_PROXY || process.env.https_proxy);
    if (!hasProxy) throw err;
    return requestViaCurl(targetUrl, init);
  }
}

/** 校验线上根域名验证文件是否已可读且内容匹配 */
async function verifyHostedKey(keyLocation, expectedKey) {
  const res = await httpRequest(keyLocation);
  const body = res.text.trim();
  if (res.status !== 200 || body !== expectedKey) {
    throw new Error(
      `线上密钥验证文件未就绪：GET ${keyLocation} 返回 HTTP ${res.status}（内容长度 ${body.length}）`
    );
  }
  console.log(`✓ 线上密钥校验通过：${keyLocation} (HTTP 200)`);
}

/** 按单批上限向 IndexNow 接口提交 URL 集合 */
async function submitUrlsToEndpoint(endpoint, config, urls) {
  for (let i = 0; i < urls.length; i += MAX_URLS_PER_BATCH) {
    const batch = urls.slice(i, i + MAX_URLS_PER_BATCH);
    const batchNum = Math.floor(i / MAX_URLS_PER_BATCH) + 1;
    const payload = JSON.stringify({
      host: config.host,
      key: config.key,
      keyLocation: config.keyLocation,
      urlList: batch,
    });

    const res = await httpRequest(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: payload,
    });

    const ok = res.status === 200 || res.status === 202;
    const bodySnippet = res.text.trim() ? ` | 响应: ${res.text.trim()}` : '';
    console.log(
      `${ok ? '✓' : '✗'} [${endpoint}] 批次 #${batchNum} (${batch.length} 条 URL) -> HTTP ${res.status}${bodySnippet}`
    );

    if (!ok) {
      throw new Error(`IndexNow 提交失败：${endpoint} 返回 HTTP ${res.status}${bodySnippet}`);
    }
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const config = await loadSiteConfig();
  const urls =
    opts.urls.length > 0
      ? [...new Set(opts.urls)]
      : await collectUrlsFromDist(config.siteUrl, opts.postsOnly, opts.since);

  if (urls.length === 0) {
    throw new Error('待提交 URL 列表为空');
  }

  console.log(`IndexNow Host: ${config.host}`);
  console.log(`KeyLocation:   ${config.keyLocation}`);
  console.log(`待提交 URL 数: ${urls.length}`);

  if (opts.dryRun) {
    console.log('Dry-run 模式：未发送网络请求。前 5 条示例：');
    urls.slice(0, 5).forEach((u) => console.log(`  - ${u}`));
    return;
  }

  await verifyHostedKey(config.keyLocation, config.key);
  if (opts.verifyOnly) return;

  for (const endpoint of opts.endpoints) {
    await submitUrlsToEndpoint(endpoint, config, urls);
  }
}

main().catch((err) => {
  console.error(`错误: ${err.message}`);
  process.exit(1);
});
