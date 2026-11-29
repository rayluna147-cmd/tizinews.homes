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

## Stash 的定位与核心优势

在苹果生态（iOS、iPadOS、macOS、tvOS）中，代理客户端长期存在“配置格式割裂”的问题：桌面端 Windows 与 Linux 用户普遍使用基于 Mihomo（原 Clash.Meta）内核的客户端与标准 YAML 配置文件，而 iOS 端传统的 Shadowrocket（小火箭）或 Quantumult X（圈 X）则使用各自的私有配置语法。这意味着跨平台用户往往需要维护两套甚至三套不同的分流规则。

Stash 的核心价值就在于**配置规范的跨平台统一**。它是一款专为苹果生态打造的商业闭源客户端，深度遵循 Clash / Mihomo 的 YAML 配置规范，但底层网络栈由开发者针对苹果系统的 `NetworkExtension`（PacketTunnelProvider）独立实现与优化。对于已经在 Windows 或 macOS 上使用 [Clash Verge Rev](/clients/clash-verge-rev-jiaocheng/) 的用户来说，切换到 Stash 后可以直接复用同一条 Clash 订阅链接、同一套策略组名称以及大部分覆写逻辑，大幅降低多端维护成本。

在客户端、内核、协议与订阅格式的关系上，需要理清四个层面：
- **客户端层面**：Stash 是运行在苹果系统上的图形化应用，负责系统 VPN 接管、界面交互、日志监控与 iCloud 同步。
- **底层实现层面**：Stash 并非直接把桌面端开源 Mihomo 二进制文件打包进 App，而是自研了兼容 Clash / Mihomo 规范的网络引擎，以适配 iOS 严格的内存上限（PacketTunnel 扩展进程在 iOS 上通常面临极低内存限制，传统直接套壳容易触发系统 OOM 闪退）。
- **协议支持层面**：Stash 支持当前主流机场常用的 Shadowsocks（含部分现代加密方式）、VMess、VLESS、Trojan、Hysteria2、TUIC、WireGuard 等协议（具体支持的特性与版本更新节奏以官方文档为准）。关于这些协议的技术差异，可参考 [SS、SSR、V2Ray 与 Trojan 协议解析](/routes/ss-ssr-v2ray-trojan/)。
- **订阅格式层面**：Stash 原生消费标准 Clash YAML 配置文件，不建议直接导入未转换的纯 Base64 通用节点列表，因为那样会丢失策略组与分流规则的优势。

## 与 Shadowrocket、Quantumult X 的选型对比

很多苹果用户在选购商业客户端时，会在 Stash、[Shadowrocket（小火箭）](/clients/shadowrocket-xiaohuojian/) 和 [Quantumult X（圈 X）](/clients/quantumult-x-peizhi/) 之间犹豫。三者的设计哲学有明显区别：

| 对比维度 | Stash | Shadowrocket | Quantumult X |
| :--- | :--- | :--- | :--- |
| 配置语法 | 原生 Clash / Mihomo YAML | 私有 `.conf` + 节点列表 | 私有 `.conf` 语法 |
| 跨平台复用度 | 极高（与桌面 Clash 生态无缝衔接） | 低（主要限于苹果端） | 低（主要限于苹果端） |
| 脚本与重写能力 | 支持覆写（Override）、HTTP 重写与脚本 | 基础重写与脚本 | 极强（社区去广告/解锁脚本最丰富） |
| 规则集与策略组体验 | 与 Clash 策略组完全一致，直观易懂 | 偏节点列表模式，策略组较弱 | 策略组灵活，但配置门槛较高 |
| 适合人群 | 跨平台 Clash 用户、追求规则统一者 | 新手入门、只需要简单切换节点者 | 深度折腾脚本、去广告与重写的高阶玩家 |

简而言之，如果你的主力电脑使用的是 Clash Verge Rev 或其他 Mihomo 客户端，且不打算在手机上折腾复杂的第三方脚本，Stash 是学习成本最低、体验最连贯的选择。

## 获取方式与跨设备同步说明

由于中国大陆区 App Store 政策限制，Stash 无法在国区商店搜索和下载，必须使用**海外 Apple ID**（如美区、港区、日区等）在 App Store 购买并下载。需要注意的是，Stash 的 iOS / iPadOS / tvOS 版本与 macOS 版本在 App Store 中的授权策略可能随版本调整，购买前请在商店页面确认是否支持通用购买或分别授权。

安装完成后，如果你同时拥有 iPhone、iPad 和 Mac，强烈建议在系统设置中开启 Stash 的 **iCloud 同步** 功能。开启后，你在 Mac 上编辑好的覆写文件（Override）、本地自定义规则以及配置文件列表会自动同步到 iPhone，避免在手机小屏幕上手动编辑 YAML 缩进。

