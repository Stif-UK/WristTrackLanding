---
layout: ../layouts/MarkdownLayout.astro
title: Privacy Policy
---

# WristTrack Privacy Policy

**Last Updated:** December 2026  
**Effective Version:** 2.2.0

WristTrack ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how information is collected, used, and protected when you use the WristTrack mobile application (the "Service").

---

### 1. Core Principle: Local-First, Optional Cloud Sync & Optional AI

We believe your watch collection data belongs to you. WristTrack is built around an **offline-first, local-storage architecture**:

* **Local-Only by Default:** You are not required to create an account or sign in to use WristTrack. If you choose not to log in, all collection details, wear logs, accuracy records, and watch photos remain **strictly stored locally on your device**. We do not have access to this data.
* **Optional Cloud Backup & Sync:** If you choose to enable cloud sync and sign in, your data will be securely backed up to our cloud infrastructure to allow restoration and synchronisation across your devices. **Enabling cloud sync is entirely optional.**
* **Optional AI Features:** WristTrack includes optional AI-powered features (**Wrist Reason Search** and **Wrist Reason Insights**). No data is ever sent to an AI model unless you actively trigger one of these features, and you can completely disable them individually at any time in **App Preferences → AI features**.

---

### 2. Information We Collect and Process

#### A. When Using Local Mode (Not Signed In)
* **Watch Data & Images:** Watch specifications, photos, wear logs, and accuracy calculations are stored locally on your device storage (via local databases and the device file system) and are never uploaded to our servers.
* **Anonymous Session for AI Features (Only If Used):** If you choose to use optional AI features or earn AI credits without creating an account, WristTrack creates an anonymous session identifier via Supabase Authentication solely to manage your AI Credit Wallet, enforce fair-use limits, and deliver AI responses. This does not require an email address and does not sync your watch collection.
* **Diagnostics & Analytics:** Standard app diagnostic and analytics data (e.g., crash logs, performance metrics) may be processed via third-party SDKs to help us identify and fix bugs (see Section 5).

#### B. When Cloud Backup & Sync Is Enabled (Signed In)
If you opt in to create an account and enable cloud backup:
* **Account Information:** An authentication identifier (such as your email address or third-party auth provider ID) used solely for authentication and securing access to your data.
* **Collection Data & Images:** Your watch catalogue entries, wear logs, timing logs, and uploaded watch photos are transmitted and stored securely in our cloud backend (powered by Supabase).
* **Data Security in Transit and at Rest:** All data and watch images synced to our backend are encrypted in transit (via HTTPS/TLS) and encrypted at rest.

#### C. When Using Optional AI Features ("Wrist Reason")
If you choose to use our AI-powered features, only the minimum data needed to fulfil your request is transmitted securely via our backend to our AI provider (**Google Gemini API**):
* **Wrist Reason Search (AI Watch Lookup):** Sends only the search details you enter (such as brand, model, reference/SKU, or optional notes) and/or the single watch photo you choose to attach. Attached photos are processed in memory solely to identify the watch and are **not** retained on our servers after the search completes. Non-personal, publicly available watch specifications returned by the lookup may be cached in our shared specification catalogue to speed up future searches.
* **Wrist Reason Insights (AI Wrist Recap):** Sends only aggregated wear statistics for the selected period (such as wear counts, brand/model/category shares, streaks, and rotation patterns) together with your app language. **We never send purchase prices, resale values, serial numbers, watch photos, or personal notes** to the AI model. Generated insight summaries are cached securely in Supabase against your account (or anonymous session) so you can revisit them without regenerating.
* **AI Credits, Rewarded Ads & Operational Logs:** To track your AI credit balance, verify rewarded-ad grants (via Google AdMob Server-Side Verification), check regional availability (using an approximate country code from network request headers), and enforce fair-use rate limits, we store your credit wallet balance, credit ledger entries, and minimal operational logs (such as timestamps, feature type, status codes, and token usage — never your watch photos or personal notes).

---

### 3. How We Use Your Data

