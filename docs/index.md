---
description: AppBox turns an .ipa into an install link for your testers. Install it, share your first build, keep one link for every version and automate uploads.
hide:
  - navigation
---

# AppBox Docs

AppBox turns an `.ipa` into an install link. Drop a development, ad hoc or in-house (enterprise) build on the Mac app and send the link. Your testers install the app from Safari on their iPhone or iPad. The build itself is stored in your own Dropbox.

[Get started](GettingStarted/index.md){ .md-button .md-button--primary }
[Download for Mac](https://getappbox.com/download/){ .md-button }

## Guides

<div class="grid cards" markdown>

-   **[Getting Started](GettingStarted/index.md)**

    Install AppBox, link your Dropbox and share your first build.

-   **[Keep Same Link](Features/keepsamelink.md)**

    One link for every version of an app, with the earlier ones a tap away.

-   **[Email, Slack and Teams](Features/index.md#tell-your-testers)**

    Tell your testers about a new build as soon as it is uploaded.

-   **[Command line](CommandLineInterface/index.md)**

    Upload builds from a script or a build server with `appboxcli`.

-   **[Fastlane](Fastlane/index.md)**

    Add one action to the lane that already builds your app.

-   **[Questions and problems](FAQ/index.md)**

    Limits, how long links work, and what to do when an app doesn't install.

</div>

## Installation

AppBox needs macOS 15 Sequoia or later.
{ #2-using-homebrew }

```bash
brew install --cask appbox
```

You can also [download AppBox](https://getappbox.com/download/){ #3-manual-install } or use the [install script](GettingStarted/index.md#1-quick-install){ #1-using-curl }.

## How to use AppBox

1. Drop your `.ipa` on AppBox.
2. Click **Upload IPA**.
3. Send the link, or let your testers scan its QR code.

[Getting Started](GettingStarted/index.md) has all the steps, including which builds your testers can install.

## Why AppBox?

- **No install limit.** AppBox doesn't limit how many apps you share or how often they are installed. [Apple and Dropbox have limits](FAQ/index.md#installation-limit) you should know.
  { #1-unlimited-app-installations }
- **Large builds.** AppBox uploads them in parts and has no size limit of its own. The build only has to fit into your Dropbox.
  { #2-no-file-size-restrictions }
- **Links that keep working.** A link works until you delete the build or its provisioning profile expires.
  { #3-never-expire }
- **One link for every version.** With [Keep Same Link](Features/keepsamelink.md), all builds of an app share one link.
  { #4-persistent-installation-links }
- **Earlier versions.** Testers can go back to an older build from the same link.
  { #5-version-history-access }
- **Email.** AppBox can [send the link](Features/email.md) to your testers when the upload is done.
  { #6-email-distribution }
- **Uploads that recover.** If the connection drops, the app waits and goes on when you are back online.
  { #7-smart-upload-recovery }
- **Slack and Microsoft Teams.** AppBox can [post new builds](Features/webhooks.md) to your channel.
  { #8-team-chat-integration }
- **Dashboard.** [Every build you uploaded](Features/dashboard.md), with its link, its QR code and a way to delete it.
  { #9-centralized-dashboard }
- **Automation.** Upload with [fastlane](Fastlane/index.md) or from the [command line](CommandLineInterface/index.md).
  { #10-fastlane-integration }
