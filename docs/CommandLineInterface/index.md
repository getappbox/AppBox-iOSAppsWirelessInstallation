---
title: Command Line Interface
description: Upload an IPA from the terminal or a build server with appboxcli, and get its install link.
hide:
  - navigation
---

# AppBox Command Line Interface (CLI)

`appboxcli` uploads a build from the terminal and prints its install link. Use it in scripts and on build servers (CI).

```console
$ appboxcli --ipa MyApp.ipa
Preparing…
Uploading IPA (39%)
…
SHARE URL - https://appbox.me/xxxxxxxx
```

## Prerequisites

- macOS 15 Sequoia or later
- a Dropbox account

## Installation

### From the AppBox app

1. Make sure that AppBox is in your Applications folder, and open it.
2. Open **Preferences** (⌘,). Under **Command-Line Tool**, click **Install**.

    ![AppBox Preferences, with the Install button of the command-line tool outlined](Screenshots/ABCLINotInstalled.webp){ width=2076 height=1258 loading=lazy }

3. Enter the password of your Mac.
4. Check that it works:

    ```bash
    appboxcli --help
    ```

This adds a link to the tool in `/usr/local/bin`. Whenever you update the app, you update the tool as well. The tool uses the Dropbox account that is linked in the app.

### On a build server

The tool also works on a Mac without the app, for example on a Jenkins agent or a self-hosted GitHub Actions runner:

