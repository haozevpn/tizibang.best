#!/usr/bin/env python3
import os, re, glob

# Map each file to which nav item gets nav-active (by href target)
# key = filename (relative from root or posts/), value = href to mark active
ACTIVE_MAP = {
    'rankings.html': 'rankings.html',
    'cheap-airport.html': 'cheap-airport.html',
    'coupons.html': 'coupons.html',
    'ai-online.html': 'ai-online.html',
    'clients.html': 'clients.html',
    'tutorials.html': 'tutorials.html',
    'faq.html': 'faq.html',
    'wiki.html': 'wiki.html',
    'tools.html': 'tools.html',
    'jilianyun.html': 'jilianyun.html',
    'clash-airport.html': 'clash-airport.html',
    # posts pages - all use relative hrefs from posts/ dir
    'posts/jichang-tianti-bang-2026.html': 'jichang-tianti-bang-2026.html',
    'posts/wending-jichang-2026.html': 'wending-jichang-2026.html',
    'posts/zhuanxian-jichang-2026.html': 'zhuanxian-jichang-2026.html',
    'posts/netflix-jichang-2026.html': 'netflix-jichang-2026.html',
    'posts/chatgpt-jichang-2026.html': 'chatgpt-jichang-2026.html',
    'posts/jichang-paolu-zenmeban.html': 'jichang-paolu-zenmeban.html',
    'posts/shadowrocket-jichang-2026.html': 'shadowrocket-jichang-2026.html',
    'posts/jichang-shi-shenme.html': 'jichang-shi-shenme.html',
    'posts/pianyi-jichang-2026.html': 'pianyi-jichang-2026.html',
    'posts/clash-jichang-2026.html': 'clash-jichang-2026.html',
    'posts/jichang-tuijian-2026.html': 'jichang-tuijian-2026.html',
    'posts/anliang-jifei-jichang.html': 'anliang-jifei-jichang.html',
    'posts/cat-cheap.html': 'cat-cheap.html',
    'posts/cat-tech.html': 'cat-tech.html',
    'posts/cat-client.html': 'cat-client.html',
    'posts/cat-guide.html': 'cat-guide.html',
    'posts/cat-top.html': 'cat-top.html',
}

