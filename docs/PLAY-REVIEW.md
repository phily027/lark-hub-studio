# Google Play review for Windows Hub

**Included in [Windows 2.0.7](https://github.com/phily027/lark-hub-studio/releases/tag/v2.0.7) and off by default.** Use the same [full installer](QUICKSTART.md) for a new PC or a supported upgrade. Skip this page if you do not manage releases. The installer includes the integration. Your team supplies its own Console access, BrowserSkill pairing, Java tools, signing information and production bundles.

## How review works

A verified owner sends a direct message specifying the app and version code. Hub keeps that message separate from other work and binds the request to the signed production bundle. If the Publisher API is unavailable or rate-limited before upload, the same request can continue through a paired BrowserSkill window. A browser-only setup is also supported when explicitly configured.

| What Hub sees | What it does |
| --- | --- |
| Version already in review, approved, or published | Skips the upload |
| Unrelated production changes, ambiguous draft, incomplete inventory, or a different account | Stops for verification |
| Clean production track, managed publishing enabled, and a new version | Checks the bundle, previews the release, saves one change, then submits it for review |
| Lost connection after a possible upload or submission | Checks the recorded outcome without replaying the write |
| Approval received | Waits for a separate release decision |

Browser review supports existing production apps, signed Flutter AABs, the English Play Console, manual publishing and requests without custom release notes. Requests with custom notes need the API. Keep `allow_publish` disabled for review-only use.

## Configure 2.0.7

1. With the original Windows account, back up the existing Hub configuration. In a standard install the Hub root is `%ProgramData%\LarkClaudeHub\default`. Use `templates\play-settings.example.json` under this root as a reference. Create `runtime\play-settings.json` only if absent. Preserve any existing settings. Keep `allow_submit` and `allow_publish` false while configuring.
2. Pair a local BrowserSkill instance with an authorized browser profile. Sign in yourself to the English Play Console under the first Google profile. Enter the numeric developer ID, absolute BrowserSkill executable and home paths, instance ID, label and exact visible account badge. Keep the paired instance online. For browser-only review leave `api` set to `null` and turn on managed publishing in Play Console.
3. Give each app a unique key, title, Android package and numeric app ID. Set the production HTTPS endpoint, excluded non-production hostnames and lowercase 64-character SHA-256 fingerprint of its **upload certificate**. Supply one matching signed production Flutter AAB per version under `<archive>\<app>\prod\<build>+<version-code>\`. Keep private keys outside Hub.
4. Set an absolute path to JDK 17's `java.exe`. Place `aapt2-proto-8.3.1-10880808.jar` and `protobuf-java-3.25.5.jar` in `runtime\play-sdk\`. Verify their SHA-256 digests against trusted sources and record the values in `jars`. The browser, JDK and JARs must be available to the Windows identity that runs Hub.
5. Set `enabled` to true. Review access with your administrator before enabling submissions. A submission requires **both** `allow_submit` in `runtime\play-settings.json` and `external_writes_enabled` in `runtime\config.json`. The second switch affects other Hub integrations too. Leave `allow_publish` false for review-only operation. Apply configuration changes when the service is idle.
6. Only the verified owner can request a review in a direct message. Include the exact app and version code. Treat this as a real submission. If the result is uncertain, inspect the original operation and the Console before doing anything else. Approval does not publish the release.

An optional Publisher API configuration also needs Google authorization, the service account identity, app permissions and the required Python packages. An administrator must configure those separately. Do not paste credentials into chat or the settings file.

## Historical supplement for 2.0.5 only

[Download the Windows component](https://github.com/phily027/lark-hub-studio/releases/download/play-review-v1.0.0/LarkHubStudio-Play-Review-Windows-1.0.0.zip) · [Release notes and checksums](https://github.com/phily027/lark-hub-studio/releases/tag/play-review-v1.0.0)

The ZIP targets **2.0.5 only**. It provides a standalone read-only check and source integration for maintainers. **Skip it on 2.0.7.** The following commands apply only to the extracted 2.0.5 supplement.

### Try a read-only check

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

### Integrate a Windows Hub build

The included `export_core.py` verifies the official 2.0.5 baseline and copies only the listed program files. `integrate.py` assembles a new source tree. Neither tool installs software, changes a live service or copies existing settings. Test the result separately and use your normal deployment process. The ZIP includes the Java manifest reader source and dependency instructions. BrowserSkill, Java, SDK libraries, account credentials and production bundles are supplied locally.

The package was verified with an isolated 2.0.5 core, simulated browser responses and offline integrity checks. No new production version was submitted during release testing.