## 导入机场订阅与基础启动步骤

在开始配置前，请先登录你的机场用户后台，找到标注为 **Clash 订阅** 或 **Mihomo / Clash.Meta 订阅** 的专用链接（切勿随意复制通用 Base64 链接）。

### 1. 下载远程配置文件
1. 打开 Stash，在首页点击当前配置文件卡片（或进入 **配置文件 / Profiles** 管理页面）。
2. 选择 **从 URL 下载（Download from URL）**。
3. 在链接栏粘贴机场提供的 Clash 订阅链接，在名称栏填写便于识别的备注名。
4. 点击右上角保存，Stash 会自动向订阅服务器发起请求并解析 YAML 文件。如果机场节点较多或包含大量规则集（Rule Providers），首次下载可能需要等待几秒钟。

### 2. 设置自动更新周期
机场的节点域名、端口或中转入口可能会因线路维护而变更。在配置文件详情页中，建议开启 **自动更新（Auto Update）**，并将更新间隔设置为 `24 小时` 或 `12 小时`。这样客户端会在后台定期拉取最新节点列表，减少手动更新的频率。

### 3. 选择出站模式与启动连接
1. 返回 Stash 首页，确认 **出站模式（Outbound Mode）** 设置为 **规则模式（Rule）**。
   - **规则模式（Rule）**：按照订阅内预设的规则自动分流，国内直连、海外走代理，是日常最推荐的模式。
   - **全局模式（Global）**：除局域网外的所有流量强制走 `GLOBAL` 策略组指定的节点，适合排查分流规则问题或临时访问未被规则收录的冷门网站，日常不建议长期开启。
   - **直连模式（Direct）**：所有流量直接连接，不经过任何代理节点，相当于暂停代理但保留本地 DNS 或抓包能力。
2. 点击首页的 **启动（Start）** 按钮。首次启动时，iOS 或 macOS 会弹出系统提示请求添加 VPN 配置，点击 **允许（Allow）** 并通过面容 ID、触控 ID 或开机密码验证即可。

## 策略组切换与延迟测试的正确理解

启动后，点击首页的 **策略组（Policy Groups）** 可以看到机场预设的分组结构（例如“节点选择”、“自动选择”、“故障转移”、“流媒体”、“AI 服务”等）。

在测试节点速度时，许多新手容易误解延迟数值的含义：
- **URL Test（HTTP 延迟测试）**：Stash 默认向配置的测试地址（如 `http://www.gstatic.com/generate_204`）发起一次完整的代理握手与 HTTP 请求。这个数值反映的是“设备 -> 代理节点 -> 目标测试服务器”的真实响应时间，比单纯的本地 ICMP Ping 更具参考价值。
- **延迟不等于带宽**：低延迟仅代表握手与首包响应快，并不直接等同于大文件下载或高清视频缓冲的吞吐能力。遇到节点测试有延迟但网页打不开的情况，可进一步结合日志排查，详见 [机场订阅与连接排错指南](/guides/jichang-dingyue-paicuo/)。

## 核心进阶功能：覆写（Override）实战

Stash 最受高阶用户欢迎的功能之一是 **覆写（Override）**。传统修改机场订阅的方式是直接编辑本地 YAML，但一旦机场订阅自动更新，你手动添加的规则就会被全部覆盖清空。

覆写机制相当于在原始订阅之上叠加一层“补丁”：每次订阅更新后，Stash 会自动将你启用的覆写文件合并到最新配置中，既保证了节点列表随时更新，又永久保留了你的个性化规则。

### 常见覆写应用场景
1. **强制指定特定域名走某个节点或直连**：例如将公司内网域名、私有 NAS 域名强制设为 `DIRECT`，或者将某个需要特定地区 IP 的服务域名强制指向对应策略组。
2. **微调 DNS 策略**：部分机场自带的 DNS 配置在特定宽带环境下可能出现解析缓慢或污染，可以通过覆写统一替换为更稳定的 DoH（DNS over HTTPS）上游。
3. **开启或调整脚本与重写**：在不改动原始订阅的前提下，按需挂载独立的去广告规则集或请求头改写模块。

### 覆写配置示例
在 Stash 的 **覆写** 页面新建一个本地覆写文件（例如命名为 `custom-rules.stoverride`），写入类似如下的 YAML 片段并启用即可：

```yaml
name: 自定义分流补丁
desc: 强制内网直连与指定站点分流

rules:
  - DOMAIN-SUFFIX,internal.company.com,DIRECT
  - DOMAIN-SUFFIX,example-service.com,PROXY
```

