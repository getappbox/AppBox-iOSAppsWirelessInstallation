---
title: Keep Same Link
description: Use one install link for every version of an app, let testers go back to earlier builds, or show them only the latest one.
---

# Keep Same Link

Turn on **Keep the same link for this app** before you upload. All builds you upload this way share one link.

The first of them gets a new link, also if you uploaded the app before. Send it to your testers once. From then on, they find every new build there.

![The AppBox window with "Keep the same link for this app" turned on](../Images/ABKeepSameLink.webp){ width=1784 height=1088 loading=lazy }

## What your testers see { #1-what-is-keep-same-link }

As soon as a link has more than one build, the install page offers both the latest and the earlier ones.

<div class="phones" markdown>
![The install page with the buttons Install Latest Version and Install Previous Version(s)](../Images/ABWebInstallPreviousHome.webp){ width=780 height=1688 loading=lazy }
![The list of earlier versions, each with its date, time and size](../Images/ABWebInstallPrevious.webp){ width=780 height=1688 loading=lazy }
</div>

**Install Latest Version** always installs the newest build.
{ #11-install-latest-version }

**Install Previous Version(s)** lists all builds with their date and time. Tap one and choose **Install**.

## Show only the latest version { #12-install-previous-versions }

<span id="3-how-to-maintain-the-same-link-while-hiding-previous-versions-on-the-installation-page"></span><span id="3-how-to-keep-the-same-link-but-also-hide-the-previous-version-from-the-installation-page"></span>Turn on **Don't show previous versions on the install page** in **Preferences > General**, and then upload.

![AppBox Preferences, with an arrow to "Don't show previous versions on the install page"](../Images/ABDontShowOldBuild.webp){ width=2076 height=1258 loading=lazy }

!!! warning "This can't be undone for builds you already uploaded"

    The upload starts a new list with only that build. Earlier builds disappear from the install page for good, even if you turn the option off later. Their files stay in your Dropbox until you [delete them there](dashboard.md#delete-a-build).

    The option applies to every app you upload while it is on, and to the command-line tool on the same Mac.

## Use two links for the same app { #2-how-to-create-two-different-links-for-the-same-build-with-the-keep-same-link-option }

The link belongs to the folder in your Dropbox, and that folder is named after the bundle identifier of the app. To get a second link, for example for a beta and a release, use another folder:

1. Turn on **Keep the same link for this app**.
2. Click **Other Settings…** and enter a **Custom Dropbox folder name**.
3. Click **Save**, and then **Upload IPA**.

![The Other Settings window, with a field for the custom Dropbox folder name](../Images/ABChangeFolder.webp){ width=1784 height=1088 loading=lazy }

Every build you upload to that folder uses the second link.

## AppBox remembers your choice { #4-appbox-remembers-the-setting-for-each-app }

When you choose an IPA, AppBox looks at your latest upload of the same app. If it kept its link, AppBox turns the option on again and fills in the same folder, which you see below the option. You can change both before you upload.

If you turn the option off, the build goes into the folder of the bundle identifier and gets a link of its own.

The command-line tool doesn't remember anything: pass `--keepsamelink`, and `--dbfolder` for a custom folder, on every run. See [Command Line Interface](../CommandLineInterface/index.md#-keepsamelink).
