export interface CategoryMeta {
  slug: string;
  name: string;
  seoTitle: string;
  description: string;
  badgeTone: 'green' | 'orange' | 'blue' | 'purple' | 'amber' | 'rose';
}

export const TAG_MIN_POSTS = 3;

export const SITE = {
  name: '梯子榜',
  domain: 'tizibang.best',
  url: 'https://tizibang.best',
  title: '2026-2027 机场推荐与梯子推荐：48家客观核验选购指南与每GB成本排行 - 梯子榜',
  description:
    '2026-2027 机场推荐与梯子推荐客观选购知识库：核验 48 家机场（46 家在营 + 2 家跑路高危预警）与 204 档公开套餐每 GB 成本算术对比，商业展位与客观排行完全分离。基于电信、联通、移动三网晚高峰实测，严选极连云、光年梯、云镜、瞬云机场等 IEPL/IPLC 专线与高性价比梯子。',
  keywords:
    '2026-2027机场推荐,2026-2027梯子推荐,机场推荐,梯子推荐,机场排行榜,稳定机场推荐,便宜机场推荐,每GB成本对比,IEPL专线机场,梯子榜',
  author: '老王测评',
  updatedAt: '2026-12-23',
  updatedMonth: '2026–2027 客观核验版',
  ogImage: '/og-cover.png',
  indexNowKey: 'c708b53429f8fffba766da7cb768fba6',
  bingSiteVerification: (import.meta.env.PUBLIC_BING_VERIFICATION as string | undefined) ?? '',
  disclaimer:
    '内容仅供网络技术研究，请遵守当地法律法规。商业展位与客观排行完全分离，部分外链含推广追踪并统一标明 sponsored，套餐与价格以各官网实时页面为准。',
};

export const CATEGORIES: Record<string, CategoryMeta> = {
  recommendations: {
    slug: 'recommendations',
    name: '机场推荐',
    seoTitle: '2026-2027 机场推荐与深度评测｜48家客观核验与IEPL专线排行 - 梯子榜',
    description:
      '2026-2027年经三网晚高峰核验的机场推荐清单、48家天梯档案与每GB成本算术拆解，覆盖极连云、光年梯、云镜、瞬云机场、鲲鹏加速等服务商。',
    badgeTone: 'green',
  },
  budget: {
    slug: 'budget',
    name: '性价比方案',
    seoTitle: '2026-2027 便宜机场推荐｜每GB成本算术对比与按量计费方案 - 梯子榜',
    description:
      '2026-2027年月付 ¥5.9—¥15 高性价比便宜机场推荐、学生党年付与永久不限时按量计费方案实测，算清节点倍率与每 GB 真实单价。',
    badgeTone: 'orange',
  },
  'clients-guides': {
    slug: 'clients-guides',
    name: '客户端与教程',
    seoTitle: '2026-2027 机场客户端与配置教程｜Clash Verge/小火箭/sing-box指南 - 梯子榜',
    description:
      '2026-2027最新 Clash Verge Rev、Shadowrocket 小火箭、sing-box、v2rayN 与软路由实战配置教程，含订阅导入与晚高峰排错。',
    badgeTone: 'blue',
  },
  'tech-unlock': {
    slug: 'tech-unlock',
    name: '专线与解锁',
    seoTitle: '2026-2027 专线机场与AI解锁评测｜IEPL/IPLC与ChatGPT原生IP - 梯子榜',
    description:
      '2026-2027 IEPL/IPLC 物理内网专线解析、ChatGPT / Claude / Gemini 原生住宅 IP 与 Netflix / Disney+ 4K 流媒体解锁实测。',
    badgeTone: 'purple',
  },
  'wiki-safety': {
    slug: 'wiki-safety',
    name: '百科与防坑',
    seoTitle: '2026-2027 梯子推荐与选型决策树｜科学上网原理与防跑路预警 - 梯子榜',
    description:
      '2026-2027 梯子与代理协议原理科普、科学上网工具选型决策树、新手指引以及高危跑路机场预警识别（含奈云/隐云避雷名单）。',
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
      { label: '梯子百科与跑路预警', href: '/categories/wiki-safety/' },
      { label: '时间轴归档', href: '/archives/', sepBefore: true },
      { label: '全站标签云', href: '/tags/' },
    ],
  },
  {
    label: '机场排行榜',
    href: '/rankings/',
    children: [
      { label: '2026-2027 完整排行榜（48家）', href: '/rankings/' },
      { label: '2026-2027 梯子推荐与选型', href: '/posts/tizi-tuijian-2026/' },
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
      { label: '评测方法与关于我们', href: '/methodology/', sepBefore: true },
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
