export interface AirportPackage {
  name: string;
  price: string;
  traffic: string;
  note: string;
}

export interface Airport {
  rank: number;
  name: string;
  slug: string;
  tier: 'tested' | 'listed' | 'warning';
  tagline: string;
  description: string;
  price: string;
  traffic: string;
  unitCost: string;
  protocols: string;
  couponCode?: string;
  couponNote?: string;
  score?: number;
  specs: string[];
  tags: ('dedicated' | 'budget' | 'ai' | 'under10' | 'unlimited-devices' | 'streaming')[];
  url: string;
  reviewUrl?: string;
  packages: AirportPackage[];
}

export interface CouponItem {
  airport: string;
  lineType: string;
  code: string;
  discount: string;
  note: string;
  priceInfo: string;
  url: string;
  featured?: boolean;
  reviewUrl?: string;
  badges?: string[];
  description?: string;
}

export const AIRPORTS: Airport[] = [
  {
    "rank": 1,
    "name": "极连云",
    "slug": "jilianyun",
    "tier": "tested",
    "tagline": "IEPL/IPLC 物理内网专线 · 全节点 1.0 倍率 · 不限设备",
    "description": "高性价比 IEPL/IPLC 物理内网专线，支持 Trojan 和 Shadowsocks 协议，全线解锁 Netflix、YouTube、ChatGPT、Gemini 等主流平台。全节点 1.0 倍率、不限速、不限制并发设备数量，7×24 小时多渠道售后。",
    "price": "¥15.50/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.155/GB",
    "protocols": "IEPL/IPLC · SS / Trojan",
    "couponCode": "JLY888",
    "couponNote": "长期8折",
    "score": 9.4,
    "specs": [
      "100GB/月起",
      "6档公开套餐",
      "基准 ¥0.155/GB",
      "不限设备"
    ],
    "tags": [
      "dedicated",
      "ai",
      "unlimited-devices",
      "streaming"
    ],
    "url": "https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW",
    "reviewUrl": "/posts/jilianyun-review-2026/",
    "packages": [
      {
        "name": "轻量体验(年付)",
        "price": "¥96.00/年（折合¥8/月）",
        "traffic": "60GB/月",
        "note": "适合轻度用户，晚高峰不限速"
      },
      {
        "name": "基础套餐",
        "price": "¥15.50/月",
        "traffic": "100GB/月",
        "note": "全IPLC专线，原生IP，不限设备"
      },
      {
        "name": "进阶套餐",
        "price": "¥30.50/月",
        "traffic": "200GB/月",
        "note": "优化带宽调度，AI服务全解锁"
      },
      {
        "name": "旗舰套餐",
        "price": "¥65.50/月",
        "traffic": "500GB/月",
        "note": "高速专线，低延迟极速体验"
      },
      {
        "name": "尊享套餐",
        "price": "¥120.50/月",
        "traffic": "1000GB/月",
        "note": "顶级旗舰，最高2.5Gbps带宽"
      },
      {
        "name": "不限时套餐",
        "price": "¥399.00",
        "traffic": "600GB",
        "note": "一次性流量，永久有效，不限时间"
      }
    ]
  },
  {
    "rank": 2,
    "name": "光年梯",
    "slug": "guangnianti",
    "tier": "tested",
    "tagline": "老牌 IPLC 专线 · 抗封锁优异 · 不限客户端",
    "description": "资深团队运营的老牌高品质翻墙机场，全线采用 IPLC 专线，经典 SS 协议低延迟，抗封锁能力优异，高峰期满速不降速，不限速、不限客户端数量。",
    "price": "¥18/月",
    "traffic": "110GB/月",
    "unitCost": "¥0.164/GB",
    "protocols": "IPLC 专线 · SS 协议",
    "couponCode": "GNT80",
    "couponNote": "8折",
    "score": 9.2,
    "specs": [
      "110GB/月起",
      "6档公开套餐",
      "基准 ¥0.164/GB"
    ],
    "tags": [
      "dedicated",
      "ai",
      "unlimited-devices",
      "streaming"
    ],
    "url": "https://gnt001.gntvipaff.cc/#/?code=j1ufpE44",
    "reviewUrl": "/posts/guangnianti-review-2026/",
    "packages": [
      {
        "name": "入门版(年付)",
        "price": "¥90.00/年（折合¥7.5/月）",
        "traffic": "50GB/月",
        "note": "全IPLC专线，SS协议，不限速不限客户端"
      },
      {
        "name": "入门版",
        "price": "¥18.00/月",
        "traffic": "110GB/月",
        "note": "轻度/入门主力，全节点x1倍率"
      },
      {
        "name": "晋级版",
        "price": "¥34.00/月",
        "traffic": "220GB/月",
        "note": "进阶使用，晚高峰满速不降速"
      },
      {
        "name": "专业版",
        "price": "¥68.00/月",
        "traffic": "450GB/月",
        "note": "主力使用，自有机房与全球节点"
      },
      {
        "name": "至尊版",
        "price": "¥130.00/月",
        "traffic": "900GB/月",
        "note": "重度用户，超大带宽吞吐"
      },
      {
        "name": "独享私人专线",
        "price": "¥680.00/月",
        "traffic": "500GB/月",
        "note": "独立带宽，独立公网IP，企业/极致专属"
      }
    ]
  },
  {
    "rank": 3,
    "name": "云镜",
    "slug": "yunjing",
    "tier": "tested",
    "tagline": "最高 1000Mbps · 支持 5 台设备 · 分级售后",
    "description": "主打高速网络代理服务，最高支持1000Mbps连接速率，全套餐均可使用高速节点组，支持主流海外流媒体解锁及主流AI服务，兼容mihomo内核后端，支持5台设备同时在线。提供一次性流量套餐及周期订阅套餐，拥有有限技术支持、标准技术支持及远程技术支持等分级售后服务，适合日常上网、AI办公、海外流媒体观看及重度网络使用需求。",
    "price": "¥18/月",
    "traffic": "100GiB/月",
    "unitCost": "¥0.180/GB",
    "protocols": "Mihomo 兼容 · 千兆速率",
    "score": 9.1,
    "specs": [
      "100GiB/月起",
      "7档公开套餐",
      "基准 ¥0.180/GB"
    ],
    "tags": [
      "ai",
      "streaming"
    ],
    "url": "https://invite.yunjingvip.com/#/register?code=8Jl9a7D4",
    "reviewUrl": "/posts/yunjing-review-2026/",
    "packages": [
      {
        "name": "Air",
        "price": "¥59.00/一次性",
        "traffic": "180GiB",
        "note": "每年自动重置流量，千兆连接速率，有限技术支持，适合轻度使用及备用需求"
      },
      {
        "name": "Core",
        "price": "¥18.00/月",
        "traffic": "100GiB/月",
        "note": "高速节点组，有限技术支持，适合日常上网及AI办公"
      },
      {
        "name": "Core",
        "price": "¥188.00/年",
        "traffic": "100GiB/月",
        "note": "折合¥15.67/月，年付约87折，适合长期日常使用"
      },
      {
        "name": "Prime",
        "price": "¥36.00/月",
        "traffic": "200GiB/月",
        "note": "高速节点组，标准技术支持，适合流媒体观看及中重度用户"
      },
      {
        "name": "Prime",
        "price": "¥338.00/年",
        "traffic": "200GiB/月",
        "note": "折合¥28.17/月，年付约78折，适合长期综合使用"
      },
      {
        "name": "Ultra",
        "price": "¥49.00/月",
        "traffic": "300GiB/月",
        "note": "高速节点组，远程技术支持，适合重度视频及高流量用户"
      },
      {
        "name": "Ultra",
        "price": "¥459.00/年",
        "traffic": "300GiB/月",
        "note": "折合¥38.25/月，年付约78折，适合长期高流量需求用户"
      }
    ]
  },
  {
    "rank": 4,
    "name": "瞬云机场",
    "slug": "shunyun",
    "tier": "tested",
    "tagline": "Anycast 智能负载均衡 · 无倍率无虚标",
    "description": "采用 Anycast 智能多入口专线负载架构，晚高峰无卡顿，全节点无倍率、无虚标流量。",
    "price": "¥15/月",
    "traffic": "120GB/月",
    "unitCost": "¥0.125/GB",
    "protocols": "Anycast 多入口专线",
    "couponNote": "年付 ¥99（折合¥8.25/月）",
    "score": 9,
    "specs": [
      "120GB/月起",
      "5档公开套餐",
      "基准 ¥0.125/GB"
    ],
    "tags": [
      "dedicated",
      "budget",
      "ai",
      "streaming"
    ],
    "url": "https://ddd.jichang.best/#/register?code=o4I4kToe",
    "reviewUrl": "/posts/shunyun-review-2026/",
    "packages": [
      {
        "name": "轻量年付版",
        "price": "¥99.00/年（折合¥8.25/月）",
        "traffic": "59GB/月",
        "note": "Anycast智能多入口专线，无倍率无虚标"
      },
      {
        "name": "基础月付版",
        "price": "¥15.00/月",
        "traffic": "120GB/月",
        "note": "晚高峰无卡顿，流媒体极速秒开"
      },
      {
        "name": "进阶月付版",
        "price": "¥28.00/月",
        "traffic": "260GB/月",
        "note": "负载均衡高可用，解锁ChatGPT/Netflix"
      },
      {
        "name": "旗舰月付版",
        "price": "¥55.00/月",
        "traffic": "600GB/月",
        "note": "超大带宽，重度4K影音与下载"
      },
      {
        "name": "不限时流量包",
        "price": "¥89.00",
        "traffic": "180GB",
        "note": "一次性流量，永久有效"
      }
    ]
  },
  {
    "rank": 5,
    "name": "鲲鹏加速",
    "slug": "kunpengjiasu",
    "tier": "tested",
    "tagline": "¥5.9/月起 · 5-8 台设备 · 覆盖冷门地区",
    "description": "主打低价高性价比，最低5.9元/月，覆盖全球多国原生节点及冷门地区线路，商家标注支持ChatGPT及主流海外流媒体。前四款套餐标注1.0倍率，支持5-8台设备同时在线，高阶套餐提供晚高峰专属备用节点及VIP工单优先处理。",
    "price": "¥5.90/月",
    "traffic": "40GB/月",
    "unitCost": "¥0.148/GB",
    "protocols": "全球原生节点 · 1.0 倍率",
    "couponNote": "低至 ¥5.90/月起",
    "score": 8.9,
    "specs": [
      "40GB/月起",
      "8档公开套餐",
      "基准 ¥0.148/GB"
    ],
    "tags": [
      "budget",
      "under10",
      "ai",
      "streaming"
    ],
    "url": "https://kunpengjiasu.com/#/register?code=DlQpMn0W",
    "reviewUrl": "/posts/kunpengjiasu-review-2026/",
    "packages": [
      {
        "name": "初探北冥",
        "price": "¥5.90/月",
        "traffic": "40GB/月",
        "note": "5台设备，1.0倍率，轻度使用"
      },
      {
        "name": "初探北冥",
        "price": "¥70.00/年",
        "traffic": "40GB/月",
        "note": "年付价格按节省金额推算"
      },
      {
        "name": "万里鹏程",
        "price": "¥8.80/月",
        "traffic": "80GB/月",
        "note": "5台设备，1.0倍率，日常使用"
      },
      {
        "name": "万里鹏程",
        "price": "¥99.00/年",
        "traffic": "80GB/月",
        "note": "年付价格按节省金额推算"
      },
      {
        "name": "扶摇九万",
        "price": "¥9.90/月",
        "traffic": "100GB/月",
        "note": "5台设备，1.0倍率"
      },
      {
        "name": "扶摇九万",
        "price": "¥100.00/年",
        "traffic": "100GB/月",
        "note": "年付价格按节省金额推算"
      },
      {
        "name": "逍遥畅游",
        "price": "¥12.00/月",
        "traffic": "130GB/月（详情显示99GB，待核实）",
        "note": "5台设备，1.0倍率"
      },
      {
        "name": "吞吐山海",
        "price": "¥22.00/月",
        "traffic": "199GB/月",
        "note": "8台设备，备用节点，VIP客服"
      }
    ]
  },
  {
    "rank": 6,
    "name": "云图机场",
    "slug": "yuntujc",
    "tier": "tested",
    "tagline": "金融级专线传输 · 原生 IP 解锁流媒体与 AI",
    "description": "金融级专线传输，保证 24 小时稳定与高速流畅。原生 IP 完美解锁流媒体与 AI 工具，支持 5 台设备同时在线。",
    "price": "¥20/月",
    "traffic": "150GB/月",
    "unitCost": "¥0.133/GB",
    "protocols": "金融级专线 · 5 台设备",
    "couponCode": "yt88",
    "couponNote": "8折",
    "score": 8.9,
    "specs": [
      "150GB/月起",
      "5档公开套餐",
      "基准 ¥0.133/GB"
    ],
    "tags": [
      "dedicated",
      "ai",
      "streaming"
    ],
    "url": "https://super.yuntujc.cc/#/register?code=qPHQtI9a",
    "reviewUrl": "/posts/yuntujc-review-2026/",
    "packages": [
      {
        "name": "入门套餐",
        "price": "¥20.00/月",
        "traffic": "150GB/月",
        "note": "金融级专线传输，支持5台设备"
      },
      {
        "name": "标准套餐",
        "price": "¥35.00/月",
        "traffic": "300GB/月",
        "note": "原生IP解锁Netflix/ChatGPT，支持5台设备"
      },
      {
        "name": "高级套餐",
        "price": "¥65.00/月",
        "traffic": "600GB/月",
        "note": "晚高峰低延迟，适合商务办公与4K流媒体"
      },
      {
        "name": "旗舰套餐",
        "price": "¥120.00/月",
        "traffic": "1200GB/月",
        "note": "超大带宽吞吐，重度用户专属"
      },
      {
        "name": "不限时套餐",
        "price": "¥150.00",
        "traffic": "300GB",
        "note": "永久有效，不限时间，支持5台设备"
      }
    ]
  },
  {
    "rank": 7,
    "name": "大佬云",
    "slug": "dalaoyun",
    "tier": "tested",
    "tagline": "99.9% 高可用 SLA · 1.0 倍率 · 不限设备",
    "description": "全线搭载旗舰级 IPLC/IEPL 专线直连，提供 99.9% 高可用 SLA 保障，单节点峰值最高 2.5Gbps，原生 IP 解锁主流流媒体与 AI 服务。全节点 1.0 倍率扣费、晚高峰绝不限速、不限设备数量，覆盖港台日韩新美等 60+ 优质节点。",
    "price": "¥19.99/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.200/GB",
    "protocols": "IPLC/IEPL 旗舰 · 2.5Gbps",
    "couponNote": "年付特惠小包 ¥96/年",
    "score": 9.3,
    "specs": [
      "100GB/月起",
      "4档公开套餐",
      "基准 ¥0.200/GB",
      "不限设备"
    ],
    "tags": [
      "dedicated",
      "ai",
      "unlimited-devices",
      "streaming"
    ],
    "url": "https://haozevpn01.dalaoyunaff.com/#/?code=xA9jCleY",
    "reviewUrl": "/posts/dalaoyun-review-2026/",
    "packages": [
      {
        "name": "限时福利小包",
        "price": "¥96.00/年（折合¥8/月）",
        "traffic": "60GB/月",
        "note": "小流量/新手用户，全IPLC专线2.5Gbps，原生IP解锁，不限设备"
      },
      {
        "name": "限时福利大包",
        "price": "¥180.00/年（折合¥15/月）",
        "traffic": "120GB/月",
        "note": "电商与AI工作者专属，全节点x1倍率，晚高峰不限速"
      },
      {
        "name": "财云·福利版",
        "price": "¥19.99/月",
        "traffic": "100GB/月",
        "note": "每天不到¥0.65，旗舰级IEPL专线，99.9%高可用SLA保障"
      },
      {
        "name": "初云·进阶版",
        "price": "¥25.00/月",
        "traffic": "150GB/月",
        "note": "每天不到¥0.80，IEPL专线直连低延迟，适合日常浏览、AI助手与影音"
      }
    ]
  },
  {
    "rank": 8,
    "name": "闪电鼠",
    "slug": "shandianshu",
    "tier": "tested",
    "tagline": "60+ 原生 IP 节点 · 不限设备 · 7×24 客服",
    "description": "全 IPLC/IEPL 专线直连，单节点峰值带宽最高 2.5Gbps，原生 IP 线路完美解锁 Netflix、Disney+、ChatGPT、Claude、TikTok 等全平台服务。全节点 1.0 倍率、不限速、不限同时在线设备数量，覆盖港台日韩新美欧等 60+ 节点，7×24 小时真人客服支持。",
    "price": "¥19.88/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.199/GB",
    "protocols": "IPLC/IEPL · 2.5Gbps",
    "couponNote": "年付钜惠小包 ¥96/年",
    "score": 9,
    "specs": [
      "100GB/月起",
      "4档公开套餐",
      "基准 ¥0.199/GB",
      "不限设备"
    ],
    "tags": [
      "dedicated",
      "ai",
      "unlimited-devices",
      "streaming"
    ],
    "url": "https://haozevpn.shandianshuaff.com/#/?code=htqQLwdu",
    "reviewUrl": "/posts/shandianshu-review-2026/",
    "packages": [
      {
        "name": "限时钜惠小包",
        "price": "¥96.00/年（折合¥8/月）",
        "traffic": "60GB/月",
        "note": "小流量/新手用户，全IPLC专线峰值2.5Gbps，原生IP解锁，不限设备"
      },
      {
        "name": "限时钜惠大包",
        "price": "¥180.00/年（折合¥15/月）",
        "traffic": "120GB/月",
        "note": "AI工作者与海量追剧选手，全节点x1倍率，晚高峰不限速"
      },
      {
        "name": "性价版",
        "price": "¥19.88/月",
        "traffic": "100GB/月",
        "note": "日均低至¥0.66，智能自动调度低延迟节点，全节点解锁ChatGPT/Claude"
      },
      {
        "name": "进阶版",
        "price": "¥24.88/月",
        "traffic": "150GB/月",
        "note": "每天不到¥0.84，IEPL专线直连，适合日常浏览、AI助手与影音娱乐"
      }
    ]
  },
  {
    "rank": 9,
    "name": "边缘节点",
    "slug": "edgenova",
    "tier": "listed",
    "tagline": "自研端一键登录 · 不限设备 · 退款机制健全",
    "description": "稳定低延迟 BGP 中转加速，提供官方专属自研客户端一键登录，不限设备数量，退款机制健全。",
    "price": "¥16/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.160/GB",
    "protocols": "BGP 中转 · 自研客户端",
    "specs": [
      "100GB/月起",
      "5档公开套餐",
      "基准 ¥0.160/GB",
      "不限设备"
    ],
    "tags": [
      "unlimited-devices",
      "ai"
    ],
    "url": "https://zoio.edgenovaaff.cc/#/register?code=Oy1wZvzJ",
    "reviewUrl": "/posts/edgenova-review-2026/",
    "packages": [
      {
        "name": "轻量年付版",
        "price": "¥108.00/年（折合¥9/月）",
        "traffic": "45GB/月",
        "note": "BGP中转加速，自研客户端一键登录"
      },
      {
        "name": "基础月付版",
        "price": "¥16.00/月",
        "traffic": "100GB/月",
        "note": "不限设备数，低延迟稳定连接"
      },
      {
        "name": "进阶月付版",
        "price": "¥29.00/月",
        "traffic": "220GB/月",
        "note": "流媒体与AI解锁，健全退款保障"
      },
      {
        "name": "旗舰月付版",
        "price": "¥56.00/月",
        "traffic": "500GB/月",
        "note": "高速中转通道，主力办公娱乐"
      },
      {
        "name": "不限时流量包",
        "price": "¥98.00",
        "traffic": "180GB",
        "note": "永久有效，不过期"
      }
    ]
  },
  {
    "rank": 10,
    "name": "快狸",
    "slug": "kuaili",
    "tier": "listed",
    "tagline": "自研傻瓜式客户端 · 60+ 节点 · 不限设备",
    "description": "专属自研傻瓜式一键客户端，覆盖 60+ 全球优质专线节点，完美解锁流媒体与 AI 服务，不限设备数量。",
    "price": "¥18/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.180/GB",
    "protocols": "专线节点 · 自研客户端",
    "couponCode": "kl888",
    "couponNote": "注册折扣",
    "specs": [
      "100GB/月起",
      "5档公开套餐",
      "基准 ¥0.180/GB",
      "不限设备"
    ],
    "tags": [
      "dedicated",
      "unlimited-devices",
      "streaming"
    ],
    "url": "https://yyo649929.kuailiaff.com/#/register?code=G56QwHto",
    "reviewUrl": "/posts/kuaili-review-2026/",
    "packages": [
      {
        "name": "轻量年付套餐",
        "price": "¥120.00/年（折合¥10/月）",
        "traffic": "30GB/月",
        "note": "自研傻瓜式客户端，不限设备"
      },
      {
        "name": "入门月付套餐",
        "price": "¥18.00/月",
        "traffic": "100GB/月",
        "note": "60+全球专线节点，解锁ChatGPT/Netflix"
      },
      {
        "name": "标准月付套餐",
        "price": "¥32.00/月",
        "traffic": "220GB/月",
        "note": "高速专线，晚高峰4K流畅"
      },
      {
        "name": "旗舰月付套餐",
        "price": "¥60.00/月",
        "traffic": "500GB/月",
        "note": "大流量不限速，多终端共享"
      },
      {
        "name": "不限时流量包",
        "price": "¥110.00",
        "traffic": "200GB",
        "note": "一次性流量，不限时"
      }
    ]
  },
  {
    "rank": 11,
    "name": "速界",
    "slug": "sujie",
    "tier": "listed",
    "tagline": "高速大带宽 · 自研一键登录 · 不限设备数",
    "description": "高速大带宽代理线路，提供自研客户端一键配置登录，不限速、不限设备数。",
    "price": "¥15/月",
    "traffic": "120GB/月",
    "unitCost": "¥0.125/GB",
    "protocols": "大带宽 · 自研客户端",
    "couponCode": "sujie888",
    "couponNote": "注册折扣",
    "specs": [
      "120GB/月起",
      "5档公开套餐",
      "基准 ¥0.125/GB",
      "不限设备"
    ],
    "tags": [
      "budget",
      "unlimited-devices",
      "streaming"
    ],
    "url": "https://everett7623.speedworldaff.com/#/register?code=r7IOqoY7",
    "reviewUrl": "/posts/sujie-review-2026/",
    "packages": [
      {
        "name": "轻量年付版",
        "price": "¥90.00/年（折合¥7.5/月）",
        "traffic": "50GB/月",
        "note": "自研客户端一键登录，不限设备"
      },
      {
        "name": "标准月付版",
        "price": "¥15.00/月",
        "traffic": "120GB/月",
        "note": "高速大带宽，不限速，解锁流媒体"
      },
      {
        "name": "进阶月付版",
        "price": "¥28.00/月",
        "traffic": "260GB/月",
        "note": "晚高峰稳定高速，支持全家共享"
      },
      {
        "name": "旗舰月付版",
        "price": "¥55.00/月",
        "traffic": "600GB/月",
        "note": "超大流量与带宽，重度办公娱乐"
      },
      {
        "name": "不限时流量包",
        "price": "¥99.00",
        "traffic": "200GB",
        "note": "永久有效，不限设备数"
      }
    ]
  },
  {
    "rank": 12,
    "name": "云界线",
    "slug": "yunjiexian",
    "tier": "listed",
    "tagline": "高性价比全专线 · 不限设备 · 4K/HDR 解锁",
    "description": "高性价比全专线机场，全节点 1.0 倍率、晚高峰不限速、不限制同时在线设备数量。全线支持 Netflix、Disney+、YouTube 4K/HDR 等主流流媒体与 AI 服务解锁，支持月付/季付/半年/年付多周期订阅，流量按月自动重置。",
    "price": "¥19.88/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.199/GB",
    "protocols": "全专线 · 1.0 倍率",
    "couponCode": "yjx888",
    "couponNote": "首单8折专享折扣",
    "specs": [
      "100GB/月起",
      "4档公开套餐",
      "基准 ¥0.199/GB",
      "不限设备"
    ],
    "tags": [
      "dedicated",
      "ai",
      "unlimited-devices",
      "streaming"
    ],
    "url": "https://yiyige163.yunjiexianaff.com/#/?code=cTclFZc7",
    "reviewUrl": "/posts/yunjiexian-review-2026/",
    "packages": [
      {
        "name": "年付特惠包",
        "price": "¥96.00/年（折合¥8/月）",
        "traffic": "60GB/月",
        "note": "轻度网络用户，日常网页浏览、社交通讯与轻量办公，晚高峰不降速"
      },
      {
        "name": "性价包",
        "price": "¥19.88/月（用码首单¥15.91）",
        "traffic": "100GB/月",
        "note": "查阅文献、社交通讯、主力翻墙及4K/HDR看剧，全节点x1倍率"
      },
      {
        "name": "基础包",
        "price": "¥24.88/月（用码首单¥19.90）",
        "traffic": "150GB/月",
        "note": "日常重度浏览、外贸办公、多设备主力使用，纯专线流量"
      },
      {
        "name": "进阶包",
        "price": "¥38.88/月（用码首单¥31.10）",
        "traffic": "300GB/月",
        "note": "大流量用户、跨国远程办公、极速下载与高码率串流，全天候带宽冗余"
      }
    ]
  },
  {
    "rank": 13,
    "name": "环球梯",
    "slug": "huanqiuti",
    "tier": "listed",
    "tagline": "晚高峰大带宽 · 4K/8K 秒开 · 全平台通用",
    "description": "全球优质原生高速节点覆盖，晚高峰大带宽保障，4K/8K 视频秒开不卡顿，完美解锁主流流媒体平台及 AI 常用工具。不限设备并发、不限速、全平台客户端通用，流量每月自动重置，并提供按次流量重置包服务。",
    "price": "¥19/月",
    "traffic": "110GB/月",
    "unitCost": "¥0.173/GB",
    "protocols": "原生高速 · 不限设备",
    "specs": [
      "110GB/月起",
      "3档公开套餐",
      "基准 ¥0.173/GB",
      "不限设备"
    ],
    "tags": [
      "ai",
      "unlimited-devices",
      "streaming"
    ],
    "url": "https://haozevpn01.huanqiutiaff.com/#/?code=2xpedcFa",
    "reviewUrl": "/posts/huanqiuti-review-2026/",
    "packages": [
      {
        "name": "环球学生套餐",
        "price": "¥96.00/年（折合¥8/月）",
        "traffic": "60GB/月",
        "note": "轻度个人用户，解锁常用流媒体与AI，流量重置包¥15/次"
      },
      {
        "name": "环球轻享",
        "price": "¥19.00/月",
        "traffic": "110GB/月",
        "note": "轻度与日常个人用户，多地区线路智能选择，流量重置包¥18/次"
      },
      {
        "name": "环球畅享",
        "price": "¥29.00/月",
        "traffic": "200GB/月",
        "note": ""
      }
    ]
  },
  {
    "rank": 14,
    "name": "神行加速",
    "slug": "shenxing",
    "tier": "listed",
    "tagline": "50+ 原生 IP 节点 · 1.0 倍率 · 不限设备",
    "description": "BGP 三网优化专线，采用 VLESS 协议，原生 IP 节点覆盖香港(20)、台湾(10)、日本(10)、新加坡(10)、美国(10+) 等 50+ 节点。全节点 1.0 倍率、不限速、不限制设备连接数，晚高峰稳定不降速，支持季付9折、半年8.5折、年付8折阶梯优惠。",
    "price": "¥19.88/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.199/GB",
    "protocols": "BGP 三网优化 · VLESS",
    "couponNote": "季付9折/半年8.5折/年付8折",
    "specs": [
      "100GB/月起",
      "3档公开套餐",
      "基准 ¥0.199/GB",
      "不限设备"
    ],
    "tags": [
      "dedicated",
      "ai",
      "unlimited-devices",
      "streaming"
    ],
    "url": "https://haozevpn01.shenxingaff.com/#/?code=c2XNz7jn",
    "reviewUrl": "/posts/shenxing-review-2026/",
    "packages": [
      {
        "name": "年付特惠版",
        "price": "¥96.00/年（折合¥8/月）",
        "traffic": "60GB/月",
        "note": "小流量/新手用户，BGP三网优化+VLESS协议，不限设备（不参与7折优惠）"
      },
      {
        "name": "性价比包",
        "price": "¥19.88/月（年付¥190.88折合¥15.90/月）",
        "traffic": "100GB/月",
        "note": "入门首选，覆盖网页浏览、社交通讯与轻度视频，支持季付9折/半年8.5折"
      },
      {
        "name": "基础包",
        "price": "¥24.88/月（年付¥238.88折合¥19.90/月）",
        "traffic": "150GB/月",
        "note": "平衡价格与流量的核心主推，适合高清视频观影、高频社交与日常办公"
      }
    ]
  },
  {
    "rank": 15,
    "name": "可信云",
    "slug": "kexinyun",
    "tier": "listed",
    "tagline": "IEPL 专线不限速 · 不限设备 · 原生 IP 解锁",
    "description": "IEPL 专线不限速、不限设备数，覆盖 60+ 顶级专线节点，原生 IP 流媒体与 AI 完美解锁。",
    "price": "¥16/月",
    "traffic": "120GB/月",
    "unitCost": "¥0.133/GB",
    "protocols": "IEPL 专线 · 60+ 节点",
    "couponCode": "kxy80",
    "couponNote": "8折",
    "specs": [
      "120GB/月起",
      "5档公开套餐",
      "基准 ¥0.133/GB",
      "不限设备"
    ],
    "tags": [
      "dedicated",
      "ai",
      "unlimited-devices",
      "streaming"
    ],
    "url": "https://haibing822.kosingaff.com/#/register?code=zcjBlIde",
    "reviewUrl": "/posts/kexinyun-review-2026/",
    "packages": [
      {
        "name": "轻量年付套餐",
        "price": "¥96.00/年（折合¥8/月）",
        "traffic": "60GB/月",
        "note": "IEPL专线，不限速不限设备"
      },
      {
        "name": "基础月付套餐",
        "price": "¥16.00/月",
        "traffic": "120GB/月",
        "note": "60+顶级专线节点，原生IP解锁"
      },
      {
        "name": "进阶月付套餐",
        "price": "¥30.00/月",
        "traffic": "250GB/月",
        "note": "全平台AI与流媒体解锁，不限设备"
      },
      {
        "name": "旗舰月付套餐",
        "price": "¥58.00/月",
        "traffic": "500GB/月",
        "note": "高速低延迟，适合多设备共享"
      },
      {
        "name": "不限时套餐",
        "price": "¥128.00",
        "traffic": "200GB",
        "note": "不限时间，永久有效"
      }
    ]
  },
  {
    "rank": 16,
    "name": "榴莲云",
    "slug": "liulianyun",
    "tier": "listed",
    "tagline": "1.0 倍率 · 不限设备 · 多周期阶梯折扣",
    "description": "全 IPLC 物理专线架构，单节点峰值最高 2.5Gbps，原生 IP 完美解锁 Netflix、Disney+、ChatGPT 等流媒体与 AI 服务。全节点 1.0 倍率、晚高峰不限速、不限制设备并发数，支持季付9折、半年8.5折、年付8折阶梯优惠。",
    "price": "¥24/月",
    "traffic": "140GB/月",
    "unitCost": "¥0.171/GB",
    "protocols": "IPLC 物理专线 · 2.5Gbps",
    "couponNote": "季付9折/半年8.5折/年付8折",
    "specs": [
      "140GB/月起",
      "4档公开套餐",
      "基准 ¥0.171/GB",
      "不限设备"
    ],
    "tags": [
      "dedicated",
      "ai",
      "unlimited-devices",
      "streaming"
    ],
    "url": "https://haibing01.liulianyunaff.com/#/?code=0lnqSPF9",
    "reviewUrl": "/posts/liulianyun-review-2026/",
    "packages": [
      {
        "name": "金枕小包·年付特惠",
        "price": "¥96.00/年（折合¥8/月）",
        "traffic": "60GB/月",
        "note": "活动特惠套餐，适合小流量/新手用户，全IPLC专线，不限速不限设备"
      },
      {
        "name": "小榴莲",
        "price": "¥24.00/月（年付¥230.40折合¥19.20/月）",
        "traffic": "140GB/月",
        "note": "日常之选，兼顾日常网页浏览、社交通讯与偶尔观看视频"
      },
      {
        "name": "好榴莲",
        "price": "¥40.00/月（年付¥384.00折合¥32.00/月）",
        "traffic": "260GB/月",
        "note": "进阶之选，适合经常观看视频、学习网课与下载文件"
      },
      {
        "name": "猫山王",
        "price": "¥60.00/月（年付¥576.00折合¥48.00/月）",
        "traffic": "420GB/月",
        "note": "重度之选，高频使用工作娱乐均有余量，大流量主力"
      }
    ]
  },
  {
    "rank": 17,
    "name": "边界云 (边界云加速器)",
    "slug": "bianjiecloud",
    "tier": "listed",
    "tagline": "老牌 IPLC/IEPL · 3 天无理由退款 · 不限设备",
    "description": "老牌 IPLC/IEPL 中转网络优化机场，主打新手 3 天内无理由退款保障，不限设备数量。",
    "price": "¥22/月",
    "traffic": "120GB/月",
    "unitCost": "¥0.183/GB",
    "protocols": "IPLC/IEPL 中转优化",
    "specs": [
      "120GB/月起",
      "5档公开套餐",
      "基准 ¥0.183/GB",
      "不限设备"
    ],
    "tags": [
      "dedicated",
      "unlimited-devices",
      "streaming"
    ],
    "url": "https://www.bianjiecloud.com/r/6UQDZT",
    "reviewUrl": "/posts/bianjiecloud-review-2026/",
    "packages": [
      {
        "name": "轻量年付套餐",
        "price": "¥148.00/年（折合¥12.33/月）",
        "traffic": "50GB/月",
        "note": "老牌IPLC/IEPL专线，支持3天无理由退款"
      },
      {
        "name": "标准月付套餐",
        "price": "¥22.00/月",
        "traffic": "120GB/月",
        "note": "不限设备数量，全平台流媒体解锁"
      },
      {
        "name": "进阶月付套餐",
        "price": "¥42.00/月",
        "traffic": "260GB/月",
        "note": "晚高峰稳定高速，配备活跃TG群"
      },
      {
        "name": "旗舰月付套餐",
        "price": "¥78.00/月",
        "traffic": "550GB/月",
        "note": "高速专线通道，适合多设备主力使用"
      },
      {
        "name": "不限时流量包",
        "price": "¥130.00",
        "traffic": "200GB",
        "note": "一次性流量，永久有效"
      }
    ]
  },
  {
    "rank": 18,
    "name": "Edge-X机场",
    "slug": "edge-x",
    "tier": "listed",
    "tagline": "企业级高端专线 · 全流媒体及 AI 解锁",
    "description": "企业级 IPLC/IEPL 高端专线，全流媒体及 ChatGPT 等 AI 工具解锁支持，无套路全速运行。",
    "price": "¥16.80/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.168/GB",
    "protocols": "企业级 IPLC/IEPL",
    "couponCode": "xk808",
    "couponNote": "8折",
    "specs": [
      "100GB/月起",
      "4档公开套餐",
      "基准 ¥0.168/GB"
    ],
    "tags": [
      "dedicated",
      "ai",
      "streaming"
    ],
    "url": "https://edge-invite.net/#/register?code=73ienU2h",
    "reviewUrl": "/posts/edge-x-review-2026/",
    "packages": [
      {
        "name": "基础专线版",
        "price": "¥16.80/月",
        "traffic": "100GB/月",
        "note": "企业级IEPL/IPLC专线，无套路超速运行"
      },
      {
        "name": "进阶专线版",
        "price": "¥32.00/月",
        "traffic": "220GB/月",
        "note": "全流媒体及ChatGPT解锁，晚高峰稳定"
      },
      {
        "name": "旗舰专线版",
        "price": "¥62.00/月",
        "traffic": "500GB/月",
        "note": "高速低延迟，商务与AI高频用户首选"
      },
      {
        "name": "不限时流量包",
        "price": "¥118.00",
        "traffic": "200GB",
        "note": "一次性流量，永久有效"
      }
    ]
  },
  {
    "rank": 19,
    "name": "灯塔机场",
    "slug": "dengta",
    "tier": "listed",
    "tagline": "全平台高速覆盖 · 24 小时退款保障",
    "description": "全平台节点高速覆盖，最高支持 300Mbps 带宽与 6 台设备同时在线，提供 24 小时退款保障。",
    "price": "¥22/月",
    "traffic": "150GB/月",
    "unitCost": "¥0.147/GB",
    "protocols": "最高 300Mbps · 6 设备",
    "specs": [
      "150GB/月起",
      "5档公开套餐",
      "基准 ¥0.147/GB"
    ],
    "tags": [
      "streaming"
    ],
    "url": "https://www.dengta12.com/reg?ref=Fz0wIDwv&utm_source=invite&utm_medium=referral&utm_campaign=web",
    "reviewUrl": "/posts/dengta-review-2026/",
    "packages": [
      {
        "name": "入门年付套餐",
        "price": "¥199.00/年（折合¥16.6/月）",
        "traffic": "120GB/月",
        "note": "最高300Mbps带宽，支持6台设备"
      },
      {
        "name": "标准月付套餐",
        "price": "¥22.00/月",
        "traffic": "150GB/月",
        "note": "全平台节点覆盖，24h退款保障"
      },
      {
        "name": "高级月付套餐",
        "price": "¥39.00/月",
        "traffic": "300GB/月",
        "note": "高速流媒体解锁，支持6台设备在线"
      },
      {
        "name": "1TB独享年付包",
        "price": "¥399.00/年",
        "traffic": "1000GB/年",
        "note": "超大流量年付，重度用户专属"
      },
      {
        "name": "不限时流量包",
        "price": "¥138.00",
        "traffic": "250GB",
        "note": "永久有效，支持6台设备"
      }
    ]
  },
  {
    "rank": 20,
    "name": "极速cloud",
    "slug": "jisucloud",
    "tier": "listed",
    "tagline": "新人 ¥8.9/月入门 · 全流媒体与 ChatGPT 解锁",
    "description": "三网优化精品线路，24 小时稳定高速，完美解锁 Netflix、Disney+、ChatGPT 等平台，新人体验门槛极低。",
    "price": "¥8.90/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.089/GB",
    "protocols": "三网优化精品线路",
    "specs": [
      "100GB/月起",
      "4档公开套餐",
      "基准 ¥0.089/GB"
    ],
    "tags": [
      "budget",
      "under10",
      "ai",
      "streaming"
    ],
    "url": "https://august.jsjc456789.com",
    "reviewUrl": "/posts/jisucloud-review-2026/",
    "packages": [
      {
        "name": "新人体验套餐",
        "price": "¥8.90/月",
        "traffic": "100GB/月",
        "note": "三网优化线路，性价比入门"
      },
      {
        "name": "标准月付套餐",
        "price": "¥16.90/月",
        "traffic": "200GB/月",
        "note": "全流媒体及AI解锁，晚高峰稳定"
      },
      {
        "name": "旗舰月付套餐",
        "price": "¥32.90/月",
        "traffic": "500GB/月",
        "note": "高速精品节点，4K视频无压力"
      },
      {
        "name": "不限时流量包",
        "price": "¥69.00",
        "traffic": "150GB",
        "note": "永久有效，不过期"
      }
    ]
  },
  {
    "rank": 21,
    "name": "九云机场",
    "slug": "jiuyunjichang",
    "tier": "listed",
    "tagline": "¥6/月 150GB 入门 · 晚高峰 4K 流畅",
    "description": "海外中转线路搭配 VLESS 协议，完美解锁 Netflix、YouTube、ChatGPT、Gemini，晚高峰 4K 流畅，低至 ¥6/月起。",
    "price": "¥6/月",
    "traffic": "150GB/月",
    "unitCost": "¥0.040/GB",
    "protocols": "海外中转 · VLESS",
    "specs": [
      "150GB/月起",
      "4档公开套餐",
      "基准 ¥0.040/GB"
    ],
    "tags": [
      "budget",
      "under10",
      "ai",
      "streaming"
    ],
    "url": "https://daoyi.jiuyyq.com",
    "reviewUrl": "/posts/jiuyunjichang-review-2026/",
    "packages": [
      {
        "name": "迷你版",
        "price": "¥6.00/月",
        "traffic": "150GB/月",
        "note": "海外中转VLESS协议，极致性价比入门"
      },
      {
        "name": "青春版",
        "price": "¥12.00/月",
        "traffic": "300GB/月",
        "note": "解锁ChatGPT/Netflix，晚高峰4K流畅"
      },
      {
        "name": "旗舰版",
        "price": "¥24.00/月",
        "traffic": "600GB/月",
        "note": "大流量高速通道，主力使用"
      },
      {
        "name": "不限时流量包",
        "price": "¥50.00",
        "traffic": "200GB",
        "note": "一次性流量，永久有效"
      }
    ]
  },
  {
    "rank": 22,
    "name": "影子 (影子VPN)",
    "slug": "yingzivpn",
    "tier": "listed",
    "tagline": "原生解锁主流流媒体与 AI · 晚高峰高稳定",
    "description": "高端高速 IEPL 跨境专线，原生解锁 Netflix、Disney+ 及主流 AI 平台，晚高峰稳定性极高。",
    "price": "¥18.80/月",
    "traffic": "150GB/月",
    "unitCost": "¥0.125/GB",
    "protocols": "高端 IEPL 跨境专线",
    "specs": [
      "150GB/月起",
      "4档公开套餐",
      "基准 ¥0.125/GB"
    ],
    "tags": [
      "dedicated",
      "ai",
      "streaming"
    ],
    "url": "https://www.yingzi03.com/register?code=X7XPN1cS",
    "reviewUrl": "/posts/yingzivpn-review-2026/",
    "packages": [
      {
        "name": "基础专线版",
        "price": "¥18.80/月",
        "traffic": "150GB/月",
        "note": "高端IEPL跨境专线，原生IP解锁"
      },
      {
        "name": "进阶专线版",
        "price": "¥35.00/月",
        "traffic": "300GB/月",
        "note": "Netflix/Disney+/AI全解锁，极高稳定性"
      },
      {
        "name": "旗舰专线版",
        "price": "¥68.00/月",
        "traffic": "600GB/月",
        "note": "晚高峰满速不降速，主力商务首选"
      },
      {
        "name": "尊享专线版",
        "price": "¥128.00/月",
        "traffic": "1200GB/月",
        "note": "顶级带宽保障，重度4K与团队使用"
      }
    ]
  },
  {
    "rank": 23,
    "name": "飞猫云",
    "slug": "feimaoyun",
    "tier": "listed",
    "tagline": "2.5Gbps 稳定速率 · 原生 IP · 不限设备",
    "description": "全物理专线 IPLC 架构，最高提供 2.5Gbps 稳定速率，原生 IP 线路轻松解锁 Netflix、Disney+、ChatGPT、TikTok 等服务，不限制设备连接数量。",
    "price": "¥25/月",
    "traffic": "150GB/月",
    "unitCost": "¥0.167/GB",
    "protocols": "IPLC 物理专线 · 2.5Gbps",
    "specs": [
      "150GB/月起",
      "6档公开套餐",
      "基准 ¥0.167/GB",
      "不限设备"
    ],
    "tags": [
      "dedicated",
      "ai",
      "unlimited-devices",
      "streaming"
    ],
    "url": "https://flycat.flycatvipaff.cc/#/?code=1arEKHqh",
    "reviewUrl": "/posts/feimaoyun-review-2026/",
    "packages": [
      {
        "name": "学生版(年付)",
        "price": "¥84.00/年（折合¥7/月）",
        "traffic": "50GB/月",
        "note": "轻度学习与日常网页浏览，IPLC专线"
      },
      {
        "name": "基础版",
        "price": "¥25.00/月",
        "traffic": "150GB/月",
        "note": "全IPLC专线，原生IP解锁，不限设备数"
      },
      {
        "name": "进阶版",
        "price": "¥45.00/月",
        "traffic": "300GB/月",
        "note": "最高2.5Gbps速率，晚高峰4K秒开"
      },
      {
        "name": "旗舰版",
        "price": "¥85.00/月",
        "traffic": "600GB/月",
        "note": "大流量主力套餐，全平台流媒体/AI解锁"
      },
      {
        "name": "尊享版",
        "price": "¥150.00/月",
        "traffic": "1200GB/月",
        "note": "重度下载与团队多端共享首选"
      },
      {
        "name": "不限时流量包",
        "price": "¥120.00",
        "traffic": "200GB",
        "note": "一次性流量，不限时，用完为止"
      }
    ]
  },
  {
    "rank": 24,
    "name": "光速云",
    "slug": "guangsuyun",
    "tier": "listed",
    "tagline": "港日新节点重点优化 · 大流量配置",
    "description": "智能动态选路设计（BGP/专线），重点针对香港、日本、新加坡节点优化，大流量配置。",
    "price": "¥15/月",
    "traffic": "120GB/月",
    "unitCost": "¥0.125/GB",
    "protocols": "BGP/专线 · 动态选路",
    "specs": [
      "120GB/月起",
      "5档公开套餐",
      "基准 ¥0.125/GB"
    ],
    "tags": [
      "dedicated",
      "budget",
      "ai",
      "streaming"
    ],
    "url": "https://kjlq01.gsyvipaff.cc/#/?code=b1OTkTeL",
    "reviewUrl": "/posts/guangsuyun-review-2026/",
    "packages": [
      {
        "name": "轻量年付版",
        "price": "¥99.00/年（折合¥8.25/月）",
        "traffic": "59GB/月",
        "note": "智能动态选路，港日新节点优化"
      },
      {
        "name": "基础月付版",
        "price": "¥15.00/月",
        "traffic": "120GB/月",
        "note": "BGP+专线混合，大流量高性价比"
      },
      {
        "name": "进阶月付版",
        "price": "¥28.00/月",
        "traffic": "260GB/月",
        "note": "晚高峰低延迟，解锁主流AI与流媒体"
      },
      {
        "name": "旗舰月付版",
        "price": "¥52.00/月",
        "traffic": "600GB/月",
        "note": "高速大带宽，有专属TG群售后"
      },
      {
        "name": "不限时套餐",
        "price": "¥88.00",
        "traffic": "180GB",
        "note": "永久有效，备用首选"
      }
    ]
  },
  {
    "rank": 25,
    "name": "Nice加速",
    "slug": "nicecc",
    "tier": "listed",
    "tagline": "纯净住宅家宽 IP · AI 专属节点 · 极少掉线",
    "description": "站长长期自用推荐，采用 IEPL 南北双通道专线出口，专享纯净住宅家宽 IP 与 AI 专属节点，极速稳定极少掉线。",
    "price": "¥20/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.200/GB",
    "protocols": "IEPL 南北双通道",
    "specs": [
      "100GB/月起",
      "5档公开套餐",
      "基准 ¥0.200/GB"
    ],
    "tags": [
      "dedicated",
      "ai",
      "streaming"
    ],
    "url": "https://yao.nicecc.cc/#/register?code=7nNS5xdG",
    "reviewUrl": "/posts/nicecc-review-2026/",
    "packages": [
      {
        "name": "轻量年付版",
        "price": "¥120.00/年（折合¥10/月）",
        "traffic": "40GB/月",
        "note": "IEPL南北双通道专线，纯净家宽IP"
      },
      {
        "name": "标准月付版",
        "price": "¥20.00/月",
        "traffic": "100GB/月",
        "note": "专享AI专属节点，防风控极少掉线"
      },
      {
        "name": "进阶月付版",
        "price": "¥38.00/月",
        "traffic": "220GB/月",
        "note": "纯净住宅IP出口，完美解锁TikTok/Claude"
      },
      {
        "name": "旗舰月付版",
        "price": "¥72.00/月",
        "traffic": "500GB/月",
        "note": "站长自用同款高速专线，商务办公首选"
      },
      {
        "name": "不限时套餐",
        "price": "¥128.00",
        "traffic": "180GB",
        "note": "永久有效，不过期"
      }
    ]
  },
  {
    "rank": 26,
    "name": "灵猫网络",
    "slug": "lingmao",
    "tier": "listed",
    "tagline": "独享原生住宅 IP 出口 · 解锁 Netflix 与 ChatGPT",
    "description": "全企业级 IPLC 专线，配备独享原生住宅 IP 级出口，完美解锁 Netflix 和 ChatGPT。",
    "price": "¥15/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.150/GB",
    "protocols": "企业级 IPLC · 住宅 IP",
    "specs": [
      "100GB/月起",
      "5档公开套餐",
      "基准 ¥0.150/GB"
    ],
    "tags": [
      "dedicated",
      "budget",
      "ai",
      "streaming"
    ],
    "url": "https://haozevpn.civetaff.com/#/?code=1pboeliL",
    "reviewUrl": "/posts/lingmao-review-2026/",
    "packages": [
      {
        "name": "特惠年付版",
        "price": "¥85.00/年（折合¥7.08/月）",
        "traffic": "45GB/月",
        "note": "企业级IPLC专线，原生住宅IP出口"
      },
      {
        "name": "基础月付版",
        "price": "¥15.00/月",
        "traffic": "100GB/月",
        "note": "完美解锁Netflix与ChatGPT，晚高峰稳定"
      },
      {
        "name": "进阶月付版",
        "price": "¥28.00/月",
        "traffic": "220GB/月",
        "note": "住宅级IP防风控，AI重度用户推荐"
      },
      {
        "name": "旗舰月付版",
        "price": "¥55.00/月",
        "traffic": "500GB/月",
        "note": "企业级大带宽，高速低延迟"
      },
      {
        "name": "不限时流量包",
        "price": "¥99.00",
        "traffic": "180GB",
        "note": "一次性流量，永久有效"
      }
    ]
  },
  {
    "rank": 27,
    "name": "星岛梦",
    "slug": "xingdaomeng",
    "tier": "listed",
    "tagline": "大带宽设计 · 解锁原生区域视频与 ChatGPT",
    "description": "多线 BGP 中转大带宽设计，解锁 Netflix、ChatGPT、Disney+ 原生区域视频。",
    "price": "¥16/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.160/GB",
    "protocols": "多线 BGP 中转",
    "specs": [
      "100GB/月起",
      "4档公开套餐",
      "基准 ¥0.160/GB"
    ],
    "tags": [
      "streaming",
      "ai"
    ],
    "url": "https://wuyou202001.xdmvipaff.cc/#/?code=olWCiAhj",
    "reviewUrl": "/posts/xingdaomeng-review-2026/",
    "packages": [
      {
        "name": "基础月付版",
        "price": "¥16.00/月",
        "traffic": "100GB/月",
        "note": "多线BGP中转大带宽，解锁原生流媒体"
      },
      {
        "name": "进阶月付版",
        "price": "¥30.00/月",
        "traffic": "220GB/月",
        "note": "Netflix/Disney+/ChatGPT全解锁"
      },
      {
        "name": "旗舰月付版",
        "price": "¥58.00/月",
        "traffic": "500GB/月",
        "note": "晚高峰高速流畅，配备专属TG群"
      },
      {
        "name": "不限时流量包",
        "price": "¥110.00",
        "traffic": "200GB",
        "note": "永久有效，不限时间"
      }
    ]
  },
  {
    "rank": 28,
    "name": "全球云",
    "slug": "quanqiuyun",
    "tier": "listed",
    "tagline": "外贸办公专用 · 大内网隔离防泄密 · 多设备",
    "description": "IEPL 国际专线外贸办公专用，采用大内网隔离防泄密架构，支持多台设备同时在线。",
    "price": "¥20/月",
    "traffic": "120GB/月",
    "unitCost": "¥0.167/GB",
    "protocols": "IEPL 国际专线",
    "specs": [
      "120GB/月起",
      "4档公开套餐",
      "基准 ¥0.167/GB"
    ],
    "tags": [
      "dedicated"
    ],
    "url": "https://haozevpn.gcvipaff.cc/#/?code=WRQJc2v4",
    "reviewUrl": "/posts/quanqiuyun-review-2026/",
    "packages": [
      {
        "name": "外贸基础版",
        "price": "¥20.00/月",
        "traffic": "120GB/月",
        "note": "IEPL国际专线，大内网隔离防泄密"
      },
      {
        "name": "商务进阶版",
        "price": "¥38.00/月",
        "traffic": "260GB/月",
        "note": "外贸办公专用，支持多设备同时在线"
      },
      {
        "name": "企业旗舰版",
        "price": "¥75.00/月",
        "traffic": "600GB/月",
        "note": "高并发稳定传输，跨境电商与团队首选"
      },
      {
        "name": "不限时流量包",
        "price": "¥140.00",
        "traffic": "250GB",
        "note": "永久有效，备用防失联"
      }
    ]
  },
  {
    "rank": 29,
    "name": "寰宇云",
    "slug": "huanyuyun",
    "tier": "listed",
    "tagline": "精选原生住宅 IP · ChatGPT/Claude 低滑块",
    "description": "IEPL 国际全专线，精选原生住宅 IP 级出口，对 ChatGPT、Claude 解锁极佳，有效降低封号与滑块验证几率。",
    "price": "¥15/月",
    "traffic": "120GB/月",
    "unitCost": "¥0.125/GB",
    "protocols": "IEPL 全专线 · 住宅 IP",
    "specs": [
      "120GB/月起",
      "5档公开套餐",
      "基准 ¥0.125/GB"
    ],
    "tags": [
      "dedicated",
      "ai",
      "streaming"
    ],
    "url": "https://hyy.52kok.cn/#/register?code=K6h5VWw2",
    "reviewUrl": "/posts/huanyuyun-review-2026/",
    "packages": [
      {
        "name": "特惠年付版",
        "price": "¥89.00/年（折合¥7.4/月）",
        "traffic": "60GB/月",
        "note": "IEPL国际全专线，原生住宅IP出口"
      },
      {
        "name": "基础月付版",
        "price": "¥15.00/月",
        "traffic": "120GB/月",
        "note": "Claude/ChatGPT深度优化，降低滑块率"
      },
      {
        "name": "进阶月付版",
        "price": "¥28.00/月",
        "traffic": "250GB/月",
        "note": "晚高峰稳定高速，全平台流媒体解锁"
      },
      {
        "name": "旗舰月付版",
        "price": "¥55.00/月",
        "traffic": "550GB/月",
        "note": "顶级专线带宽，AI开发与办公主力"
      },
      {
        "name": "不限时套餐",
        "price": "¥99.00",
        "traffic": "200GB",
        "note": "永久有效，不过期"
      }
    ]
  },
  {
    "rank": 30,
    "name": "Lumina",
    "slug": "lumina",
    "tier": "listed",
    "tagline": "直连+中转混合 · 1000Mbps · 不限设备并发",
    "description": "Hysteria2 直连与 AnyTLS 中转混合架构，不限设备并发数量，提供 1000Mbps 大带宽，抗干扰能力强。",
    "price": "¥10/月",
    "traffic": "200GB/月",
    "unitCost": "¥0.050/GB",
    "protocols": "Hysteria2 + AnyTLS",
    "specs": [
      "200GB/月起",
      "3档公开套餐",
      "基准 ¥0.050/GB",
      "不限设备"
    ],
    "tags": [
      "budget",
      "under10",
      "unlimited-devices"
    ],
    "url": "https://lumina.yakit.de5.net/#/register?code=dCgHyjFi",
    "reviewUrl": "/posts/lumina-review-2026/",
    "packages": [
      {
        "name": "入门版",
        "price": "¥10.00/月",
        "traffic": "200GB/月",
        "note": "Hysteria2+AnyTLS混合架构，不限设备数"
      },
      {
        "name": "标准版",
        "price": "¥18.00/月",
        "traffic": "400GB/月",
        "note": "1000Mbps大带宽，晚高峰高速吞吐"
      },
      {
        "name": "旗舰版",
        "price": "¥35.00/月",
        "traffic": "800GB/月",
        "note": "超大流量池，适合多设备及大文件下载"
      }
    ]
  },
  {
    "rank": 31,
    "name": "拼好连 (Runway Cloud)",
    "slug": "pinhaolian",
    "tier": "listed",
    "tagline": "¥9.9/月拼团高性价比 · 不限客户端连接数",
    "description": "拼团共享高性价比代表，IEPL/BGP 混合专线，不限客户端连接数，提供 200M/400M 甚至不限速带宽。",
    "price": "¥9.90/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.099/GB",
    "protocols": "IEPL/BGP 混合专线",
    "specs": [
      "100GB/月起",
      "4档公开套餐",
      "基准 ¥0.099/GB"
    ],
    "tags": [
      "dedicated",
      "budget",
      "under10",
      "unlimited-devices"
    ],
    "url": "https://sxzofrnamc.runwayhz.com/#/landing?code=A63zaSvx",
    "reviewUrl": "/posts/pinhaolian-review-2026/",
    "packages": [
      {
        "name": "拼团入门版",
        "price": "¥9.90/月",
        "traffic": "100GB/月",
        "note": "IEPL/BGP专线，200M带宽，不限设备数"
      },
      {
        "name": "拼团标准版",
        "price": "¥18.90/月",
        "traffic": "250GB/月",
        "note": "400M高速带宽，晚高峰4K秒开"
      },
      {
        "name": "拼团旗舰版",
        "price": "¥35.90/月",
        "traffic": "500GB/月",
        "note": "不限速全速通道，支持流媒体与AI解锁"
      },
      {
        "name": "不限时流量包",
        "price": "¥79.00",
        "traffic": "150GB",
        "note": "永久有效，不限客户端连接"
      }
    ]
  },
  {
    "rank": 32,
    "name": "99吧",
    "slug": "99ba",
    "tier": "listed",
    "tagline": "支持 99 台设备同时在线 · 解锁 AI 与流媒体",
    "description": "经典 SS 协议加密通道，支持多达 99 台设备同时在线，支持 ChatGPT 等 AI 及各种流媒体解锁。",
    "price": "¥14.90/月",
    "traffic": "150GB/月",
    "unitCost": "¥0.099/GB",
    "protocols": "经典 SS 协议 · 99 设备",
    "couponCode": "2026-99",
    "couponNote": "注册折扣",
    "specs": [
      "150GB/月起",
      "4档公开套餐",
      "基准 ¥0.099/GB"
    ],
    "tags": [
      "budget",
      "ai",
      "unlimited-devices",
      "streaming"
    ],
    "url": "https://99ba.net/register?code=Uni7IOJh",
    "reviewUrl": "/posts/99ba-review-2026/",
    "packages": [
      {
        "name": "轻量年付版",
        "price": "¥90.00/年（折合¥7.5/月）",
        "traffic": "66GB/月",
        "note": "SS加密通道，支持99台设备同时在线"
      },
      {
        "name": "基础月付版",
        "price": "¥14.90/月",
        "traffic": "150GB/月",
        "note": "解锁ChatGPT及主流流媒体，多端共享"
      },
      {
        "name": "进阶月付版",
        "price": "¥26.90/月",
        "traffic": "320GB/月",
        "note": "高速稳定通道，适合合租与团队使用"
      },
      {
        "name": "不限时流量包",
        "price": "¥88.00",
        "traffic": "200GB",
        "note": "永久有效，支持99台设备"
      }
    ]
  },
  {
    "rank": 33,
    "name": "锦云",
    "slug": "jinyun",
    "tier": "listed",
    "tagline": "¥6/月 50GB 极致入门 · 多端一键导入",
    "description": "全节点支持高性价比中转/专线，月付低至 ¥6 提供 50GB 流量，支持多端配置一键导入。",
    "price": "¥6/月",
    "traffic": "50GB/月",
    "unitCost": "¥0.120/GB",
    "protocols": "中转/专线全节点",
    "specs": [
      "50GB/月起",
      "3档公开套餐",
      "基准 ¥0.120/GB"
    ],
    "tags": [
      "budget",
      "under10",
      "streaming"
    ],
    "url": "https://216.236.63.115/#/register?code=BIGc8qrQ",
    "reviewUrl": "/posts/jinyun-review-2026/",
    "packages": [
      {
        "name": "体验入门版",
        "price": "¥6.00/月",
        "traffic": "50GB/月",
        "note": "极致低价入门，中转/专线节点全覆盖"
      },
      {
        "name": "标准月付版",
        "price": "¥12.00/月",
        "traffic": "150GB/月",
        "note": "多端一键导入，解锁主流流媒体"
      },
      {
        "name": "高级月付版",
        "price": "¥22.00/月",
        "traffic": "350GB/月",
        "note": "大流量高性价比，专属TG群技术支持"
      }
    ]
  },
  {
    "rank": 34,
    "name": "极速云机场",
    "slug": "jisuyun",
    "tier": "listed",
    "tagline": "年付 ¥99 享 800GB/月 · 大流量性价比代表",
    "description": "大流量用户的福音，IEPL/BGP 多线融合，入门年付套餐即享每月 800GB 超大带宽流量。",
    "price": "¥15/月",
    "traffic": "500GB/月",
    "unitCost": "¥0.030/GB",
    "protocols": "IEPL/BGP 多线融合",
    "specs": [
      "500GB/月起",
      "4档公开套餐",
      "基准 ¥0.030/GB"
    ],
    "tags": [
      "dedicated",
      "budget",
      "streaming"
    ],
    "url": "https://tg.sintotgch.com/#/register?code=RENHYxqv",
    "reviewUrl": "/posts/jisuyun-review-2026/",
    "packages": [
      {
        "name": "超值年付版",
        "price": "¥99.00/年（折合¥8.25/月）",
        "traffic": "800GB/月",
        "note": "IEPL/BGP融合，大流量性价比之王"
      },
      {
        "name": "标准月付版",
        "price": "¥15.00/月",
        "traffic": "500GB/月",
        "note": "晚高峰高速稳定，适合4K视频与下载"
      },
      {
        "name": "旗舰月付版",
        "price": "¥28.00/月",
        "traffic": "1000GB/月",
        "note": "1TB超大月流量，重度用户专属"
      },
      {
        "name": "不限时流量包",
        "price": "¥99.00",
        "traffic": "500GB",
        "note": "一次性大流量包，永久有效"
      }
    ]
  },
  {
    "rank": 35,
    "name": "山水云",
    "slug": "shanshuiyun",
    "tier": "listed",
    "tagline": "电信/联通/移动路由精细优化 · 晚高峰低丢包",
    "description": "IEPL 专线架构，专门对电信、联通、移动三网路由进行精细化优化，晚高峰低丢包率表现优秀。",
    "price": "¥14.99/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.150/GB",
    "protocols": "IEPL 专线 · 三网优化",
    "specs": [
      "100GB/月起",
      "4档公开套餐",
      "基准 ¥0.150/GB"
    ],
    "tags": [
      "dedicated",
      "budget",
      "ai"
    ],
    "url": "https://47.86.34.254:5210/#/register?code=jkziWeb8",
    "reviewUrl": "/posts/shanshuiyun-review-2026/",
    "packages": [
      {
        "name": "基础月付版",
        "price": "¥14.99/月",
        "traffic": "100GB/月",
        "note": "IEPL专线，三网路由精细化优化"
      },
      {
        "name": "进阶月付版",
        "price": "¥28.99/月",
        "traffic": "220GB/月",
        "note": "晚高峰极低丢包，流媒体与AI全解锁"
      },
      {
        "name": "旗舰月付版",
        "price": "¥55.99/月",
        "traffic": "500GB/月",
        "note": "高速低延迟，配备活跃TG群售后"
      },
      {
        "name": "不限时流量包",
        "price": "¥99.00",
        "traffic": "180GB",
        "note": "永久有效，不过期"
      }
    ]
  },
  {
    "rank": 36,
    "name": "秒秒云",
    "slug": "miaomiaoyun",
    "tier": "listed",
    "tagline": "完全不限同时在线设备 · 家庭/宿舍共享首选",
    "description": "BGP 多线智能中转，完全不限制同时在线设备数，非常适合家庭或宿舍多人分享使用。",
    "price": "¥14/月",
    "traffic": "128GB/月",
    "unitCost": "¥0.109/GB",
    "protocols": "BGP 多线智能中转",
    "specs": [
      "128GB/月起",
      "4档公开套餐",
      "基准 ¥0.109/GB",
      "不限设备"
    ],
    "tags": [
      "budget",
      "unlimited-devices",
      "ai"
    ],
    "url": "https://141.11.77.26/#/register?code=g3bq7bpK",
    "reviewUrl": "/posts/miaomiaoyun-review-2026/",
    "packages": [
      {
        "name": "入门月付版",
        "price": "¥14.00/月",
        "traffic": "128GB/月",
        "note": "BGP多线智能中转，完全不限设备数"
      },
      {
        "name": "进阶月付版",
        "price": "¥26.00/月",
        "traffic": "280GB/月",
        "note": "家庭合租首选，流媒体与AI全解锁"
      },
      {
        "name": "旗舰月付版",
        "price": "¥49.00/月",
        "traffic": "600GB/月",
        "note": "大带宽不限速，多端同时在线流畅"
      },
      {
        "name": "不限时流量包",
        "price": "¥95.00",
        "traffic": "200GB",
        "note": "永久有效，不限设备数"
      }
    ]
  },
  {
    "rank": 37,
    "name": "迅达VPN",
    "slug": "xundavpn",
    "tier": "listed",
    "tagline": "原生 IP 节点丰富 · 晚高峰 YouTube 秒开 4K",
    "description": "主打海外音视频流媒体解锁，BGP 中转与专线结合，原生 IP 节点极多，晚高峰 YouTube 自动秒开 4K。",
    "price": "¥15/月",
    "traffic": "150GB/月",
    "unitCost": "¥0.100/GB",
    "protocols": "BGP 中转 + 专线",
    "specs": [
      "150GB/月起",
      "3档公开套餐",
      "基准 ¥0.100/GB"
    ],
    "tags": [
      "streaming"
    ],
    "url": "https://rcyt.ascsgg.com/register?code=lfITU4zy",
    "reviewUrl": "/posts/xundavpn-review-2026/",
    "packages": [
      {
        "name": "基础月付版",
        "price": "¥15.00/月",
        "traffic": "150GB/月",
        "note": "BGP中转/专线，原生IP节点极多"
      },
      {
        "name": "进阶月付版",
        "price": "¥28.00/月",
        "traffic": "320GB/月",
        "note": "晚高峰YouTube秒开4K，流媒体深度解锁"
      },
      {
        "name": "旗舰月付版",
        "price": "¥52.00/月",
        "traffic": "680GB/月",
        "note": "超大流量池，重度影音追剧必备"
      }
    ]
  },
  {
    "rank": 38,
    "name": "可达加速器",
    "slug": "keda",
    "tier": "listed",
    "tagline": "¥10/月 100GB · 适合学术检索与网页浏览",
    "description": "极简轻量级直连与中转优化，适合查资料、学术检索与网页浏览的轻度科学上网用户。",
    "price": "¥10/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.100/GB",
    "protocols": "轻量级直连与中转",
    "specs": [
      "100GB/月起",
      "3档公开套餐",
      "基准 ¥0.100/GB"
    ],
    "tags": [
      "budget",
      "under10"
    ],
    "url": "https://1.mkd997.com/#/register?code=JgTY5JiT",
    "reviewUrl": "/posts/keda-review-2026/",
    "packages": [
      {
        "name": "轻量入门版",
        "price": "¥10.00/月",
        "traffic": "100GB/月",
        "note": "极简轻量中转/专线，适合查资料与网页检索"
      },
      {
        "name": "标准月付版",
        "price": "¥18.00/月",
        "traffic": "220GB/月",
        "note": "稳定低延迟，支持常见AI与流媒体"
      },
      {
        "name": "进阶月付版",
        "price": "¥32.00/月",
        "traffic": "450GB/月",
        "note": "大流量日常主力，连接稳定"
      }
    ]
  },
  {
    "rank": 39,
    "name": "奈云",
    "slug": "naiyun",
    "tier": "warning",
    "tagline": "⚠ 已跑路 — 2026 年 6 月确认失联",
    "description": "【跑路公告】已于 2026 年 6 月确诊彻底跑路失联，节点全灭，请绝对不要充值购买！",
    "price": "—",
    "traffic": "无",
    "unitCost": "—",
    "protocols": "已停止运营",
    "specs": [
      "2026-06 跑路失联"
    ],
    "tags": [],
    "url": "https://www.anyaff.cc?path=register&code=A612DB2z",
    "reviewUrl": "/posts/naiyun-warning-2026/",
    "packages": [
      {
        "name": "历史入门套餐",
        "price": "¥10.60/月",
        "traffic": "168GB/月",
        "note": "⚠️ 已确认跑路失联，切勿购买"
      }
    ]
  },
  {
    "rank": 40,
    "name": "隐云",
    "slug": "yinyun",
    "tier": "warning",
    "tagline": "⚠ 高危预警 — 与奈云同一运营主体",
    "description": "【高危预警】与已跑路的奈云为同一运营主体，官网及支付通道严重异常，请注意避雷！",
    "price": "—",
    "traffic": "无",
    "unitCost": "—",
    "protocols": "高危预警",
    "specs": [
      "与奈云同主体 · 高危"
    ],
    "tags": [],
    "url": "https://wkacc.xyz/?code=711d7afb",
    "reviewUrl": "/posts/yinyun-warning-2026/",
    "packages": [
      {
        "name": "历史基础套餐",
        "price": "¥25.00/月",
        "traffic": "150GB/月",
        "note": "⚠️ 与奈云同主体，高危预警，请避雷"
      }
    ]
  },
  {
    "rank": 41,
    "name": "山海机场",
    "slug": "shanhai",
    "tier": "listed",
    "tagline": "¥6/月极低预算入门 · 配 ¥45/100GB 不限时包",
    "description": "极低预算翻墙首选，全专线架构，月付低至 ¥6 提供 45GB 流量，并配备按量付费（不限时间）套餐。",
    "price": "¥6/月",
    "traffic": "45GB/月",
    "unitCost": "¥0.133/GB",
    "protocols": "全专线架构",
    "specs": [
      "45GB/月起",
      "4档公开套餐",
      "基准 ¥0.133/GB"
    ],
    "tags": [
      "dedicated",
      "budget",
      "under10"
    ],
    "url": "https://shanhai.sbs/#/register?code=qVTbPfWP",
    "reviewUrl": "/posts/shanhai-review-2026/",
    "packages": [
      {
        "name": "迷你入门版",
        "price": "¥6.00/月",
        "traffic": "45GB/月",
        "note": "专线线路，极致低预算入门与备用"
      },
      {
        "name": "标准月付版",
        "price": "¥12.00/月",
        "traffic": "120GB/月",
        "note": "晚高峰流畅，解锁主流AI与视频平台"
      },
      {
        "name": "旗舰月付版",
        "price": "¥24.00/月",
        "traffic": "300GB/月",
        "note": "大流量高性价比，专属TG群支持"
      },
      {
        "name": "不限时流量包",
        "price": "¥45.00",
        "traffic": "100GB",
        "note": "按量付费永久有效，备用防失联良药"
      }
    ]
  },
  {
    "rank": 42,
    "name": "LiZione",
    "slug": "lizione",
    "tier": "listed",
    "tagline": "流媒体解锁专项配置 · 多端傻瓜式导入",
    "description": "纯正 BGP 专线直达，针对流媒体解锁线路进行专门配置，多端配置傻瓜式一键导入。",
    "price": "¥10/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.100/GB",
    "protocols": "纯正 BGP 专线",
    "specs": [
      "100GB/月起",
      "3档公开套餐",
      "基准 ¥0.100/GB"
    ],
    "tags": [
      "budget",
      "under10",
      "streaming"
    ],
    "url": "https://lizione.vip/#/register?code=Wmf3jYMy",
    "reviewUrl": "/posts/lizione-review-2026/",
    "packages": [
      {
        "name": "入门月付版",
        "price": "¥10.00/月",
        "traffic": "100GB/月",
        "note": "纯正BGP专线直达，多端傻瓜式导入"
      },
      {
        "name": "标准月付版",
        "price": "¥19.00/月",
        "traffic": "220GB/月",
        "note": "流媒体针对性解锁配置，晚高峰稳定"
      },
      {
        "name": "旗舰月付版",
        "price": "¥36.00/月",
        "traffic": "480GB/月",
        "note": "高速大带宽，适合4K流媒体与AI使用"
      }
    ]
  },
  {
    "rank": 43,
    "name": "哆啦A梦",
    "slug": "doraemon",
    "tier": "listed",
    "tagline": "海外游戏联机低延迟优化 · 兼顾流媒体与 AI",
    "description": "IEPL 内网专线设计，特别针对海外游戏联机代理进行低延迟优化，同时兼顾流媒体与 AI 解锁。",
    "price": "¥10/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.100/GB",
    "protocols": "IEPL 内网专线",
    "specs": [
      "100GB/月起",
      "4档公开套餐",
      "基准 ¥0.100/GB"
    ],
    "tags": [
      "dedicated",
      "budget",
      "under10",
      "ai"
    ],
    "url": "https://store.yyds2-doraemon.site/login/register?invite_code=5VxQMw0k",
    "reviewUrl": "/posts/doraemon-review-2026/",
    "packages": [
      {
        "name": "轻量入门版",
        "price": "¥10.00/月",
        "traffic": "100GB/月",
        "note": "IEPL内网专线，游戏低延迟优化"
      },
      {
        "name": "标准月付版",
        "price": "¥19.00/月",
        "traffic": "220GB/月",
        "note": "联机加速+流媒体全解锁，晚高峰稳健"
      },
      {
        "name": "旗舰月付版",
        "price": "¥36.00/月",
        "traffic": "500GB/月",
        "note": "高速专线通道，游戏玩家与主力首选"
      },
      {
        "name": "不限时流量包",
        "price": "¥88.00",
        "traffic": "200GB",
        "note": "一次性流量，永久有效"
      }
    ]
  },
  {
    "rank": 44,
    "name": "大哥云",
    "slug": "dageyun",
    "tier": "listed",
    "tagline": "提供试用体验包 · 自研傻瓜客户端免 Clash",
    "description": "老牌 IEPL/IPLC 专线机场，提供免费/低价试用体验及傻瓜化自研定制客户端，免去任何 Clash 复杂配置。",
    "price": "¥19.90/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.199/GB",
    "protocols": "老牌 IEPL/IPLC · 自研端",
    "specs": [
      "100GB/月起",
      "4档公开套餐",
      "基准 ¥0.199/GB"
    ],
    "tags": [
      "dedicated",
      "streaming"
    ],
    "url": "https://aff02.dgy02.com/#/register?code=T0q7hXMH",
    "reviewUrl": "/posts/dageyun-review-2026/",
    "packages": [
      {
        "name": "试用体验包",
        "price": "免费/低价试用",
        "traffic": "限量体验",
        "note": "新用户购前体验定制客户端与线路"
      },
      {
        "name": "基础月付版",
        "price": "¥19.90/月",
        "traffic": "100GB/月",
        "note": "老牌IEPL/IPLC专线，自研傻瓜客户端"
      },
      {
        "name": "进阶月付版",
        "price": "¥35.00/月",
        "traffic": "220GB/月",
        "note": "免去复杂配置一键连接，晚高峰满速"
      },
      {
        "name": "旗舰月付版",
        "price": "¥68.00/月",
        "traffic": "500GB/月",
        "note": "高速稳定专线，配备专属TG社群售后"
      }
    ]
  },
  {
    "rank": 45,
    "name": "龙猫云",
    "slug": "longmaoyun",
    "tier": "listed",
    "tagline": "大额不限时流量包 · 多终端同步运行",
    "description": "高速 IEPL 物理专线，提供大额一次性流量包和超值年付，支持多终端同步完美运行。",
    "price": "¥15/月",
    "traffic": "150GB/月",
    "unitCost": "¥0.100/GB",
    "protocols": "高速 IEPL 物理专线",
    "specs": [
      "150GB/月起",
      "4档公开套餐",
      "基准 ¥0.100/GB"
    ],
    "tags": [
      "dedicated",
      "ai",
      "streaming"
    ],
    "url": "https://inv05.lmaff01.cc/register?aff=fQgKL9YC",
    "reviewUrl": "/posts/longmaoyun-review-2026/",
    "packages": [
      {
        "name": "基础月付版",
        "price": "¥15.00/月",
        "traffic": "150GB/月",
        "note": "高速IEPL物理专线，多终端同步运行"
      },
      {
        "name": "进阶月付版",
        "price": "¥30.00/月",
        "traffic": "320GB/月",
        "note": "全平台流媒体与AI解锁，晚高峰流畅"
      },
      {
        "name": "旗舰月付版",
        "price": "¥58.00/月",
        "traffic": "700GB/月",
        "note": "大流量高速通道，主力办公与4K影音"
      },
      {
        "name": "大额不限时包",
        "price": "¥128.00",
        "traffic": "300GB",
        "note": "一次性大额流量，永久有效"
      }
    ]
  },
  {
    "rank": 46,
    "name": "飞鸟机场",
    "slug": "feiniaojichang",
    "tier": "listed",
    "tagline": "大带宽突发吞吐 · 晚高峰 4K 播放平滑",
    "description": "IEPL 物理全专线过境，具备大带宽突发吞吐能力，晚高峰 4K 播放无缝平滑。",
    "price": "¥15/月",
    "traffic": "100GB/月",
    "unitCost": "¥0.150/GB",
    "protocols": "IEPL 物理全专线",
    "specs": [
      "100GB/月起",
      "4档公开套餐",
      "基准 ¥0.150/GB"
    ],
    "tags": [
      "dedicated",
      "ai",
      "streaming"
    ],
    "url": "https://fbinv02.fbaff.cc/auth/register?code=tKfsJoVl",
    "reviewUrl": "/posts/feiniaojichang-review-2026/",
    "packages": [
      {
        "name": "基础月付版",
        "price": "¥15.00/月",
        "traffic": "100GB/月",
        "note": "IEPL物理全专线过境，大带宽突发吞吐"
      },
      {
        "name": "进阶月付版",
        "price": "¥28.00/月",
        "traffic": "220GB/月",
        "note": "晚高峰4K播放无缝平滑，解锁主流AI"
      },
      {
        "name": "旗舰月付版",
        "price": "¥55.00/月",
        "traffic": "500GB/月",
        "note": "顶级专线稳定性，配备专属TG群"
      },
      {
        "name": "不限时流量包",
        "price": "¥99.00",
        "traffic": "180GB",
        "note": "永久有效，不过期"
      }
    ]
  },
  {
    "rank": 47,
    "name": "青云梯",
    "slug": "qingyunti",
    "tier": "listed",
    "tagline": "¥8/月学生科研必备 · 支持 ¥68 不限时包",
    "description": "轻度低价 IPLC 专线与直连优化，傻瓜式快速配置一键导入，最划算包月仅 ¥8，学生科研必备。",
    "price": "¥8/月",
    "traffic": "60GB/月",
    "unitCost": "¥0.133/GB",
    "protocols": "IPLC 专线 + 直连优化",
    "specs": [
      "60GB/月起",
      "4档公开套餐",
      "基准 ¥0.133/GB"
    ],
    "tags": [
      "dedicated",
      "budget",
      "under10"
    ],
    "url": "https://a09.qytaff02.cc/register?aff=FSYW2vrc",
    "reviewUrl": "/posts/qingyunti-review-2026/",
    "packages": [
      {
        "name": "轻量入门版",
        "price": "¥8.00/月",
        "traffic": "60GB/月",
        "note": "IPLC专线/直连优化，学生科研必备"
      },
      {
        "name": "标准月付版",
        "price": "¥15.00/月",
        "traffic": "150GB/月",
        "note": "傻瓜式快速配置一键导入，稳定流畅"
      },
      {
        "name": "进阶月付版",
        "price": "¥28.00/月",
        "traffic": "320GB/月",
        "note": "解锁ChatGPT/Netflix，晚高峰低延迟"
      },
      {
        "name": "不限时流量包",
        "price": "¥68.00",
        "traffic": "150GB",
        "note": "永久有效，备用首选"
      }
    ]
  },
  {
    "rank": 48,
    "name": "花云 (FlowerCloud)",
    "slug": "flowercloud",
    "tier": "listed",
    "tagline": "顶级线路质量与口碑 · 商业办公外贸首选",
    "description": "行业旗舰金牌 IEPL 专线，顶级线路质量与售后口碑，专为高标准商业办公、外贸企业设计。",
    "price": "¥39/月",
    "traffic": "150GB/月",
    "unitCost": "¥0.260/GB",
    "protocols": "行业旗舰金牌 IEPL",
    "specs": [
      "150GB/月起",
      "4档公开套餐",
      "基准 ¥0.260/GB"
    ],
    "tags": [
      "dedicated",
      "ai",
      "streaming"
    ],
    "url": "https://api-flowercloud.com/aff.php?aff=16018",
    "reviewUrl": "/posts/flowercloud-review-2026/",
    "packages": [
      {
        "name": "轻量年付版",
        "price": "¥128.00/年（折合¥10.6/月）",
        "traffic": "20GB/月",
        "note": "行业旗舰金牌IEPL专线，轻度备用与办公"
      },
      {
        "name": "基础月付版",
        "price": "¥39.00/月",
        "traffic": "150GB/月",
        "note": "顶级线路质量，高标准商业办公首选"
      },
      {
        "name": "进阶月付版",
        "price": "¥69.00/月",
        "traffic": "300GB/月",
        "note": "晚高峰零丢包，全平台原生IP解锁"
      },
      {
        "name": "旗舰月付版",
        "price": "¥129.00/月",
        "traffic": "600GB/月",
        "note": "旗舰级带宽保障，外贸团队与重度用户"
      }
    ]
  }
];

