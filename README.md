<div align="center">

<img src="assets/icon.png" width="80" height="80" alt="Lark Hub Studio">

# Lark Hub Studio

**在飞书里派任务，在电脑上跟进开发、测试和验收。**

[官网与交互演示](https://phily027.github.io/lark-hub-studio/) · [复制 AI 安装提示词](https://phily027.github.io/lark-hub-studio/#ai-install) · [Windows 2.0.3](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.3/LarkHubStudio-Setup-2.0.3.exe) · [macOS 1.7.0](https://github.com/phily027/lark-hub-studio/releases/download/v1.7.0/LarkHubStudio-macOS-1.7.0.dmg) · [安装指南](docs/QUICKSTART.md)

</div>

## 让 AI 帮你安装 Windows 版

**Windows 2.0.3 面向新机。** 已配置的独立或受管后端暂不支持自动迁移。发现不同版本或已有工作区时，请停止安装，备份数据并保留原入口，不要卸载或覆盖配置。

[在官网一键复制](https://phily027.github.io/lark-hub-studio/#ai-install) 或点下方代码块右上角的复制按钮，把全文粘贴给电脑上的 AI 助手。它可以协助检查环境、下载和校验安装包。系统授权、重启和账号登录由你操作。也可以直接按[安装指南](docs/QUICKSTART.md)操作。

```text
请帮我在这台电脑上安装并验证 Lark Hub Studio v2.0.3 新机版。
如果你不能操作本机，请逐步指导我，并说明怎样检查每步结果。

1. 先只读检查环境。需要 Windows 11 x64 或 Windows 10 x64（内部版本 19041 及以上）。
检查硬件虚拟化、WSL 2、联网情况和可用空间（建议预留 20 GB）。
发现已安装其他版本或已有工作区、独立或受管后端时，请停下并提醒我备份。
不要卸载、覆盖配置、迁移或删除数据、注销 WSL 发行版。

2. 仅从下面的官方发布页下载这两个文件。
https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.3
LarkHubStudio-Setup-2.0.3.exe 和 SHA256SUMS-Windows.txt
在下载目录用 PowerShell 计算安装包 SHA-256，命令如下。
(Get-FileHash .\LarkHubStudio-Setup-2.0.3.exe -Algorithm SHA256).Hash
与清单中同名文件的完整哈希值比对。文件缺失、来源不明或校验不一致时停止，绝不运行。

3. 安装包未附代码签名。校验通过且符合本机策略时，启动安装包，按向导准备
WSL 2、Ubuntu、Persona 和本机工具。管理员确认、重启、扫码和登录由我操作。
不要绕过系统保护，不要读取、索取或传输密码、验证码、令牌、授权链接或私密配置。

4. 指导我连接飞书或 Lark 的指挥与交付机器人，登录主脑和所需执行器。
由我确认项目权限并启用服务，再私聊指挥机器人发送“请只读总结项目目录，不修改文件”。
核对工作台记录和回复，说明已验证和待完成的步骤。出错时仅提供脱敏后的步骤、
错误码和下一步建议。
```

<details>
<summary>Install with AI · English prompt</summary>

[Copy on the website](https://phily027.github.io/lark-hub-studio/#ai-install) by choosing **English**, or copy the block below into your AI assistant. Sign in and approve system prompts yourself. This release is for new PCs. Stop if another version or workspace exists and keep the original installation and data. Read the [Windows setup guide](docs/QUICKSTART.md#english-quick-start) for manual setup.

```text
Help me install and verify Lark Hub Studio v2.0.3 for a new Windows PC.
If you cannot operate this PC, walk me through each step and how to check it.

1. Start with read-only checks. This requires Windows 11 x64 or Windows 10 x64
(build 19041 or later). Check hardware virtualization, WSL 2, network access
and free space (20 GB recommended). If you find another version, a workspace
or a standalone or managed backend, stop and remind me to make a backup.
Never uninstall anything, overwrite settings, migrate or delete data, or
unregister a WSL distribution.

2. Download only these two files from the official release below.
https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.3
LarkHubStudio-Setup-2.0.3.exe and SHA256SUMS-Windows.txt
Run this PowerShell command in the download folder.
(Get-FileHash .\LarkHubStudio-Setup-2.0.3.exe -Algorithm SHA256).Hash
Compare the full installer hash with the entry for that exact filename.
If anything is missing, the source is uncertain or the hash differs, stop.
Do not run the installer in those cases.

3. The installer is unsigned. After verification, if local policy allows it,
launch the installer and follow the wizard for WSL 2, Ubuntu, Persona and
local tools. Leave administrator approval, restarts, QR scans and sign-in to me.
Never bypass system protections or read, request or transmit passwords,
verification codes, tokens, sign-in links or private settings.

4. Help me connect the command and delivery bots in Feishu or Lark and sign in
to the planner and required workers. Have me approve project access and enable
the service, then message the command bot “Summarize the project directory
without changing files.” Check the dashboard record and reply. Report what
was verified and what is pending. On failure, give only redacted steps,
the error code and a suggested next action.
```

</details>

![Windows 2.0.2 多模型账号池](assets/windows-202.png)

*Windows 2.0.2 工作台，截图取自隔离测试环境。*

## 从一条指令开始

在指挥机器人私聊里发出「先检查订单导出功能，列出需要修改的地方」。Hub 在本机拆分工作并跟踪进度。遇到需要你决定的事项，可以直接在飞书卡片上选方案、同意、拒绝或要求修改。原卡和工作台会显示处理结果。

| 工作台 | 你能看到什么 |
| --- | --- |
| 任务和队列 | 一项任务拆出了哪些工作包，哪些正在执行、排队或等待确认 |
| 收件箱和决策卡 | 需要你决定的事项和最近的选择记录 |
| 定时任务 | 周期性工作及运行情况 |
| 团队知识库 | 按项目集检索有权访问的飞书或 Lark 文档和本机经验，详见[协作指南](docs/TEAM-COLLAB.md) |
| 运行诊断 | 连接情况和本机组件状态 |

## Windows 2.0.3 更新

- 复制中英文安装提示词，让本机 AI 帮你检查环境、下载安装包、核对文件并验证启动。
- 固定通信巡检与代回复共用一个独立名额，普通开发和只读任务用满时仍可排入专用通道。请先在定时任务中绑定已授权的巡检。
- 常规 AGY 额度查询按需每小时刷新，后台读取不主动打开终端。真实的额度拒绝会及时处理。
- 主脑与 Worker 按需检索项目知识。本机经验、共享权限与已接入的 Lark 空间由本人管理。

## 下载

| 系统 | 安装文件 | 版本 |
| --- | --- | --- |
| Windows 10 / 11 x64 | [新机安装包 · 41.40 MB](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.3/LarkHubStudio-Setup-2.0.3.exe) | [v2.0.3](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.3) |
| macOS 13+ | [DMG · 4.25 MB](https://github.com/phily027/lark-hub-studio/releases/download/v1.7.0/LarkHubStudio-macOS-1.7.0.dmg) | [v1.7.0](https://github.com/phily027/lark-hub-studio/releases/tag/v1.7.0) |

Windows 安装包未附 Authenticode 代码签名。安装前请核对 [SHA256SUMS-Windows.txt](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.3/SHA256SUMS-Windows.txt) 中对应文件的完整 SHA-256。

- Windows 2.0.3 · `e3ad67900ddd8527e7ad6b25a6499e065d225d66c714031c201f7f143c459c39`
- macOS 1.7.0 · `a797f530f196df738b2679bdabd1e4dd2dfda4f8ec77f2dfce5052f563597ca7`。

## Windows 初次使用

1. 打开桌面程序并按提示确认 Windows 权限。向导会准备 WSL 2、Ubuntu、Persona、WebView2 和本机数据库及工具。需要重启时，保存工作后再继续。
2. 用同一飞书或 Lark 账号完成指挥与交付机器人的授权，登录主脑和需要的执行器。默认使用 AGY 和 Codex，主脑、隔离执行器与节点各自授权。检查连接会使用少量模型额度。
3. 检查项目范围，确认后启用服务。先派一条只读任务，核对工作台和飞书中的回复。

首次使用需要 Windows x64、硬件虚拟化、管理员确认和网络连接。建议预留 20 GB。详见[新机安装与恢复](docs/QUICKSTART.md)。

## 数据与协作

任务账本和工作目录保存在电脑上。调用模型、飞书和其他已授权工具时，会传输任务所需的内容。团队成员各自配置机器人与模型账号，文档访问权限由飞书管理。安装包不含内部 OpenViking 账号和部门连接器。

## 版本与支持

- [Windows 2.0.3 说明与校验文件](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.3)
- [Windows 2.0.2 说明与校验文件](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.2)
- [2.0.1 旧工作区与原版说明](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.1)
- [1.7.0 保留版及两种系统的历史安装包](https://github.com/phily027/lark-hub-studio/releases/tag/v1.7.0)
- [使用建议、部署协助与支持作者](https://phily027.github.io/lark-hub-studio/#support)

这个仓库维护官网与使用指南。桌面应用通过 GitHub Releases 分发。
