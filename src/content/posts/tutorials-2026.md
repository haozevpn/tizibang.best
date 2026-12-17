---
title: "机场使用教程 2026：从零开始到进阶配置"
description: "机场使用教程：新手入门、订阅链接导入、分流规则配置、路由器翻墙，从零开始到进阶配置一步步讲清楚。"
keywords: "机场使用教程,新手入门,订阅链接,分流规则,路由器翻墙,TUN模式"
category: "clients-guides"
badgeLabel: "使用教程"
tags: ["使用教程", "新手入门", "分流规则", "TUN模式", "路由器"]
pubDate: 2026-12-12
updatedDate: 2026-12-17
author: "老王测评"
featured: false
readingTime: "阅读约10分钟"
wordCount: "约2200字"
legacyPath: "/tutorials.html"
---

## 新手入门：5 步开始科学上网

<div class="info-box">
  第一次用机场？按这个顺序来：选机场 → 注册购买 → 下载客户端 → 导入订阅 → 选节点连接。
</div>

<div class="step-list">
  <div class="step-card">
    <div class="step-num">01</div>
    <div>
      <div class="step-title">选一个机场注册购买</div>
      <p>新手推荐先试一个月，不要一次充太多。推荐 <a href="https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW" target="_blank" rel="sponsored nofollow noopener noreferrer">极连云（优惠码 JLY888 八折）</a>，或查看 <a href="/rankings/">完整推荐清单</a>。</p>
    </div>
  </div>
  <div class="step-card">
    <div class="step-num">02</div>
    <div>
      <div class="step-title">下载适合你系统的客户端</div>
      <p>Windows → <a href="/posts/clients-guide-2026/#clash-vergewindows--macos">Clash Verge</a>，iOS → <a href="/posts/clients-guide-2026/#shadowrocket-小火箭ios">Shadowrocket</a>，Android → <a href="/posts/clients-guide-2026/#sing-boxandroid--ios--macos">sing-box</a>，macOS → Clash Verge 或 ClashX。详见 <a href="/posts/clients-guide-2026/">全平台客户端教程</a>。</p>
    </div>
  </div>
  <div class="step-card">
    <div class="step-num">03</div>
    <div>
      <div class="step-title">复制机场的订阅链接</div>
      <p>登录机场官网，在「我的订阅」或「节点配置」页找到订阅链接。不同机场界面不同，通常有一键复制按钮。<strong>不要把订阅链接分享给别人</strong>，别人用会消耗你的流量。</p>
    </div>
  </div>
  <div class="step-card">
    <div class="step-num">04</div>
    <div>
      <div class="step-title">在客户端里导入订阅</div>
      <p>Clash Verge：左侧「订阅」→「新建」→「远程」→ 粘贴链接 → 导入。各客户端步骤详见 <a href="/posts/clients-guide-2026/">客户端教程</a>。</p>
    </div>
  </div>
  <div class="step-card step-card-highlight">
    <div class="step-num">05</div>
    <div>
      <div class="step-title">选节点，开启代理</div>
      <p>选延迟最低的节点，开启系统代理（Clash Verge 右侧开关），然后访问 <a href="https://google.com" target="_blank" rel="noopener noreferrer">google.com</a> 验证是否成功。</p>
    </div>
  </div>
</div>

## 订阅链接说明

### 什么是订阅链接

订阅链接是一个 URL，客户端通过访问这个 URL 获取所有节点的配置信息。机场更新节点后，你在客户端点「更新订阅」就能同步到最新节点，不需要手动重新导入。

### 订阅格式

- **Clash 格式**：YAML 文件，Clash Verge / Clash Meta 原生支持
- **V2Ray / 通用格式**：Base64 编码的节点列表，大多数客户端支持
- **sing-box 格式**：JSON 文件，新型客户端专用
- **ShadowsocksR 格式**：旧格式，部分机场还在提供

大多数机场会同时提供多种格式。如果机场只有一种格式但你的客户端不支持，可以用 [订阅转换工具](/tools/#clash-tools) 转换。

## 分流规则配置

分流（Split Tunneling）的目的是：访问国内网站走直连，访问被墙网站走代理，两全其美。

### Clash 分流规则

Clash 配置文件里的 `rules` 段控制分流。大多数机场订阅已经自带了规则，但你可以手动覆盖。推荐规则集：

- <a href="https://github.com/Loyalsoldier/clash-rules" target="_blank" rel="noopener noreferrer">Loyalsoldier/clash-rules</a>：维护最活跃的 Clash 规则集，每天自动更新
- <a href="https://github.com/blackmatrix7/ios_rule_script" target="_blank" rel="noopener noreferrer">blackmatrix7/ios_rule_script</a>：分平台精细规则，含 Bilibili、微信等国内 App 的直连规则

### 代理模式说明

- **规则模式（Rule）**：推荐。按规则自动判断直连还是代理
- **全局模式（Global）**：所有流量走代理，包括国内 App，会变慢
- **直连模式（Direct）**：关闭代理，仅用于调试

## 路由器翻墙

在路由器上配置翻墙，局域网内所有设备（电视、游戏机、智能家居）都能自动走代理，不需要每个设备单独配置。

<div class="notice">
  路由器翻墙配置复杂，需要支持 OpenWrt 或梅林等固件，且有变砖风险。<strong>不建议新手尝试</strong>，建议先用电脑/手机方案稳定使用后再考虑路由器方案。
</div>

### 主流方案

- **OpenClash**：OpenWrt 插件，使用 Clash 内核，配置最简单
- **PassWall / SSR Plus**：老牌 OpenWrt 插件，支持多种协议
- **sing-box（路由器版）**：新型方案，协议支持全面
- **旁路由**：用一台低功耗设备（树莓派、N100 小主机）跑 OpenWrt，主路由不动

## 进阶：TUN 模式

系统代理（System Proxy）只代理支持代理协议的 App（浏览器、部分软件）。TUN 模式在系统层面接管所有流量，包括不支持代理的游戏、UWP 应用、命令行工具等。

### Clash Verge 开启 TUN

1. 设置 → 系统设置 → 安装服务模式（需要管理员权限）
2. 安装完成后，主界面开启「Tun 模式」开关
3. TUN 模式下会创建虚拟网卡，所有流量都走 Mihomo 内核处理
