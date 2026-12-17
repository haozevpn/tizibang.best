#!/usr/bin/env python3
# Inject .reg-card after each .post-foot in rankings.html

import re

AIRPORTS = [
    # (name, tagline, url, coupon_text)
    # Top 8
    ("极连云", "IEPL/IPLC专线 · 不限速 · 不限设备", "https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW", "优惠码 JLY888（长期8折）"),
    ("光年梯", "老牌IPLC专线 · SS协议 · 高峰不降速", "https://gnt001.gntvipaff.cc/#/?code=j1ufpE44", "优惠码 GNT80（8折）"),
    ("快狸", "自研客户端 · 新手无需配置Clash", "https://yyo649929.kuailiaff.com/#/register?code=G56QwHto", "优惠码 kl888"),
    ("大佬云", "IPLC/IEPL旗舰 · 99.9% SLA · 2.5Gbps", "https://haozevpn01.dalaoyunaff.com/#/?code=xA9jCleY", "无优惠码"),
    ("速界", "高速大带宽 · Clash/小火箭全平台", "https://everett7623.speedworldaff.com/#/register?code=r7IOqoY7", "优惠码 sujie888"),
    ("瞬云", "Anycast多入口 · 全节点无倍率", "https://ddd.jichang.best/#/register?code=o4I4kToe", "年付¥99折合¥8.25/月"),
    ("环球梯", "原生节点 · 4K/8K流媒体 · 不限设备", "https://haozevpn01.huanqiutiaff.com/#/?code=2xpedcFa", "无优惠码"),
    ("神行加速", "BGP三网优化 · VLESS · 50+原生IP", "https://haozevpn01.shenxingaff.com/#/?code=c2XNz7jn", "季付9折/年付8折"),
    # Resource list #9–#37
    ("云界线", "全专线 · 1.0倍率 · 不限设备", "https://yiyige163.yunjiexianaff.com/#/?code=cTclFZc7", "优惠码 yjx888（首单8折）"),
    ("闪电鼠", "IPLC/IEPL · 2.5Gbps · 7×24客服", "https://haozevpn.shandianshuaff.com/#/?code=htqQLwdu", "无优惠码"),
    ("榴莲云", "IPLC物理专线 · 解锁Netflix/ChatGPT", "https://haibing01.liulianyunaff.com/#/?code=0lnqSPF9", "季付9折/年付8折"),
    ("飞猫云", "IPLC 2.5Gbps · 原生IP · 不限设备", "https://flycat.flycatvipaff.cc/#/?code=1arEKHqh", "无优惠码"),
    ("云图机场", "金融级专线 · 解锁流媒体与AI", "https://super.yuntujc.cc/#/register?code=qPHQtI9a", "优惠码 yt88（8折）"),
    ("鲲鹏加速", "企业级IPLC · 原生住宅IP出口", "https://kunpengjiasu.com/#/register?code=QAo8sMhc", "无优惠码"),
    ("极速cloud", "多线BGP · 解锁Netflix/ChatGPT", "https://august.jsjc456789.com", "无优惠码"),
    ("九云机场", "IEPL外贸专用 · 大内网隔离", "https://daoyi.jiuyyq.com", "无优惠码"),
    ("可信云", "IEPL全专线 · ChatGPT/Claude解锁", "https://haibing822.kosingaff.com/#/register?code=zcjBlIde", "优惠码 kxy80（8折）"),
    ("边缘节点", "IPLC/IEPL · 新手3天无理由退款", "https://zoio.edgenovaaff.cc/#/register?code=Oy1wZvzJ", "无优惠码"),
    ("灯塔机场", "IEPL南北双通道 · 住宅家宽IP", "https://www.dengta12.com/reg?ref=Fz0wIDwv", "无优惠码"),
    ("光速云", "Hysteria2+AnyTLS · 1000Mbps大带宽", "https://kjlq01.gsyvipaff.cc/#/?code=b1OTkTeL", "无优惠码"),
    ("影子VPN", "IEPL跨境专线 · 99台设备同时在线", "https://www.yingzi03.com/register?code=X7XPN1cS", "无优惠码"),
    ("便捷云", "IPLC/IEPL混合专线 · 3天退款", "https://www.bianjiecloud.com/r/6UQDZT", "无优惠码"),
    ("奈斯云", "IEPL住宅IP · AI专属节点", "https://yao.nicecc.cc/#/register?code=7nNS5xdG", "无优惠码"),
    ("无忧云", "IEPL/BGP多线 · 超大流量", "https://wuyou202001.xdmvipaff.cc/#/?code=olWCiAhj", "无优惠码"),
    ("瞬Cloud", "IEPL专线 · 三网精细化路由优化", "https://haozevpn.gcvipaff.cc/#/?code=WRQJc2v4", "无优惠码"),
    ("机长.best", "Anycast多入口 · 不限同时在线设备", "https://ddd.jichang.best/#/register?code=o4I4kToe", "无优惠码"),
    ("52kok", "IEPL住宅IP · YouTube晚高峰4K", "https://hyy.52kok.cn/#/register?code=K6h5VWw2", "无优惠码"),
    ("yakit", "Hysteria2+AnyTLS · 1Gbps全速", "https://lumina.yakit.de5.net/#/register?code=dCgHyjFi", "无优惠码"),
    ("99吧", "SS协议 · 99台设备 · 轻量直连", "https://99ba.net/register?code=Uni7IOJh", "优惠码 2026-99"),
    ("山海SBS", "全专线 · 月付¥6极低预算入门", "https://shanhai.sbs/#/register?code=qVTbPfWP", "无优惠码"),
    ("Lizione", "BGP专线 · 流媒体解锁专项配置", "https://lizione.vip/#/register?code=Wmf3jYMy", "无优惠码"),
    ("哆啦A梦", "IEPL内网专线 · 游戏低延迟优化", "https://store.yyds2-doraemon.site/login/register?invite_code=5VxQMw0k", "无优惠码"),
    ("锦云", "IEPL/IPLC · 自研客户端 · 免Clash", "https://aff02.dgy02.com/#/register?code=T0q7hXMH", "无优惠码"),
    ("青云梯", "IPLC物理专线 · 大流量包 · 超值年付", "https://inv05.lmaff01.cc/register?aff=fQgKL9YC", "无优惠码"),
    ("花与猫", "IEPL物理全专线 · 大带宽4K流畅", "https://fbinv02.fbaff.cc/auth/register?code=tKfsJoVl", "无优惠码"),
    ("青云", "IPLC/IEPL企业级专线 · 一键导入", "https://edge-invite.net/#/register?code=73ienU2h", "优惠码 xk808（8折）"),
    ("MKD", "金牌IEPL专线 · 商业办公首选", "https://1.mkd997.com/#/register?code=JgTY5JiT", "无优惠码"),
]

