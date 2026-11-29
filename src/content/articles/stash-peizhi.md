---
title: "Stash 机场配置指南（iOS / macOS）"
description: "Stash 客户端在 iPhone 与 Mac 上的配置教程：原生兼容 Clash/Mihomo 订阅格式，支持规则分流与覆写。"
category: "clients"
subcategory: "iOS / macOS"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
quickAnswer: "Stash 是苹果生态（iOS / macOS / tvOS）下原生兼容 Clash（YAML）配置规范的商业客户端。如果你在电脑端习惯使用 Clash Verge Rev，在苹果设备上用 Stash 可以直接复用同一套 Clash 订阅链接与规则逻辑。"
keywords: ["Stash 机场", "Stash 配置", "Mac 机场客户端", "iOS 机场客户端"]
featured: false
sources:
  - label: "Stash 官方文档"
    note: "Clash YAML 兼容性与配置覆写说明"
---

## Stash 的核心优势

对于同时使用 Windows/Mac 和 iPhone 的跨平台用户，Stash 最大的价值在于**配置格式统一**：它直接支持标准 Clash/Mihomo YAML 订阅链接，不需要像 Quantumult X 那样单独维护一套转换规则，且界面设计贴合苹果系统原生风格。

## 导入订阅与启动步骤

1. 在机场后台复制 **Clash 订阅链接**。
2. 打开 Stash，点击首页 **配置文件（Profiles）** -> **从 URL 下载**。
3. 粘贴订阅链接并保存，选中该配置文件。
4. 确认顶部或首页的出站模式为 **规则模式（Rule）**，点击启动按钮并允许系统添加 VPN 配置即可。

## 进阶提示

Stash 支持“覆写（Override）”功能，可以在不破坏机场原订阅的前提下，叠加自定义的分流规则或 DNS 设置，非常适合需要微调特定站点走向的用户。
