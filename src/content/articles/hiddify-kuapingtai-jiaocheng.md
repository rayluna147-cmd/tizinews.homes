---
title: "Hiddify 跨平台客户端指南（2026）：sing-box 生态全平台订阅导入与分流配置"
description: "Hiddify 开源跨平台代理客户端完整使用指南：覆盖 Windows、macOS、Android、iOS 安装要点、机场订阅导入、区域分流设置与常见排错。"
category: "clients"
subcategory: "跨平台"
publishedAt: "2026-12-02"
updatedAt: "2026-12-02"
quickAnswer: "Hiddify 是基于 sing-box 内核与 Flutter 界面构建的开源跨平台代理客户端，支持 Windows、macOS、Linux、Android 与 iOS，原生兼容主流机场通用订阅与 Clash YAML 订阅。配置流程：从官方 GitHub Releases 安装对应平台版本 -> 设置地区为“中国（zh）”以启用自动分流 -> 点击“+”号粘贴机场订阅链接 -> 返回首页点击大按钮一键连接。"
keywords: ["Hiddify", "Hiddify 跨平台客户端指南", "sing-box 客户端", "全平台机场客户端"]
featured: false
sources:
  - label: "Hiddify 官方 GitHub 开源仓库"
    note: "sing-box 核心集成与全平台客户端文档"
---

## 为什么越来越多跨平台用户选择 Hiddify？

如果你同时拥有一台 Windows 办公电脑、一部 Android 手机，或者需要在 macOS 与 iOS 之间频繁切换，过去最头疼的事情往往是**每个平台都要学习一款完全不同的客户端**：Windows 上用一套界面，安卓上换另一套逻辑，iOS 上又要重新研究订阅格式转换。

**Hiddify（原 Hiddify-Next）** 正是为解决“多平台割裂”而生的开源项目。它底层采用新一代高性能通用代理内核 [sing-box](/clients/sing-box-jianrong/)，前端使用 Flutter 实现了高度统一的图形界面，原生覆盖 Windows、macOS、Linux、Android 与 iOS 五大平台。对于希望“学一次配置、全设备通用”的新手与跨平台用户而言，Hiddify 是当前开源生态中上手门槛最低、协议覆盖最全的方案之一。

## 准确理解：Hiddify 与 sing-box、Mihomo 的关系

在使用前，有必要把客户端与底层内核的关系理顺，避免在排查问题时走弯路：
- **Hiddify（图形客户端）**：负责提供简洁的“一键连接”开关、订阅管理、区域分流预设以及系统代理/VPN 权限接管。
- **sing-box（底层内核）**：真正负责解析节点协议与执行分流规则的引擎，原生支持 Shadowsocks、VMess、VLESS（含 Reality）、Trojan、Hysteria2、TUIC 与 WireGuard 等几乎所有现代协议。
- **与 Clash/Mihomo 生态的区别**：[Clash Verge Rev](/clients/clash-verge-rev-jiaocheng/) 与 [FlClash](/clients/flclash-android-jiaocheng/) 使用的是 Mihomo 内核，强项在于高度精细的自定义 YAML 策略组；而 Hiddify 强项在于**开箱即用、自动兼容通用 Base64 订阅与 Clash 订阅**，把繁琐的手动规则配置简化成了“选择所在地区”。

关于各类底层加密协议的技术差异，可延伸阅读 [SS、SSR、V2Ray 与 Trojan 协议有什么区别？](/routes/ss-ssr-v2ray-trojan/)。

## 第一步：按平台获取正版 Hiddify 安装包

请务必仅通过 Hiddify 的官方 GitHub Releases 页面或官方应用商店入口获取安装包，切勿从陌生第三方下载站下载所谓的“修改版”或“内置节点版”：

- **Windows**：下载 `Hiddify-Windows-Setup-x64.exe`（安装版）或便携压缩包。若需开启 TUN 全局虚拟网卡模式，建议右键以管理员身份运行一次完成服务授权。
- **macOS**：下载 `.dmg` 镜像并拖入“应用程序”文件夹，首次打开如遇系统安全提示，在“系统设置 -> 隐私与安全性”中确认允许即可。
- **Android**：优先选择 `arm64-v8a` 架构 APK（绝大多数近五年主流 64 位安卓手机适用）。
- **iOS**：通过非国区 App Store 搜索正版 `Hiddify` 免费下载。切记不要使用来路不明的公共共享账号登录系统 iCloud。

