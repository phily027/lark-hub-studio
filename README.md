<div align="center">

<img src="assets/icon.png" width="84" height="84" alt="Lark Hub Studio Logo" />

# Lark Hub Studio

**生产级多模型 AI 研发控制面（Control Plane）· 飞书 / Lark 桌面安装器与控制中枢**

[![Release](https://img.shields.io/badge/release-v1.3.2-ea580c?style=flat-square)](https://github.com/phily027/lark-hub-studio/releases/tag/v1.3.2)
[![Platform](https://img.shields.io/badge/platform-Windows%2010%2F11%20%7C%20macOS%2013%2B-0f172a?style=flat-square)](https://phily027.github.io/lark-hub-studio/)
[![Ledger](https://img.shields.io/badge/ledger-PostgreSQL%2016%20%2B%20SQLite%20FTS5-14b8a6?style=flat-square)](#架构全景图)
[![Security](https://img.shields.io/badge/secret%20scan-0%20LEAKS-16a34a?style=flat-square)](#五大工程护城河)

[**🌐 官方网站**](https://phily027.github.io/lark-hub-studio/) · [**📦 下载 v1.3.2**](https://github.com/phily027/lark-hub-studio/releases/tag/v1.3.2) · [**⚡ 快速上手**](docs/QUICKSTART.md) · [**🤝 团队协同与知识库**](docs/TEAM-COLLAB.md) · [**💬 支持与交流**](#支持与交流)

</div>

---

## 这是什么？

**Lark Hub Studio** 是一套独立于业务代码仓之外的 **双平台本地 AI 研发总控台**。它不重造模型 SDK，而是直接托管本机原生 CLI（`agy` / `codex` / `claude` / `codebuddy`），通过飞书 / Lark 官方长连接实现**免公网、零第三方中转**的 7×24 无人值守研发交付闭环。

> **概念上很简单，难在把不稳定的模型与会出错的外部组件，关进一套确定、安全、可恢复的生产级工程笼子里。**

---

## 架构全景图

![Lark Hub Studio v1.3.2 五层控制面架构全景](assets/architecture.svg)

---

## 五大工程护城河

| 能力域 | 解决的核心问题 | 关键实现 |
| :--- | :--- | :--- |
| **01 · 强一致账本** | 崩溃重启后重复改代码、重复发消息 | **PostgreSQL 16** 主账本 + 5 进程拆分（`collector` / `controller` / `observer` / `runner` / `supervisor`）+ `leader + epoch` 单主租约 + `journal` 溯源，严格区分「未执行」与「结果未知」 |
| **02 · 安全隔离与零明文** | 模型越权改目标群、凭据泄露 | **读写双 Bot 物理隔离** + `payload_hash` 出站审批门禁；Windows DPAPI/ACL 与 macOS Keychain 内存态换 `tenant_access_token`（不落盘、不进 argv/日志）+ `PreToolUse` 硬拦截越界写入 |
| **03 · 多引擎容灾与并发护栏** | 额度撞限卡死、探针假恢复、孤儿进程打满 CPU | **AGY / Codex Fast / CodeBuddy** 自动降级接力；配额探针引入 durable PID 栅栏与事件时间 fencing；Windows Job Object / POSIX `killpg` + 低优先级隔离 |
| **04 · 确定性工程门禁** | LLM 幻觉、漏测、"嘴上已处理" | `diff_tier.py` S/M/L 风险分级 + **异构只读第二视角对抗二审**；早晚报先从 PG 采集带时间戳证据快照再汇总，Card 2.0 标题自动渲染无 raw `###` |
| **05 · 真机级跨平台分发** | 环境依赖地狱、手工建 Bot 门槛高 | Windows 内置 **Python 3.12.10** + `psycopg2-binary 2.9.13` + 纯 `ctypes` DPAPI；macOS 原生 LaunchAgents 兼容 `nvm` / Homebrew / keg-only PG16；**RFC 8628 扫码自动创建双 Bot**；发布强制 **`0 LEAKS`** 扫描门禁 |

---

## 下载与校验（v1.3.2）

| 平台 | 文件 | 大小 | SHA-256 |
| :--- | :--- | :---: | :--- |
| **Windows 10/11 (x64)** | [`LarkHubStudio-Setup-1.3.2.exe`](https://github.com/phily027/lark-hub-studio/releases/download/v1.3.2/LarkHubStudio-Setup-1.3.2.exe) | 18.80 MB | `7EAE95ACE0DEF7AC9F0D9F976E1B13FA5963829CF58F375214D97DFD14AD284C` |
| **macOS 13+ (DMG)** | [`LarkHubStudio-macOS-1.3.2.dmg`](https://github.com/phily027/lark-hub-studio/releases/download/v1.3.2/LarkHubStudio-macOS-1.3.2.dmg) | 3.30 MB | `6AE8BF591CDE855688FC9B667D23403981A7E116BE65A063C78C4F1E87C6AFF8` |
| **macOS 离线包** | [`LarkHubStudio-macOS-1.3.2.tar.gz`](https://github.com/phily027/lark-hub-studio/releases/download/v1.3.2/LarkHubStudio-macOS-1.3.2.tar.gz) | 917 KB | `13F495985686D586193E373D5CD95CCB28A3A9D060F339F1ED641FD7B50240F2` |
| **macOS 一键脚本** | [`install-macos.sh`](https://github.com/phily027/lark-hub-studio/releases/download/v1.3.2/install-macos.sh) | 7.3 KB | `25E0C87655BAD2BFC61C4BF93A93750F64AD65C1986D9B8479E9429261010900` |

> **Apple Silicon CI 实测通过**：每次发版均通过 GitHub Actions `macos-latest` 真实 Homebrew PostgreSQL 16 全链路建表迁移与 POSIX 运行时校验。

---

## 3 分钟快速上手

### Windows
下载 `LarkHubStudio-Setup-1.3.2.exe` 双击安装启动 → 跟着 **6 步向导** 扫码创建双 Bot → 启动 5 个 SCM 服务 → 收到第一张测试卡片。

### macOS（一行命令安装，自动跳过隔离弹窗）
```bash
curl -fsSL https://github.com/phily027/lark-hub-studio/releases/download/v1.3.2/install-macos.sh | bash
```
若使用 `.dmg` 安装，请**先拖进 `Applications`**，首次打开若遇 Gatekeeper 提示，执行：
```bash
xattr -dr com.apple.quarantine /Applications/LarkHubStudio.app && open /Applications/LarkHubStudio.app
```

👉 完整安装、权限配置、工作区白名单与排障说明见 **[`docs/QUICKSTART.md`](docs/QUICKSTART.md)**；团队通气群、共享 Base 黑板与知识库接入提示词见 **[`docs/TEAM-COLLAB.md`](docs/TEAM-COLLAB.md)**。

---

## 与市面上常见方案对比

![八维场景能力对比（市面上常见 6 套飞书 / Lark AI 方案）](assets/comparison-8dim.png)

> 注：上图为基于公开资料与 `v1.2.3` 代码核实的定性架构评分（非第三方跑分）。

- **BotMux**（`deepcoldy/botmux`）：极轻、Web 终端 PTY 实时交互最强，适合单机遥控多种小众 CLI。
- **Persona**（`nwverse/persona`）：三机分工 Super Agent OS，群聊/妙记信息收口、多端入口与官方 OTA 生态最强。
- **OpenClaw**（`@openclaw/feishu`）：通用本地数字员工网关，插件生态与飞书办公文档联动丰富。
- **cc-connect**（`chenhg5/cc-connect`）：主打多 IM 平台轻量桥接（Slack / Discord / Telegram / 钉钉 / 飞书）。
- **Lark Hub Studio v1.3.2**：专注**重度研发交付与团队私有化**——强一致 PG16 账本、双 Bot 安全隔离、多引擎容灾 fencing、对抗二审、团队通气协同/知识库闭环与跨平台开箱安装包。

---

## 版本演进亮点

- **v1.3.2**：严格审查合并 macOS 真实 Bug 修复——新增安全加固版 `hub/agy_groups.py`（POSIX 独立进程组清理孤儿 MCP，移除 `trusted=True` 强制校验 `_safe_group`）、`runner.py` 修复 macOS 僵尸 Worker 永久 `running`（`ps -o stat=` + `os.waitpid(WNOHANG)`）、`update_clis.py` 对齐 macOS `nvm` 与 Homebrew 多 npm 前缀 Codex 版本；拦截并跳过 Windows 不兼容的裸 `fcntl` 与未脱敏旧分支改动。
- **v1.3.1**：真机 Lark 租户实测修复——`team_sync.py` 适配 `base +record-list` 真实矩阵字段 `record_id_list`（实现真正幂等 upsert）、`init-base` 对 `800004135` 瞬态限流自动退避重试、`kb-sources.json`/`team-collab.json` 支持显式 `profile` 免命令行传参、`kb_sync.py` 自动补全 Wiki 可点击链接。
- **v1.3.0**：打通团队异步通气（只读通气群 + Lark Base 共享黑板 `scripts/team_sync.py`）与云端知识库检索闭环（`scripts/kb_sync.py` → 每源独立 SQLite FTS5 → `kb_query` / `team_feed` 只读 MCP 工具），Studio Step 4 新增同步/试搜/建黑板 UI 与完整团队提示词指南 [`docs/TEAM-COLLAB.md`](docs/TEAM-COLLAB.md)；经方案与代码两轮对抗审核修复全部 P0/P1。
- **v1.2.4**：第二轮深度对抗审核加固——修复 macOS `lark_launch_login()` 误跑 `cmd /k`（改用 `osascript` 拉起 `Terminal.app`）、`send_test_card()` 改用 `--as bot --user-id`、修复 `nvm` `find` 为空时误拼 `"/bin"`、`update_clis.py` 补齐 POSIX `ps` 检测、`keychain_set()` 拒绝控制字符并转义引号、清除 `owner_env.py` / `wizard.py` / `index.html` 残留开发机路径与旧邮箱，新增第二轮对抗回归单测。
- **v1.2.3**：全量跨平台对抗审核加固——清除 `native_main.py` / `codex_adapter.py` / `lark.py` / `broker.py` 硬编码开发机路径、macOS 下禁用 Windows PowerShell 标记、`install-macos.sh` 与 DMG 启动器补齐 `nvm` 优先 PATH 及 `--prefer-binary`、`launch_macos.py` 支持激活已有原生窗口，新增零硬编码回归单测。
- **v1.2.2**：macOS 启动器与 `install-macos.sh` 自动安装轻量 `pywebview`（复用系统 WKWebView，无 Chromium 膨胀），打开即**真正的独立原生桌面窗口**（失败平滑降级浏览器并写 `launcher.log`）。
- **v1.2.1**：合入真实 macOS 全量 Bug 修复（`#token=` 鉴权、POSIX 自建 Bot 内存态换 Token、`lark-cli 1.0.92` 回退校验、`reader_profile` / `command_chat_ids` 修复、隔离 `HOME` 软链保登录、`backup.py` 去 `.exe` 化、`nvm` 优先级、卡片 `###` 转加粗、`digest_chat_id`、`quota_policy` 同步修复）。
- **v1.2.0**：接入官方飞书 / Lark **RFC 8628 扫码自动创建双 Bot**。
- **v1.1.2–v1.1.5**：Windows 内置 Python 3.12 + `psycopg2-binary` + 纯 `ctypes` DPAPI；可视化工作区目录管理；动态版本号与快捷方式自动迁移。

---

## 支持与交流

**核心代码永久开源免费**，常规使用问题与建议欢迎直接发邮件沟通。  
如果在环境配置、部署排障，或团队接入内部系统（如云效、GitLab、日志、知识库等）过程中遇到困难，时间紧也可以联系我提供付费远程支持。

- 邮箱：[`Anemophily@foxmail.com`](mailto:Anemophily@foxmail.com)
- 官网：https://phily027.github.io/lark-hub-studio/
- 开源贡献者：`phily`

<sub>如果这套工具帮到了你，也欢迎前往 <a href="https://phily027.github.io/lark-hub-studio/#support">官网支持区</a> 随缘请作者喝杯咖啡 ☕</sub>
