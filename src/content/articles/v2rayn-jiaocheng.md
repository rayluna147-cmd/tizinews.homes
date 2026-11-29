---
title: "v2rayN 机场使用教程（Windows）"
description: "Windows 开源多核心代理客户端 v2rayN 完整教程：支持 Xray、sing-box 与 Mihomo 核心，详解订阅导入与路由设置。"
category: "clients"
subcategory: "Windows"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
quickAnswer: "v2rayN 是 Windows 平台长期维护的经典开源代理客户端，支持 Xray-core、sing-box 等多核心，兼容 VMess、VLESS、Trojan、Shadowsocks、Hysteria2 等协议。配置流程为：添加订阅分组 -> 更新订阅 -> 选中节点按回车设为活动服务器 -> 开启底部自动配置系统代理。"
keywords: ["v2rayN 机场", "v2rayN 教程", "Windows 机场客户端"]
featured: false
sources:
  - label: "v2rayN 官方 GitHub 仓库"
    note: "多核心支持与订阅分组文档"
---

## v2rayN 的定位与特点

与 Clash Verge Rev 不同，v2rayN 是一款以“节点列表 + 多核心切换”为核心设计的开源客户端。它原生面向 Xray / V2Ray 生态，同时通过集成 `sing-box` 核心获得了对 Hysteria2、TUIC 等新兴协议的良好支持，非常受技术用户欢迎。

## 导入机场订阅步骤

1. 从官方 GitHub Releases 下载包含核心的完整压缩包（如 `v2rayN-windows-64-With-Core.zip`）并解压。
2. 打开软件，点击顶部菜单 **订阅分组 -> 订阅分组设置 -> 添加**。
3. 填写备注名称，将机场提供的 **通用订阅链接（Base64 / V2Ray 格式）** 粘贴到可选地址（URL）中并确定。
4. 返回主界面，点击 **订阅分组 -> 更新当前订阅（不通过代理）**。
5. 在拉取出的节点列表中选中一个节点，按 `Enter` 键设为活动服务器。
6. 在软件底部将系统代理设为 **自动配置系统代理**，路由设为 **绕过大陆（Bypass Mainland）** 即可实现分流。
