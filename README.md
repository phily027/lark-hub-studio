<div align="center">

<img src="assets/icon.png" width="84" height="84" alt="Lark Hub Studio Logo" />

# Lark Hub Studio

**把多模型 AI 研发团队装进你的飞书 / Lark**

独立于业务代码仓外的双平台本地 AI 研发控制面 · 免公网长连接 · 扫码即用

[![Release](https://img.shields.io/badge/release-v1.7.0-ea580c?style=flat-square)](https://github.com/phily027/lark-hub-studio/releases/tag/v1.7.0)
[![Platform](https://img.shields.io/badge/platform-Windows%2010%2F11%20%7C%20macOS%2013%2B-0f172a?style=flat-square)](https://phily027.github.io/lark-hub-studio/)
[![Ledger](https://img.shields.io/badge/ledger-PostgreSQL%2016%20%2B%20SQLite%20FTS5-14b8a6?style=flat-square)](#架构全景)
[![Security](https://img.shields.io/badge/secret%20scan-0%20LEAKS-16a34a?style=flat-square)](#核心能力)

<br />

[**🌐 官方网站**](https://phily027.github.io/lark-hub-studio/) &nbsp;·&nbsp; [**📦 下载 v1.7.0**](https://github.com/phily027/lark-hub-studio/releases/tag/v1.7.0) &nbsp;·&nbsp; [**⚡ 快速上手**](docs/QUICKSTART.md) &nbsp;·&nbsp; [**🤝 团队协同与知识库**](docs/TEAM-COLLAB.md) &nbsp;·&nbsp; [**💬 支持与交流**](#支持与交流)

</div>

<br />

---

## 这是什么？

**Lark Hub Studio** 是一套运行在自己电脑上的 **AI 研发总控台**。它不重造模型 SDK，而是直接托管本机原生 CLI（`agy` / `codex` / `claude` / `codebuddy`），通过飞书 / Lark 官方长连接实现**免公网、零第三方中转**的 7×24 研发协作闭环。

> 概念上很简单，难在把不稳定的模型与会出错的外部组件，关进一套**确定、安全、可恢复**的生产级工程笼子里。

**适合谁**
- 每天用飞书 / Lark 沟通、希望在手机上随时派活与验收研发任务的开发者
- 担心多模型额度中断、崩溃后重复改代码或重复发消息的个人与小团队
- 想把云文档、知识库、任务看板和多个 AI CLI 收口在一套私有化本地底座里的团队

<br />

---

## 核心能力

| 能力 | 解决的问题 | 关键设计 |
| :--- | :--- | :--- |
| **双 Bot 物理隔离** | 指挥流与日报推送串线、误发群聊 | 读写指挥 Bot 与只读日报 Bot 分离；官方长连接免公网穿透；出站走白名单与哈希审批门禁 |
| **强一致账本** | 崩溃重启后重复改代码、重复发消息 | PostgreSQL 16 主账本 + 5 独立常驻进程；单主租约与审计日志，严格区分「未执行」与「结果未知」 |
| **多引擎容灾与质量门禁** | 额度撞限停摆、模型幻觉与“黑话回复” | AGY / Codex Fast / CodeBuddy 自动降级；S/M/L 分级 + 异构对抗二审；**说人话硬门槛**与**只读任务流看板** |
| **在线文档闪挂技术** | 长文档 / 大表塞爆上下文、重复拉 API | 内部脱敏只读临时挂载 + 版本校验（权限撤销即删）；中短正文 1 轮直出省 ~46%，超长文档与宽表走 FTS5 / CSV / JSONL 切片省 70%～94%（追问 ~2 ms / 0 远端重拉） |
| **团队协同与知识库** | 人肉传话、规则散落群聊找不到 | 只读通气群 + Lark Base 共享黑板 + 云端 Wiki 增量同步到本地 FTS5，跨仓冲突自动预警 |
| **零明文跨平台分发** | 环境依赖地狱、手工建 Bot 门槛高 | Windows 内置 Python 3.12 + DPAPI；macOS 原生桌面窗口 + Keychain；扫码自动创建双 Bot；发版强制 `0 LEAKS` 扫描 |

<br />

---

## 架构全景

![Lark Hub Studio v1.7.0 五层控制面架构全景](assets/architecture.svg)

<br />

---

## 下载与校验（v1.7.0）

| 平台 | 安装包 | 大小 | SHA-256 |
| :--- | :--- | :---: | :--- |
| **Windows 10/11 (x64)** | [`LarkHubStudio-Setup-1.7.0.exe`](https://github.com/phily027/lark-hub-studio/releases/download/v1.7.0/LarkHubStudio-Setup-1.7.0.exe) | 18.93 MB | `03D087D2DE81982B1DA47B7D05C6F38848DFF7B03AA5C3D2459ED4FDAA03AAF1` |
| **macOS 13+ (DMG)** | [`LarkHubStudio-macOS-1.7.0.dmg`](https://github.com/phily027/lark-hub-studio/releases/download/v1.7.0/LarkHubStudio-macOS-1.7.0.dmg) | 4.25 MB | `A797F530F196DF738B2679BDABD1E4DD2DFDA4F8EC77F2DFCE5052F563597CA7` |
| **macOS 离线包** | [`LarkHubStudio-macOS-1.7.0.tar.gz`](https://github.com/phily027/lark-hub-studio/releases/download/v1.7.0/LarkHubStudio-macOS-1.7.0.tar.gz) | 1066 KB | `6A444A440219B8AFB3A4653160539868FC8F0E8683B3E81495F6985DDBF4A16D` |
| **macOS 一键脚本** | [`install-macos.sh`](https://github.com/phily027/lark-hub-studio/releases/download/v1.7.0/install-macos.sh) | 12.3 KB | `330DC07DE4042EDD8B82EC62DAADC04AE2BDDBCEAFD77EB6CFCB2726CFBA6E22` |

> 每次发版均通过 GitHub Actions **`macos-latest`（Apple Silicon）** 真实 Homebrew PostgreSQL 16 全链路建表迁移、POSIX 闪挂实测（`0o700`/`0o400`、中文空格路径 SQLite URI、`fcntl` 并发、symlink 逃逸拦截、`disk_gc`）与 `.dmg` 校验。

<br />

---

## 3 分钟快速上手

### Windows

1. 下载并双击安装 `LarkHubStudio-Setup-1.7.0.exe`（已内置 Python 3.12 与 PostgreSQL 驱动）。
2. 启动后跟着 **6 步可视化向导**扫码创建双 Bot、配置工作区根目录并启动 5 个后台服务。
3. 在手机飞书 / Lark 收到测试卡片，即可开始派活。

### macOS（推荐一键安装，自动跳过隔离提示）

```bash
curl -fsSL https://github.com/phily027/lark-hub-studio/releases/download/v1.7.0/install-macos.sh | bash
```

若使用 `.dmg` 安装，请先拖进 `Applications`；首次打开遇 Gatekeeper 提示时执行：

```bash
xattr -dr com.apple.quarantine /Applications/LarkHubStudio.app && open /Applications/LarkHubStudio.app
```

> 详细权限配置、工作区白名单与排障见 **[`docs/QUICKSTART.md`](docs/QUICKSTART.md)**；团队通气群与知识库接入见 **[`docs/TEAM-COLLAB.md`](docs/TEAM-COLLAB.md)**。

<br />

---

## 方案对比

![八维场景能力对比（市面上常见 6 套飞书 / Lark AI 方案）](assets/comparison-8dim.png)

<sub>注：上图为基于公开资料与历史架构版本的定性评分，非第三方跑分。</sub>

- **BotMux**（`deepcoldy/botmux`）— 轻量、Web PTY 终端直控最强，适合单机遥控多种 CLI。
- **Persona**（`nwverse/persona`）— 三机分工 Super Agent OS，群聊 / 妙记信息收口与 OTA 生态最强。
- **OpenClaw**（`@openclaw/feishu`）— 通用本地数字员工网关，插件与飞书办公联动丰富。
- **cc-connect**（`chenhg5/cc-connect`）— 主打多 IM 平台轻量桥接（Slack / Discord / Telegram / 钉钉 / 飞书）。
- **Lark Hub Studio** — 专注**重度研发交付与团队私有化**：强一致账本、双 Bot 隔离、多引擎容灾、质量门禁、文档智能缓存与双平台开箱安装。

<br />

---

## 最近更新

- **v1.7.0** — **周六定时研发周报**（按星期调度、7 天结案与精确子任务统计、26KB 卡片 + Windows argv 双重保护与配置热同步），**彻底根治滞留任务自检误报**（拆分活跃/排队双检、按 `updated_at`/`lease_until` 计时、接入 `queue_reasons` 与按任务 5 分钟防抖宽限、Windows/POSIX 锁路径对齐），并同步 **AGY 额度恢复热探**、**全栈 E2E/视觉与原型代码核验硬门禁**。
- **v1.6.0** — **macOS 专项修复**（纯 Bash NVM 解析防 CLT 弹窗、`AppIcon.icns`/ad-hoc `codesign`/quarantine 清理、相对 `APP_DIR`、`-psn_*` 兼容、`updater` PID 隔离与签名校验），**零影响 Worker 可视化与按需详情下钻**（任务标题/单据号列、只读 `3s/5s` 缓存 `/api/worker/detail`、任务时间线、看板跳 Worker 抽屉），并补齐 **Playwright 无头 Chrome UI E2E 回归套件**。
- **v1.5.9** — 只读任务看板升级为**云效单据优先视图**（5 泳道跟进本人未关闭单据、词边界匹配活跃 Worker `⚡ running`/`queued` 角标、安全链接放行），未接入云效或拉取失败自动回退本机 PG16 委托视图并提供切换栏。
- **v1.5.8** — Worker 独立页新增**状态筛选栏**（全部 / 运行中 / 排队中 / 已完成 / 失败/中断，含累计完成/失败汇总），清洗表格进展摘要中的原始 Markdown 符号并优化列宽不折行。
- **v1.5.7** — 新增**手动应用内自更新**（平时零联网、不打扰；仅在点击「检测更新」时查询官方 Release，可选「立即下载并更新 / 暂不更新」，强制校验 SHA-256 后原地覆盖安装并自动重启）。
- **v1.5.6** — 新增 4 项**默认关闭**的加固通用能力：启动清扫遗留 POSIX 进程组、指令 `ack_reaction_emoji` 表情回执开关、脱敏定时 Worker 进度汇报卡片与设置面板（跨平台免重启生效）、飞书交互审批卡片（单次使用/绑定负责人/过期锁控）。
- **v1.5.5** — 修复便携版 `spawn_worker(publish=...)` 启动报错（Windows 在 `ResumeThread` 前落盘、POSIX 复用 `probe_process` 门禁），新增 Runner 配额 SHA-256 热更新、Worker 进展摘要与排队「优先处理」按钮，并修复 `<head>` `try:` 语法错误、抽屉状态串台与 `0 秒` 输出年龄显示 Bug。
- **v1.5.4** — 完成真实飞书 `/sheets/`、`/base/`、`/wiki/` 全链路联调与 Apple Silicon macOS POSIX 闪挂实测（修复 `--include-row-prefix=false` 传参报错、引号感知剥离行首空格与裁剪 `200×20` 空白尾部网格、复用 `wiki +node-get` 元数据；CI 全绿）。
- **v1.5.3** — 修复 6 轮**闪挂技术**实验抓出的 3 个稳定性问题（画板标签误脱敏、并发建目录竞态、GC 并发误报），全量实测通过（中短文档省 ~46%，长文档 / 宽表 / 多维表省 70%～94%）。
- **v1.5.2** — 闪挂升级为**多因子直出闸门**（字符 / 估算 token / 行数 / 单行长度 / 表格密度）并与 FTS5 索引解耦。
- **v1.5.1** — 内建**闪挂技术（在线文档临时落盘与渐进式披露）**，支持 `/docx/`、`/wiki/`、`/sheets/`、`/base/`。

<details>
<summary>查看更早版本摘要（v1.1 – v1.4）</summary>

<br />

- **v1.4.0** — 全量 macOS / POSIX 跨平台加固：环境变量隔离、进程组回收、Homebrew / `nvm` 兼容与 Wiki 增量同步。
- **v1.3.x** — 打通团队异步通气（只读通气群 + Base 共享黑板）与云端知识库 FTS5 闭环，修复多处 macOS 与真机 API 细节。
- **v1.2.x** — 接入官方 **RFC 8628 扫码自动创建双 Bot**，macOS 切换原生 WKWebView 桌面窗口。
- **v1.1.x** — Windows 内置 Python 3.12 + `psycopg2-binary` + 纯 `ctypes` DPAPI，新增可视化工作区目录管理。

</details>

<br />

---

## 支持与交流

**核心代码永久开源免费**，常规使用问题与建议欢迎直接发邮件沟通。

如果在环境配置、部署排障，或团队接入内部系统（云效、GitLab、日志、知识库等）过程中遇到困难，时间紧也可以联系我提供付费远程支持。

- **邮箱**：[`Anemophily@foxmail.com`](mailto:Anemophily@foxmail.com)
- **官网**：https://phily027.github.io/lark-hub-studio/
- **贡献者**：`phily`

<br />

<sub>如果这套工具帮到了你，欢迎前往 <a href="https://phily027.github.io/lark-hub-studio/#support">官网支持区</a> 随缘请作者喝杯咖啡 ☕</sub>
