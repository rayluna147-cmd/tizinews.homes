---
title: "SS、SSR、V2Ray 与 Trojan 协议有什么区别？"
description: "从加密原理、伪装机制与客户端生态对比 Shadowsocks（SS）、SSR、V2Ray（VMess/VLESS）与 Trojan 协议，准确区分协议与内核。"
category: "routes"
subcategory: "代理协议"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
quickAnswer: "SS（Shadowsocks）轻量高效；SSR 已停止维护并逐渐被淘汰；V2Ray/Xray 是支持 VMess 与 VLESS（含 Reality）等协议的模块化平台；Trojan 通过伪装成标准 HTTPS/TLS 流量实现高隐蔽性。此外，基于 UDP 的 Hysteria2 在高丢包环境下表现活跃。协议决定传输封装，不等同于线路质量。"
keywords: ["SS 机场", "SSR 机场", "V2Ray 机场", "Trojan 机场", "代理协议"]
featured: false
sources:
  - label: "Shadowsocks / Xray / Trojan 开源协议规范"
    note: "主流代理协议技术演进"
---

## 主流代理协议对比

| 协议/体系 | 核心特征 | 当前生态状态 |
| :--- | :--- | :--- |
| **Shadowsocks (SS)** | 轻量级加密代理（AEAD / SS2022），开销低、兼容性最广 | 仍在广泛使用（推荐 AEAD / SS2022） |
| **ShadowsocksR (SSR)** | 早期分支，增加混淆参数 | **已停止维护**，逐步退出主流 |
| **V2Ray / Xray (VMess / VLESS)** | 模块化协议平台，支持多传输层与 Reality 伪装 | 主流活跃，现代机场常用 |
| **Trojan** | 将代理流量封装在标准 TLS 1.3 / HTTPS 中，抗探测能力强 | 主流活跃，兼容性好 |
| **Hysteria2** | 基于 QUIC (UDP) 的高速拥塞控制协议，适合弱网环境 | 新兴热门，需 Mihomo 或 sing-box 支持 |

## 常见技术误区

1. **协议不等于线路**：再先进的协议（如 VLESS Reality 或 Hysteria2）也无法把一条物理拥堵、严重丢包的劣质公网线路变成专线。
2. **协议不等于客户端**：客户端（如 Clash Verge Rev、v2rayN、Shadowrocket）是通过内置内核（Mihomo、Xray、sing-box）去解析和运行上述协议的。
