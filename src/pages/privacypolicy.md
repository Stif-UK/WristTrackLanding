---
layout: ../layouts/MarkdownLayout.astro
title: Privacy Policy
---

# WristTrack Privacy Policy

**Last Updated:** December 2026  
**Effective Version:** 2.3.0

WristTrack ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how information is collected, used, and protected when you use the WristTrack mobile application, Public Data API, and external AI connector services (collectively, the "Service").

---

### 1. Core Principle: Local-First, Optional Cloud Sync, Optional AI & Optional API

We believe your watch collection data belongs to you. WristTrack is built around an **offline-first, local-storage architecture**:

* **Local-Only by Default:** You are not required to create an account or sign in to use WristTrack. If you choose not to log in, all collection details, wear logs, accuracy records, and watch photos remain **strictly stored locally on your device**. We do not have access to this data.
* **Optional Cloud Backup & Sync:** If you choose to enable cloud sync and sign in, your data will be securely backed up to our cloud infrastructure to allow restoration and synchronisation across your devices. **Enabling cloud sync is entirely optional.**
* **Optional AI Features:** WristTrack includes optional AI-powered features (**Wrist Reason Search**, **Wrist Reason Insights**, and **Wrist Reason Insults**). No data is ever sent to an AI model unless you actively trigger one of these features, and you can completely disable them—as well as the optional strong-language setting for Insults (where available)—individually at any time in **App Preferences → AI features**.
* **Optional Public Data API & External AI Connector (MCP):** Connecting your synced collection to external tools or AI assistants via our REST API or OAuth 2.1 MCP server is strictly opt-in, disabled until you create an API key or approve an OAuth connection, and revocable at any time.

---

### 2. Information We Collect and Process

#### A. When Using Local Mode (Not Signed In)
* **Watch Data & Images:** Watch specifications, photos, wear logs, and accuracy calculations are stored locally on your device storage (via local databases and the device file system) and are never uploaded to our servers.
* **Anonymous Session for AI Features (Only If Used):** If you choose to use WristTrack-managed AI features or earn AI credits without creating an account, WristTrack creates an anonymous session identifier via Supabase Authentication solely to manage your AI Credit Wallet, enforce fair-use limits, and deliver AI responses. This does not require an email address, does not sync your watch collection, and is not created when using **Bring Your Own Key (Beta)** mode.
* **Diagnostics & Analytics:** Standard app diagnostic and analytics data (e.g., crash logs, performance metrics, and non-sensitive feature usage events) may be processed via third-party SDKs to help us identify and fix bugs and understand which features are used (see Section 5).

#### B. When Cloud Backup & Sync Is Enabled (Signed In)
If you opt in to create an account and enable cloud backup:
* **Account Information:** An authentication identifier (such as your email address or third-party auth provider ID) used solely for authentication and securing access to your data.
* **Collection Data & Images:** Your watch catalogue entries, wear logs, timing logs, custom tags, and uploaded watch photos are transmitted and stored securely in our cloud backend (powered by Supabase).
* **Data Security in Transit and at Rest:** All data and watch images synced to our backend are encrypted in transit (via HTTPS/TLS) and encrypted at rest.

#### C. When Using Optional AI Features ("Wrist Reason")
If you choose to use our WristTrack-managed AI features, only the minimum data needed to fulfil your request is transmitted securely via our backend to our AI provider (**Google Gemini API**):
* **Wrist Reason Search (AI Watch Lookup):** Sends only the search details you enter (such as brand, model, reference/SKU, or optional notes) and/or the single watch photo you choose to attach. Attached photos are processed in memory solely to identify the watch and are **not** retained on our servers after the search completes. Non-personal, publicly available watch specifications returned by the lookup may be cached in our shared specification catalogue to speed up future searches.
* **Wrist Reason Insights & Wrist Reason Insults (AI Wrist Recap):** Both modes send the same aggregated wear statistics for the selected period (such as wear counts, brand/model/category/colour shares, streaks, and rotation patterns) together with your app language, selected tone (`insight` or `insult`), and—if explicitly enabled by you in a supported region—your strong-language preference. **We never send purchase prices, resale values, serial numbers, watch photos, or personal notes** to the AI model. Generated insight and roast summaries (along with their tone and language preference flags) are cached locally on your device and securely in Supabase against your account (or anonymous session) so you can revisit them without regenerating.
* **AI Credits, Rewarded Ads & Operational Logs:** To track your AI credit balance, verify rewarded-ad grants (via Google AdMob Server-Side Verification), check regional availability (using an approximate country code from network request headers and Firebase Remote Config), and enforce fair-use rate limits, we store your credit wallet balance, credit ledger entries, and minimal operational logs (such as timestamps, feature mode, status codes, and token usage — never your watch photos or personal notes).
* **Bring Your Own Key (BYOK — Beta, Optional):** If you opt in to use your own API key in **App Preferences → AI features → Bring Your Own Key**, your API key is stored **strictly on your device** using the operating system's encrypted key storage (iOS Keychain / Android encrypted storage) and is **never transmitted to, logged by, or synced with WristTrack's servers**. When BYOK is active, Wrist Reason requests are sent **directly from your device** over HTTPS to your chosen AI provider (**Google Gemini**, **OpenAI** or a custom OpenAI-compatible endpoint you configure, or **Anthropic Claude**) using only the same minimal search details/photo or aggregated wear statistics described above (never purchase prices, serial numbers, or personal notes). Generated BYOK recap summaries are stored locally on your device by default; if you are signed in to Cloud Sync, you may optionally enable **Sync BYOK recaps to cloud** (off by default) to back up those summaries to your Supabase account—your API key itself is never synced.

