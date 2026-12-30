# Lark Hub Studio · Windows 2.0.6 Quick Start

[Download Installer](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.6/LarkHubStudio-Setup-2.0.6.exe) · [Release Notes & Checksums](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.6) · [Copy AI Install Prompt](https://phily027.github.io/lark-hub-studio/#ai-install)

**One full installer for a new PC or an upgrade.** Install 2.0.6 directly. You do not need an older version, a patch installer or a separate Google Play component. Setup downloads additional dependencies online. Sign in to the services you choose.

**Already running Hub?** Read [Existing Installations and Recovery](#existing-installations-and-recovery) first. Intact installations of **2.0.2, 2.0.3, 2.0.4, or 2.0.5** created by the official installer support in-place upgrades. New installations start with four regular slots. Upgrades preserve your existing settings.

> **Note on UI labels:** In v2.0.6, some labels inside the desktop app appear in Chinese; matching in-app labels are noted in parentheses below where helpful.

## Install with an AI Assistant

Click **Copy AI install prompt** on the website, or copy the full prompt from the [README](../README.md#install-windows-with-ai) and paste it into a trusted AI assistant. An agent with local tool access can check prerequisites, download the installer, and verify its SHA-256 hash; a chat-only assistant can guide you step by step. If browser clipboard access is restricted, select all text inside the preview box and copy manually.

Always handle sign-in, QR scans, administrator approvals, and restarts yourself. Never share passwords, verification codes, sign-in URLs, QR codes, tokens, or private config files with an AI. If Hub is already installed on this PC, review [Existing Installations and Recovery](#existing-installations-and-recovery) first.

## Prerequisites

- **OS:** Windows 11 x64 or Windows 10 x64 (build 19041 or later) with WSL 2 support. Completing Windows Updates beforehand is recommended.
- **System & Network:** Administrator approval, hardware virtualization enabled in BIOS/UEFI, and network access to Microsoft, Ubuntu, GitHub, Python, and npm package sources.
- **Disk Space:** At least **20 GB** free recommended (excluding your own project repositories).
- **Accounts:** A Lark or Feishu account permitted to create or authorize apps. AGY and Codex are used by default; enabling Claude also requires a Claude account. Signing in and running short connection checks consumes a small amount of model quota.

## Download and Verify

Download both [LarkHubStudio-Setup-2.0.6.exe](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.6/LarkHubStudio-Setup-2.0.6.exe) and [SHA256SUMS-Windows.txt](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.6/SHA256SUMS-Windows.txt) from the [v2.0.6 release page](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.6) into the same folder. The installer is ~41.67 MB and downloads additional runtime components online during setup. **The installer does not carry an Authenticode code signature.** Follow your organization's software policy and never bypass OS security controls.

Use PowerShell in the download folder to calculate the hash and display the published checksums.

```powershell
(Get-FileHash .\LarkHubStudio-Setup-2.0.6.exe -Algorithm SHA256).Hash
Get-Content .\SHA256SUMS-Windows.txt
```

Locate the line for `LarkHubStudio-Setup-2.0.6.exe`. **All 64 hexadecimal characters must match** (case-insensitive). If a file is missing, the source is uncertain, or the hash differs, stop and re-download from the official release page.

Expected SHA-256 for Windows 2.0.6

`f01446c68de7ab79afd3458f45b41f881fde41d7a2814fac81991516f2f31f72`

## First-Time Installation

1. Launch **LarkHubStudio-Setup-2.0.6.exe**. The installer checks .NET Framework and WebView2. When the desktop app opens, approve Windows prompts for system features and background service setup.
2. If WSL 2 is not yet installed, the wizard configures the required Windows features and WSL runtime. If Windows asks for a reboot, save your work, restart, and either let setup resume on sign-in or reopen Lark Hub Studio. If hardware virtualization is disabled in firmware, enable it with your device administrator.
3. Wait while the dedicated **LarkPersona** environment, Persona, Lark extension, model CLIs, and PostgreSQL database initialize. Fresh installations isolate workers under a low-privilege account and never import identities, private knowledge bases, or tasks from another machine. If an unmanaged WSL distribution with the same name already exists, keep it intact—do not unregister or delete it.
4. In the local setup wizard, choose Lark or Feishu, select your planner and worker engines, confirm allowed project directories, and prepare the workspace. Use the same owner account to create or authorize both the command bot and the delivery bot (organization admin approvals stay with your org admin).
5. Sign in to the planner and any standby model providers. Complete account selection, QR scans, and authorization callbacks directly between official provider pages and the local wizard. Never forward sign-in URLs, verification codes, or local setup session links to anyone else.
6. Verify your identity, workspace roots, and data access scope, then enable the service. **Expand the isolated worker and standby accounts section (`隔离执行器与备用账号`) to authorize and verify the workers you need.** Unauthorized jobs wait for an eligible account; existing bound sessions never switch accounts silently.
7. Return to the unified workbench. DM the command bot in Lark with `"Summarize the project directory without changing files."` Check Inbox, Tasks, Work Packages, and the bot's reply. Bots and model providers only respond after you complete authorization yourself.

![Windows 2.0.2 first-time setup wizard](../assets/setup-202.png)

*Screenshot from the 2.0.2 setup wizard; follow the live prompts shown in 2.0.6.*

## Start as a product manager without a repository

Leave the project path blank in the Windows wizard. Setup creates a local Git workspace for drafts and examples. You can begin without cloning code. The starter has no company repository, production data or existing credentials. Sign in to your chosen models and Lark or Feishu bots, check the workspace location and give the planner a small first assignment.

| Goal | Example direct message to the command bot |
| --- | --- |
| Map a business process | “Use the requirements I shared to map the refund flow, responsibilities, exceptions and open questions. Keep the draft local.” |
| Build a prototype | “Create a clickable HTML prototype for refund approval in this workspace. Use invented records, include empty and error states, and tell me how to preview it.” |
| Check live operations | “Using the authorized read-only report, compare failed refunds today with the same period yesterday. Cite the source, time zone and last refresh. If the data is unavailable, tell me what access is missing.” |

For the last example, ask your administrator to connect a company-approved report or data source with **read-only access**. Confirm the source, time range and filters before drawing conclusions. Without that access, use an approved, anonymized export and label it as a snapshot. Do not paste passwords or access keys into chat.

[Copy a Codex setup prompt for product managers (Chinese)](PRODUCT-CODEX.zh-CN.md)

## Project Knowledge Base & OpenViking

In **Project Knowledge Base** (`项目知识库`), search authorized Lark/Feishu team docs and local notes scoped by project group. See the [Team Collaboration Guide](TEAM-COLLAB.md) for connecting team Wiki spaces.

If your personal Hub already has the OpenViking page installed and your account has access, you can browse source documents directly:

1. Open **Project Knowledge Base** (`项目知识库`) in the workbench and click **Browse OpenViking** (`浏览 OpenViking`).
2. Browse folders to locate a document, or enter keywords to search.
3. Open a result to inspect the original content and associated project.

The installer does not bundle organization connectors or accounts. If the page cannot open, verify that the OpenViking page is installed in your personal Hub and that your account has permission. Installing Hub never changes upstream document permissions.

## Adjusting Task Queue Slots

A fresh Windows 2.0.6 installation provides **4 regular read/write slots, 1 read-only slot, and 1 Lark communication slot** by default. [Try the interactive demo on the website](https://phily027.github.io/lark-hub-studio/#queue-demo) (changes stay on the page).

1. Open **Task Queue** (`任务队列`) and click **Regular Limit** (`常规上限`) on the execution slots row.
2. Pick a whole number between **2 and 10**, then click **Apply** (`应用`). Click **Cancel** (`取消`) to keep your current value. The read-only and Lark communication lanes remain unaffected.
3. Wait for the runner to report the updated value. If a heartbeat is stale, the UI displays the last reported value. If another window updated settings concurrently, cancel and pick again.

**Lowering the limit never interrupts running jobs.** For example, if 4 jobs are running and you lower the limit to 2, all 4 continue until only 1 remains active, at which point a slot opens for the next queued job. Raising the limit still respects account quotas, repository locks, and session boundaries.

**Configured limit vs. live capacity.** Under sustained CPU or memory load, Hub may temporarily reduce regular capacity to protect foreground apps, then gradually restore slots once load drops. Your configured limit remains unchanged.

## Accounts and Features

- **Planner & Workers:** Keep separate sign-in state. By default, AGY handles planning, implementation, and primary review while Codex handles fallback and independent review. Other supported engines can be selected during initial setup. Availability depends on your account, network, and live quota.
- **Multi-Model Account Pool:** Generate authorization links for up to three Gemini seats in the Linux node. Windows work packages use local isolated worker identities; click **Open Auth Wizard** (`打开授权向导`) on the same page to add Windows accounts.
- **Message Patrol & VIP Radar:** Tell the command bot which chats, mailboxes, or docs you want monitored, confirm the plan, and link the existing patrol under Routines. VIP contacts and team Wikis are chosen by you—see the [Team Collaboration Guide](TEAM-COLLAB.md).
- **Dedicated Lark Comms Slot:** Once patrol is bound, inspect its dedicated lane and queue count in Task Queue. Patrol and assisted replies share this lane sequentially while keeping session, directory, login, and quota guards active. Your direct instructions to the planner do not consume this slot.
- **Quota Refresh:** Passive AGY usage checks are cached per identity for one hour—refreshing the workbench does not trigger repeated CLI queries. Fresh logins, service starts, and confirmed quota exhaustion are handled separately.
- **Receipts & Queues:** Clicking a Lark decision card updates both the original card and the workbench. The Tasks page counts delegations while the Queue page counts work packages; planner replies and work package completion are tracked independently.

## Follow up on a task

Open **Tasks** (`任务`) and select an item. Read the wait reason and the next planned check. A reminder reserves no worker slot. When **Nudge planner** (`催办主脑核对`) is available, use it to request an earlier check. It directs the planner to inspect progress without sending a reminder to a colleague. The planner can close a pure inquiry after confirming the answer reached its destination. It can also reconcile a cancelled work package with an accepted replacement. A fixed appointment, missing delivery evidence or pending decision can still keep the task open.

Use **Task Queue** to change the priority of eligible work. P0 comes before P1 and P2 among eligible jobs. Changing priority preserves work already running. If the queue shows a quota hold after a reset, use **Refresh quota** (`刷新额度`) on the relevant signed-in account. Account access, other limits and outstanding decisions still apply.

## Optional services

[Google Play review](PLAY-REVIEW.md) ships in 2.0.6 and starts disabled. Skip this step for everyday work. Review teams must supply their own settings, authorized Console access and signing details. Do not install the 2.0.5 add-on on top of 2.0.6.

## Existing Installations and Recovery

**Supported in-place upgrade targets:** Intact **2.0.2, 2.0.3, 2.0.4, or 2.0.5** installations created by the official installer. If setup reports that Hub is busy, let the active jobs finish and retry.

1. Sign in with the original Windows account used to install Hub, verify your version and installation origin, and back up your workspace and important data.
2. Wait for background jobs to finish naturally, exit the desktop app from the system tray, and close the deployment wizard. **After closing the browser, the older deployment wizard can remain running in the background for up to 12 hours.** If the installer warns that the wizard is still active, wait for it to exit—or save your work, confirm no jobs are running, restart Windows, and retry. Never force-kill active jobs.
3. [Download and verify](#download-and-verify) the 2.0.6 installer, then launch it. Stop immediately if version, file integrity, or installation ownership checks fail.
4. Reopen the workbench from your original entry point and verify accounts, projects, and queue limits. Your existing configuration, logins, and slot limits remain in place (the limit will not reset to 4). Re-authorize any expired logins on the official provider page.

**Externally managed or custom backends** cannot be overwritten directly. If you cannot verify the installation origin or encounter conflicts, preserve your existing entry points, services, WSL distribution, configs, and pairing—never uninstall or delete directories to force a switch.

- **Earlier Releases:** See [2.0.5](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.5), [2.0.4](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.4), [2.0.3](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.3), [2.0.2](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.2), and [2.0.1](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.1).
- **Resuming Interrupted Setup:** Reopen the desktop app or click retry on the status page. The installer verifies completed steps and reuses your existing workspace. If a maintenance session expires, reopen it from the desktop app. Resolve duplicate instances, ownership mismatches, or low-disk warnings before retrying.
- **Getting Help:** Note your Windows version, app version, failing step, error code, and what you already tried. Share redacted diagnostics only—never attach raw logs, login screenshots, personal paths, or config files.
