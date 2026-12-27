<div align="center">

<img src="assets/icon.png" width="80" height="80" alt="Lark Hub Studio">

# Lark Hub Studio

**在飞书里派任务，在电脑上跟进开发、测试和验收。**

[官网与交互演示](https://phily027.github.io/lark-hub-studio/) · [Windows 2.0.2](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.2/LarkHubStudio-Setup-2.0.2.exe) · [macOS 1.7.0](https://github.com/phily027/lark-hub-studio/releases/download/v1.7.0/LarkHubStudio-macOS-1.7.0.dmg) · [安装指南](docs/QUICKSTART.md)

</div>

![Windows 2.0.2 多模型账号池](assets/windows-202.png)

*Windows 2.0.2 工作台，截图取自隔离测试环境。*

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
| Windows 10 / 11 x64 | [完整桌面安装包 · 41.36 MB](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.2/LarkHubStudio-Setup-2.0.2.exe) | [v2.0.2](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.2) |
| macOS 13+ | [DMG · 4.25 MB](https://github.com/phily027/lark-hub-studio/releases/download/v1.7.0/LarkHubStudio-macOS-1.7.0.dmg) | [v1.7.0](https://github.com/phily027/lark-hub-studio/releases/tag/v1.7.0) |

Windows 文件的 SHA-256 为 `05cd52c1ef85947dda74585f03fa7041278db88e49792db46f45072af982a0d0`。macOS 文件的 SHA-256 为 `a797f530f196df738b2679bdabd1e4dd2dfda4f8ec77f2dfce5052f563597ca7`。

## Windows 初次使用

1. 打开桌面程序并按提示确认 Windows 权限。向导会准备 WSL 2、Ubuntu、Persona、WebView2 和本机数据库及工具。需要重启时，保存工作后再继续。
2. 用同一飞书或 Lark 账号完成指挥与交付机器人的授权，登录主脑和需要的执行器。默认使用 AGY 和 Codex，主脑、隔离执行器与节点各自授权。检查连接会使用少量模型额度。
3. 检查项目范围，确认后启用服务。先派一条只读任务，核对工作台和飞书中的回复。

首次使用需要 Windows x64、硬件虚拟化、管理员确认和网络连接。建议预留 20 GB。全新安装和既有融合环境使用同一个界面。已有旧版独立部署的电脑请保留原入口，详见[新机安装与升级](docs/QUICKSTART.md)。

## 数据与协作

任务账本和工作目录保存在电脑上。调用模型、飞书和其他已授权工具时，会传输任务所需的内容。团队成员各自配置机器人与模型账号，文档访问权限由飞书管理。

## 版本与支持

- [Windows 2.0.2 说明与校验文件](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.2)
- [2.0.1 旧工作区与原版说明](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.1)
- [1.7.0 保留版及两种系统的历史安装包](https://github.com/phily027/lark-hub-studio/releases/tag/v1.7.0)
- [使用建议、部署协助与支持作者](https://phily027.github.io/lark-hub-studio/#support)

这个仓库维护官网与使用指南。桌面应用通过 GitHub Releases 分发。