#### D. When Using the Public Data API & External AI Integrations (MCP / OAuth 2.1 — Optional)
If you choose to activate API & AI Access (requires Cloud Sync and a verified email address):
* **Scoped, Privacy-by-Default Data Access:** Sensitive fields—including purchase/sale prices and estimated values (`financials:read`), serial numbers (`serials:read`), personal notes (`notes:read`), and short-lived (1-hour) signed photo URLs (`photos:read`)—are **redacted by default** and are only returned if you explicitly enable those scopes when creating an API key or approving an OAuth 2.1 consent screen.
* **API Key Hashing & OAuth Session Metadata:** Personal API keys are stored solely as one-way cryptographic hashes (never in plaintext; only a short non-secret prefix is stored for identification). When you connect an AI assistant via OAuth 2.1, we store the client name, granted scopes, hashed access/refresh tokens, and last-used timestamp so you can review and revoke sessions in **Settings → API & AI Access**.
* **Operational API Telemetry & Alerts:** To enforce burst and daily rate limits, monitor abuse, display usage totals in the app, and send rate-limit or security alerts to your account email address, we store minimal API operational logs (timestamps, endpoint/tool names, HTTP status codes, key/client IDs, and daily request counts — never your API key secret or personal watch notes). Request logs are automatically pruned on a rolling schedule and deleted when you delete your account.
* **External Clients & AI Assistants:** When you authorise an external client or AI assistant (such as Anthropic Claude, OpenAI ChatGPT, Google Gemini, Power BI, Google Sheets, Grafana, or custom scripts), the scoped watch data you approve is transmitted to that client at your request and is then governed by that external provider's privacy policy.

---

### 3. How We Use Your Data

We use the data we collect or store solely to provide and improve the Service:
1. **To Provide the Service:** Storing and restoring your collection, syncing your data across devices, and calculating user-specific wear and accuracy statistics.
2. **To Deliver Optional AI Features:** Identifying watches from your search input or selected photo, generating personalised wear-pattern insights or satirical roast summaries when requested, managing your AI Credit Wallet, and enforcing regional availability, content preferences, and fair-use limits.
3. **To Deliver Optional Public API & MCP Integrations:** Authenticating your personal API keys and OAuth 2.1 sessions, enforcing your chosen privacy scopes and rate limits, showing usage statistics in the app, and sending transactional security or rate-limit notifications.
4. **Aggregated Community Insights:** We may analyse **anonymised, aggregated data** across users who have cloud sync enabled (for example, identifying the most popular case sizes, most logged watch brands, or most worn watches across the wider community). These insights are strictly aggregated and anonymised—they **cannot** be linked back to individual users or accounts.
5. **App Reliability & Feature Analytics:** Analysing crash reports, errors, and non-sensitive feature usage events to resolve bugs, optimise performance, and guide improvements.

---

### 4. No Sale of User Data

**We do not sell, rent, monetise, or trade your personal data, watch logs, or photos to third parties or data brokers.** Your data is used exclusively to deliver the functionality of WristTrack, the optional AI and API/MCP features you invoke, and the optional community insights described above. For WristTrack-managed AI requests, data is submitted strictly on-demand via our paid Google Gemini API integration, under which Google states that prompts and responses are not used to train Google's AI models. If you choose to use **Bring Your Own Key (Beta)** or authorise an external client/AI assistant via the **Public Data API** or **OAuth 2.1 (MCP)**, data received by that external provider is governed by your own account's terms, pricing, and privacy/data-retention policies with that provider.

---

### 5. Third-Party Service Providers

We use reputable third-party service providers to facilitate and deliver the app’s features. These providers process data only on our behalf and under strict confidentiality and security standards:

