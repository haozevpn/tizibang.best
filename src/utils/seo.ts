import { SITE, TAG_MIN_POSTS } from '../data/site';
import type { Airport } from '../data/airports';

export interface PostDateTagLike {
  data: {
    pubDate: Date;
    updatedDate?: Date;
    tags: string[];
  };
}

/** 仅对达到专题门槛（>=3 篇）的标签生成实体页面与内链，避免批量低价值薄标签页浪费抓取预算 */
export function getActiveTagSet(posts: PostDateTagLike[], minPosts = TAG_MIN_POSTS): Set<string> {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const t of post.data.tags) {
      counts.set(t, (counts.get(t) ?? 0) + 1);
    }
  }
  const active = new Set<string>();
  for (const [tag, count] of counts.entries()) {
    if (count >= minPosts) active.add(tag);
  }
  return active;
}

/** 计算文章集合中的真实最新更新日期（YYYY-MM-DD） */
export function getLatestPostDate(posts: PostDateTagLike[], fallback = SITE.updatedAt): string {
  let latestMs = 0;
  for (const post of posts) {
    const ms = (post.data.updatedDate ?? post.data.pubDate).getTime();
    if (ms > latestMs) latestMs = ms;
  }
  return latestMs > 0 ? new Date(latestMs).toISOString().slice(0, 10) : fallback;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

/** 将 Markdown / 轻量 HTML 文本清洗为适合 Schema.org JSON-LD 的纯文本 */
export function stripMarkdownToPlainText(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<a\b[^>]*>([\s\S]*?)<\/a>/gi, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/^[>\-\*\d+\.]+\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * 从文章 Markdown 正文中自动提取问答并生成纯文本 FAQ：
 * 支持三种写法：
 * 1) **Q1：问题** + 段落
 * 2) ### Q1：问题 + 段落
 * 3) 在包含 FAQ/常见问答/常见问题 的 ## 章节下的 ### 1. 问题 + 段落
 */
export function extractFaqsFromMarkdown(markdownBody: string | undefined): FaqEntry[] {
  if (!markdownBody) return [];

  const lines = markdownBody.split(/\r?\n/);
  const faqs: FaqEntry[] = [];
  let inFaqSection = false;
  let currentQ: string | null = null;
  let answerLines: string[] = [];

  const flush = () => {
    if (!currentQ) return;
    const rawAns = answerLines.join('\n').trim();
    const cleanedAns = stripMarkdownToPlainText(rawAns).replace(/^[Aa][:：]\s*/, '').trim();
    const cleanedQ = stripMarkdownToPlainText(currentQ)
      .replace(/^Q\d*[:：]\s*/i, '')
      .replace(/^\d+\.\s*/, '')
      .trim();
    if (cleanedQ && cleanedAns) {
      faqs.push({ question: cleanedQ, answer: cleanedAns });
    }
    currentQ = null;
    answerLines = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (/^##\s+/.test(trimmed)) {
      flush();
      inFaqSection = /(?:FAQ|常见问答|常见问题)/i.test(trimmed);
      continue;
    }

    const boldQMatch = trimmed.match(/^\*\*Q\d*[:：]\s*(.+?)\*\*$/i);
    if (boldQMatch) {
      flush();
      currentQ = boldQMatch[1];
      continue;
    }

    const h3QMatch = trimmed.match(/^###\s+Q\d*[:：]\s*(.+)$/i);
    if (h3QMatch) {
      flush();
      currentQ = h3QMatch[1];
      continue;
    }

    if (inFaqSection) {
      const h3NumMatch = trimmed.match(/^###\s+\d+\.\s*(.+)$/);
      if (h3NumMatch) {
        flush();
        currentQ = h3NumMatch[1];
        continue;
      }
    }

    if (currentQ) {
      if (trimmed.startsWith('---') || trimmed.startsWith('<div')) {
        flush();
        continue;
      }
      if (trimmed) {
        answerLines.push(trimmed);
      }
    }
  }
  flush();

  return faqs;
}

export function buildOrganizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: {
      '@type': 'ImageObject',
      url: `${SITE.url}/apple-touch-icon.png`,
      width: 180,
      height: 180,
    },
    description: SITE.description,
  };
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    name: SITE.name,
    alternateName: 'tizibang.best',
    url: SITE.url,
    inLanguage: 'zh-CN',
    description: SITE.description,
    publisher: { '@id': `${SITE.url}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE.url}/?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : new URL(item.url, SITE.url).href,
    })),
  };
}

export function buildFaqSchema(items: FaqEntry[]) {
  return {
    '@type': 'FAQPage',
    inLanguage: 'zh-CN',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildSpeakableSchema(cssSelectors: string[]) {
  return {
    '@type': 'SpeakableSpecification',
    cssSelector: cssSelectors,
  };
}

export function buildAirportItemListSchema(airports: Airport[], listName: string, listUrl: string) {
  return {
    '@type': 'ItemList',
    name: listName,
    url: listUrl,
    numberOfItems: airports.length,
    itemListOrder: 'https://schema.org/ItemListOrderAscending',
    itemListElement: airports.map((airport, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: airport.name,
      description: `${airport.tagline}｜${airport.price}（${airport.traffic}，基准 ${airport.unitCost}）｜${airport.protocols}｜${airport.description}`,
      url: airport.reviewUrl ? new URL(airport.reviewUrl, SITE.url).href : `${SITE.url}/rankings/`,
    })),
  };
}

export function buildDatasetSchema(totalAirports: number, activeAirports: number, totalPackages: number, dateModified: string) {
  return {
    '@type': 'Dataset',
    name: '2026-2027 中文机场与梯子技术知识库及套餐成本基准数据集',
    description: `客观核验 ${totalAirports} 家机场（${activeAirports} 家在营核验与 ${totalAirports - activeAirports} 家跑路高危预警）共 ${totalPackages} 档公开套餐价格、流量配额、每 GB 算术单价、线路架构与设备并发限制。`,
    url: `${SITE.url}/rankings/`,
    inLanguage: 'zh-CN',
    dateModified,
    creator: { '@id': `${SITE.url}/#organization` },
    variableMeasured: [
      '每 GB 算术成本 (CNY/GB)',
      '跨境传输架构 (IEPL/IPLC/Anycast/BGP)',
      '晚高峰三网连通性与可用率',
      '同时在线设备并发上限',
      'AI 与流媒体原生解锁状态',
    ],
  };
}
