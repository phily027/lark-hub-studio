# Google Play review for Windows Hub

[Download the Windows component](https://github.com/phily027/lark-hub-studio/releases/download/play-review-v1.0.0/LarkHubStudio-Play-Review-Windows-1.0.0.zip) · [Release notes and checksums](https://github.com/phily027/lark-hub-studio/releases/tag/play-review-v1.0.0) · [Standard installer](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.5)

This optional package includes a **standalone read-only check** and a **source integration for Windows Hub maintainers**. It starts disabled. The existing 2.0.5 installer is unchanged. A team that needs automated review submissions must integrate the component into a separate build and configure its own authorized account.

## How review works

A verified owner sends a direct message specifying the app and version code. Hub keeps that message separate from other work and binds the request to the signed production bundle. If the Publisher API is unavailable or rate-limited before upload, the same request can continue through a paired BrowserSkill window. A browser-only setup is also supported.

| What Hub sees | What it does |
| --- | --- |
| Version already in review, approved, or published | Skips the upload |
| Unrelated production changes, ambiguous draft, incomplete inventory, or a different account | Stops for verification |
| Clean production track, managed publishing enabled, and a new version | Checks the bundle, previews the release, saves one change, then submits it for review |
| Lost connection after a possible upload or submission | Checks the recorded outcome without replaying the write |
| Approval received | Waits for a separate release decision |

Browser review supports existing production apps, signed Flutter AABs, the English Play Console, manual publishing and requests without custom release notes. Requests with custom notes need the API. Keep `allow_publish` disabled for review-only use.

## Try a read-only check

1. Verify the ZIP against the release checksum. Extract it outside the installation. Use Python 3.12 for Windows x64.
2. Run the following commands in the extracted folder. No account or browser is needed for these two checks.

```text
python -I -B verify.py --manifest-sha256 4e31b68fa7aad31f434fa192a623ba9f356e375e293adbdf9ffe9f052e125882
python -I -B check.py --offline
```

3. Follow the included README to create your local settings from the example. Supply your own app ID, developer ID and paired BrowserSkill profile. Use the official sign-in window. Keep both write switches off.
4. Replace the sample app key and version with your own values.

```text
python -I -B check.py --app aurora --version-code 42 --version-name 1.2.3
```

The check has no submission command. A result of `READY` means the page checks passed. It does not establish signing identity or authorize a submission.

## Integrate a Windows Hub build

The included `export_core.py` verifies the official 2.0.5 baseline and copies only the listed program files. `integrate.py` assembles a new source tree. Neither tool installs software, changes a live service or copies existing settings. Test the result separately and use your normal deployment process. The ZIP includes the Java manifest reader source and dependency instructions. BrowserSkill, Java, SDK libraries, account credentials and production bundles are supplied locally.

The package was verified with an isolated 2.0.5 core, simulated browser responses and offline integrity checks. No new production version was submitted during release testing.
