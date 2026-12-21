# Lark Hub Studio 快速上手指南（v1.5.2）

这份文档帮你从下载安装包到收到第一条飞书 / Lark 交互卡片，全程约 **3–5 分钟**。

> **前置准备**
> - 一台常驻的 **Windows 10/11 (x64)** 或 **macOS 13+ (Apple Silicon / Intel)** 电脑
> - 至少一个已登录的 AI CLI 账号（如 `agy`、`codex`、`claude` 或 `codebuddy`）
> - 手机飞书 / Lark（向导支持 **RFC 8628 扫码自动创建双 Bot**，无需手工复制 App ID / Secret）

---

## 一、Windows 10/11 安装（零依赖开箱即用）

1. 下载最新安装包：[`LarkHubStudio-Setup-1.5.2.exe`](https://github.com/phily027/lark-hub-studio/releases/download/v1.5.2/LarkHubStudio-Setup-1.5.2.exe)
   - 安装包已内置官方 `python-3.12.10-embed-amd64` 与 `psycopg2-binary 2.9.13`，使用纯 `ctypes` DPAPI 加密，不依赖本机 Python 版本，也不调用 `wscript.exe` / VBScript。
2. 双击安装（普通用户权限即可），完成后双击桌面 **Lark Hub Studio** 快捷方式启动。
3. 可选校验 SHA-256：
   ```powershell
   Get-FileHash .\LarkHubStudio-Setup-1.5.2.exe -Algorithm SHA256
   # 预期：B8E5A123700AD221029EB1D96E89686746E5D6B7DE35FEBB8CADA6DCB37E7C06
   ```

---

## 二、macOS 13+ 安装（Apple Silicon / Intel）

### 方式 A：原生 `.dmg` 镜像（推荐）

1. 下载 [`LarkHubStudio-macOS-1.5.2.dmg`](https://github.com/phily027/lark-hub-studio/releases/download/v1.5.2/LarkHubStudio-macOS-1.5.2.dmg)。
2. 双击打开 DMG，**先把 `LarkHubStudio` 拖进右侧 `Applications` 文件夹**（请勿直接在 DMG 镜像窗口内双击运行）。
3. 首次打开若遇到 macOS Gatekeeper 提示「**Apple 无法验证“LarkHubStudio”是否包含可能危害 Mac 安全或泄露隐私的恶意软件**」（因开源版未购买 Apple Developer ID 公证证书），任选其一放行即可：
   - **一行终端命令（最快）**：
     ```bash
     xattr -dr com.apple.quarantine /Applications/LarkHubStudio.app && open /Applications/LarkHubStudio.app
     ```
   - **系统设置放行（macOS 15+）**：先双击弹框点「完成」→ 打开 **系统设置 → 隐私与安全性** → 滑到底部点 **「仍要打开」** → 输入登录密码确认。

### 方式 B：终端一键安装（自动跳过隔离属性）

```bash
curl -fsSL https://github.com/phily027/lark-hub-studio/releases/download/v1.5.2/install-macos.sh | bash
```

> macOS 环境自动兼容 `nvm`（优先于 Homebrew 以避免旧版 `lark-cli` shim）、Homebrew 与 keg-only `postgresql@16` / `node@22` 路径。

---

## 三、跟着 6 步向导完成初始化

打开 **Hub Studio → 部署向导**，按顺序点完即可：

| 步骤 | 做什么 | 关键说明 |
| :--- | :--- | :--- |
| **Step 1 · 环境体检** | 检测 / 一键补齐 PostgreSQL 16、Git、Node、Python 等 | 已达标项自动绿勾跳过；macOS 上 `gh` 优先走官方 SHA-256 预编译包直装 |
| **Step 2 · 6 大 CLI 探测** | 探测 `agy`、`codex`、`claude`、`codebuddy`、`lark-cli`、`agent-browser` | 支持一键安装与版本检查；运行中自动跳过更新（`deferred_busy`） |
| **Step 3 · 扫码建双 Bot** | 点击 **「扫码自动创建指挥 Bot」** 与 **「扫码自动创建日报 Bot」** | 遵循官方 RFC 8628 设备授权协议；凭据自动 DPAPI / Keychain 加密落盘 |
| **Step 4 · 可选外部凭据 & 知识库** | 按需接入云效、Metabase、GCP Logs 或飞书云文档知识空间 | 也可跳过，后续在设置里随时补配 |
| **Step 5 · 初始化 Hub & 迁移** | 填写代码仓库根目录（`allowed_worker_roots`），一键执行 PG16 建表迁移 | 若检测到已配置好的 Hub，默认进入**只读接管模式**，绝不覆盖现有数据 |
| **Step 6 · 启动服务 & 发测试卡** | 注册并启动 5 个后台服务，发送第一张测试卡片验收 | Windows 注册 SCM 服务（仅提权一次 UAC）；macOS 注册用户级 LaunchAgents（无需 sudo） |

---

## 四、首次使用必做检查

1. **配置代码仓库白名单**：在 Studio **「设置 → 项目工作区与代码仓库目录」** 添加你允许 AI 访问的项目根目录（支持多仓）。
2. **确认双 Bot 分工**：
   - **指挥 Bot**（读写）：负责平时私聊/群 `@` 派活、中途插话、审批与 P0/P1 应用内加急。
   - **日报 Bot**（只读）：负责定时早晚报与正式报告推送。
   - 若日报 Bot 是独立应用且需要避开跨应用私聊限制（错误码 `99992361`），可在 `runtime/config.json` 的 `lark` 段配置专属私有群 `digest_chat_id`（`oc_xxx`）。
3. **运行自检（Doctor）**：在向导第 6 步点「体检」，确认数据库连通、模型配置零漂移、5 个后台服务心跳鲜活（`<60s`）。

---

## 五、常见问题（FAQ）

**Q：升级新版本会丢配置或任务吗？**  
不会。Windows 原地覆盖安装、macOS 替换 `/Applications/LarkHubStudio.app` 均保留 `~/LarkAgentHub/runtime/` 与 PostgreSQL 16 数据。

**Q：macOS 控制台打开提示未鉴权 / 数据空白怎么办？**  
请升级到 **`v1.2.3`** 及以上版本（已修复 `launch_macos.py` URL `#token=` 片段传参问题）。

**Q：为什么 macOS 隔离 `HOME` 下 `agy` / `lark-cli` 提示未登录？**  
`v1.2.3` 已自动软链真实用户的 `~/Library/Keychains`、`~/.lark-cli`、`~/.mcp-auth` 与 `CLOUDSDK_CONFIG`，重启对应服务即可恢复。

**Q：怎么安全升级 CLI？**  
在 Studio「CLI 管理」点击升级，或依赖每日 04:00 定时任务；检测到正在执行的任务会自动 `deferred_busy` 跳过，绝不强杀在途 Worker。

**Q：安装或接入团队内部系统遇到困难怎么办？**  
核心代码永久开源免费，常规问题欢迎发邮件交流；时间紧也可以联系提供付费远程支持：`Anemophily@foxmail.com`。
