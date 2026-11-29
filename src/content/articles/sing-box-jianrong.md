---
title: "sing-box 机场兼容性指南：通用代理平台与生态解析"
description: "深入浅出介绍 sing-box 通用代理内核的定位、与 Mihomo 的区别、常见图形客户端（Hiddify 等）及机场订阅兼容性。"
category: "clients"
subcategory: "sing-box 生态"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
quickAnswer: "sing-box 是新一代高性能通用代理内核，采用 JSON 配置格式，原生支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC、WireGuard 等几乎所有现代协议。普通用户通常通过 Hiddify、SFA（Android）、SFI（iOS）等图形客户端使用它。"
keywords: ["sing-box 机场", "sing-box 兼容性", "Hiddify", "Android 机场客户端"]
featured: false
sources:
  - label: "sing-box 官方文档"
    note: "通用代理平台架构与配置规范"
---

## sing-box 是什么？

`sing-box` 本身是一个底层代理内核（而不是面向新手的单一图形 App），由开源社区以 Go 语言编写，目标是成为统一、高性能、跨平台的通用代理平台。相比传统只支持部分协议的旧内核，sing-box 在内存占用、现代协议支持（如 VLESS Reality、Hysteria2、TUIC）以及规则集（Rule-Set）性能上表现突出。

## 常见基于 sing-box 的客户端

- **跨平台全能**：`Hiddify`（支持 Windows、macOS、Linux、Android、iOS，直接兼容通用与 Clash 订阅，对新手非常友好）。
- **官方客户端**：Android 端的 `SFA (sing-box for Android)`、iOS/macOS 端的 `SFI / SFM`。

## 机场订阅兼容性说明

目前并非所有机场后台都原生输出 sing-box JSON 订阅文件。如果你使用官方 SFA/SFI，需要确认机场是否提供 sing-box 专属订阅；如果你想省去格式转换麻烦，建议直接使用 `Hiddify` 或 `v2rayN`（内置 sing-box 核心）来导入机场的通用或 Clash 订阅。