* **Supabase:** Cloud database, storage, and Edge Functions provider used for optional authentication (including anonymous sessions for AI credits), data synchronisation, image backups, AI credit wallets, cached AI recap insights and roasts, and Public Data API / OAuth 2.1 key metadata and usage logs. (View [Supabase Privacy Policy](https://supabase.com/privacy)).
* **Cloudflare:** Edge API gateway and burst rate-limiting proxy (`api.wristtrack.app` and `mcp.wristtrack.app`) used to securely route and protect optional Public Data API and MCP requests. (View [Cloudflare Privacy Policy](https://www.cloudflare.com/privacypolicy/)).
* **Resend:** Transactional email delivery provider used to send API rate-limit and security alert emails from `api@updates.wristtrack.app` to users who enable the optional Public Data API or MCP integration. (View [Resend Privacy Policy](https://resend.com/legal/privacy-policy)).
* **Google Gemini API (Google LLC):** Used strictly on-demand when you trigger WristTrack-managed **Wrist Reason Search**, **Wrist Reason Insights**, or **Wrist Reason Insults** to identify watches or generate wear-pattern summaries and roasts. All managed requests are routed securely through our backend servers. (View [Google Gemini API Terms of Service](https://ai.google.dev/gemini-api/terms) and [Google Privacy Policy](https://policies.google.com/privacy)).
* **User-Configured AI Providers & External Clients (Optional):** Only if you explicitly enter your own API key in BYOK mode or authorise an external AI assistant via OAuth 2.1 / API keys, data is sent to the provider you select—such as **Google Gemini** ([Privacy Policy](https://policies.google.com/privacy)), **OpenAI** ([Privacy Policy](https://openai.com/policies/privacy-policy/)), **Anthropic Claude** ([Privacy Policy](https://www.anthropic.com/legal/privacy)), or any custom endpoint/tool you configure—under your own agreement with that provider.
* **Google Play Services / Firebase (Crashlytics, Analytics & Remote Config):** Used to detect crashes, monitor app performance, manage feature and regional content configuration (such as regional availability of optional strong language in Wrist Reason Insults), and analyse generalised, non-sensitive feature usage events (never your watch collection details, notes, or photos). (View [Google Privacy Policy](https://policies.google.com/privacy)).
* **RevenueCat:** Used to manage one-off WristTrack Pro purchases and optional API & AI subscriptions and passes securely without accessing your payment credentials. (View [RevenueCat Privacy Policy](https://www.revenuecat.com/privacy/)).
* **Google AdMob (if applicable):** Used to serve ads and optional rewarded ads (verified via Server-Side Verification to award AI credits) in the free version of the app. (View [Google AdMob Policy](https://policies.google.com/technologies/ads)).

---

### 6. Data Retention and Deletion

* **Local Data & On-Device API Keys:** You can remove any saved BYOK API key at any time in **App Preferences → AI features → Bring Your Own Key**, and you can delete all local data at any time by clearing the app’s data or uninstalling the app from your device.
* **API Keys & OAuth Sessions:** You can revoke any personal API key or connected external AI (OAuth 2.1) session immediately at any time in **Settings → API & AI Access**.
* **Cloud Data & Account Deletion:** If you have enabled cloud sync, you have full control over your cloud data. You can request or perform account deletion directly within the app settings or by contacting us. Upon deletion, your account credentials, cloud-stored watch entries, uploaded images, cached AI recap insights and roasts (including any BYOK recaps you opted to sync), AI credit wallet data, API keys, OAuth tokens, and API usage logs will be permanently purged from our active Supabase database and storage buckets.
* **AI Search Photos & Operational Logs:** Photos attached to **Wrist Reason Search** are processed in memory and are not stored by WristTrack after the request finishes. Minimal operational logs used for fair-use enforcement, API rate limiting, and abuse prevention are automatically pruned on a rolling retention schedule and retained only for as long as necessary to maintain service integrity.

---

### 7. Children’s Privacy & Content Preferences

Our Service is not directed to individuals under the age of 13 (or under 16 where required by local law). We do not knowingly collect personal data from children. If you become aware that a child has provided us with personal information, please contact us so we can take immediate steps to remove it.

Where available in your region, the optional strong-language setting within **Wrist Reason Insults** is turned **off by default**, requires an explicit opt-in confirmation before first use, and is intended for mature audiences in accordance with the app's store age rating.

---

### 8. Changes to This Privacy Policy

We may update this Privacy Policy from time to time as new features are added or regulations evolve. Any updates will be posted on this page with a revised "Last Updated" date. We encourage you to review this policy periodically.

---

### 9. Contact Us

If you have any questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact us:

* **Email:** support@wristtrack.app
* **Website:** [https://www.wristtrack.app](https://www.wristtrack.app)