We use the data we collect or store solely to provide and improve the Service:
1. **To Provide the Service:** Storing and restoring your collection, syncing your data across devices, and calculating user-specific wear and accuracy statistics.
2. **To Deliver Optional AI Features:** Identifying watches from your search input or selected photo, generating personalised wear-pattern summaries, managing your AI Credit Wallet, and enforcing regional availability and fair-use limits.
3. **Aggregated Community Insights:** We may analyse **anonymised, aggregated data** across users who have cloud sync enabled (for example, identifying the most popular case sizes, most logged watch brands, or most worn watches across the wider community). These insights are strictly aggregated and anonymised—they **cannot** be linked back to individual users or accounts.
4. **App Reliability:** Analysing crash reports and errors to resolve bugs and optimise performance.

---

### 4. No Sale of User Data

**We do not sell, rent, monetise, or trade your personal data, watch logs, or photos to third parties or data brokers.** Your data is used exclusively to deliver the functionality of WristTrack, the optional AI features you invoke, and the optional community insights described above. Data submitted to our AI provider is sent strictly to fulfil your on-demand request via our paid API integration, under which Google states that prompts and responses are not used to train Google's AI models.

---

### 5. Third-Party Service Providers

We use reputable third-party service providers to facilitate and deliver the app’s features. These providers process data only on our behalf and under strict confidentiality and security standards:

* **Supabase:** Cloud database, storage, and Edge Functions provider used for optional authentication (including anonymous sessions for AI credits), data synchronisation, image backups, AI credit wallets, and cached AI recap summaries. (View [Supabase Privacy Policy](https://supabase.com/privacy)).
* **Google Gemini API (Google LLC):** Used strictly on-demand when you trigger **Wrist Reason Search** or **Wrist Reason Insights** to identify watches or generate wear-pattern summaries. All requests are routed securely through our backend servers. (View [Google Gemini API Terms of Service](https://ai.google.dev/gemini-api/terms) and [Google Privacy Policy](https://policies.google.com/privacy)).
* **Google Play Services / Firebase (Crashlytics, Analytics & Remote Config):** Used to detect crashes, monitor app performance, manage feature configuration, and analyse generalised user flows to improve app stability. (View [Google Privacy Policy](https://policies.google.com/privacy)).
* **RevenueCat:** Used to manage in-app subscriptions and Pro features securely without accessing your payment credentials. (View [RevenueCat Privacy Policy](https://www.revenuecat.com/privacy/)).
* **Google AdMob (if applicable):** Used to serve ads and optional rewarded ads (verified via Server-Side Verification to award AI credits) in the free version of the app. (View [Google AdMob Policy](https://policies.google.com/technologies/ads)).

---

### 6. Data Retention and Deletion

* **Local Data:** You can delete your local data at any time by clearing the app’s data or uninstalling the app from your device.
* **Cloud Data & Account Deletion:** If you have enabled cloud sync, you have full control over your cloud data. You can request or perform account deletion directly within the app settings or by contacting us. Upon deletion, your account credentials, cloud-stored watch entries, uploaded images, cached AI recap summaries, and AI credit wallet data will be permanently purged from our active Supabase database and storage buckets.
* **AI Search Photos & Operational Logs:** Photos attached to **Wrist Reason Search** are processed in memory and are not stored by WristTrack after the request finishes. Minimal operational logs used for fair-use enforcement and abuse prevention are retained only for as long as necessary to maintain service integrity.

---

### 7. Children’s Privacy

Our Service is not directed to individuals under the age of 13 (or under 16 where required by local law). We do not knowingly collect personal data from children. If you become aware that a child has provided us with personal information, please contact us so we can take immediate steps to remove it.

---

### 8. Changes to This Privacy Policy

We may update this Privacy Policy from time to time as new features are added or regulations evolve. Any updates will be posted on this page with a revised "Last Updated" date. We encourage you to review this policy periodically.

---

### 9. Contact Us

If you have any questions, concerns, or requests regarding this Privacy Policy or your personal data, please contact us:

* **Email:** support@wristtrack.app
* **Website:** [https://www.wristtrack.app](https://www.wristtrack.app)
