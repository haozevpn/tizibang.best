export interface ToolCard {
  name: string;
  description: string;
  url?: string;
  actionLabel?: string;
  command?: string;
}

export interface ToolCategory {
  id: string;
  title: string;
  subtitle?: string;
  items: ToolCard[];
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'ip',
    title: 'IP 归属 & 类型检测',
    subtitle: '检测当前节点的真实 IP、归属地、ASN、是否为机房/住宅 IP。',
    items: [
      { name: 'ip.sb', description: '显示当前 IP、运营商、国家，简洁直接。', url: 'https://ip.sb', actionLabel: '访问 ip.sb' },
      { name: 'ipinfo.io', description: '显示 IP 详情，包括 ASN 编号、是否为托管 IP（机房）。', url: 'https://ipinfo.io', actionLabel: '访问 ipinfo.io' },
      { name: 'ipleak.net', description: '综合检测：IPv4、IPv6、WebRTC 泄漏、DNS 泄漏一页搞定。', url: 'https://ipleak.net', actionLabel: '访问 ipleak.net' },
      { name: 'whoer.net', description: '检测 IP 匿名程度，给出评分，显示是否被标记为 VPN/代理。', url: 'https://whoer.net', actionLabel: '访问 whoer.net' },
      { name: 'ip-api.com', description: 'API 形式，显示 IP 信息包括是否为代理/VPN/机房的标记。', url: 'https://ip-api.com', actionLabel: '访问 ip-api.com' },
      { name: 'scamalytics.com', description: '给 IP 打反欺诈风险评分，可判断该 IP 在各平台的风险等级。', url: 'https://scamalytics.com/ip', actionLabel: '访问 scamalytics' },
    ],
  },
  {
    id: 'dns',
    title: 'DNS 泄漏检测',
    subtitle: 'DNS 泄漏意味着你的 DNS 请求没有走代理，ISP 可以看到你访问了哪些域名。',
    items: [
      { name: 'dnsleaktest.com', description: '标准 DNS 泄漏测试，有标准测试和扩展测试两种，推荐跑扩展。', url: 'https://dnsleaktest.com', actionLabel: '访问测试' },
      { name: 'browserleaks.com/dns', description: '浏览器隐私泄漏综合检测，包含 DNS、WebRTC、Canvas 指纹等。', url: 'https://browserleaks.com/dns', actionLabel: '访问测试' },
    ],
  },
  {
    id: 'speed',
    title: '网速 & 延迟测试',
    items: [
      { name: 'fast.com', description: 'Netflix 官方测速，测的是到 Netflix CDN 的速度，适合测流媒体节点。', url: 'https://fast.com', actionLabel: '打开测速' },
      { name: 'speedtest.net', description: 'Ookla 测速，可选测速服务器，全球节点都有，通用性最强。', url: 'https://speedtest.net', actionLabel: '打开测速' },
      { name: 'ping.pe', description: '从全球多个节点对目标 IP/域名 Ping，可测节点的国际连通性。', url: 'https://ping.pe', actionLabel: '打开 Ping' },
      { name: 'itdog.cn', description: '国内多地 Ping 测试，适合测节点回程到大陆的延迟。', url: 'https://www.itdog.cn/ping', actionLabel: '打开测试' },
    ],
  },
  {
    id: 'stream',
    title: '流媒体 & AI 解锁检测',
    subtitle: '检测当前节点能否解锁 Netflix、Disney+、YouTube Premium 及 ChatGPT。',
    items: [
      {
        name: 'netflix-verify（命令行）',
        description: '在 VPS 上运行的脚本，检测 Netflix 解锁类型（自制内容/全解锁）。',
        command: 'bash <(curl -fsSL https://github.com/sjlleo/netflix-verify/releases/latest)',
      },
      {
        name: 'RegionRestrictionCheck',
        description: '一键检测 Netflix/YouTube/Disney+ 等 20+ 平台的解锁情况。',
        command: 'bash <(curl -L -s check.unlock.media)',
      },
      { name: 'streaming-checker（在线）', description: '部分机场后台自带流媒体检测，或使用在线流媒体解锁检测服务。', url: 'https://streaming-checker.com', actionLabel: '访问检测' },
      { name: 'ChatGPT 访问测试', description: '直接访问 chat.openai.com，若提示 "VPN/proxy detected" 说明当前 IP 被封。', url: 'https://chat.openai.com', actionLabel: '测试访问' },
    ],
  },
  {
    id: 'clash-tools',
    title: 'Clash 相关工具',
    items: [
      { name: 'sub-web（订阅转换）', description: '将 SS/V2Ray/Trojan 订阅转换为 Clash/sing-box 格式，附加规则集。', url: 'https://sub-web.netlify.app', actionLabel: '打开工具' },
      { name: 'subconverter', description: '本地订阅转换工具，支持所有格式互转，可自部署。', url: 'https://github.com/tindy2013/subconverter', actionLabel: 'GitHub 仓库' },
      { name: 'Clash Dashboard (Yacd)', description: 'Clash 控制面板，管理节点、查看流量，可用浏览器直接访问本地 9090 端口。', url: 'http://yacd.haishan.me', actionLabel: '打开面板' },
      { name: 'Metacubex Dashboard', description: 'Mihomo/Clash Meta 官方控制面板，功能比 Yacd 更全。', url: 'https://metacubex.github.io/metacubexd', actionLabel: '打开面板' },
    ],
  },
  {
    id: 'gfw-status',
    title: 'GFW & 封锁状态查询',
    items: [
      { name: 'blocked.cn', description: '检测某个域名是否被 GFW 封锁，从国内节点测试。', url: 'https://www.blocked.cn', actionLabel: '访问查询' },
      { name: 'detector.globo.tech', description: '测试域名/IP 在中国大陆的可访问性，含 DNS 污染检测。', url: 'https://detector.globo.tech', actionLabel: '访问查询' },
    ],
  },
];