编写覆写时务必注意 YAML 语法的缩进规范（必须使用英文半角空格，不可混用 Tab 键），且策略组名称（如示例中的 `PROXY`）必须与你当前机场订阅中实际存在的策略组名称完全一致，否则 Stash 会提示配置校验错误。

## DNS、Fake-IP 与常见异常排查

Stash 默认支持 **Fake-IP** 模式，这与桌面端 Mihomo 的最佳实践一致。在 Fake-IP 模式下，客户端会为域名快速返回一个保留网段（通常是 `198.18.0.0/16`）的虚拟 IP，随后在真正建立连接时再根据域名匹配规则并由远端节点完成实际解析。这种方式可以显著减少本地 DNS 往返耗时，并降低 DNS 泄漏风险。

### macOS 与 iOS 的网络接管差异
虽然 Stash 在 iOS 和 macOS 上界面高度相似，但两个平台的底层网络接管机制仍有细微差别，了解这些差异有助于更快定位问题：
- **iOS / iPadOS**：系统强制所有第三方代理客户端通过 `NetworkExtension` 虚拟网卡接管流量，因此 iOS 上开启 Stash 后天然就是类似 TUN 的全局底层接管，绝大多数 App 与系统服务都会自动进入 Stash 的规则分流引擎。
- **macOS**：同时提供 **系统代理（HTTP / SOCKS5）** 与 **增强模式（TUN 虚拟网卡）** 两种接管方式。系统代理仅对遵守 macOS 网络偏好的应用生效（如 Safari、Chrome、Electron 应用）；而开发者的命令行工具（Terminal、iTerm2）、Docker 容器、虚拟机或部分游戏客户端往往无视系统代理，此时必须开启增强模式才能让这些流量进入分流规则。
- **tvOS（Apple TV）**：在 Apple TV 上部署 Stash 时，由于遥控器输入订阅链接非常不便，通常推荐先在 iPhone 或 Mac 上完成配置文件与覆写规则的调试，再通过 iCloud 同步或局域网扫码导入到 tvOS 端。同时，开启 Apple TV 的 Stash 后，还可以配合局域网网关功能为家中其他不支持安装客户端的设备提供分流服务。

### 日常维护与流量监控
Stash 内置了清晰的 **请求日志（Requests）** 与 **连接监控（Connections）** 面板，这是排查分流问题最直接的工具：
- 当你发现某个网站加载缓慢或地区识别异常时，打开“请求”列表搜索对应域名，可以立即看到该请求命中的具体规则（例如 `DOMAIN-SUFFIX` 还是 `MATCH` 兜底规则）、实际走出的策略组与节点名称、以及 DNS 解析耗时。
- 如果发现某个国内大型应用或网盘误走了代理节点，只需在请求详情中复制其主域名，添加到前文提到的自定义覆写文件中并设为 `DIRECT`，即可永久修正走向，避免浪费机场流量。

如果在使用过程中遇到以下问题，可以按以下顺序排查：
1. **部分国内 App 无法联网或局域网设备访问失败**：检查是否误开了全局模式；确认覆写或订阅中的 `fake-ip-filter` 是否包含了局域网域名（如 `*.local`、`*.lan`）以及常见国内联网检测域名。
2. **订阅导入提示解析失败或格式错误**：确认复制的是机场的 **Clash 专用订阅** 而非通用 Base64 订阅；部分机场对客户端 `User-Agent` 有校验逻辑，可查看机场文档确认是否需要特定订阅参数，或参考 [Clash 机场兼容性说明](/clients/clash-jichang-jianrong/)。
3. **iOS 后台偶发断连**：检查是否在订阅中引入了体积过于庞大的规则集（Rule Providers）导致内存占用逼近系统上限。精简不必要的超大规则文件，通常能显著提升 iOS 端的后台驻留稳定性。
4. **macOS 上命令行终端不走代理**：开启 Stash 的 **增强模式（TUN / 虚拟网卡）**，或者在终端手动导出 `http_proxy` 与 `https_proxy` 环境变量。

## 总结

Stash 并不是功能最花哨的苹果端代理工具，但它在“与桌面端 Clash 生态保持一致”这件事上做到了极高的完成度。通过标准 Clash YAML 订阅导入、合理的自动更新设置以及非破坏性的覆写（Override）机制，用户可以在 iPhone、iPad 与 Mac 之间建立起一套干净、可控、易于长期维护的代理环境。如果你正在寻找跨平台一致性最高的客户端组合，可以将 Stash 与桌面端的 [Clash Verge Rev](/clients/clash-verge-rev-jiaocheng/) 搭配使用，并在 [客户端生态维护观察](/news/kehuduan-weihu-guancha-2026/) 中持续关注各客户端的更新动态。