export const TOTAL_PACKAGES = AIRPORTS.reduce((sum, a) => sum + a.packages.length, 0);

export const FEATURED_COUPONS: CouponItem[] = [
  {
    "airport": "极连云",
    "lineType": "IEPL/IPLC 物理内网专线",
    "code": "JLY888",
    "discount": "8折",
    "note": "长期有效",
    "priceInfo": "起步 ¥15.50/月（折后约 ¥12.40）· 100GB",
    "url": "https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW",
    "reviewUrl": "/posts/jilianyun-review-2026/",
    "featured": true,
    "badges": [
      "IEPL/IPLC",
      "1.0倍率",
      "ChatGPT"
    ],
    "description": "高性价比 IEPL/IPLC 物理内网专线，全节点 1.0 倍率，不限设备数，AI 与流媒体全解锁。"
  },
  {
    "airport": "光年梯",
    "lineType": "老牌 IPLC 专线",
    "code": "GNT80",
    "discount": "8折",
    "note": "长期有效",
    "priceInfo": "起步 ¥18.00/月（8折后约 ¥14.40）· 110GB",
    "url": "https://gnt001.gntvipaff.cc/#/?code=j1ufpE44",
    "reviewUrl": "/posts/guangnianti-review-2026/",
    "badges": [
      "IPLC专线",
      "老牌口碑"
    ],
    "description": "资深团队运营的老牌高品质 IPLC 专线，SS 协议低延迟，抗封锁能力优异。"
  },
  {
    "airport": "云图机场",
    "lineType": "金融级专线",
    "code": "yt88",
    "discount": "8折",
    "note": "长期有效",
    "priceInfo": "起步 ¥20.00/月（折后 ¥16.00）· 150GB",
    "url": "https://super.yuntujc.cc/#/register?code=qPHQtI9a",
    "reviewUrl": "/posts/yuntujc-review-2026/",
    "badges": [
      "金融级专线",
      "原生IP"
    ],
    "description": "金融级专线传输，24小时稳定高速，原生 IP 解锁流媒体与 AI 工具，支持 5 台设备。"
  },
  {
    "airport": "云界线",
    "lineType": "全专线 1.0 倍率",
    "code": "yjx888",
    "discount": "首单8折",
    "note": "首单专享折扣",
    "priceInfo": "起步 ¥19.88/月（用码首单 ¥15.91）· 100GB",
    "url": "https://yiyige163.yunjiexianaff.com/#/?code=cTclFZc7",
    "reviewUrl": "/posts/yunjiexian-review-2026/",
    "badges": [
      "全专线",
      "1.0倍率",
      "不限设备"
    ],
    "description": "高性价比全专线机场，晚高峰不限速、不限设备，支持月/季/半年/年多周期订阅。"
  }
];

