<div align="center">

<img src="assets/icon.png" width="80" height="80" alt="Lark Hub Studio">

# Lark Hub Studio

**在飞书里派任务，在电脑上跟进开发、测试和验收。**

[官网与交互演示](https://phily027.github.io/lark-hub-studio/) · [Windows 2.0.1](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.1/LarkHubStudio-Setup-2.0.1.exe) · [macOS 1.7.0](https://github.com/phily027/lark-hub-studio/releases/download/v1.7.0/LarkHubStudio-macOS-1.7.0.dmg) · [安装指南](docs/QUICKSTART.md)

</div>

![Windows 2.0.1 工作台，画面使用示例数据](assets/windows-201.png)

*Windows 2.0.1 工作台。图中任务和用量为示例数据。*

## 从一条指令开始

在指挥机器人私聊里发出「先检查订单导出功能，列出需要修改的地方」。Hub 在本机拆分工作并跟踪进度。遇到需要你决定的事项，可以直接在飞书卡片上选方案、同意、拒绝或要求修改。原卡和工作台会显示处理结果。

| 工作台 | 你能看到什么 |
| --- | --- |
| 任务和队列 | 一项任务拆出了哪些工作包，哪些正在执行、排队或等待确认 |
| 收件箱和决策卡 | 需要你决定的事项和最近的选择记录 |
| 定时任务 | 周期性工作及运行情况 |
| 团队知识库 | 你有权访问的文档与项目经验，详见[协作指南](docs/TEAM-COLLAB.md) |
| 运行诊断 | 连接情况和本机组件状态 |

## 下载

| 系统 | 安装文件 | 版本 |
| --- | --- | --- |
| Windows 10 / 11 x64 | [完整桌面安装包 · 31.31 MB](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.1/LarkHubStudio-Setup-2.0.1.exe) | [v2.0.1](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.1) |
| macOS 13+ | [DMG · 4.25 MB](https://github.com/phily027/lark-hub-studio/releases/download/v1.7.0/LarkHubStudio-macOS-1.7.0.dmg) | [v1.7.0](https://github.com/phily027/lark-hub-studio/releases/tag/v1.7.0) |

Windows 文件的 SHA-256 为 `04384bd71b9e0aaaf8212295b1bd9fd98500fa20c2e92691daa11bd360409ca6`。macOS 文件的 SHA-256 为 `a797f530f196df738b2679bdabd1e4dd2dfda4f8ec77f2dfce5052f563597ca7`。

## Windows 初次使用

1. 安装后打开工作台。管理员确认后，向导会联网安装独立组件，包括 PostgreSQL 16、Python、Node.js、Git、PowerShell 7 和所需的命令行工具。
2. 用同一飞书或 Lark 账号完成指挥与交付机器人的授权，分别登录 Codex 和 Claude。检查连接会使用少量模型额度。
3. 检查项目范围，确认后启用服务。先派一条只读任务，核对工作台和飞书中的回复。

首次部署无需 WSL。已在使用 Persona 融合环境的电脑保留原入口。新机上的 Windows 工作台覆盖日常操作，Persona 宿主专属扩展仍需要原有环境。详见[新机安装与升级](docs/QUICKSTART.md)。

## 数据与协作

任务账本和工作目录保存在电脑上。调用模型、飞书和其他已授权工具时，会传输任务所需的内容。团队成员各自配置机器人与模型账号，文档访问权限由飞书管理。

## 版本与支持

- [Windows 2.0.1 说明与校验文件](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.1)
- [1.7.0 保留版及两种系统的历史安装包](https://github.com/phily027/lark-hub-studio/releases/tag/v1.7.0)
- [使用建议、部署协助与支持作者](https://phily027.github.io/lark-hub-studio/#support)

这个仓库维护官网与使用指南。桌面应用通过 GitHub Releases 分发。
