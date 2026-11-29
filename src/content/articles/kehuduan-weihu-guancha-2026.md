---
title: "主流代理客户端维护状态观察：Clash for Windows 停更后的迁移路径"
description: "梳理当前主流开源与商业代理客户端的维护现状，明确标注已停止维护的软件，并提供 Windows、macOS、Android、iOS 迁移参考。"
category: "news"
subcategory: "客户端动态"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
quickAnswer: "原版 Clash 内核与 Clash for Windows（CFW）均已停止维护，继续使用存在协议不兼容与安全隐患。目前各平台维护活跃的主流替代方案包括：Windows/macOS 端的 Clash Verge Rev 与 v2rayN，Android 端的 FlClash、v2rayNG 与 Hiddify，iOS 端的 Shadowrocket、Stash 与 Quantumult X。"
keywords: ["客户端停止维护", "Clash for Windows 停更", "客户端版本更新", "行业观察"]
featured: true
sources:
  - label: "各开源客户端 GitHub 公开仓库"
    note: "项目维护状态与发布记录核验（2026-11-29）"
---

## 为什么必须关注客户端维护状态？

很多用户一旦配好代理客户端，往往一两年都不会更新。但随着底层加密协议（如 VLESS Reality、Hysteria2、TUIC）和操作系统网络栈的演进，使用已停止维护的客户端不仅会导致新订阅导入报错，还可能暴露在未修复的已知安全漏洞之下。

## 当前主流客户端维护状态一览

| 客户端 / 内核 | 适用平台 | 维护状态 | 说明 |
| :--- | :--- | :--- | :--- |
| **Clash for Windows (CFW)** | Windows / macOS | **已停止维护** | 官方仓库已归档删库，建议尽快迁移 |
| **原版 Clash 内核** | 跨平台内核 | **已停止维护** | 社区已普遍迁移至 Mihomo 内核 |
| **Clash Verge Rev** | Windows / macOS / Linux | 活跃维护 | 基于 Mihomo 内核，桌面端主流替代方案 |
| **v2rayN** | Windows | 活跃维护 | 支持 Xray / sing-box 多核心切换 |
| **FlClash / v2rayNG / Hiddify** | Android | 活跃维护 | 分别覆盖 Mihomo、Xray 与 sing-box 生态 |
| **Shadowrocket / Stash / Quantumult X** | iOS / macOS | 活跃维护 | 苹果生态主流商业客户端 |

## 迁移建议

如果你目前仍在电脑上使用旧版 Clash for Windows，只需从官方仓库下载安装 [Clash Verge Rev](/clients/clash-verge-rev-jiaocheng/)，将服务商后台的订阅链接重新导入即可无缝完成迁移，整个过程通常不超过三分钟。
