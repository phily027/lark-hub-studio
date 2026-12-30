<div align="center">

<img src="assets/icon.png" width="80" height="80" alt="Lark Hub Studio">

# Lark Hub Studio

**Assign tasks in Lark or Feishu—run coding, testing, and peer review locally on your PC.**

[Website & Interactive Demo](https://phily027.github.io/lark-hub-studio/) · [Copy AI Install Prompt](https://phily027.github.io/lark-hub-studio/#ai-install) · [Windows 2.0.7](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.7/LarkHubStudio-Setup-2.0.7.exe) · [Install Guide](docs/QUICKSTART.md)

</div>

**One full Windows installer** works on a new PC and on supported existing installations. You can go straight to 2.0.7 without installing earlier versions or a separate update package. Setup downloads runtime dependencies online. You authorize your own accounts and services.

## What's New in Windows 2.0.7

- **Set up in one window.** Choose Lark or Feishu. Keep the defaults and leave the project folder blank to try Hub on a new PC.
- **Use existing bots.** Create or connect each bot directly in Hub with the same owner account.
- **Sign in from Model Accounts.** Use **配置账号** for official sign-in and verification. Daily account management no longer launches the administrator installer.
- **Track new private messages.** On first setup, read-only checks are selected by default. Choose **定时任务 → Lark 消息巡检** to check now, pause, change the interval or see tasks and risks extracted by Codex. The check does not send replies.

[中文安装说明](docs/QUICKSTART.md#中文快速开始) · [Windows setup](docs/QUICKSTART.md#first-time-installation) · [Optional Google Play review](docs/PLAY-REVIEW.md)

## Install Windows with AI

**Back up before upgrading.** Intact installations of **2.0.2, 2.0.3, 2.0.4, 2.0.5, or 2.0.6** created by the official installer support in-place upgrades. Let background jobs finish, exit the deployment wizard and desktop app, and run the installer under the original Windows account. If setup detects active work, wait and retry. Your existing accounts, sign-in state, settings, and slot limit stay intact (the limit is never reset to 4); expired authorizations still require you to sign in again. Externally managed or customized backends cannot be overwritten directly. If the source is unknown, the version does not match, or verification fails, stop and read [Existing Installations and Recovery](docs/QUICKSTART.md#existing-installations-and-recovery).

[Copy in one click on the website](https://phily027.github.io/lark-hub-studio/#ai-install) or use the copy button on the block below and paste it into your local AI assistant. Your assistant can verify prerequisites, download the installer, and check its SHA-256 hash. Handle system approvals, restarts, and account sign-ins yourself—or follow the [manual install guide](docs/QUICKSTART.md).

```text
Help me install or upgrade Lark Hub Studio 2.0.7 on Windows.
Use the same full installer for a new PC or a supported upgrade.
No earlier version or separate add-on is required. If you cannot
operate this PC, walk me through the steps and verify each result.

1. Check the PC without changing anything. Confirm Windows 11 x64 or
Windows 10 x64 build 19041 or later, virtualization support, WSL 2
status, network access and free space (20 GB recommended).
If Hub exists, remind me to back up first. Only upgrade an intact
official installation of 2.0.2, 2.0.3, 2.0.4, 2.0.5 or 2.0.6 under its
original Windows account. Stop on a custom or externally managed
backend, unknown origin, version mismatch or failed file check.
Wait for active tasks to finish. Exit the setup wizard and desktop
app. Older wizards can stay active for up to 12 hours. If busy, wait
and retry. Never force-stop tasks, remove data or unregister WSL.

2. Get both files from this official release only.
https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.7
LarkHubStudio-Setup-2.0.7.exe and SHA256SUMS-Windows.txt
In the download folder, use PowerShell to calculate the installer hash.
(Get-FileHash .\LarkHubStudio-Setup-2.0.7.exe -Algorithm SHA256).Hash
Match all 64 characters to that exact filename in the checksum file.
Stop on a missing file, uncertain source or mismatch.

3. The installer is unsigned. Run it only if verified and permitted
by local policy. On a new PC, follow setup for WSL 2, Ubuntu, Persona
and the local tools. Let me handle admin prompts, restarts, QR codes,
sign-in and expired authorizations. Never request, copy or transmit
my passwords, login links, codes, tokens or private configuration.
Leave external write permissions unchanged. Keep Google Play review
off unless I explicitly request a separate configuration.

4. Confirm the desktop app shows version 2.0.7. On a new PC, help me
connect two new or existing bots in Hub with one Lark or Feishu
account. Let me sign in to my AI providers and confirm workspace
access. Check the Lark patrol switch and history under Routines.
Ask me to DM the command bot “Summarize the project directory without
changing files.” Verify its reply and the workbench record. Check
Task Queue for 4 regular, 1 read-only and 1 Lark slot on a new PC.
On upgrade, verify that my accounts, settings and limits were kept.
Report completed steps, anything pending and redacted errors only.
```

![Windows 2.0.2 multi-model account pool](assets/windows-202.png)

*Windows 2.0.2 workbench screenshot captured in an isolated test environment.*

## For product managers

Leave the project path blank to start in a local Git workspace. No company repository is included. Map a business process or prototype a workflow with sample data. Live operational questions require a separately authorized, read-only company data source. [Try three product examples](docs/QUICKSTART.md#start-as-a-product-manager-without-a-repository).

[Copy a Codex setup prompt for product managers (Chinese)](docs/PRODUCT-CODEX.zh-CN.md)

## Start from a Single Message

DM the command bot with `"Inspect the order export feature first and list the files that need changes."` Hub breaks down the task locally and tracks each work package. Whenever a decision is needed, pick an option, approve, reject, or request changes right on the Lark card—both the card and the desktop console stay in sync.

| Workbench View | What You Can Inspect |
| --- | --- |
| Tasks & Queue | Track work packages, adjust regular concurrency limits, and inspect active worker slots and queue reasons |
| Inbox & Decision Cards | Pending owner decisions and recent recorded choices |
| Routines | Scheduled jobs and run history |
| Project Knowledge Base | Search authorized Lark/Feishu Wiki docs and local notes by project group—see the [Collaboration Guide](docs/TEAM-COLLAB.md) |
| Runtime Diagnostics | Connectivity checks and local component health |

## Windows Download

[Download Windows 10 / 11 x64 Installer · 41.65 MB](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.7/LarkHubStudio-Setup-2.0.7.exe) · [v2.0.7 Release Notes](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.7)

The Windows installer does not include an Authenticode signature. Before running it, verify the full SHA-256 digest against [SHA256SUMS-Windows.txt](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.7/SHA256SUMS-Windows.txt).

Windows 2.0.7 SHA-256

`4f6ad4517bf9cdfa4de21f5f73c0c1291d6174a47f96b5dfec805a84086ed9f1`

## First-Time Setup on Windows

1. Open Hub normally from the Windows Start menu. Let Windows install the prerequisites and restart if prompted.
2. Choose Lark or Feishu, create or connect each bot, and scan with your own account. Complete model sign-in on each provider’s official page.
3. Hub checks the connections. Confirm the scope, connect the execution accounts you need and enter the workspace. Some providers require a separate sign-in for the execution role.
4. Open **Routines** to check Lark activity. Send your command bot a read-only task.

First-time setup requires Windows x64, hardware virtualization, administrator approval, and internet access. At least 20 GB of free disk space is recommended. See [Install, Upgrade & Recovery](docs/QUICKSTART.md) for the full walkthrough.

## Data & Collaboration

Your task ledger, indexes, and working directories remain on your PC. Task-relevant context is sent to model providers, Lark, and connected services only when executing tasks. Each teammate configures their own bots and model accounts; document permissions continue to be enforced by Lark. Opening the OpenViking view requires the page to be installed in your personal Hub and your account to have access.

## Releases & Support

- [Windows 2.0.7 Release Notes & Checksums](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.7)
- [Windows 2.0.6 Release Notes & Checksums](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.6)
- [Windows 2.0.5 Release Notes & Checksums](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.5)
- [Windows 2.0.4 Release Notes & Checksums](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.4)
- [Windows 2.0.3 Release Notes & Checksums](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.3)
- [Windows 2.0.2 Release Notes & Checksums](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.2)
- [Windows 2.0.1 Legacy Workspace Notes](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.1)
- [Windows 1.7.0 Archive Release](https://github.com/phily027/lark-hub-studio/releases/tag/v1.7.0)
- [Feedback, Deployment Help & Support](https://phily027.github.io/lark-hub-studio/#support)

This repository maintains the website and documentation. Desktop binaries are distributed via GitHub Releases.