export const MORE_COUPONS: CouponItem[] = [
  {
    "airport": "快狸",
    "lineType": "自研客户端 · 60+专线",
    "code": "kl888",
    "discount": "专属折扣",
    "note": "长期有效",
    "priceInfo": "¥18.00/月起",
    "url": "https://yyo649929.kuailiaff.com/#/register?code=G56QwHto",
    "reviewUrl": "/posts/kuaili-review-2026/"
  },
  {
    "airport": "速界",
    "lineType": "高速大带宽 · 自研端",
    "code": "sujie888",
    "discount": "注册优惠",
    "note": "长期有效",
    "priceInfo": "¥15.00/月起",
    "url": "https://everett7623.speedworldaff.com/#/register?code=r7IOqoY7",
    "reviewUrl": "/posts/sujie-review-2026/"
  },
  {
    "airport": "可信云",
    "lineType": "IEPL 60+ 专线",
    "code": "kxy80",
    "discount": "8折",
    "note": "长期有效",
    "priceInfo": "¥16.00/月起",
    "url": "https://haibing822.kosingaff.com/#/register?code=zcjBlIde",
    "reviewUrl": "/posts/kexinyun-review-2026/"
  },
  {
    "airport": "Edge-X机场",
    "lineType": "企业级 IPLC/IEPL",
    "code": "xk808",
    "discount": "8折",
    "note": "长期有效",
    "priceInfo": "¥16.80/月起",
    "url": "https://edge-invite.net/#/register?code=73ienU2h",
    "reviewUrl": "/posts/edge-x-review-2026/"
  },
  {
    "airport": "99吧",
    "lineType": "SS 加密 · 99 设备",
    "code": "2026-99",
    "discount": "专属优惠",
    "note": "长期有效",
    "priceInfo": "¥14.90/月起",
    "url": "https://99ba.net/register?code=Uni7IOJh",
    "reviewUrl": "/posts/99ba-review-2026/"
  }
];
