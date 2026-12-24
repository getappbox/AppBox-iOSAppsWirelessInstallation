---
title: Getting Started
description: Install AppBox on your Mac, link your Dropbox, export an IPA your testers can install, upload it and share the link.
hide:
  - navigation
---

# Getting Started

You need:

- a Mac with macOS 15 Sequoia or later
- a [Dropbox](https://www.dropbox.com) account; a free one is enough to begin with
- an app signed for [development, ad hoc or enterprise distribution](#export-an-ipa)

## Installation

### 1. Quick Install

Run this in Terminal:

```bash
curl -fsSL https://getappbox.com/install.sh | bash
```

It downloads the latest release and puts AppBox into your Applications folder.

### 2. Using Homebrew

```bash
brew install --cask appbox
```

Update it later with `brew upgrade --cask appbox`.

### 3. Manual Install

Download [AppBox.dmg](https://getappbox.com/download/), open it and drag AppBox into your Applications folder.

Every [release on GitHub](https://github.com/getappbox/AppBox-iOSAppsWirelessInstallation/releases/latest) also comes with `AppBox.app.zip`, and with `appboxcli.zip`, the [command-line tool](../CommandLineInterface/index.md#on-a-build-server) for build servers.

## Link your Dropbox

Open AppBox, click **Connect to Dropbox** and sign in on the Dropbox website.

AppBox only uses its own folder in your Dropbox, `Apps/AppBox - Build, Test and Distribute iOS Apps`. It can't see your other files.

To use another account, click **Disconnect** in **Preferences > Accounts**. This also signs out the command-line tool. Links you have already sent keep working.

## Export an IPA

!!! tip "Register your testers' devices first"

    For ad hoc and development builds, ask every tester for the [ID (UDID) of their device](../FAQ/index.md#udid) and add it to your [Apple Developer account](https://developer.apple.com/account/resources/devices/list) before you export. The registered devices are part of the build: after you add another one, export and upload the app again.

In Xcode, choose **Product > Archive**, click **Distribute App** and pick one of these methods:

| Method in Xcode | Also called | Who can install it |
| --- | --- | --- |
| Release Testing | Ad hoc | Devices registered in your Apple Developer account |
| Debugging | Development | Devices registered in your Apple Developer account |
| Enterprise | In-house | People in your organization. Needs the Apple Developer Enterprise Program |

A build for App Store Connect or TestFlight can't be installed with a link.

## How to use AppBox

1. Drop the `.ipa` on the AppBox window, or click the window to choose the file.

    ![The AppBox window, with an area to drop an .ipa file](../Images/Readme/AB.webp){ width=1784 height=1088 loading=lazy }

2. Change what you need. All of this is optional:

    - **Email Address** and **Personal Message**: [email the link](../Features/email.md) to your testers.
    - **Keep the same link for this app**: use [one link for every version](../Features/keepsamelink.md).
    - **Other Settings…**: choose another folder in your Dropbox, for a [second link](../Features/keepsamelink.md#2-how-to-create-two-different-links-for-the-same-build-with-the-keep-same-link-option).

3. Click **Upload IPA**.
4. Copy the link and send it, or click **QR Code** and let your testers scan it.

    ![The message "Your link is ready", with the link and the buttons Copy, Open, QR Code and Show in Dashboard](../Images/Readme/ABShareURL.webp){ width=1784 height=1088 loading=lazy }

You find the link again in the [Dashboard](../Features/dashboard.md).

## Install on an iPhone or iPad

1. Open the link in **Safari**. Inside other apps, such as Slack or Gmail, the install button may do nothing.
2. Tap **Install Application** and confirm with **Install**.
3. The app appears on the Home Screen.

The first start may need one more step in **Settings**:

- Development and ad hoc builds need [Developer Mode](../FAQ/index.md#developer-mode), on iOS 16 and later.
- Enterprise builds need you to [trust the developer](../FAQ/index.md#untrusted-developer).

Something doesn't work? See [Problems with installing](../FAQ/index.md#problems-with-installing).
