---
title: Slack and Microsoft Teams
description: Post a message to a Slack or Microsoft Teams channel whenever AppBox has uploaded a build.
---

# Slack and Microsoft Teams

AppBox can post a message to a channel after every upload:

> MyApp 2.1 (42) is ready to test. Install - https://appbox.me/xxxxxxxx

For that, it needs the address of an incoming webhook of the channel.

## Slack

1. Open [your Slack apps](https://api.slack.com/apps), click **Create New App** and choose your workspace.
2. Open **Incoming Webhooks** and turn on **Activate Incoming Webhooks**.
3. Click **Add New Webhook to Workspace**, choose the channel and allow it.
4. Copy the address. It begins with `https://hooks.slack.com/services/`.

Slack describes this in [Sending messages using incoming webhooks](https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks).

## Microsoft Teams

1. In Teams, open the **Workflows** app and search for **webhook**.
2. Choose **Send webhook alerts to a channel**. The templates for "specific people" and "people in an org" ask for a sign-in, so AppBox can't use them.
3. Choose the team and the channel, and save.
4. Copy the address of the webhook.

Microsoft describes this in [Send messages in Teams using incoming webhooks](https://support.microsoft.com/en-us/office/create-incoming-webhooks-with-workflows-for-microsoft-teams-8ae491c7-0394-4861-ba59-055e33f75498).

!!! warning "Addresses from an Office 365 connector no longer work"

    Microsoft [switched the connectors off in May 2026](https://devblogs.microsoft.com/microsoft365dev/retirement-of-office-365-connectors-within-microsoft-teams/). Their addresses contain `webhook.office.com` or `outlook.office.com`. Make a new one with Workflows. The Teams field in AppBox 4.1 still shows an old address as its example.

## Add it to AppBox

1. Open **Preferences > 3rd Party** and paste the address.
2. Click **Test Slack** or **Test Teams** and look for the message in your channel.
3. Click **Save**.

![The 3rd Party page of AppBox Preferences, with fields for the Slack and Microsoft Teams webhooks](../Images/Readme/ABPref3.webp){ width=2076 height=1258 loading=lazy }

Treat the address like a password: everyone who has it can post to your channel. AppBox's server posts the message for you, so it gets the address with every upload.

On the command line, use [`--slackwebhook`](../CommandLineInterface/index.md#-slackwebhook-webhook-url) and [`--msteamswebhook`](../CommandLineInterface/index.md#-msteamswebhook-webhook-url).
