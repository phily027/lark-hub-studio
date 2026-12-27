<div align="center">

<img src="assets/icon.png" width="80" height="80" alt="Lark Hub Studio">

# Lark Hub Studio

**在飞书里派任务，在电脑上跟进开发、测试和验收。**

[官网与交互演示](https://phily027.github.io/lark-hub-studio/) · [复制 AI 安装提示词](https://phily027.github.io/lark-hub-studio/#ai-install) · [Windows 2.0.5](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.5/LarkHubStudio-Setup-2.0.5.exe) · [安装指南](docs/QUICKSTART.md)

</div>

## Windows 2.0.5 更新

[在网页试调名额](https://phily027.github.io/lark-hub-studio/#queue-demo) · [查看任务队列说明](docs/QUICKSTART.md#调整任务队列名额)

- **新装默认提供 4 个常规读写名额。** 另有 1 个只读名额、1 个 Lark 通信名额。调整常规上限不会占用这两个专用名额。
- **在「任务队列」点「常规上限」。** 选择 2–10 之间的整数，点击「应用」。如果你把上限从 4 调到 2，正在执行的 4 项仍会继续，直到有空位才会分配新工作。
- **持续高负载时自动降额。** Hub 可临时减少常规名额，负载缓解后逐步恢复。工作台分别显示设定上限和当前可用的名额。

## 让 AI 帮你安装 Windows 版

**升级前请先备份。** 本安装器创建且文件完整的 2.0.2、2.0.3、2.0.4 可原地升级。请等后台任务完成，退出部署向导和桌面程序，再用原 Windows 账号操作。升级保留原有账号、登录状态和设置，原有上限不会重置为 4。过期授权仍需本人确认。外部受管或自定义后台不支持直接覆盖。若来源不明、版本不符或校验失败，请停止并[查看升级说明](docs/QUICKSTART.md#已有部署与恢复)。

[在官网一键复制](https://phily027.github.io/lark-hub-studio/#ai-install) 或点下方代码块右上角的复制按钮，把全文粘贴给电脑上的 AI 助手。它可以协助检查环境、下载和校验安装包。系统授权、重启和账号登录由你操作。也可以直接按[安装指南](docs/QUICKSTART.md)操作。

```text
请帮我在这台电脑上安装或升级到 Lark Hub Studio v2.0.5，并验证结果。
如果你不能操作本机，请逐步指导我，并说明怎样检查每步结果。

1. 先只读检查环境。需要 Windows 11 x64 或 Windows 10 x64（内部版本 19041 及以上）。
检查硬件虚拟化、WSL 2、联网情况和可用空间（建议预留 20 GB）。
新电脑按向导安装。已有工作区时，先提醒我备份，并核对原安装方式。
仅在本安装器创建的 2.0.2、2.0.3 或 2.0.4 文件完整时，才从原 Windows 账号升级。
等后台任务自然结束，退出部署向导和桌面程序。不要强停任务、卸载、删除数据或注销 WSL。
关闭浏览器后旧向导仍可能在后台运行 12 小时。请等它退出，或提醒我保存工作，
确认没有任务在执行后由我重启 Windows 再升级。
遇到外部受管或自定义后台、来源不明、版本不匹配或校验失败时停止，不要覆盖或迁移。

2. 仅从下面的官方发布页下载这两个文件。
https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.5
LarkHubStudio-Setup-2.0.5.exe 和 SHA256SUMS-Windows.txt
在下载目录用 PowerShell 计算安装包 SHA-256，命令如下。
(Get-FileHash .\LarkHubStudio-Setup-2.0.5.exe -Algorithm SHA256).Hash
与清单中同名文件的完整哈希值比对。文件缺失、来源不明或校验不一致时停止，绝不运行。

3. 安装包未附代码签名。校验通过且符合本机策略时，启动安装包，按向导继续。
新装时按提示准备 WSL 2、Ubuntu、Persona 和本机工具。升级时保留原配置、登录状态和名额。
管理员确认、重启、扫码、登录和过期授权由我操作。不要绕过系统保护，也不要读取、
索取或传输密码、验证码、令牌、授权链接或私密配置。

4. 新装时指导我连接飞书或 Lark 的指挥与交付机器人，登录主脑和所需执行器。
由我确认项目权限并启用服务，再私聊指挥机器人发送“请只读总结项目目录，不修改文件”。
核对工作台记录和回复。在「任务队列」核对名额。新装默认常规读写 4、只读 1、Lark 通信 1。
升级后核对原有设置，勿重置为新装默认值。若负载高，请区分设定上限和实际名额。
未经我确认不要修改上限。说明已验证和待完成的步骤。出错时仅提供脱敏后的步骤、
错误码和下一步建议。
```

<details>
<summary>Install with AI · English prompt</summary>

[Copy on the website](https://phily027.github.io/lark-hub-studio/#ai-install) by choosing **English**, or copy the block below into your AI assistant. Sign in and approve system prompts yourself. Back up first. Upgrade only intact 2.0.2–2.0.4 installations created by the official installer. Keep your original workspace if the checks fail. Read the [Windows setup guide](docs/QUICKSTART.md#english-quick-start) for manual setup.

```text
Help me install or upgrade to Lark Hub Studio v2.0.5 on Windows and verify it.
If you cannot operate this PC, walk me through each step and how to check it.

1. Start with read-only checks. This requires Windows 11 x64 or Windows 10 x64
(build 19041 or later). Check hardware virtualization, WSL 2, network access
and free space (20 GB recommended). For a new PC, follow the setup wizard.
For an existing installation, remind me to back up first. Upgrade only an
intact 2.0.2, 2.0.3 or 2.0.4 installation created by the official installer.
Use the original Windows account. Wait for background jobs to finish, then
exit the deployment wizard and desktop app. The old wizard may stay active
for up to 12 hours after the browser closes. Wait for it to exit, or ask me
to save my work, confirm no jobs are running and restart Windows before retrying.
Never force-stop jobs, uninstall, delete data or unregister a WSL distribution. Stop if the backend is externally
managed or customized, the source is unknown, or a version or file check fails.
Do not overwrite or migrate an unsupported installation.

2. Download only these two files from the official release below.
https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.5
LarkHubStudio-Setup-2.0.5.exe and SHA256SUMS-Windows.txt
Run this PowerShell command in the download folder.
(Get-FileHash .\LarkHubStudio-Setup-2.0.5.exe -Algorithm SHA256).Hash
Compare the full installer hash with the entry for that exact filename.
If anything is missing, the source is uncertain or the hash differs, stop.
Do not run the installer in those cases.

3. The installer is unsigned. After verification, if local policy allows it,
launch the installer. For new installs, follow the wizard for WSL 2, Ubuntu,
Persona and local tools. For upgrades, retain my settings, logins and limits.
Leave admin approval, restarts, QR scans, sign-in and expired authorizations
to me. Never bypass system protections or read, request or transmit passwords,
verification codes, tokens, sign-in links or private settings.

4. For new installs, help me connect the command and delivery bots in Feishu
or Lark and sign in to the planner and required workers. Have me approve access,
enable the service and message the command bot “Summarize the project directory
without changing files.” Check the dashboard record and reply. In Task Queue,
check that new installations default to 4 regular read/write slots, 1 read-only
slot and 1 Lark communication slot. For upgrades, verify my existing settings.
Distinguish configured limits from temporary reductions under load. Do not
change limits without my approval. Report completed and pending steps. On
failure, give only redacted steps, the error code and a suggested next action.
```

</details>

![Windows 2.0.2 多模型账号池](assets/windows-202.png)

*Windows 2.0.2 工作台，截图取自隔离测试环境。*

## 从一条指令开始

在指挥机器人私聊里发出「先检查订单导出功能，列出需要修改的地方」。Hub 在本机拆分工作并跟踪进度。遇到需要你决定的事项，可以直接在飞书卡片上选方案、同意、拒绝或要求修改。原卡和工作台会显示处理结果。

| 工作台 | 你能看到什么 |
| --- | --- |
| 任务和队列 | 跟踪工作包、调整常规上限，核对执行器当前名额和排队原因 |
| 收件箱和决策卡 | 需要你决定的事项和最近的选择记录 |
| 定时任务 | 周期性工作及运行情况 |
| 团队知识库 | 按项目集检索有权访问的飞书或 Lark 文档和本机经验，详见[协作指南](docs/TEAM-COLLAB.md) |
| 运行诊断 | 连接情况和本机组件状态 |

## Windows 下载

[下载 Windows 10 / 11 x64 安装包 · 41.41 MB](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.5/LarkHubStudio-Setup-2.0.5.exe) · [v2.0.5 发布说明](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.5)

Windows 安装包未附 Authenticode 代码签名。安装前请核对 [SHA256SUMS-Windows.txt](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.5/SHA256SUMS-Windows.txt) 中对应文件的完整 SHA-256。

Windows 2.0.5 SHA-256

`5c3669a468324b6314a3c516197a2a07578dde1ed4bd4a9b342cf1d332e67c7b`

## Windows 初次使用

1. 打开桌面程序并按提示确认 Windows 权限。向导会准备 WSL 2、Ubuntu、Persona、WebView2 和本机数据库及工具。新机使用低权限账户隔离执行环境。需要重启时，保存工作后再继续。
2. 用同一飞书或 Lark 账号完成指挥与交付机器人的授权，登录主脑和需要的执行器。默认使用 AGY 和 Codex，主脑、隔离执行器与节点各自授权。检查连接会使用少量模型额度。
3. 检查项目范围，确认后启用服务。先派一条只读任务，核对工作台和飞书中的回复。

首次使用需要 Windows x64、硬件虚拟化、管理员确认和网络连接。建议预留 20 GB。详见[安装、升级与恢复](docs/QUICKSTART.md)。

## 数据与协作

任务账本和工作目录保存在电脑上。调用模型、飞书和其他已授权工具时，会传输任务所需的内容。团队成员各自配置机器人与模型账号，文档访问权限由飞书管理。使用 OpenViking 页面时，仍需具备相应的访问权限。

## 版本与支持

- [Windows 2.0.5 说明与校验文件](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.5)
- [Windows 2.0.4 说明与校验文件](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.4)
- [Windows 2.0.3 说明与校验文件](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.3)
- [Windows 2.0.2 说明与校验文件](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.2)
- [2.0.1 旧工作区与原版说明](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.1)
- [Windows 1.7.0 历史版本](https://github.com/phily027/lark-hub-studio/releases/tag/v1.7.0)
- [使用建议、部署协助与支持作者](https://phily027.github.io/lark-hub-studio/#support)

这个仓库维护官网与使用指南。桌面应用通过 GitHub Releases 分发。
