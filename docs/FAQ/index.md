---
title: Questions and Problems
description: Limits, how long links work, who can see a build, and what to do when an app doesn't install or open.
hide:
  - navigation
---

# Frequently Asked Questions (FAQ)

An app doesn't install or open? Go to [Problems with installing](#problems-with-installing).

## Links and limits

### Is there an installation limit? { #installation-limit }

Not from AppBox. Apple and Dropbox have limits, though:

- **Apple** lets you register 100 devices of each kind, such as iPhone or iPad, per membership year. This is for development and ad hoc builds.
- **Dropbox** limits how much people download through your links. On a free account that is 20 GB or 100,000 downloads a day, and on most paid accounts 1 TB. After that, Dropbox [pauses your links](https://help.dropbox.com/share/banned-links), usually for a day.

With a free account, your testers can install an app of 200 MB about 100 times a day.

### How long does a link work? { #how-long-does-a-link-work }

Until you delete the build. AppBox lets no link expire.

The build itself does expire: together with its provisioning profile, usually a year after the profile was made. From then on, the app can't be installed or opened. Upload a build with a new profile. With [Keep Same Link](../Features/keepsamelink.md), your testers can go on using their link.

### How large can an app be? { #maximum-upload-size }

As large as the free space in your Dropbox. AppBox [uploads large builds in parts](../Features/uploadchunksize.md) and has no limit of its own.

### How do I delete a build or switch off its link? { #delete-a-build }

Select the build in the [Dashboard](../Features/dashboard.md) of the Mac that uploaded it and click **Delete Build**. On a build server without the app, run `appboxcli delete`. If the link has several builds, it then offers the one before. It stops working when you delete the last one. Read first [what AppBox deletes](../Features/dashboard.md#delete-a-build) in that case.

Don't delete only the files in your Dropbox if several builds share a link: the install page would still list the build.

### Who can see my build? { #who-can-see-my-build }

Everyone who has the link. The build goes from your Mac to your own Dropbox, and from there to your testers.

AppBox's server never gets the build itself. To make the short link, it gets the name, version, build number and bundle identifier of the app, and the address of its details in your Dropbox. It also gets a short-lived access token for your Dropbox, to check that you are signed in, and doesn't store it. If you use email, Slack or Teams, it also gets the addresses and your message. See the [privacy policy](https://getappbox.com/privacy-policy/).

## Problems with installing

### Which builds can be installed? { #which-builds }

Development, ad hoc and in-house (enterprise) builds. A build signed for the App Store only installs from the App Store or TestFlight. See [Export an IPA](../GettingStarted/index.md#export-an-ipa).

### Nothing happens after tapping Install { #nothing-happens }

- Open the link in **Safari**. Inside other apps, and in other browsers, the button may do nothing.
- Look at the Home Screen. The app may already be on its way.
- Delete the version from the App Store first, if there is one on the device.

### "Its integrity could not be verified" { #integrity }

The build isn't signed for this device. Usually that means one of these:

- The device isn't registered, or was registered after the build was made.
- The provisioning profile has expired, or the certificate was revoked.
- The build was signed for the App Store.

**If somebody sent you the link:** you can't fix this on your device. Send its [ID (UDID)](#udid) to that person and ask for a new build. If the version at the top of the install page has an arrow, you can check first whether the build includes your device: tap it and open **Provisioned Devices**.

**If it is your app:** register the device in your [Apple Developer account](https://developer.apple.com/account/resources/devices/list), export the app again and upload the new build.

### "Unable to Install" or "Unable to Download App" { #unable-to-install }

iOS doesn't say why. Check these:

- the internet connection, and whether a VPN, firewall or content blocker is in the way
- the free space on the device
- the minimum iOS version and the supported devices (tap the version at the top of the install page)
- the points under ["Its integrity could not be verified"](#integrity)

### The app is installed but doesn't open { #developer-mode }

Development and ad hoc builds need **Developer Mode**, on iOS 16 and later:

1. Open **Settings > Privacy & Security > Developer Mode** and turn it on.
2. Tap **Restart**.
3. After the restart, unlock the device, tap **Enable** and enter the passcode.

If Developer Mode isn't in the list, connect the device to a Mac with Xcode once.

### "Untrusted Enterprise Developer" { #untrusted-developer }

In-house builds only open after you trust the developer:

1. Open **Settings > General > VPN & Device Management** and tap the name of the developer.
2. Tap **Trust**. On iOS 18 and later, also tap **Allow & Restart**.

The device needs an internet connection for this.

### The install page can't find the build { #build-not-found }

Either the build was deleted, or Dropbox has [paused the links](#installation-limit) of the developer's account. In the second case, they work again after a while.

### How do I find the ID (UDID) of my iPhone or iPad? { #udid }

Connect it to a Mac, select it in the Finder and click the line below its name until the UDID appears. A right-click copies it. On a Windows PC, the Apple Devices app shows it in the same way.

## About AppBox

### I got a link and have a question about the app { #question-about-an-app }

Please ask the person or company who sent you the link. AppBox only delivers apps: we don't make or sell them, and we don't know who sent you the link.

### Something is wrong with AppBox itself { #report-a-problem }

Look for it in our [issues on GitHub](https://github.com/getappbox/AppBox-iOSAppsWirelessInstallation/issues), or open a new one. Everybody can read issues, so leave out private links, webhook addresses and device IDs.