def make_nav(is_posts, active_href):
    """Generate full nav-links ul with dropdowns. is_posts=True means file is in posts/ dir."""
    p = '../' if is_posts else ''
    pp = '' if is_posts else 'posts/'

    def a(href, text, classes=''):
        # Determine if this link should be nav-active
        # Compare bare href (strip ../ prefix) against active_href
        bare = href.replace('../', '').replace('posts/', '')
        active_bare = active_href.replace('../', '').replace('posts/', '') if active_href else ''
        cls = ' class="nav-active"' if bare == active_bare else ''
        return f'<a href="{href}"{cls}>{text}</a>'

    lines = [f'      <ul class="nav-links">']
    lines += [
        f'        <li>{a(p+"rankings.html", "推荐清单")}</li>',
        f'        <li>{a(p+"rankings.html", "机场排行")}</li>',
        f'        <li>{a(p+"cheap-airport.html", "性价比机场")}</li>',
        f'        <li>',
        f'          {a(pp+"jichang-tianti-bang-2026.html", "机场测评 ▾")}',
        f'          <div class="dropdown">',
        f'            {a(pp+"jichang-tianti-bang-2026.html", "天梯排行榜 2026")}',
        f'            {a(pp+"wending-jichang-2026.html", "稳定性测评")}',
        f'            {a(pp+"zhuanxian-jichang-2026.html", "专线 IPLC/IEPL")}',
        f'            {a(pp+"netflix-jichang-2026.html", "流媒体解锁测试")}',
        f'            {a(pp+"chatgpt-jichang-2026.html", "AI 解锁测试")}',
        f'            <div class="dropdown-sep"></div>',
        f'            {a(p+"jilianyun.html", "极连云详细测评")}',
        f'          </div>',
        f'        </li>',
        f'        <li>{a(p+"coupons.html", "优惠码")}</li>',
        f'        <li>{a(pp+"jichang-paolu-zenmeban.html", "跑路预警")}</li>',
        f'        <li>',
        f'          {a(p+"ai-online.html", "AI 上网 ▾")}',
        f'          <div class="dropdown">',
        f'            {a(pp+"chatgpt-jichang-2026.html", "ChatGPT 机场推荐")}',
        f'            {a(p+"ai-online.html", "Claude / Gemini 访问")}',
        f'            {a(p+"ai-online.html#原生ip", "原生 IP 节点说明")}',
        f'          </div>',
        f'        </li>',
        f'        <li>',
        f'          {a(p+"clients.html", "客户端 ▾")}',
        f'          <div class="dropdown">',
        f'            {a(p+"clients.html#clash", "Clash Verge / Meta")}',
        f'            {a(pp+"shadowrocket-jichang-2026.html", "Shadowrocket 小火箭")}',
        f'            {a(p+"clients.html#singbox", "sing-box")}',
        f'            {a(p+"clients.html#v2rayn", "v2rayN（Windows）")}',
        f'            {a(p+"clients.html#quantumult", "Quantumult X")}',
        f'          </div>',
        f'        </li>',
        f'        <li>',
        f'          {a(p+"tutorials.html", "使用教程 ▾")}',
        f'          <div class="dropdown">',
        f'            {a(p+"tutorials.html#newbie", "新手入门")}',
        f'            {a(p+"tutorials.html#subscription", "订阅链接导入")}',
        f'            {a(p+"tutorials.html#rules", "分流规则配置")}',
        f'            {a(p+"tutorials.html#router", "路由器刷机")}',
        f'          </div>',
        f'        </li>',
        f'        <li>',
        f'          {a(p+"faq.html", "故障排查 ▾")}',
        f'          <div class="dropdown">',
        f'            {a(p+"faq.html", "常见问题 FAQ")}',
        f'            {a(p+"faq.html#connect", "连接失败怎么办")}',
        f'            {a(p+"faq.html#slow", "速度慢怎么解决")}',
        f'            {a(p+"faq.html#block", "节点被封怎么办")}',
        f'          </div>',
        f'        </li>',
        f'        <li>',
        f'          {a(p+"wiki.html", "机场百科 ▾")}',
        f'          <div class="dropdown">',
        f'            {a(pp+"jichang-shi-shenme.html", "机场是什么")}',
        f'            {a(p+"wiki.html#protocols", "协议大全（SS/VMess/VLESS/Hy2）")}',
        f'            {a(p+"wiki.html#glossary", "术语表")}',
        f'            {a(p+"wiki.html#compare", "机场 vs VPN")}',
        f'          </div>',
        f'        </li>',
        f'        <li>{a(p+"tools.html", "工具")}</li>',
        f'      </ul>',
    ]
    return '\n'.join(lines)

base = '/Users/macbook/Desktop/scratch-2026-12-17-907a58'
fixed = 0

# Match any <ul class="nav-links">...</ul> block (non-greedy, DOTALL)
NAV_PATTERN = re.compile(r'<ul class="nav-links">.*?</ul>', re.DOTALL)

for rel_path, active_href in ACTIVE_MAP.items():
    path = os.path.join(base, rel_path)
    if not os.path.exists(path):
        print(f'SKIP (not found): {rel_path}')
        continue
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()

    is_posts = rel_path.startswith('posts/')
    new_nav = make_nav(is_posts, active_href)

    new_content, count = NAV_PATTERN.subn(new_nav, content, count=1)
    if count > 0:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f'Fixed: {rel_path}')
        fixed += 1
    else:
        print(f'No nav-links found: {rel_path}')

print(f'\nTotal fixed: {fixed}')
