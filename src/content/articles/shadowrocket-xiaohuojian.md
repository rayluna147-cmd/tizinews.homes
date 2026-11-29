---
title: "Shadowrocket 小火箭机场使用指南（iOS / iPadOS）"
description: "iPhone 与 iPad 上 Shadowrocket（小火箭）完整配置教程：外区 App Store 获取说明、订阅导入、规则分流与常见连接问题。"
category: "clients"
subcategory: "iOS"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
quickAnswer: "Shadowrocket（俗称小火箭）是 iOS 平台最普及的付费代理客户端，支持 SS、V2Ray、Trojan、Hysteria2 等主流协议。配置方法：在外区 App Store 购买正版 -> 点击右上角“+”选择 Type 为 Subscribe -> 粘贴机场订阅链接 -> 全局路由设为“配置（Config）”后开启连接。"
keywords: ["Shadowrocket 机场", "小火箭机场", "iOS 机场客户端", "iPhone 机场客户端"]
featured: true
sources:
  - label: "Shadowrocket App Store 页面与使用规范"
    note: "iOS 订阅导入与路由模式说明"
---

## Shadowrocket 的定位与协议支持

Shadowrocket（中文社区俗称“小火箭”）是一款仅面向 iOS / iPadOS（及部分 Apple Silicon Mac）的商业代理客户端。它以轻量、协议支持全面著称，兼容 Shadowsocks、VMess、VLESS、Trojan、Hysteria2、TUIC 等绝大多数机场常用协议，且可以直接读取通用 Base64 订阅与部分 Clash 订阅。

## 第一步：正版获取提醒

Shadowrocket 不在中国大陆区 App Store 上架，需要通过非国区 Apple ID 购买下载。请务必认准正版开发者名称，切勿使用来源不明的公共共享账号登录系统 iCloud（若借用或切换外区账号，仅在 App Store 商店内登录，切勿在系统“设置 -> iCloud”中登录，以防设备被锁）。

## 第二步：导入机场订阅

1. 在机场服务商控制台复制通用订阅链接（或小火箭专用订阅链接）。
2. 打开 Shadowrocket，点击首页右上角 **+** 号。
3. 将 **类型（Type）** 切换为 **Subscribe（订阅）**。
4. 在 **URL** 栏粘贴订阅链接，在 **备注（Remark）** 栏填写品牌名称，点击右上角 **完成**。
5. 返回首页，节点列表会自动拉取并显示。

## 第三步：设置规则分流（关键）

1. 在首页找到 **全局路由（Global Routing）** 选项。
2. 将其设置为 **配置（Config）**，这样客户端会按内置或自定义的规则文件实现“国内直连、境外代理”，避免国内 App 走代理消耗套餐流量。
3. 选中一个可用节点，打开顶部连接开关，首次连接会提示添加 VPN 配置，点击允许并输入锁屏密码即可。
