<div align="center">

<img src="assets/icon.png" width="80" height="80" alt="Lark Hub Studio">

# Lark Hub Studio

**Assign tasks in Lark or Feishu—run coding, testing, and peer review locally on your PC.**

[Website & Interactive Demo](https://phily027.github.io/lark-hub-studio/) · [Copy AI Install Prompt](https://phily027.github.io/lark-hub-studio/#ai-install) · [Windows 2.0.5](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.5/LarkHubStudio-Setup-2.0.5.exe) · [Install Guide](docs/QUICKSTART.md)

</div>

**Optional for release teams** · [Google Play review for Windows](docs/PLAY-REVIEW.md) includes a read-only Console check and a separate Hub integration for maintainers.

## What's New in Windows 2.0.5

[Try live slot controls on the website](https://phily027.github.io/lark-hub-studio/#queue-demo) · [Task Queue guide](docs/QUICKSTART.md#adjusting-task-queue-slots)

- **4 regular read/write slots by default on new installs.** Plus 1 dedicated read-only slot and 1 dedicated Lark communication slot. Adjusting the regular limit never takes away from the two reserved lanes.
- **Adjustable concurrency in Task Queue.** Open **Regular Limit**, pick a whole number from **2 to 10**, and click **Apply**. Lowering the limit from 4 to 2 lets the 4 active jobs finish without interruption; new work waits until a slot opens.
- **Automatic load throttling.** Under sustained CPU or memory pressure, Hub temporarily reduces regular concurrency to keep your desktop responsive, then restores slots gradually once load eases. The workbench displays both your configured limit and live capacity.

## Install Windows with AI

**Back up first before upgrading.** Intact installations of **2.0.2, 2.0.3, or 2.0.4** created by the official installer support in-place upgrades. Wait for background jobs to finish, exit the deployment wizard and desktop app, and run the installer under the original Windows account. Your existing accounts, sign-in state, settings, and slot limit stay intact (the limit is never reset to 4); expired authorizations still require you to sign in again. Externally managed or customized backends cannot be overwritten directly. If the source is unknown, the version does not match, or verification fails, stop and read [Existing Installations and Recovery](docs/QUICKSTART.md#existing-installations-and-recovery).

[Copy in one click on the website](https://phily027.github.io/lark-hub-studio/#ai-install) or use the copy button on the block below and paste it into your local AI assistant. Your assistant can verify prerequisites, download the installer, and check its SHA-256 hash. Handle system approvals, restarts, and account sign-ins yourself—or follow the [manual install guide](docs/QUICKSTART.md).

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

![Windows 2.0.2 multi-model account pool](assets/windows-202.png)

*Windows 2.0.2 workbench screenshot captured in an isolated test environment.*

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

[Download Windows 10 / 11 x64 Installer · 41.41 MB](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.5/LarkHubStudio-Setup-2.0.5.exe) · [v2.0.5 Release Notes](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.5)

The Windows installer does not include an Authenticode signature. Before running it, verify the full SHA-256 digest against [SHA256SUMS-Windows.txt](https://github.com/phily027/lark-hub-studio/releases/download/v2.0.5/SHA256SUMS-Windows.txt).

Windows 2.0.5 SHA-256:

`5c3669a468324b6314a3c516197a2a07578dde1ed4bd4a9b342cf1d332e67c7b`

## First-Time Setup on Windows

1. Run the installer and approve Windows elevation prompts when requested. The wizard prepares WSL 2, Ubuntu, Persona, WebView2, the local PostgreSQL database, and required tools. New installs isolate workers under a low-privilege account. If Windows asks to restart, save your work and resume afterward.
2. Authorize both the command bot and delivery bot with the same Lark or Feishu account, then sign in to the planner and required workers. AGY and Codex are configured by default, with separate sign-ins for planner, isolated workers, and node seats. Connection checks use a small amount of model quota.
3. Confirm your allowed workspace directories and enable the service. Send a read-only test prompt first and verify both the workbench log and the bot's reply in Lark.

First-time setup requires Windows x64, hardware virtualization, administrator approval, and internet access. At least 20 GB of free disk space is recommended. See [Install, Upgrade & Recovery](docs/QUICKSTART.md) for the full walkthrough.

## Data & Collaboration

Your task ledger, indexes, and working directories remain on your PC. Task-relevant context is sent to model providers, Lark, and connected services only when executing tasks. Each teammate configures their own bots and model accounts; document permissions continue to be enforced by Lark. Opening the OpenViking view requires the page to be installed in your personal Hub and your account to have access.

## Releases & Support

- [Windows 2.0.5 Release Notes & Checksums](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.5)
- [Windows 2.0.4 Release Notes & Checksums](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.4)
- [Windows 2.0.3 Release Notes & Checksums](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.3)
- [Windows 2.0.2 Release Notes & Checksums](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.2)
- [Windows 2.0.1 Legacy Workspace Notes](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.1)
- [Windows 1.7.0 Archive Release](https://github.com/phily027/lark-hub-studio/releases/tag/v1.7.0)
- [Feedback, Deployment Help & Support](https://phily027.github.io/lark-hub-studio/#support)

This repository maintains the website and documentation. Desktop binaries are distributed via GitHub Releases.
