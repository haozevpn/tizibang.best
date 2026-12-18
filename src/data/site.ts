export interface CategoryMeta {
  slug: string;
  name: string;
  description: string;
  badgeTone: 'green' | 'orange' | 'blue' | 'purple' | 'amber' | 'rose';
}

export const SITE = {
  name: '梯子榜',
  domain: 'tizibang.best',
  url: 'https://tizibang.best',
  title: '梯子榜 — 独立机场测评博客与科学上网指南',
  description:
    '梯子榜 (tizibang.best) 独立机场测评博客。持续发布机场实测文章、天梯排行榜、客户端配置教程、AI 原生 IP 解锁指南与跑路预警。',
  author: '老王测评',
  updatedAt: '2026-12-17',
  indexNowKey: 'c708b53429f8fffba766da7cb768fba6',
  disclaimer: '内容仅供学习与网络技术研究，请遵守当地法律法规。部分外链含推广追踪，排序含合作因素，测评结论独立客观。',
};

export const CATEGORIES: Record<string, CategoryMeta> = {
  recommendations: {
    slug: 'recommendations',
    name: '机场推荐',
    description: '经长期实测筛选的稳定机场推荐、天梯榜单与深度单品评测。',
    badgeTone: 'green',
  },
  budget: {
    slug: 'budget',
    name: '性价比方案',
    description: '月付 ¥15 以内高性价比机场、学生党套餐与不限时按量计费方案。',
    badgeTone: 'orange',
  },
  'clients-guides': {
    slug: 'clients-guides',
    name: '客户端与教程',
    description: 'Clash Verge、Shadowrocket 小火箭、sing-box、v2rayN 与路由器实战配置教程。',
    badgeTone: 'blue',
  },
  'tech-unlock': {
    slug: 'tech-unlock',
    name: '专线与解锁',
    description: 'IEPL/IPLC 专线解析、ChatGPT / Claude 原生 IP 与 Netflix 4K 流媒体解锁测评。',
    badgeTone: 'purple',
  },
  'wiki-safety': {
    slug: 'wiki-safety',
    name: '百科与防坑',
    description: '代理协议原理、术语百科、新手指引以及高危跑路机场预警识别。',
    badgeTone: 'rose',
  },
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; sepBefore?: boolean }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: '博客首页', href: '/' },
  {
    label: '文章分类',
    href: '/categories/',
    children: [
      { label: '机场推荐与评测', href: '/categories/recommendations/' },
      { label: '性价比与按量方案', href: '/categories/budget/' },
      { label: '客户端与配置教程', href: '/categories/clients-guides/' },
      { label: '专线与 AI/流媒体解锁', href: '/categories/tech-unlock/' },
      { label: '百科科普与跑路预警', href: '/categories/wiki-safety/' },
      { label: '时间轴归档', href: '/archives/', sepBefore: true },
      { label: '全站标签云', href: '/tags/' },
    ],
  },
  {
    label: '机场排行榜',
    href: '/rankings/',
    children: [
      { label: '2026 完整排行榜（39家）', href: '/rankings/' },
      { label: '极连云深度评测', href: '/posts/jilianyun-review-2026/' },
      { label: '高危 / 跑路预警', href: '/posts/jichang-paolu-zenmeban/' },
    ],
  },
  { label: '优惠码', href: '/coupons/' },
  {
    label: '教程百科',
    href: '/posts/tutorials-2026/',
    children: [
      { label: '零基础入门 5 步教程', href: '/posts/tutorials-2026/' },
      { label: '全平台客户端对比', href: '/posts/clients-guide-2026/' },
      { label: 'AI 上网与原生 IP', href: '/posts/ai-online-2026/' },
      { label: '协议与术语百科', href: '/posts/wiki-2026/' },
    ],
  },
  { label: '测速工具', href: '/tools/' },
  { label: '常见问题', href: '/faq/' },
];

/** 旧版 .html 路由到新版博客路由的映射（构建时生成静态兼容跳转页；排除 /index.html 以免覆盖首页） */
export const LEGACY_REDIRECTS: Record<string, string> = {
  '/ranking.html': '/rankings/',
  '/rankings.html': '/rankings/',
  '/coupons.html': '/coupons/',
  '/tools.html': '/tools/',
  '/faq.html': '/faq/',
  '/jilianyun.html': '/posts/jilianyun-review-2026/',
  '/cheap-airport.html': '/posts/cheap-airport-2026/',
  '/clash-airport.html': '/posts/clash-airport-2026/',
  '/ai-online.html': '/posts/ai-online-2026/',
  '/clients.html': '/posts/clients-guide-2026/',
  '/tutorials.html': '/posts/tutorials-2026/',
  '/wiki.html': '/posts/wiki-2026/',
  '/posts/cat-top.html': '/categories/recommendations/',
  '/posts/cat-cheap.html': '/categories/budget/',
  '/posts/cat-client.html': '/categories/clients-guides/',
  '/posts/cat-tech.html': '/categories/tech-unlock/',
  '/posts/cat-guide.html': '/categories/wiki-safety/',
  '/posts/jichang-tuijian-2026.html': '/posts/jichang-tuijian-2026/',
  '/posts/wending-jichang-2026.html': '/posts/wending-jichang-2026/',
  '/posts/jichang-tianti-bang-2026.html': '/posts/jichang-tianti-bang-2026/',
  '/posts/pianyi-jichang-2026.html': '/posts/pianyi-jichang-2026/',
  '/posts/anliang-jifei-jichang.html': '/posts/anliang-jifei-jichang/',
  '/posts/clash-jichang-2026.html': '/posts/clash-jichang-2026/',
  '/posts/shadowrocket-jichang-2026.html': '/posts/shadowrocket-jichang-2026/',
  '/posts/chatgpt-jichang-2026.html': '/posts/chatgpt-jichang-2026/',
  '/posts/netflix-jichang-2026.html': '/posts/netflix-jichang-2026/',
  '/posts/zhuanxian-jichang-2026.html': '/posts/zhuanxian-jichang-2026/',
  '/posts/jichang-paolu-zenmeban.html': '/posts/jichang-paolu-zenmeban/',
  '/posts/jichang-shi-shenme.html': '/posts/jichang-shi-shenme/',
};
