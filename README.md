[![Sponsor on GitHub](https://img.shields.io/badge/Sponsor%20on%20GitHub-EA4AAA?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sponsors/vineetchoudhary)
[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://buymeacoffee.com/vineetchoudhary)
[![Build status](https://img.shields.io/github/actions/workflow/status/getappbox/AppBox-iOSAppsWirelessInstallation/xcodebuild.yml?branch=master&style=for-the-badge&logo=githubactions&logoColor=white&label=build)](https://github.com/getappbox/AppBox-iOSAppsWirelessInstallation/actions/workflows/xcodebuild.yml)
[![Downloads](https://img.shields.io/github/downloads/getappbox/AppBox-iOSAppsWirelessInstallation/total?style=for-the-badge&logo=github&logoColor=white&label=downloads)](https://getappbox.com/download)

# AppBox - iOS Apps Wireless Installation
AppBox is a tool for iOS developers to deploy Development, Ad-Hoc and In-house (Enterprise) applications directly to the devices from your Dropbox account.


# Features
- ✨ Unlimited app installations
- 📦 No upload app size limit
- 📅 No uploaded app expiration
- 🔗 Keep same installation link for the same app
- 🖇️ Install previous version with same installation link
- ✉️ Auto e-mail app distribution link
- 🔥 Auto restart upload after network change or failure
- 🎩 Easy setup assistant to get started in a few minutes
- 🔧 Slack and Microsoft Teams webhook integration
- 😘 Dashboard to manage uploaded apps
- 🚀 Fastlane support [read more](https://github.com/getappbox/fastlane-plugin-appbox)

# Installation

AppBox requires macOS 15 Sequoia or later.

### Using cURL
You can install AppBox via cURL by running following command in your terminal
```bash
curl -fsSL https://getappbox.com/install.sh | bash
```

### Using Homebrew
You can install AppBox via Homebrew by running following command in your terminal
```bash
brew install --cask appbox
```

Update it later with `brew upgrade --cask appbox`.

### Manual
If you face any issue using above command then you can manually install AppBox by downloading [AppBox.dmg](https://getappbox.com/download). Open the DMG and drag `AppBox.app` into your Applications folder.

Every release also attaches `AppBox.dmg` and `AppBox.app.zip` directly, along with `appboxcli.zip` for the standalone command-line tool, see [Releases](https://github.com/getappbox/AppBox-iOSAppsWirelessInstallation/releases/latest).


# How to use AppBox

| Step | Description |
| :--- | :--- |
| 1. | Link your Dropbox account with AppBox. |
| 2. | Select or drag the IPA file and click upload. |
| 3. | Send the link to your testers, clients, friends or even use it yourself. |
| 4. | Open the link in the browser on the device and click on install. |


# Current Version Screenshot

### Upload IPA
![](docs/Images/Readme/AB.webp)
![](docs/Images/Readme/ABIPAUpload.webp)

### Share URL
![](docs/Images/Readme/ABShareURL.webp)

### Dashboard
![](docs/Images/Readme/ABDashboard.webp)

### Preferences
![](docs/Images/Readme/ABPref1.webp)
![](docs/Images/Readme/ABPref2.webp)
![](docs/Images/Readme/ABPref3.webp)
![](docs/Images/Readme/ABPref4.webp)

### Installation and All Builds WebPage
<img src="docs/Images/Readme/ABWeb1.webp" width="300" alt="The install page on an iPhone"> <img src="docs/Images/Readme/ABWeb2.webp" width="300" alt="The list of earlier versions on an iPhone">


# Contributions
Any contribution is more than welcome! You can contribute through pull requests and [issues](https://github.com/vineetchoudhary/AppBox-iOSAppsWirelessInstallation/issues) on [GitHub](https://github.com/vineetchoudhary/AppBox-iOSAppsWirelessInstallation)


# Bugs
Please post any bugs to the [issue tracker](https://github.com/vineetchoudhary/AppBox-iOSAppsWirelessInstallation/issues) found on the project's GitHub page. Please include a description of what is not working right with your issue.


# Support
If AppBox has been useful to you, consider supporting its continued development.

<a href="https://github.com/sponsors/vineetchoudhary">
  <img src="https://img.shields.io/badge/Sponsor%20on%20GitHub-EA4AAA?style=for-the-badge&logo=github&logoColor=white" alt="Sponsor on GitHub" height="50">
</a>
&nbsp;
<a href="https://buymeacoffee.com/vineetchoudhary">
  <img src="https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black" alt="Buy Me a Coffee" height="50">
</a>

Thank you for supporting open source! 🙏


# License
[![](https://licensebuttons.net/l/by-nd/3.0/88x31.png)](https://creativecommons.org/licenses/by-nd/4.0/)

### You are free to:

* Share, copy and redistribute the material in any medium or format for any purpose, even commercially. The licensor cannot revoke these freedoms as long as you follow the license terms.


### Under the following terms:

* **Attribution** — You must give appropriate credit, provide a link to the license, and indicate if changes were made. You may do so in any reasonable manner, but not in any way that suggests the licensor endorses you or your use.
* **NoDerivatives** — If you remix, transform, or build upon the material, you may not distribute the modified material.
* **No additional restrictions** — You may not apply legal terms or technological measures that legally restrict others from doing anything the license permits.


### Notices:

- You do not have to comply with the license for elements of the material in the public domain or where your use is permitted by an applicable exception or limitation.
- No warranties are given. The license may not give you all of the permissions necessary for your intended use. For example, other rights such as publicity, privacy, or moral rights may limit how you use the material.

Thank you!