DEAD = [
    ("奈云", "⚠ 已跑路 — 请勿充值", "https://www.anyaff.cc?path=register&code=A612DB2z"),
    ("隐云", "⚠ 高危预警 — 同一运营主体", "https://wkacc.xyz/?code=711d7afb"),
]

def make_card(name, tagline, url, coupon, dead=False):
    cls = ' reg-card-dead' if dead else ''
    btn_text = "已跑路" if dead else "立即注册 →"
    btn_cls = "btn btn-sm" + (" btn-outline" if dead else "")
    coupon_html = ''
    if not dead and coupon and coupon != "无优惠码":
        coupon_html = f'\n          <span class="reg-card-coupon">{coupon}</span>'
    return (
        f'<div class="reg-card{cls}">\n'
        f'  <div class="reg-card-info">\n'
        f'    <span class="reg-card-name">{name} 官网注册</span>\n'
        f'    <span class="reg-card-sub">{tagline}</span>{coupon_html}\n'
        f'  </div>\n'
        f'  <a href="{url}" class="{btn_cls}" rel="nofollow noopener" target="_blank">{btn_text}</a>\n'
        f'</div>'
    )

path = '/Users/macbook/Desktop/scratch-2026-12-17-907a58/rankings.html'
with open(path, 'r', encoding='utf-8') as f:
    html = f.read()

# Remove any existing reg-cards first (idempotent)
html = re.sub(r'\n?<div class="reg-card[^"]*">.*?</div>\n?', '', html, flags=re.DOTALL)

# For each live airport, find the post-item and inject the card after post-foot
for name, tagline, url, coupon in AIRPORTS:
    card = make_card(name, tagline, url, coupon)
    # Match the post-foot div inside the section containing this airport name
    # Strategy: find the first post-foot that follows the airport name, within ~600 chars
    pattern = re.compile(
        r'(<div class="post-foot">(?:(?!</div>).)*</div>)'  # the post-foot div
        r'(?=</div>)',                                       # followed by closing post-item
        re.DOTALL
    )
    # Find the airport heading anchor
    name_pattern = re.compile(
        rf'(<h2>.*?{re.escape(name)}.*?</h2>.*?<div class="post-foot">(?:(?!</div>).)*</div>)(?=\n</div>)',
        re.DOTALL
    )
    m = name_pattern.search(html)
    if m:
        old = m.group(0)
        new = old + '\n' + card
        html = html[:m.start()] + new + html[m.end():]
        print(f'Injected: {name}')
    else:
        print(f'NOT FOUND: {name}')

# Dead airports
for name, tagline, url in DEAD:
    card = make_card(name, tagline, url, None, dead=True)
    name_pattern = re.compile(
        rf'(<h2>.*?{re.escape(name)}.*?</h2>.*?<div class="post-foot">(?:(?!</div>).)*</div>)(?=\n</div>)',
        re.DOTALL
    )
    m = name_pattern.search(html)
    if m:
        old = m.group(0)
        new = old + '\n' + card
        html = html[:m.start()] + new + html[m.end():]
        print(f'Injected (dead): {name}')
    else:
        print(f'NOT FOUND (dead): {name}')

with open(path, 'w', encoding='utf-8') as f:
    f.write(html)

print('\nDone.')
