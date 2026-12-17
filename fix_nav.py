#!/usr/bin/env python3
import os, re, glob

# The stripped nav (what all non-index pages currently have)
OLD_NAV = """      <ul class="nav-links">
        <li><a href="rankings.html" class="nav-active">推荐清单</a></li>
        <li><a href="rankings.html">机场排行</a></li>
        <li><a href="cheap-airport.html">性价比机场</a></li>
        <li><a href="posts/jichang-tianti-bang-2026.html">机场测评 ▾</a></li>
        <li><a href="coupons.html">优惠码</a></li>
        <li><a href="posts/jichang-paolu-zenmeban.html">跑路预警</a></li>
        <li><a href="ai-online.html">AI 上网 ▾</a></li>
        <li><a href="clients.html">客户端 ▾</a></li>
        <li><a href="tutorials.html">使用教程 ▾</a></li>
        <li><a href="faq.html">故障排查 ▾</a></li>
        <li><a href="wiki.html">机场百科 ▾</a></li>
        <li><a href="tools.html">工具</a></li>
      </ul>"""

# posts/ subdir version (links need ../ prefix)
OLD_NAV_POSTS = """      <ul class="nav-links">
        <li><a href="../rankings.html" class="nav-active">推荐清单</a></li>
        <li><a href="../rankings.html">机场排行</a></li>
        <li><a href="../cheap-airport.html">性价比机场</a></li>
        <li><a href="jichang-tianti-bang-2026.html">机场测评 ▾</a></li>
        <li><a href="../coupons.html">优惠码</a></li>
        <li><a href="jichang-paolu-zenmeban.html">跑路预警</a></li>
        <li><a href="../ai-online.html">AI 上网 ▾</a></li>
        <li><a href="../clients.html">客户端 ▾</a></li>
        <li><a href="../tutorials.html">使用教程 ▾</a></li>
        <li><a href="../faq.html">故障排查 ▾</a></li>
        <li><a href="../wiki.html">机场百科 ▾</a></li>
        <li><a href="../tools.html">工具</a></li>
      </ul>"""

# Full nav with dropdowns (root-level version)
NEW_NAV = """      <ul class="nav-links">
        <li><a href="rankings.html">推荐清单</a></li>
        <li><a href="rankings.html">机场排行</a></li>
        <li><a href="cheap-airport.html">性价比机场</a></li>
        <li>
          <a href="posts/jichang-tianti-bang-2026.html">机场测评 ▾</a>
          <div class="dropdown">
            <a href="posts/jichang-tianti-bang-2026.html">天梯排行榜 2026</a>
            <a href="posts/wending-jichang-2026.html">稳定性测评</a>
            <a href="posts/zhuanxian-jichang-2026.html">专线 IPLC/IEPL</a>
            <a href="posts/netflix-jichang-2026.html">流媒体解锁测试</a>
            <a href="posts/chatgpt-jichang-2026.html">AI 解锁测试</a>
            <div class="dropdown-sep"></div>
            <a href="jilianyun.html">极连云详细测评</a>
          </div>
        </li>
        <li><a href="coupons.html">优惠码</a></li>
        <li><a href="posts/jichang-paolu-zenmeban.html">跑路预警</a></li>
        <li>
          <a href="ai-online.html">AI 上网 ▾</a>
          <div class="dropdown">
            <a href="posts/chatgpt-jichang-2026.html">ChatGPT 机场推荐</a>
            <a href="ai-online.html">Claude / Gemini 访问</a>
            <a href="ai-online.html#原生ip">原生 IP 节点说明</a>
          </div>
        </li>
        <li>
          <a href="clients.html">客户端 ▾</a>
          <div class="dropdown">
            <a href="clients.html#clash">Clash Verge / Meta</a>
            <a href="posts/shadowrocket-jichang-2026.html">Shadowrocket 小火箭</a>
            <a href="clients.html#singbox">sing-box</a>
            <a href="clients.html#v2rayn">v2rayN（Windows）</a>
            <a href="clients.html#quantumult">Quantumult X</a>
          </div>
        </li>
        <li>
          <a href="tutorials.html">使用教程 ▾</a>
          <div class="dropdown">
            <a href="tutorials.html#newbie">新手入门</a>
            <a href="tutorials.html#subscription">订阅链接导入</a>
            <a href="tutorials.html#rules">分流规则配置</a>
            <a href="tutorials.html#router">路由器刷机</a>
          </div>
        </li>
        <li>
          <a href="faq.html">故障排查 ▾</a>
          <div class="dropdown">
            <a href="faq.html">常见问题 FAQ</a>
            <a href="faq.html#connect">连接失败怎么办</a>
            <a href="faq.html#slow">速度慢怎么解决</a>
            <a href="faq.html#block">节点被封怎么办</a>
          </div>
        </li>
        <li>
          <a href="wiki.html">机场百科 ▾</a>
          <div class="dropdown">
            <a href="posts/jichang-shi-shenme.html">机场是什么</a>
            <a href="wiki.html#protocols">协议大全（SS/VMess/VLESS/Hy2）</a>
            <a href="wiki.html#glossary">术语表</a>
            <a href="wiki.html#compare">机场 vs VPN</a>
          </div>
        </li>
        <li><a href="tools.html">工具</a></li>
      </ul>"""

