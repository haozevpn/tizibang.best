export const AFFILIATE_TARGET = '_blank';
export const AFFILIATE_REL = 'sponsored nofollow noopener noreferrer';

/**
 * 已知商业机场 / 推广注册域名精确清单（纯小写的 hostname）。
 * 严禁将 GitHub、搜索引擎、在线测速/检测工具等非商业参考域名加入此表。
 */
export const AFFILIATE_HOSTS = new Set<string>([
  '1.mkd997.com',
  '141.11.77.26',
  '216.236.63.115',
  '47.86.34.254',
  '99ba.net',
  'a09.qytaff02.cc',
  'aff02.dgy02.com',
  'api-flowercloud.com',
  'august.jsjc456789.com',
  'daoyi.jiuyyq.com',
  'ddd.jichang.best',
  'edge-invite.net',
  'everett7623.speedworldaff.com',
  'fbinv02.fbaff.cc',
  'flycat.flycatvipaff.cc',
  'gnt001.gntvipaff.cc',
  'haibing01.liulianyunaff.com',
  'haibing822.kosingaff.com',
  'haozevpn.civetaff.com',
  'haozevpn.gcvipaff.cc',
  'haozevpn.shandianshuaff.com',
  'haozevpn01.dalaoyunaff.com',
  'haozevpn01.huanqiutiaff.com',
  'haozevpn01.shenxingaff.com',
  'haozevpn02.jlyvipaff.com',
  'hyy.52kok.cn',
  'inv05.lmaff01.cc',
  'invite.yunjingvip.com',
  'kjlq01.gsyvipaff.cc',
  'kunpengjiasu.com',
  'lizione.vip',
  'lumina.yakit.de5.net',
  'rcyt.ascsgg.com',
  'shanhai.sbs',
  'store.yyds2-doraemon.site',
  'super.yuntujc.cc',
  'sxzofrnamc.runwayhz.com',
  'tg.sintotgch.com',
  'wkacc.xyz',
  'wuyou202001.xdmvipaff.cc',
  'www.anyaff.cc',
  'www.bianjiecloud.com',
  'www.dengta12.com',
  'www.yingzi03.com',
  'yao.nicecc.cc',
  'yiyige163.yunjiexianaff.com',
  'yyo649929.kuailiaff.com',
  'zoio.edgenovaaff.cc',
]);

/** 判断 URL 是否属于商业推广/外部注册链接，仅读取 hostname，不修改原串 */
export function isAffiliateUrl(rawHref: string | null | undefined): boolean {
  if (!rawHref) return false;
  const trimmed = rawHref.trim();
  if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return AFFILIATE_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

/** 对容器或单个元素内动态生成的商业推广链接强制补充规范属性，绝不修改 href 或非商业链接 */
export function enforceAffiliateAttributes(root: ParentNode = document): void {
  const anchors: Element[] = [];
  if (root instanceof Element && root.matches('a[href]')) {
    anchors.push(root);
  }
  anchors.push(...root.querySelectorAll('a[href]'));

  for (const anchor of anchors) {
    const href = anchor.getAttribute('href');
    if (!isAffiliateUrl(href)) continue;

    if (anchor.getAttribute('target') !== AFFILIATE_TARGET) {
      anchor.setAttribute('target', AFFILIATE_TARGET);
    }
    if (anchor.getAttribute('rel') !== AFFILIATE_REL) {
      anchor.setAttribute('rel', AFFILIATE_REL);
    }
  }
}
