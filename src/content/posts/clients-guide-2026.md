---
title: "客户端大全 2026：Clash / 小火箭 / sing-box / v2rayN 全平台教程"
description: "2026年翻墙客户端完整教程：Clash Verge、Shadowrocket小火箭、sing-box、v2rayN、Quantumult X，Windows/macOS/iOS/Android全平台下载与配置。"
keywords: "Clash Verge,Shadowrocket,小火箭,sing-box,v2rayN,Quantumult X,客户端教程"
category: "clients-guides"
badgeLabel: "客户端教程"
tags: ["客户端教程", "Clash Verge", "Shadowrocket", "sing-box", "v2rayN"]
pubDate: 2026-12-13
updatedDate: 2026-12-17
author: "老王测评"
featured: true
readingTime: "阅读约12分钟"
wordCount: "约3400字"
legacyPath: "/clients.html"
---

<div class="info-box">
  选客户端的原则：<strong>先确定系统，再选客户端</strong>。iOS 用 Shadowrocket，Windows 用 Clash Verge，macOS 两者都行，Android 用 sing-box 或 Clash Meta。订阅链接格式不影响选择，主流客户端都能导入。
</div>

## 按系统快速选客户端

| 系统 | 推荐客户端 | 价格 | 内核 / 协议 |
| --- | --- | --- | --- |
| Windows | **Clash Verge** | 免费 | Mihomo (Meta) |
| Windows | v2rayN | 免费 | Xray / V2fly |
| macOS | **Clash Verge** | 免费 | Mihomo (Meta) |
| macOS | ClashX Pro | 免费 | Clash 原版 |
| iOS | **Shadowrocket** | $2.99 | SS / VMess / VLESS / Hy2 |
| iOS | Quantumult X | $7.99 | SS / VMess / Trojan |
| Android | **sing-box** | 免费 | 全协议 |
| Android | Clash Meta (Flclash) | 免费 | Mihomo |
| 路由器 | OpenClash / sing-box | 免费 | Mihomo / sing-box |

## Clash Verge（Windows / macOS）

原版 Clash 已于 2023 年删库，现在最主流的替代是 **Clash Verge Rev**，底层用的是 Mihomo（原 Clash Meta）内核，兼容所有主流机场订阅格式。

### 下载安装

- GitHub：<a href="https://github.com/clash-verge-rev/clash-verge-rev/releases" target="_blank" rel="noopener noreferrer">clash-verge-rev/releases</a>
- Windows 下载 `.exe` 安装版，macOS 下载 `.dmg`
- 安装后首次打开需要给予网络权限（macOS 会弹窗）

### 导入订阅链接

1. 打开机场官网，复制订阅链接（通常在「我的订阅」或「节点配置」页面）
2. Clash Verge 左侧点击 **「订阅」**
3. 右上角点 **「新建」→「远程」**，粘贴链接，填写名称
4. 点击 **「导入」**，等待下载完成
5. 点击刚导入的配置卡片，激活它（变为高亮）
6. 左侧切到 **「代理」**，选择节点，开启「系统代理」

### 常见问题

- TUN 模式：需要安装服务模式（Settings → 安装服务），用于代理非浏览器流量（游戏、应用等）
- 节点延迟高：在代理页面右上角点「延迟测试」，自动排序选最低延迟
- 配置文件更新：订阅卡片右键 →「更新」，建议设置自动更新间隔

## Shadowrocket 小火箭（iOS）

iOS 平台最推荐的翻墙客户端，买断价 $2.99，支持 SS / VMess / VLESS / Trojan / Hysteria2 等所有主流协议。需要**非大陆区 Apple ID** 才能在 App Store 购买。

### 购买方式

- 推荐用自己的美区 Apple ID（注册时地址选免税州如俄勒冈）
- 或在海鲜市场购买账号共享，但有封号风险
- 不要相信「免费提供美区 ID」的机场，密码可能被改

### 导入订阅

1. 复制机场的订阅链接
2. 打开 Shadowrocket，首页右上角点 **「+」**
3. 类型选 **「Subscribe」（订阅）**
4. URL 粘贴链接，备注随意填，点 **「完成」**
5. 回到首页，订阅下的节点列表会自动刷新
6. 点击顶部开关，iOS 会弹出 VPN 配置请求，允许即可

### 分流规则

首页 → 设置 → 分流 → 选「规则」模式，可实现国内直连、国外走代理，不影响国内 App 速度。

## sing-box（Android / iOS / macOS）

sing-box 是目前协议支持最全的开源客户端，支持 Hysteria2、TUIC、Reality 等新协议，适合追求高性能的用户。Android 版免费，iOS 版需要非大陆区 ID。

### 下载

- Android：<a href="https://github.com/SagerNet/sing-box/releases" target="_blank" rel="noopener noreferrer">GitHub Releases</a> 下载 APK，或 Google Play 搜索 sing-box
- iOS：App Store 非大陆区搜索「sing-box」
- macOS：GitHub 下载 `.dmg`

### 导入订阅

sing-box 的配置格式是 JSON，部分机场支持一键导入 sing-box 格式订阅链接：

1. 机场后台找「sing-box 订阅」或「通用订阅」（sing-box 也能解析 Clash 格式）
2. 打开 sing-box → 配置 → 右上角「+」→ 从 URL 导入
3. 粘贴链接，保存并激活

## v2rayN（Windows）

老牌 Windows 客户端，界面复杂但功能强大，适合需要精细配置的用户。对新手而言 Clash Verge 更友好。

### 下载安装

- GitHub：<a href="https://github.com/2dust/v2rayN/releases" target="_blank" rel="noopener noreferrer">2dust/v2rayN</a>
- 下载 `v2rayN-windows-64-with-Core.zip`，解压即用，无需安装

### 导入订阅

1. 顶部菜单 → **「订阅分组」→「订阅分组设置」**
2. 点击 **「+」**，粘贴订阅地址，保存
3. 回主界面，菜单 → **「订阅分组」→「更新全部订阅（不通过代理）」**
4. 节点列表刷新后，右键选择节点 → **「设置为活动服务器」**
5. 右下角系统托盘右键 → 开启系统代理

## Quantumult X（iOS）

iOS 上最强大的规则配置客户端，支持脚本、任务、MitM 解密等高级功能，$7.99 买断。对新手略难，适合有折腾需求的用户。

### 导入订阅

1. 右下角点 **「风车图标」** 打开设置面板
2. 节点 → 节点资源，点 **「+」**
3. 类型选「订阅」，粘贴链接，保存
4. 回主界面开启代理

## 客户端特点与协议概括

| 客户端 | 适用平台 | 支持协议说明 |
| --- | --- | --- |
| Clash Verge | Windows / macOS / Linux | 基于 Mihomo 内核，兼容主流机场 Clash 订阅格式 |
| Shadowrocket | iOS / iPadOS | 支持 SS / VMess / VLESS / Trojan / Hysteria2 等主流协议 |
| sing-box | Android / iOS / macOS | 支持协议最全，支持 Hysteria2、TUIC、Reality 等新协议 |
| v2rayN | Windows | Xray / V2fly 核心，TUIC 为部分支持 |
| Quantumult X | iOS / iPadOS | 支持 SS / VMess / Trojan 等，规则与脚本功能强 |
