# Lark Hub Studio · Windows 2.0.4

[下载安装包](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.4/LarkHubStudio-Setup-2.0.4.exe) · [发布记录与校验值](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.4)

[复制 AI 安装提示词](https://phily027.github.io/lark-hub-studio/#ai-install) · [English quick start](#english-quick-start)

**本版用于新机安装。** 已配置的独立或受管后端暂不支持直接覆盖或自动迁移。检测到其他版本或已有工作区时，请停止安装，保留原入口、配置和数据。不要自动卸载旧版。

## 使用 AI 助手

在官网点击「复制 AI 安装提示词」，或复制 [README 中的完整提示词](../README.md#让-ai-帮你安装-windows-版)。粘贴到你已信任的 AI 助手中。能在本机操作的助手可以检查环境、下载并校验安装包。普通聊天助手可以逐步指导。浏览器若不允许复制，请在预览框内全选并复制。

请亲自完成登录、扫码、系统授权和重启。不要把密码、验证码、授权链接、二维码、令牌或配置文件发给 AI。如果已安装过 Hub，请[先核对已有部署](#已有部署与恢复)。

## 开始前

使用 Windows 11 x64 或支持 WSL 2 的 Windows 10 x64（系统版本至少 19041），建议先完成 Windows 更新。需要管理员许可、硬件虚拟化和能访问微软、Ubuntu、GitHub、Python 与 npm 官方软件源的网络。建议预留 **20 GB** 以上可用空间，项目文件另计。

准备有应用创建或授权权限的飞书或 Lark 账号。默认分工使用 AGY 和 Codex，选择 Claude 时还需要相应的官方账号。登录和简短的模型验证可能消耗用量。

## 下载并校验

从 [v2.0.4 发布页](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.4) 把 [Windows 安装包](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.4/LarkHubStudio-Setup-2.0.4.exe) 和 [SHA256SUMS-Windows.txt](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.4/SHA256SUMS-Windows.txt) 下载到同一文件夹。安装包约 41.41 MB，安装期间还会联网获取组件。**安装包未附 Authenticode 代码签名。** 请遵守组织安装策略，不要绕过系统防护。

在下载目录打开 PowerShell，运行下面的命令。第一行显示本机计算的 SHA-256，第二行显示发布清单。

```powershell
(Get-FileHash .\LarkHubStudio-Setup-2.0.4.exe -Algorithm SHA256).Hash
Get-Content .\SHA256SUMS-Windows.txt
```

找出清单中名为 `LarkHubStudio-Setup-2.0.4.exe` 的那一行。**全部 64 个十六进制字符必须一致**，字母大小写可忽略。文件缺失、来源不明或校验不一致时请停止安装，返回本项目发布页核对。

Windows 2.0.4 安装包的 SHA-256 为 `9c11f87afd7f54b21d4d629583dc9bd7e7df13c90033929418755351595de089`。

## 第一次安装

1. 运行 **LarkHubStudio-Setup-2.0.4.exe**。安装器会检查 .NET Framework 和 WebView2。打开桌面程序后，按 Windows 提示确认系统组件与后台部署。
2. 若电脑尚未安装 WSL 2，安装器会准备所需的 Windows 功能和 WSL 运行时。系统若提示重启，请保存工作后自行重启。选择登录后继续，或重新打开桌面程序。遇到固件中的虚拟化选项尚未打开时，需要设备管理员处理。
3. 等待专用的 **LarkPersona** 环境、Persona、飞书扩展、模型工具与数据库准备好。新机使用低权限账户隔离执行环境。安装器不会导入别人电脑上的身份、私人知识库或任务。遇到同名的非受管发行版时，请保留原内容，不要删除该发行版。
4. 在本机向导选择飞书或 Lark、主脑和执行器。确认项目范围后准备工作区。用同一位负责人的账号分别创建或授权指挥机器人与交付机器人。组织审批由相应管理员确认。
5. 登录主脑和需要的备用模型。账户选择、扫码和回填授权结果要在官方页面与本机向导之间完成。请勿将登录链接、验证码或安装会话地址转发给他人。
6. 检查身份、工作区、数据访问范围，再确认启用。**展开「隔离执行器与备用账号」完成所需执行器的授权及核验**。未授权的工作包会等待可用账号。已绑定的会话不会擅自更换身份。
7. 回到融合工作台。在飞书私聊指挥机器人，发送「请只读总结项目目录，不修改文件」。核对收件箱、任务、工作包和回复。托管模型和机器人只有在本人完成授权后才能响应。

![Windows 2.0.2 首次安装向导示例](../assets/setup-202.png)

*图为 2.0.2 的安装向导，实际步骤以当前版本提示为准。*

## 项目知识库与 OpenViking

在「项目知识库」中按项目集检索你有权访问的飞书或 Lark 团队文档和本机经验。团队空间的接入步骤见[协作指南](TEAM-COLLAB.md)。

如果你的个人 Hub 已安装 OpenViking 页面并且你有访问权限，可以按以下步骤查看原文。

1. 在工作台打开「项目知识库」，点击「浏览 OpenViking」。
2. 在页面中展开目录查找文档，或输入关键词搜索。
3. 打开搜索结果，核对原文和所属项目。

安装包不提供组织连接器或账号。若无法打开页面，请先核对个人 Hub 是否已安装该页面，以及当前账号是否获授权。Hub 的安装不会改变文档的访问权限。

## 高负载时的任务队列

在「任务队列」查看正在执行和排队的工作包。在支持的 Windows 设备上，Hub 会为前台应用预留 CPU 资源。持续高负载时，普通任务的并发名额会自动减少，部分工作包可能需要排队。2.0.4 也降低了 PNG 截图验收时的处理开销。

## 账号和功能

- **主脑与执行器** 分别保管登录状态。默认由 AGY 负责主脑、执行和首审，Codex 负责候补与独立复审。可在初次配置时选择其他支持的引擎。语言模型能否响应取决于账号、网络和实际额度。
- **多模型账号池** 可以为 Linux 节点的三个 Gemini 席位分别获取授权链接。Windows 工作包使用本机隔离执行器身份。需要增补 Windows 账号时，在同一页点「打开授权向导」。
- **消息巡检** 请先向指挥机器人说明想要跟进的会话、邮箱或文档范围。核对计划后，在定时任务中关联已有巡检。老板雷达的重点成员和团队 Wiki 由本人选择，详见[协作指南](TEAM-COLLAB.md)。
- **Lark 通信专用名额** 新安装默认配置 5 个普通任务名额、1 个只读名额和 1 个 Lark 通信名额。绑定巡检后，在「任务队列」查看专用名额和排队数。巡检与代回复按顺序共用这个名额，同会话、目录写入、登录与额度限制仍会生效。主脑处理你给机器人的指令不占用这个名额。
- **额度刷新** 常规 AGY 查询按身份缓存一小时。刷新工作台不会重复发起查询。新登录、服务启动和实际用量不足会单独处理。
- **回执和队列** 在飞书点击决策卡，原卡和工作台会显示你的选择。任务页按委托统计，队列页按工作包统计。主脑回信与具体工作完成是两个不同的状态。

## 已有部署与恢复

- **已有受管部署** 请先备份数据，保留原有服务、发行版和配对，从原入口继续使用。若安装器提示已有部署、版本冲突或归属不匹配，请停止。可回看 [2.0.3 版本说明](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.3) 或 [2.0.2 版本说明](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.2)。
- **旧版独立工作区** 已投入使用的独立部署请继续从原入口使用。保留 [2.0.1 及对应说明](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.1)，不要靠卸载或删除数据目录强行切换。
- **中断恢复** 从桌面重开，或在提示页重试。程序核验已经装好的组件，使用已有工作区。维护页面会话到期时从桌面重新打开。若程序提示重复实例、归属不匹配或磁盘不足，请先排除冲突。
- **需要帮助** 请记录 Windows 和应用版本、失败步骤、错误码以及已尝试的操作。只提供脱敏信息，不要附上原始日志、登录截图、个人路径或配置文件。

## English quick start

1. Use Windows 10 (build 19041 or later) or 11 x64 with hardware virtualization, network access and administrator approval. Allow about 20 GB of free space. This release is for new PCs. If another version, workspace, standalone or managed backend exists, stop and back up your data. Keep existing services, WSL distributions and settings intact. Automatic migration is unavailable.
2. Select **English** in the [AI setup panel](https://phily027.github.io/lark-hub-studio/#ai-install) and copy the prompt to your assistant, or install manually. Download [the installer](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.4/LarkHubStudio-Setup-2.0.4.exe) and [the checksum file](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.4/SHA256SUMS-Windows.txt) from the [v2.0.4 release](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.4). Run the PowerShell commands above in your download folder. The installer has no Authenticode signature. Proceed only if local policy permits it and the full SHA-256 matches the entry for the exact installer filename.
3. Run the installer and open Lark Hub Studio. Follow the prompts for WSL 2, Ubuntu, Persona and local tools. Approve system changes and restart the PC yourself if asked. Reopen Studio to continue.
4. Use your own Feishu or Lark account to connect both bots. Sign in to the planner and required workers, check project access and enable the service. Ask the command bot to summarize a project directory without making changes. Confirm both the dashboard record and the reply.
5. Keep credentials, login URLs and private settings out of chat. If setup fails, share only the affected step, a redacted error code and the operating system and app versions.

### What changed in 2.0.4

- On supported Windows PCs, Hub reserves CPU capacity for foreground apps and reduces the number of regular tasks running concurrently under sustained load. PNG screenshot checks also use fewer resources.
- If your personal Hub already has the OpenViking page installed and you have access, open **项目知识库** (Project knowledge base) and select **浏览 OpenViking** (Browse OpenViking). Browse folders, search and open original documents there. The installer does not include organization connectors or accounts.