# posts/ subdir version
NEW_NAV_POSTS = """      <ul class="nav-links">
        <li><a href="../rankings.html">推荐清单</a></li>
        <li><a href="../rankings.html">机场排行</a></li>
        <li><a href="../cheap-airport.html">性价比机场</a></li>
        <li>
          <a href="jichang-tianti-bang-2026.html">机场测评 ▾</a>
          <div class="dropdown">
            <a href="jichang-tianti-bang-2026.html">天梯排行榜 2026</a>
            <a href="wending-jichang-2026.html">稳定性测评</a>
            <a href="zhuanxian-jichang-2026.html">专线 IPLC/IEPL</a>
            <a href="netflix-jichang-2026.html">流媒体解锁测试</a>
            <a href="chatgpt-jichang-2026.html">AI 解锁测试</a>
            <div class="dropdown-sep"></div>
            <a href="../jilianyun.html">极连云详细测评</a>
          </div>
        </li>
        <li><a href="../coupons.html">优惠码</a></li>
        <li><a href="jichang-paolu-zenmeban.html">跑路预警</a></li>
        <li>
          <a href="../ai-online.html">AI 上网 ▾</a>
          <div class="dropdown">
            <a href="chatgpt-jichang-2026.html">ChatGPT 机场推荐</a>
            <a href="../ai-online.html">Claude / Gemini 访问</a>
            <a href="../ai-online.html#原生ip">原生 IP 节点说明</a>
          </div>
        </li>
        <li>
          <a href="../clients.html">客户端 ▾</a>
          <div class="dropdown">
            <a href="../clients.html#clash">Clash Verge / Meta</a>
            <a href="shadowrocket-jichang-2026.html">Shadowrocket 小火箭</a>
            <a href="../clients.html#singbox">sing-box</a>
            <a href="../clients.html#v2rayn">v2rayN（Windows）</a>
            <a href="../clients.html#quantumult">Quantumult X</a>
          </div>
        </li>
        <li>
          <a href="../tutorials.html">使用教程 ▾</a>
          <div class="dropdown">
            <a href="../tutorials.html#newbie">新手入门</a>
            <a href="../tutorials.html#subscription">订阅链接导入</a>
            <a href="../tutorials.html#rules">分流规则配置</a>
            <a href="../tutorials.html#router">路由器刷机</a>
          </div>
        </li>
        <li>
          <a href="../faq.html">故障排查 ▾</a>
          <div class="dropdown">
            <a href="../faq.html">常见问题 FAQ</a>
            <a href="../faq.html#connect">连接失败怎么办</a>
            <a href="../faq.html#slow">速度慢怎么解决</a>
            <a href="../faq.html#block">节点被封怎么办</a>
          </div>
        </li>
        <li>
          <a href="../wiki.html">机场百科 ▾</a>
          <div class="dropdown">
            <a href="jichang-shi-shenme.html">机场是什么</a>
            <a href="../wiki.html#protocols">协议大全（SS/VMess/VLESS/Hy2）</a>
            <a href="../wiki.html#glossary">术语表</a>
            <a href="../wiki.html#compare">机场 vs VPN</a>
          </div>
        </li>
        <li><a href="../tools.html">工具</a></li>
      </ul>"""

base = '/Users/macbook/Desktop/scratch-2026-12-17-907a58'

# Fix root-level HTML files
fixed = 0
for path in glob.glob(f'{base}/*.html'):
    if path.endswith('index.html'):
        continue
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    # Remove any class="nav-active" from these pages (each page should highlight its own section)
    new_content = content.replace(OLD_NAV, NEW_NAV)
    if new_content != content:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f'Fixed root: {os.path.basename(path)}')
        fixed += 1
    else:
        print(f'No match root: {os.path.basename(path)}')

# Fix posts/ HTML files
for path in glob.glob(f'{base}/posts/*.html'):
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    new_content = content.replace(OLD_NAV_POSTS, NEW_NAV_POSTS)
    if new_content != content:
        with open(path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f'Fixed posts: {os.path.basename(path)}')
        fixed += 1
    else:
        # Try to detect if nav exists but pattern differs
        if 'nav-links' in content and '▾</a></li>' in content:
            print(f'NEEDS MANUAL CHECK: {path}')
        else:
            print(f'No nav-links found or already fixed: {os.path.basename(path)}')

print(f'\nTotal fixed: {fixed}')
