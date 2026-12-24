---
title: More Details
description: Show the size, the minimum iOS version, the provisioning profile and the registered devices of a build on its install page.
---

# More Details { #view-application-details-on-the-appbox-installation-web-page }

**More Details** on the install page tells your testers what they are about to install:

- version, size and upload date
- minimum iOS version and supported devices
- build type and team
- when the provisioning profile was made and when it expires
- the registered devices of development and ad hoc builds

<div class="phones" markdown>
![The install page, with the row More Details outlined](../Images/ABWebMoreDetailsHome.webp){ width=780 height=1688 loading=lazy }
![The details of a build: size, minimum iOS version, devices and provisioning profile](../Images/ABWebMoreDetails.webp){ width=780 height=1688 loading=lazy }
</div>

Under **Provisioned Devices**, testers can enter the ID (UDID) of their device to see whether the build includes it. The list itself only shows the beginning and the end of each ID.

The details are on by default. To leave them out, turn off **Include more build details** in **Preferences > General** before you upload.

![AppBox Preferences, with an arrow to "Include more build details"](../Images/ABMoreDetails.webp){ width=2076 height=1258 loading=lazy }

On the command line, use `--moredetails` or `--no-moredetails`. See [Install Page Settings](../CommandLineInterface/index.md#install-page-settings).