## 第二步：先选对“地区”，再导入机场订阅

Hiddify 最容易被新手忽略、却最影响省流与国内访问体验的一步，是**先配置地区分流**：

1. 打开 Hiddify，进入 **设置 -> 配置选项（Config Options）**。
2. 找到 **地区（Region）** 选项，将其设置为 **中国（China / zh）**。这一步会自动启用“绕过中国大陆域名与 IP”的直连分流规则，确保国内网站、网盘、视频与系统更新走直连，不白白消耗机场套餐流量。
3. 返回首页，点击右上角或中央的 **+** 号，选择 **从剪贴板添加（Add from Clipboard）**（前提是你已在机场服务商控制台复制了通用订阅链接或 Clash 订阅链接）。
4. 等待几秒钟拉取成功，首页顶部会显示当前已选中的订阅配置名称及套餐剩余流量信息（视服务商是否下发流量头而定）。

如果订阅导入时提示超时或无法解析，请先检查本地是否同时开启了其他代理软件导致端口冲突，或参考 [机场订阅是什么？无法连接与订阅更新失败排查指南](/guides/jichang-dingyue-paicuo/) 逐项排查。

## 第三步：连接模式选择与日常使用技巧

导入订阅后，返回 Hiddify 首页点击中央的圆形连接按钮即可启动代理。在 **配置选项 -> 服务模式（Service Mode）** 中，桌面端用户通常需要理解两种常见模式的区别：

- **系统代理（System Proxy）**：仅接管遵循系统代理设置的浏览器与常规桌面应用，对系统底层侵入最小，适合绝大多数日常查资料、办公与网页观影场景。
- **VPN / TUN 模式**：通过虚拟网卡接管整机流量，适合需要让命令行终端（Git、npm、Docker 等）或不遵循系统代理的桌面软件也走代理的开发者。

在节点选择方面，点击首页下方的 **代理（Proxies）** 选项卡，可以看到自动测速（Auto）以及按地区排列的手动节点列表。建议在晚高峰（20:00–23:00）如果发现自动选路波动，可以手动切换至一个延迟稳定且为 1 倍计费的常用地区节点。

## 第四步：安卓与桌面端的实用避坑建议

1. **安卓端防止后台断连**：国产安卓系统锁屏后容易冻结后台 VPN 进程，请在系统“应用管理 -> Hiddify -> 电池”中设为 **无限制**，并在后台多任务界面加锁。
2. **避免与旧客户端同时运行**：如果你之前在电脑上安装过已停止维护的 Clash for Windows，或者同时装有 [v2rayN](/clients/v2rayn-jiaocheng/)，切换使用 Hiddify 前务必彻底退出旧客户端并关闭其系统代理，防止端口冲突导致所有网页打不开。
3. **保护个人订阅链接**：Hiddify 原生支持直接解析绝大多数机场的通用订阅与 Clash 订阅，因此**不需要**把你的原始订阅链接粘贴到陌生第三方在线订阅转换网站中，降低订阅泄露风险。

## Hiddify 与 Clash Verge Rev、FlClash、v2rayNG 怎么选？

- **适合选 Hiddify**：追求极简一键上手、跨 Windows/Mac/Android/iOS 界面统一、不想折腾复杂 YAML 分流规则的用户。
- **适合选 [Clash Verge Rev](/clients/clash-verge-rev-jiaocheng/) / [FlClash](/clients/flclash-android-jiaocheng/)**：习惯 Mihomo 生态、需要精细自定义策略组与规则集（Rule-Set）的进阶用户。
- **适合选 [v2rayN](/clients/v2rayn-jiaocheng/) / [v2rayNG](/clients/v2rayng-jiaocheng/)**：偏好传统节点列表视图、追求极低内存占用的轻量技术用户。

## 总结

作为 sing-box 生态下最具代表性的跨平台开源客户端，Hiddify 把现代代理协议的兼容性与新手友好的交互体验结合得非常出色。只要记住“官方渠道下载 -> 先将地区设为中国开启分流 -> 导入订阅一键连接”这三步，就能在几分钟内跑通全平台日常使用。如果你还在挑选适合自己的首月试用套餐，可以先查看 [机场品牌横向对比](/brands/compare/) 与 [2026 机场推荐排行榜](/recommend/2026-jichang-paihang/)，坚持先按月试用再决定是否长期续费。
