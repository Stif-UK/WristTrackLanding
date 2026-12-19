---
layout: ../layouts/MarkdownLayout.astro
title: Bring Your Own Key (BYOK) Setup Guide
---

# Bring Your Own Key (BYOK) Setup Guide

**Last Updated:** December 2026  
**Status:** Beta

> **Note:** The provider steps, URLs, free tiers, and model names in this guide are accurate as of **December 2026**, but third-party AI providers frequently update their dashboards, pricing, and available models. Always check your chosen provider's official documentation if a screen or option looks different.

WristTrack's **Bring Your Own Key (BYOK)** option lets you power **Wrist Reason** (**Search**, **Insights**, and **Insults**) directly with your own **Google Gemini**, **OpenAI** (or OpenAI-compatible endpoint), or **Anthropic Claude** API key—bypassing WristTrack's AI Credit Wallet and rewarded ads.

Your API key is stored **strictly on your device** in encrypted storage (iOS Keychain / Android encrypted storage) and is never sent to or synced with WristTrack's servers.

---

## Step 1: Create an API Key With Your Chosen Provider

You only need **one** provider below. If you're new to API keys, **Google Gemini** is usually the quickest place to start.

### Option A: Google Gemini (Google AI Studio)
1. Visit [Google AI Studio API Keys](https://aistudio.google.com/apikey) and sign in with your Google account.
2. Click **Create API key** (if prompted, create or select a Google Cloud project).
3. Copy the generated key (it typically starts with `AIza...`).
4. **Pricing & privacy note:** Google AI Studio often offers a free tier on selected Gemini models, though rate limits apply and Google's free-tier data terms may differ from its paid API tier (paid tier prompts are not used for model training). Review Google's current terms and set up billing only if you want paid-tier limits/terms.

### Option B: OpenAI (or an OpenAI-Compatible Provider like OpenRouter)
1. Visit [OpenAI API Keys](https://platform.openai.com/api-keys) and sign in to your OpenAI Platform account *(note: ChatGPT Plus/Pro consumer subscriptions are billed separately from OpenAI API usage)*.
2. Add a small prepaid credit balance under **Settings → Billing** and consider setting a **monthly usage limit** (e.g., \$5) so you never get an unexpected bill.
3. Click **Create new secret key**, give it a label (such as `WristTrack`), and copy the key (it typically starts with `sk-...`).
4. **Using OpenRouter or another OpenAI-compatible provider?** Create your API key in that provider's dashboard and make a note of their OpenAI-compatible base URL (for example, `https://openrouter.ai/api/v1`) and exact model ID.

### Option C: Anthropic Claude
1. Visit [Anthropic Console API Keys](https://console.anthropic.com/settings/keys) and sign in *(note: Claude.ai consumer subscriptions are separate from Anthropic Console API billing)*.
2. Add a small prepaid API credit balance under **Billing** and optionally configure a monthly spend limit.
3. Click **Create Key**, label it `WristTrack`, and copy the key (it typically starts with `sk-ant-...`).

---

## Step 2: Connect Your Key in WristTrack

1. Open WristTrack and go to **Settings → App Preferences → AI features → Bring Your Own Key**.
2. Under **AI Provider**, select **Google Gemini**, **OpenAI**, or **Anthropic Claude**.
3. Under **API Key**, paste your key into the field and tap **Save Key**.
   * You can also tap the **Get a [Provider] key** link directly on this screen if you need to open the provider's key page from your phone.
4. Under **Model**, choose one of the built-in preset models, or pick **Custom model ID...** to enter any model ID supported by your provider.
   * *Tip:* If you plan to use photo-based **Wrist Reason Search**, make sure the model you select supports **vision / image input**.
5. *(OpenAI-compatible providers only)* Under **Custom Base URL (Optional)**, leave the field blank for official OpenAI, or paste your provider's base URL (e.g., `https://openrouter.ai/api/v1`).
6. Tap **Test Connection**.
   * WristTrack will send a tiny test request directly from your device to your chosen provider. You should see a green confirmation banner: **Connected to [Provider] ([Model])!**
7. Switch **Use my own API key** to **ON**.
8. *(Optional)* If you are signed in to Cloud Sync and want AI Recap summaries generated with your own key backed up across your devices, toggle **Sync BYOK recaps to cloud** to **ON** (off by default). Your API key itself is never synced—you'll need to enter it on each device where you want BYOK active.

Once enabled, the sidebar drawer will show a reminder that your own API key is active instead of the AI Credit Wallet.

---

## Step 3: Good Security & Cost Habits

* **Set a spend cap:** Set a modest monthly budget or hard limit in your provider's billing dashboard. Typical WristTrack requests (watch lookups and monthly recaps) are tiny and usually cost fractions of a cent per call, but a cap protects you if a key is ever misused.
* **Treat your key like a password:** Don't screenshot or share it. If you think a key was exposed, revoke it immediately in your provider's dashboard and generate a new one.
* **Easy to undo:** You can turn off **Use my own API key** or tap **Remove Key** at any time in WristTrack to delete the key from your device and switch back to built-in Wrist Reason (or turn AI off entirely).

---

## Troubleshooting Common Errors

* **Invalid API key / 401 Unauthorized:** Double-check for accidental spaces at the start or end when pasting, confirm you selected the matching **AI Provider**, and verify the key hasn't been revoked in your provider's console.
* **Quota exceeded / 429 Too Many Requests:** Either you've hit your provider's free-tier rate limit (wait a minute and retry) or your API account has no remaining billing credit. Remember that consumer chat plans (ChatGPT Plus, Claude Pro, Gemini Advanced) do **not** include API credits.
* **Model not found / 404:** Providers retire older model IDs and roll out new ones regularly. Switch to another preset or select **Custom model ID...** and paste a currently active model ID from your provider's documentation.
* **Photo search fails on a custom model:** Confirm your selected custom model supports image/vision inputs, or switch to a multimodal model.
* **Still stuck?** Tap **Report an AI issue** at the top of the **Bring Your Own Key** screen in WristTrack to email me directly with your provider and model details.

---

[← Back to FAQs](file:///faqs)