1. Download `appboxcli.zip` from the [latest release](https://github.com/getappbox/AppBox-iOSAppsWirelessInstallation/releases/latest) and unpack it.
2. Run the installer in the unpacked folder:

    ```bash
    cd appboxcli
    ./install.sh
    ```

    This installs the tool into `/usr/local` and may ask for your password. To install it into your home folder instead, use `PREFIX="$HOME/.local" ./install.sh` and add `~/.local/bin` to your `PATH`.

3. Link your Dropbox, once:

    ```bash
    appboxcli login
    ```

    It opens your browser and also prints the address, so over SSH you can open it on another computer. Allow access and paste the code into the terminal.

The login is stored in the Keychain of the user who runs this command, so run your builds as the same user. A server that starts empty for every build, like those hosted by GitHub, can't keep the login. Use a Mac of your own instead (a self-hosted runner).

## Uninstallation

- **From the app:** open **Preferences**, click **Uninstall** under **Command-Line Tool** and confirm.
- **On a build server:** run `./install.sh --uninstall` in the unpacked folder, with the same `PREFIX` as before.

## Command Reference

### Subcommands

| Command | What it does |
| --- | --- |
| `appboxcli upload` | Uploads an IPA. This is the default, so you can leave out the word `upload`. |
| `appboxcli login` | Links your Dropbox account. Opens the browser. |
| `appboxcli logout` | Unlinks it. The app shares the login, so this signs out the app too. Asks first, unless you add `--force`. |
| `appboxcli whoami` | Shows the linked account. |
| `appboxcli space` | Shows how much space is left in your Dropbox. |
| `appboxcli list` | Lists the builds you uploaded, the newest first. |
| `appboxcli delete` | Lets you choose a build and [deletes it](../Features/dashboard.md#delete-a-build). With `--dashboard-only`, its files stay in Dropbox. Quit the app before you use it. |

`appboxcli list` prints a table like this. **SAME LINK** shows the Dropbox folder of builds that kept their link:

```console
DATE              APP      VERSION   TYPE         SAME LINK          LINK
2026-12-02 16:20  MyApp    2.1 (42)  ad-hoc       com.example.myapp  https://appbox.me/xxxxxxx1
2026-11-28 09:05  MyApp    2.0 (40)  ad-hoc       com.example.myapp  https://appbox.me/xxxxxxx1
2026-11-20 11:47  Another  1.0 (1)   development  no                 https://appbox.me/xxxxxxx2
```

### Basic Syntax

```bash
appboxcli --ipa <path> [options]
```

`appboxcli upload --help` lists all options of your version.

### Required Parameters

#### `--ipa <path>`

The IPA to upload.

```bash
appboxcli --ipa build/MyApp.ipa
```

### Optional Parameters

#### `--emails <email-list>`

[Emails the link](../Features/email.md) to these addresses, up to 100, separated by commas.

```bash
appboxcli --ipa MyApp.ipa \
  --emails "tester@example.com,another@example.com"
```

#### `--message <message>`

A personal message for that email. It appears under "Message from the developer". The email already names the app, its version and its build number.

```bash
appboxcli --ipa MyApp.ipa \
  --emails "tester@example.com" \
  --message "Please test the new checkout."
```

#### `--keepsamelink`

Uses [the same link](../Features/keepsamelink.md) for every build of the app. The tool doesn't remember this, so pass it on every run.

```bash
appboxcli --ipa MyApp.ipa \
  --keepsamelink
```

#### `--dbfolder <folder-name>`

The folder in your Dropbox. Without it, AppBox uses the bundle identifier. Spaces in the name are removed. With `--keepsamelink`, every folder has a link of its own, for example one for a beta and one for a release.

```bash
appboxcli --ipa MyApp.ipa \
  --keepsamelink \
  --dbfolder "MyApp-Beta"
```

#### `--slackwebhook <webhook-url>`

Posts the link to a Slack channel. See [how to get the address](../Features/webhooks.md#slack).

```bash
appboxcli --ipa MyApp.ipa \
  --slackwebhook "https://hooks.slack.com/services/YOUR/SLACK/WEBHOOK"
```

#### `--msteamswebhook <webhook-url>`

Posts the link to a Microsoft Teams channel. See [how to get the address](../Features/webhooks.md#microsoft-teams).

```bash
appboxcli --ipa MyApp.ipa \
  --msteamswebhook "$TEAMS_WEBHOOK"
```

!!! note

    Webhook addresses must begin with `https://`. Keep them in the secrets of your build server, not in your repository.

## Install Page Settings

These options decide what the install page shows. They need AppBox 4.1 or later.

| Setting | Option | Default |
| --- | --- | --- |
| [Details of the build](../Features/moredetails.md), such as its size, minimum iOS version and devices | `--moredetails` / `--no-moredetails` | On |
| [Button to download the IPA](../Features/downloadipa.md) | `--ipalink` / `--no-ipalink` | Off |
| Earlier builds of the same link. Without them, the list [starts anew](../Features/keepsamelink.md#12-install-previous-versions) | `--previousversions` / `--no-previousversions` | On |
| [Size of the parts](../Features/uploadchunksize.md) in which the IPA is uploaded, 1 to 150 MB | `--chunksize <MB>` | 100 MB |

If you leave an option out, the tool uses the setting of the app on the same Mac, in **Preferences > General**. If the app was never used there, the default applies. On a build server, pass the options you care about, so that your builds don't depend on how the app is set up.

```bash
appboxcli --ipa MyApp.ipa \
  --moredetails \
  --no-ipalink \
  --chunksize 50
```

## Usage Examples

### Simple Upload

```bash
appboxcli --ipa MyApp.ipa
```

### Upload with Email Distribution

```bash
appboxcli --ipa MyApp.ipa \
  --emails "team@example.com,qa@example.com" \
  --message "Please test the new checkout."
```

### Complete CI/CD Example

The secrets and the name of the branch come from the variables of your build server:

```bash
appboxcli --ipa build/MyApp.ipa \
  --keepsamelink \
  --dbfolder "MyApp-Beta" \
  --emails "beta@example.com" \
  --message "Built from $BRANCH_NAME" \
  --slackwebhook "$SLACK_WEBHOOK" \
  --no-ipalink
```

### Team Collaboration Example

```bash
appboxcli --ipa MyApp.ipa \
  --keepsamelink \
  --slackwebhook "$SLACK_WEBHOOK" \
  --msteamswebhook "$TEAMS_WEBHOOK"
```

### Use the link in a script

After an upload, the tool writes the links to `.appbox_share_value.json` in your home folder. This prints the install link:

```bash
plutil -extract APPBOX_SHARE_URL raw ~/.appbox_share_value.json
```

The other two are `APPBOX_IPA_URL` and `APPBOX_MANIFEST_URL`. Every successful upload with the tool replaces the file. After a failed one, it still has the links of the build before, so check the exit code first.

## Error Handling

The tool ends with one of these exit codes:

| Code | Meaning |
| --- | --- |
| 0 | The build is uploaded. If only a Slack or Teams message failed, the code is still 0 and the output has a warning. |
| 1 | Something else failed, for example the command `list` or `delete`. |
| 64 | An option is unknown or missing. |
| 111 | The build is uploaded and its link works, but the email couldn't be sent. Don't upload it again. |
| 118 | The manifest, which iOS needs to install the app, couldn't be made. |
| 119 | There is no IPA at this path. |
| 120 | The Info.plist of the app has no name (`CFBundleName`), version, build number or bundle identifier. |
| 121 | The IPA couldn't be unpacked, or there is no app with an Info.plist in it. |
| 124 | The upload failed. The output ends with a number: `StorageError error 6` means that no Dropbox account is linked, `error 1` that the connection broke. |
| 127 | The value of an option is wrong: an email address, a webhook or the chunk size. |

## Troubleshooting

### Common Issues

#### "command not found: appboxcli" { #command-not-found }

Check that the tool is installed:

```bash
ls -l /usr/local/bin/appboxcli
```

If it is, `/usr/local/bin` is missing in the `PATH` of your terminal or build server. If it isn't, [install it](#installation).

#### "Not logged in to Dropbox" or "StorageError error 6" { #not-logged-in }

Run `appboxcli login`, as the same user who runs your builds. If it says that you are already logged in, run `appboxcli logout` first.

If it works in Terminal but not in your build, the Keychain is probably locked there. Unlock it before the upload, with the password of the Mac from the secrets of your build server:

```bash
security unlock-keychain -p "$KEYCHAIN_PASSWORD" \
  ~/Library/Keychains/login.keychain-db
```

#### "Unknown option" { #unknown-option }

Your version doesn't have this option yet. Update AppBox. If you installed the tool without the app, run the installer of the latest release.

#### The upload fails { #upload-fails }

Check the internet connection, and the free space with `appboxcli space`. If the connection drops, the tool tries again a few times and then stops with code 124. Unlike the app, it doesn't wait until you are back online. Run it again.

### Getting Help

If you are stuck, look through our [issues on GitHub](https://github.com/getappbox/AppBox-iOSAppsWirelessInstallation/issues) or open a new one. Leave out private links and webhook addresses: everybody can read issues.
