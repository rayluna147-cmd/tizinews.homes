---
title: "Clash Verge Rev 机场配置教程（Windows / macOS）"
description: "Clash Verge Rev 完整安装与机场订阅导入教程：涵盖 Mihomo 内核检查、订阅导入、规则模式与 TUN 模式设置。"
category: "clients"
subcategory: "Windows / macOS"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
quickAnswer: "Clash Verge Rev 是目前 Windows 与 macOS 平台维护活跃的开源 Clash 桌面客户端，内置 Mihomo 内核。配置流程为：从官方 GitHub Releases 安装 -> 在“订阅”页粘贴机场订阅链接导入 -> 选中配置并开启“系统代理” -> 确认代理模式为“规则（Rule）”。"
keywords: ["Clash Verge Rev", "Clash Verge Rev 机场", "Windows 机场客户端", "Mac 机场客户端"]
featured: true
sources:
  - label: "Clash Verge Rev 官方文档"
    note: "安装、内核与系统代理配置说明"
---

## 为什么选择 Clash Verge Rev？

在 Clash for Windows 停止维护之后，基于 Tauri 框架与 Mihomo 内核的 **Clash Verge Rev** 成为 Windows 与 macOS 平台最受社区认可的开源替代方案。它占用内存低、界面简洁、原生支持 VLESS、Hysteria2、Trojan 等现代协议，且持续更新安全修复。

## 第一步：获取正版安装包

请务必仅从 GitHub 官方仓库的 Releases 页面下载对应系统的安装包（Windows 常见为 `.exe` 安装包，macOS 区分 Apple Silicon `aarch64` 与 Intel `x64` 的 `.dmg` 文件），切勿从陌生第三方下载站或搜索引擎广告链接下载。

## 第二步：导入机场订阅链接

1. 登录你购买的机场服务商控制台，找到并复制 **Clash / Mihomo 订阅链接**。
2. 打开 Clash Verge Rev，点击左侧菜单的 **订阅（Profiles）**。
3. 将订阅链接粘贴到顶部输入框，点击 **导入（Import）**。
4. 导入成功后，点击新生成的配置卡片使其处于选中高亮状态。

## 第三步：开启系统代理与规则模式

1. 点击左侧 **代理（Proxies）**，确认顶部模式为 **规则（Rule）**（切勿长期停留在全局模式，以免国内网站变慢并浪费流量）。
2. 在策略组中选择一个延迟较低、可用的地区节点。
3. 点击左侧 **设置（Settings）**，打开 **系统代理（System Proxy）** 开关。
4. 如需让命令行终端或不支持系统代理的桌面软件也走代理，可按需开启 **TUN 模式**（首次开启需安装虚拟网卡服务权限）。

## 常见问题排查

- **导入订阅报错**：先检查本地是否开启了其他代理软件导致冲突，或尝试复制服务商提供的备用订阅域名。
- **开启后浏览器仍打不开网页**：检查 Windows/macOS 系统时间是否准确（误差超过 90 秒会导致部分协议握手失败），并确认浏览器未安装冲突的代理插件。
