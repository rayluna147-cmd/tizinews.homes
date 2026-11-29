---
title: "Quantumult X 机场配置与兼容性指南（iOS）"
description: "面向进阶 iOS 用户的 Quantumult X（圈X）配置指南：节点订阅添加、分流规则、协议兼容性与与小火箭的区别。"
category: "clients"
subcategory: "iOS"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
quickAnswer: "Quantumult X（俗称圈X）是 iOS 平台功能强大的进阶代理与网络调试工具，擅长精细化分流与重写规则。添加机场订阅时进入“设置 -> 节点 -> 资源”粘贴订阅链接即可；需注意它使用自有配置语法，且对部分最新实验性协议的支持节奏不同于 Mihomo/sing-box。"
keywords: ["Quantumult X 机场", "圈X配置", "iOS 机场客户端"]
featured: false
sources:
  - label: "Quantumult X 官方配置说明"
    note: "节点资源与分流策略说明"
---

## Quantumult X 适合谁？

相比上手门槛极低的 Shadowrocket，Quantumult X 更适合对自定义分流规则、策略组图标、HTTP 重写与脚本调试有进阶需求的 iOS 用户。如果只是想快速导入订阅上网，小火箭或 Stash 通常更省心。

## 导入机场订阅的基本步骤

1. 打开 Quantumult X，点击右下角风车图标进入 **设置**。
2. 在 **节点（Servers）** 栏目下点击 **资源（Resource）**，再点击右上角 **+** 号。
3. 填入标签名与机场提供的订阅链接（若机场未原生提供 QX 格式，需确认其订阅是否兼容通用节点列表或使用可信解析器）。
4. 保存后返回主界面，在策略组中选择节点并点击右上角开关启动。

## 兼容性注意事项

Quantumult X 的配置文件与 Clash YAML 格式不互通。在购买机场套餐前，如果打算长期以 Quantumult X 作为主力客户端，建议先在服务商后台确认是否支持 QX 订阅格式以及常用协议（如 SS、VMess、Trojan 等）。
