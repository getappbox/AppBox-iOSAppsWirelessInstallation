---
title: Download the IPA
description: Add a button to the install page that downloads the .ipa file itself.
---

# Download the IPA { #download-ipa-file-from-appbox-installation-webpage }

Your testers don't need the `.ipa` file to install the app. If somebody does need it, for example to install it with a cable or to upload it to a device lab, add a download button to the install page.

Turn on **Include a download-IPA link** in **Preferences > General** before you upload. It is off by default and only changes builds you upload afterwards.

![AppBox Preferences, with an arrow to "Include a download-IPA link"](../Images/ABDownloadIPA.webp){ width=2076 height=1258 loading=lazy }

The install page then shows **Download IPA File**:

<div class="phones" markdown>
![The install page, with the row Download IPA File outlined](../Images/ABWebDownloadIPA.webp){ width=780 height=1688 loading=lazy }
</div>

!!! note "Leaving the button out doesn't protect the file"

    An iPhone downloads the same file to install the app. Send the link only to people who may have the build.

On the command line, use `--ipalink` or `--no-ipalink`. See [Install Page Settings](../CommandLineInterface/index.md#install-page-settings).
