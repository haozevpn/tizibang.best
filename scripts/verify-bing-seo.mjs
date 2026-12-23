#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SITE_URL = 'https://tizibang.best';
const AFFILIATE_TARGET = '_blank';
const AFFILIATE_REL = 'sponsored nofollow noopener noreferrer';

async function loadAffiliateHosts() {
  const src = await fs.readFile(path.join(ROOT_DIR, 'src/utils/affiliate.ts'), 'utf-8');
  const setBlock = src.match(/new Set<string>\(\[([\s\S]*?)\]\)/)?.[1] ?? '';
  return new Set([...setBlock.matchAll(/'([^']+)'/g)].map((m) => m[1].toLowerCase()));
}

function isAffiliateUrl(rawHref, affHosts) {
  if (!rawHref) return false;
  const trimmed = rawHref.trim();
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) return false;
  try {
    return affHosts.has(new URL(trimmed).hostname.toLowerCase());
  } catch {
    return false;
  }
}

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
  return files.sort();
}

function decodeHtmlEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function stripTags(html) {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}

function routeFromHtmlPath(relPath) {
  if (relPath === 'index.html') return '/';
  if (relPath.endsWith('/index.html')) return '/' + relPath.slice(0, -'index.html'.length);
  return '/' + relPath;
}

async function main() {
  const affHosts = await loadAffiliateHosts();
  const allHtmlFiles = await collectHtmlFiles(DIST_DIR);
  const contentPages = [];
  const legacyStubs = [];

  for (const filePath of allHtmlFiles) {
    const relPath = path.relative(DIST_DIR, filePath).split(path.sep).join('/');
    const html = await fs.readFile(filePath, 'utf-8');
    if (html.includes('http-equiv="refresh"') && html.includes('页面已迁移')) {
      legacyStubs.push(relPath);
    } else {
      contentPages.push({ relPath, route: routeFromHtmlPath(relPath), html });
    }
  }

  const knownRoutes = new Set(contentPages.map((p) => p.route));
  const indexableRoutes = new Set();
  const titleMap = new Map();
  const descMap = new Map();
  const faqQuestions = new Map();
  const schemaCounts = {};
  const errors = [];

  let affiliateCount = 0;

  for (const page of contentPages) {
    const { relPath, route, html } = page;
    const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? stripTags(titleMatch[1]) : '';
    const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
    const desc = descMatch ? decodeHtmlEntities(descMatch[1]).replace(/\s+/g, ' ').trim() : '';
    const robotsMatch = html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i);
    const robots = robotsMatch ? robotsMatch[1].toLowerCase() : '';
    const isNoindex = robots.includes('noindex');

    if (!isNoindex) {
      indexableRoutes.add(route);
      titleMap.set(title, [...(titleMap.get(title) ?? []), relPath]);
      descMap.set(desc, [...(descMap.get(desc) ?? []), relPath]);
    }

    if (!title) errors.push(`${relPath}: missing <title>`);
    if (!desc) errors.push(`${relPath}: missing meta description`);
    if (title.includes('2026-2027–2027') || desc.includes('2026-2027–2027')) {
      errors.push(`${relPath}: corrupted year string 2026-2027–2027`);
    }
    if ((title.match(/机场推荐/g) ?? []).length > 2 || (title.match(/梯子推荐/g) ?? []).length > 2) {
      errors.push(`${relPath}: possible keyword stuffing in <title>: "${title}"`);
    }

    const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
    if (h1Matches.length !== 1) errors.push(`${relPath}: expected 1 <h1>, found ${h1Matches.length}`);

    const canonicalMatches = [...html.matchAll(/<link\s+rel="canonical"\s+href="([^"]*)"/gi)];
    if (canonicalMatches.length !== 1 || !canonicalMatches[0][1].startsWith(`${SITE_URL}/`)) {
      errors.push(`${relPath}: invalid canonical`);
    }

    for (const prop of ['og:title', 'og:description', 'og:url', 'og:type', 'og:image']) {
      if (!new RegExp(`<meta\\s+property="${prop}"\\s+content="[^"]+"`, 'i').test(html)) {
        errors.push(`${relPath}: missing ${prop}`);
      }
    }

    for (const tag of ['<main', '<header', '<footer', '<nav']) {
      if (!html.toLowerCase().includes(tag)) {
        errors.push(`${relPath}: missing semantic ${tag}>`);
      }
    }

    const headings = [...html.matchAll(/<(h[1-6])\b[^>]*>/gi)].map((m) => Number(m[1][1]));
    let prevLevel = 0;
    for (const lvl of headings) {
      if (prevLevel > 0 && lvl > prevLevel + 1) {
        errors.push(`${relPath}: heading skip h${prevLevel}->h${lvl}`);
      }
      prevLevel = lvl;
    }

    for (const m of html.matchAll(/<img\b([^>]*)>/gi)) {
      if (!/\balt\s*=\s*"[^"]+"/i.test(m[1])) {
        errors.push(`${relPath}: <img> missing non-empty alt`);
      }
    }

    const htmlNoScripts = html
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ');

    for (const m of htmlNoScripts.matchAll(/<a\s+([^>]*?)>/gi)) {
      const attrs = m[1];
      const hrefMatch = attrs.match(/href\s*=\s*"([^"]*)"/i);
      if (!hrefMatch) continue;
      const href = decodeHtmlEntities(hrefMatch[1]).trim();
      const targetMatch = attrs.match(/target\s*=\s*"([^"]*)"/i);
      const relMatch = attrs.match(/rel\s*=\s*"([^"]*)"/i);
      const relStr = relMatch?.[1] ?? '';
      const relTokens = relStr.toLowerCase().split(/\s+/).filter(Boolean);

      if (href.startsWith('/') && !href.startsWith('//')) {
        const rawClean = href.split('#')[0].split('?')[0];
        let cleanPath = rawClean;
        try {
          cleanPath = decodeURIComponent(rawClean);
        } catch {}
        const assetAllow = new Set(['/rss.xml', '/llms.txt', '/llms-full.txt', '/favicon.svg', '/apple-touch-icon.png', '/sitemap-index.xml']);
        if (!assetAllow.has(cleanPath) && !knownRoutes.has(cleanPath)) {
          errors.push(`${relPath}: broken internal link ${href}`);
        }
        if (relTokens.includes('nofollow') || relTokens.includes('sponsored')) {
          errors.push(`${relPath}: internal link ${href} has disallowed rel="${relStr}"`);
        }
      } else if (isAffiliateUrl(href, affHosts)) {
        affiliateCount++;
        if (targetMatch?.[1] !== AFFILIATE_TARGET || relStr !== AFFILIATE_REL) {
          errors.push(`${relPath}: affiliate link ${href} non-compliant target/rel`);
        }
      } else if (href.startsWith('http://') || href.startsWith('https://')) {
        if (!href.startsWith(SITE_URL) && relTokens.includes('sponsored')) {
          errors.push(`${relPath}: non-affiliate link ${href} wrongly has sponsored`);
        }
      }
    }

    const proseMatch = htmlNoScripts.match(/<div class="article-prose">([\s\S]*?)<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 32px/);
    if (proseMatch) {
      const proseClean = proseMatch[1]
        .replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, '')
        .replace(/<code\b[^>]*>[\s\S]*?<\/code>/gi, '');
      const rawMdLink = proseClean.match(/\[[^\]]+\]\([^)]+\)/);
      if (rawMdLink) errors.push(`${relPath}: unrendered Markdown link in HTML: ${rawMdLink[0]}`);
      const rawBold = proseClean.match(/\*\*[^*\n]{2,120}\*\*/);
      if (rawBold) errors.push(`${relPath}: unrendered **bold** in HTML: ${rawBold[0]}`);
    }

    const visiblePlain = stripTags(
      html
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ')
    ).replace(/[\s？?：:，,。！!]+/g, '');

    for (const m of html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
      let obj;
      try {
        obj = JSON.parse(m[1]);
      } catch (e) {
        errors.push(`${relPath}: invalid JSON-LD (${e.message})`);
        continue;
      }
      const nodes = Array.isArray(obj['@graph']) ? obj['@graph'] : [obj];
      for (const n of nodes) {
        const types = Array.isArray(n['@type']) ? n['@type'] : [n['@type']];
        for (const tp of types) {
          if (tp) schemaCounts[tp] = (schemaCounts[tp] ?? 0) + 1;
        }
        if (types.includes('FAQPage')) {
          const ents = n.mainEntity ?? [];
          if (ents.length < 2) {
            errors.push(`${relPath}: FAQPage has fewer than 2 items`);
          }
          for (const ent of ents) {
            const q = String(ent.name ?? '').trim();
            faqQuestions.set(q, [...(faqQuestions.get(q) ?? []), relPath]);
            const core = q.replace(/[\s？?：:，,。！!]+/g, '').slice(0, 12);
            if (core && !visiblePlain.includes(core)) {
              errors.push(`${relPath}: FAQPage question not visible in HTML: ${q}`);
            }
          }
        }
      }
    }
  }

  for (const [title, pages] of titleMap.entries()) {
    if (pages.length > 1) errors.push(`Duplicate title (${pages.length}x): "${title}" -> ${pages.join(', ')}`);
  }
  for (const [desc, pages] of descMap.entries()) {
    if (pages.length > 1) errors.push(`Duplicate description (${pages.length}x): "${desc.slice(0, 40)}..." -> ${pages.join(', ')}`);
  }
  for (const [q, pages] of faqQuestions.entries()) {
    if (pages.length > 1) errors.push(`Duplicate FAQ question (${pages.length}x): "${q}" -> ${pages.join(', ')}`);
  }

  const robotsTxt = await fs.readFile(path.join(DIST_DIR, 'robots.txt'), 'utf-8');
  if (!robotsTxt.includes('User-agent: Bingbot') || !robotsTxt.includes(`Sitemap: ${SITE_URL}/sitemap-index.xml`)) {
    errors.push('robots.txt missing Bingbot directive or Sitemap');
  }

  const airportsTs = await fs.readFile(path.join(ROOT_DIR, 'src/data/airports.ts'), 'utf-8');
  const airportArrMatch = airportsTs.match(/export const AIRPORTS: Airport\[\] = (\[[\s\S]*?\n\]);/);
  if (!airportArrMatch) {
    errors.push('src/data/airports.ts missing AIRPORTS array');
  } else {
    const parsedAirports = JSON.parse(airportArrMatch[1]);
    if (parsedAirports.length !== 48) {
      errors.push(`Expected 48 airports in AIRPORTS, found ${parsedAirports.length}`);
    }
    parsedAirports.forEach((a, idx) => {
      if (a.rank !== idx + 1) errors.push(`Airport rank mismatch at index ${idx}: got #${a.rank}`);
      if (!a.reviewUrl || !knownRoutes.has(a.reviewUrl)) {
        errors.push(`Airport #${a.rank} (${a.name}) has missing/broken reviewUrl: ${a.reviewUrl}`);
      }
      if (!isAffiliateUrl(a.url, affHosts)) {
        errors.push(`Airport #${a.rank} (${a.name}) URL host not in AFFILIATE_HOSTS: ${a.url}`);
      }
    });
  }

  const siteTs = await fs.readFile(path.join(ROOT_DIR, 'src/data/site.ts'), 'utf-8');
  const indexNowKey = siteTs.match(/indexNowKey:\s*'([^']+)'/)?.[1];
  if (!indexNowKey) {
    errors.push('src/data/site.ts missing indexNowKey');
  } else {
    const keyFileContent = (await fs.readFile(path.join(DIST_DIR, `${indexNowKey}.txt`), 'utf-8').catch(() => '')).trim();
    if (keyFileContent !== indexNowKey) {
      errors.push(`dist/${indexNowKey}.txt missing or mismatched`);
    }
  }

  const sitemapXml = await fs.readFile(path.join(DIST_DIR, 'sitemap-0.xml'), 'utf-8');
  const sitemapUrls = [];
  for (const block of sitemapXml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = block[1].match(/<loc>(.*?)<\/loc>/)?.[1]?.trim();
    const lastmod = block[1].match(/<lastmod>(.*?)<\/lastmod>/)?.[1]?.trim();
    if (!loc || !lastmod) errors.push(`sitemap-0.xml URL missing loc/lastmod: ${loc}`);
    if (loc) {
      let p = loc.slice(SITE_URL.length) || '/';
      try {
        p = decodeURIComponent(p);
      } catch {}
      sitemapUrls.push(p);
    }
  }
  for (const r of indexableRoutes) {
    if (!sitemapUrls.includes(r)) errors.push(`Indexable route missing from sitemap-0.xml: ${r}`);
  }
  for (const r of sitemapUrls) {
    if (!indexableRoutes.has(r)) errors.push(`Non-indexable or missing route in sitemap-0.xml: ${r}`);
  }

  console.log(`=== Bing SEO & Affiliate Audit Report ===`);
  console.log(`Content pages: ${contentPages.length} (indexable: ${indexableRoutes.size}, legacy stubs: ${legacyStubs.length})`);
  console.log(`Sitemap URLs: ${sitemapUrls.length} (all with lastmod)`);
  console.log(`Commercial affiliate links checked: ${affiliateCount}`);
  console.log(`Schema @type summary: ${JSON.stringify(schemaCounts)}`);
  console.log(`Audit errors: ${errors.length}`);

  if (errors.length > 0) {
    errors.slice(0, 40).forEach((e) => console.error('  [FAIL]', e));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
