---
title: Fastlane Integration
description: Upload a build with AppBox from your fastlane lane and get the install link back.
hide:
  - navigation
---

# Fastlane Integration

The [AppBox plugin](https://github.com/getappbox/fastlane-plugin-appbox) uploads the build of your lane and gives you its install link.

## Set it up

1. [Install AppBox](../GettingStarted/index.md#installation) on the Mac that runs fastlane, open it and link your Dropbox.
2. Install the [command-line tool](../CommandLineInterface/index.md#installation), which the plugin uses: in AppBox, open **Preferences > General** and click **Install**.

    On a build server you don't need the app: [install only the tool](../CommandLineInterface/index.md#on-a-build-server), run `appboxcli login` and go on with step 3.
3. Add the plugin to your project:

    ```bash
    fastlane add_plugin appbox
    ```

4. Call `appbox` after your build:

    ```ruby
    lane :beta do
      gym(export_method: "ad-hoc")
      appbox(
        emails: "tester@example.com,another@example.com",
        message: "Please test the new checkout.",
        keep_same_link: true
      )
      puts lane_context[SharedValues::APPBOX_SHARE_URL]
    end
    ```

## Good to know

- `appbox` takes the IPA that `gym` (`build_app`) has just made.
- Afterwards the lane knows `APPBOX_SHARE_URL`, `APPBOX_IPA_URL` and `APPBOX_MANIFEST_URL`.
- With `keep_same_link: true`, every build uses the [same link](../Features/keepsamelink.md). Set it on every run.
- If only the email fails, the build is still live and the lane goes on.
- The plugin writes its parameters to the log, also the email and webhook addresses. Keep the log private.

The [plugin's guide](https://github.com/getappbox/fastlane-plugin-appbox#readme) lists all parameters, such as those for Slack, Microsoft Teams and the Dropbox folder.
