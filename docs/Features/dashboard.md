---
title: Dashboard
description: Find every build you uploaded with AppBox, copy its link, show its QR code or delete it.
---

# Dashboard

The Dashboard lists every build you uploaded from this Mac, with the app or the command-line tool. Open it with **File > Dashboard** (⌘D).

![The Dashboard, with a list of builds and the details of one of them](../Images/Readme/ABDashboard.webp){ width=2104 height=1488 loading=lazy }

A link icon marks builds that were uploaded with [Keep Same Link](keepsamelink.md).

| Action | What it does |
| --- | --- |
| **Open** | Opens the install page in your browser |
| **Copy Link** | Copies the install link |
| **QR Code** | Shows a code your testers can scan |
| **Provisioning** | Shows the provisioning profile and its devices |
| **Show in Finder** | Shows the IPA on your Mac, if it is still there |
| **Show in Dropbox** | Opens the folder of the build on the Dropbox website |
| **Delete Build** | See below |

## Delete a build { #delete-a-build }

**Delete Build** asks what to delete:

- **Delete only from Dashboard** removes the build from this list. Its link keeps working.
- **Delete from Dropbox and Dashboard** also takes it away from your testers. What it deletes in your Dropbox depends on the link:

| The build | What is deleted in your Dropbox |
| --- | --- |
| has a link of its own | The folder of this build. |
| shares its link with other builds | Nothing. The build disappears from the install page, but its files stay. To free the space, click **Show in Dropbox** first and delete the folder of the build there as well. |
| is the last one of a shared link | **The whole folder of the app.** This includes builds of the same app you uploaded without **Keep the same link**, and their links stop working too. |

!!! warning "With "Don't show previous versions", every build is the last one"

    If you [show only the latest version](keepsamelink.md#12-install-previous-versions), deleting the newest build deletes the whole folder of the app.

Somebody who has already installed the app keeps it.
