---
title: More Details
description: Show the size, the minimum iOS version, the provisioning profile and the registered devices of a build on its install page.
---

# More Details { #view-application-details-on-the-appbox-installation-web-page }

Your testers can see what they are about to install. They tap the version at the top of the install page, and **App Details** shows:

- bundle identifier, version, size and upload date
- minimum iOS version and supported devices
- build type and team
- when the provisioning profile was made and when it expires
- the registered devices of development and ad hoc builds

<div class="phones" markdown>
![The install page, with the version and the bundle identifier at the top outlined](../Images/ABWebMoreDetailsHome.webp){ width=780 height=1688 loading=lazy }
![The details of a build: bundle identifier, size, minimum iOS version, devices and provisioning profile](../Images/ABWebMoreDetails.webp){ width=780 height=1688 loading=lazy }
</div>

For an earlier build, they tap it in the list of previous versions and choose **More Details**.

Under **Provisioned Devices**, testers can enter the ID (UDID) of their device to see whether the build includes it. The list itself only shows the beginning and the end of each ID.

The details are on by default. To leave them out, turn off **Include more build details** in **Preferences > General** before you upload. The version then has no arrow, and tapping it does nothing.

![AppBox Preferences, with an arrow to "Include more build details"](../Images/ABMoreDetails.webp){ width=2076 height=1258 loading=lazy }

On the command line, use `--moredetails` or `--no-moredetails`. See [Install Page Settings](../CommandLineInterface/index.md#install-page-settings).
