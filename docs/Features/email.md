---
title: Email
description: Let AppBox email the install link to your testers as soon as a build is uploaded.
---

# Email the link

AppBox can send the install link to your testers when the upload is done. The email names the app, its version and its build number, and has a button that opens the install page.

## For one upload

After you choose the IPA, fill in:

- **Email Address**: up to 100 addresses, separated by commas.
- **Personal Message**: optional, for example what to test. It appears in the email under "Message from the developer".

![The AppBox window with the fields Email Address and Personal Message](../Images/Readme/ABIPA.webp){ width=1784 height=1088 loading=lazy }

## For every upload

Enter the addresses and the message in **Preferences > Email** and click **Save**. AppBox fills them in for each new upload. **Send Test Mail** sends a sample to all addresses in the field. To see it before your testers do, enter only your own.

![The Email page of AppBox Preferences, with recipients and a personal message](../Images/Readme/ABPref2.webp){ width=2076 height=1258 loading=lazy }

## Good to know

- All testers get the same email, so they see each other's addresses. If they shouldn't, send the link yourself.
- Addresses with a plus sign, such as `name+test@example.com`, aren't accepted.
- If an email can't be sent, the build is still uploaded and its link works.
- If an email doesn't arrive, look in the spam folder.

On the command line, use [`--emails`](../CommandLineInterface/index.md#-emails-email-list) and [`--message`](../CommandLineInterface/index.md#-message-message).
