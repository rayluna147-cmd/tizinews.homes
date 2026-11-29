---
title: "Clash 机场推荐与客户端兼容性指南"
description: "厘清 Clash 原版、Clash Meta（现 Mihomo 内核）与 Clash Verge Rev 的关系，标注停更软件，并说明 Clash 订阅兼容性要点。"
category: "clients"
subcategory: "Clash 生态"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
quickAnswer: "原版 Clash 内核与桌面端 Clash for Windows（CFW）均已停止维护。目前所说的“Clash 机场”实际指兼容 Mihomo（原 Clash Meta）YAML 订阅规范的服务；桌面端推荐使用 Clash Verge Rev，Android 端推荐使用 FlClash，iOS/macOS 端可使用 Stash。"
keywords: ["Clash 机场", "Clash Meta", "Mihomo", "Clash for Windows"]
featured: true
sources:
  - label: "Mihomo / Clash Verge Rev 开源项目文档"
    note: "内核演进与维护状态说明"
---

## 准确区分：客户端、内核、协议与订阅格式

许多用户在搜索“Clash 机场”时容易混淆四个不同层级的概念：
- **内核（Core）**：负责底层代理转发与规则匹配的核心引擎。原版 Clash 内核已于 2023 年停止维护，目前社区事实标准是 **Mihomo（原 Clash Meta）**。
- **客户端（GUI App）**：套在内核外面的图形界面软件，例如 Windows/macOS 上的 `Clash Verge Rev`，Android 上的 `FlClash`，以及 iOS/macOS 商业软件 `Stash`。
- **协议（Protocol）**：客户端与节点服务器之间的通信加密方式，如 Shadowsocks、VMess、VLESS、Trojan、Hysteria2。
- **订阅格式（Subscription Format）**：服务商下发的配置文件结构。Clash 生态通常使用 YAML 格式配置文件，同时包含节点列表（proxies）、策略组（proxy-groups）和分流规则（rules）。

## 停止维护软件风险提示

- **Clash for Windows（CFW）**：**已停止维护**。不再接收安全补丁与新协议（如 VLESS Reality、Hysteria2）支持，不建议新用户继续下载来源不明的“修改版”或“汉化版”。
- **原版 Clash for Android**：**已停止维护**。建议迁移至持续维护的 `FlClash` 或基于 Mihomo/sing-box 的现代客户端。

## 如何判断机场是否兼容 Mihomo（Clash）

1. 查看服务商后台是否直接提供“Clash 订阅”或“Mihomo 订阅”链接；
2. 若订阅中包含 VLESS、Hysteria2、TUIC 等现代协议，确保你的客户端已切换至最新 Mihomo 内核；
3. 如遇旧格式订阅无法直接识别，优先联系服务商确认原生订阅入口，谨慎使用陌生第三方在线转换站。
