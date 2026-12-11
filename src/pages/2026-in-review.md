---
layout: ../layouts/MarkdownLayout.astro
title: "2026 in Review: The path to WristTrack 2.0 | WristTrack"
description: "A look back at a massive year of updates for WristTrack"
pubDate: 2026-12-11
---
# The 2026 WristTrack Year in Review


If you had told me at the start of the year where WristTrack would end up by December, I’m not sure I would have believed you. Looking back through the changelog, 2026 ended up being the biggest year of development since I first launched the app _way back in 2022, as a hobby to keep me busy_(and this year it certainly did _kept me busy!)_

From a slow start 2026 built up WristTrack layer upon layer until the biggest fundamental change so far, ending with the release of **WristTrack 2.0** (actually, we're now at v2.1.1 and I have some more to come, possibly before the year is out...)

Here is a look back at the highlights of what shipped in 2026, a quick detour into T-shirts, and a few hints about where WristTrack is heading next.

---

## Setting the Foundations (v1.17 – v1.19)

I started the year slowly... perhaps _too slowly_... with a _massive refactor_, extracting every single line of text from the app and building it into a new translation friendly framework. This was no small task (seriously, it took me _months_), but I felt I owed it to the amazing community that have formed around WristTrack - after starting out to build an app just for *me*, I've ended up with something in use *worldwide*, so supporting users to enjoy it in their native language felt like the least I could do._(Side note: I'm always happy to add more - if you think a language is missing and you can help review the translation, let me know!)_

The first part of the year also saw some big shake ups to the UI of the app too - I had read more than one comment online that the old UI was 'basic' and gave away the apps 'hobby' roots... arguably it probably still does, but additions like adding edge to edge headers, making the navigation bar 'float' over the UI and completely re-working the list and grid watchbox views (and adding an image only view, as suggested by the community) all helped to add a bit more _refinement_ to the app.

I also totally replaced **Wrist Recap** - a feature I originally envisioned as an end of year summary - into a new Dashboard view, helping layout user data on a monthly, annual or 'whatever period you want' basis, giving fun insights into what's getting wrist time (with more to come...) - this now pops up every month for users helping to _bring the data to you._

## Deeper Data & Getting Ready for Launch (v1.20.0)

By autumn, I had a clear roadmap for the next major phase of WristTrack, which meant finally making some long-requested database additions in **v1.20.0**:

* **More specs:** I added tracking of **primary and secondary watch colours**, manual **watch values**, **Year of Manufacture** (with charts grouped by exact year or decade for the vintage collectors), and **Power Reserve** for Pro users.
* **Data Completeness view:** With so many fields available, it is easy to lose track of what you haven't filled in yet. The new Data Completeness screen in App Data shows exactly how many watches have each stat recorded and lets you drill down to plug the gaps (and v2.1 added an indication if charts are based on full or partial data!)
* **Server-driven banners:** After Apple’s iOS 27 release caused a temporary freeze on the Time Setting screen (prompting plenty of emails!), I added a lightweight, unobtrusive banner system so I can keep you updated directly in the app if an OS update (or my shoddy code...) ever breaks something while I'm working on a fix. So far I've held off using this too much, but nice to have the option to communicate information to all users if needed!

## Launching WristTrack 2.0 (and extending with 2.1)

In November, over four years after I cobbled together v1.0, **WristTrack 2.0** landed on both Google Play and the  App Store.

For years, WristTrack’s biggest strength - a fast, local-first NoSQL database that works completely offline - was also its biggest limitation when moving to a new phone or if you wanted to use multiple devices. With 2.0, that changed without sacrificing speed or privacy:

* **Optional Accounts & Cloud Sync:** Your phone remains the local-first source of truth and works completely offline, while optional cloud sync backs up your collection and keeps your devices in sync in near real-time. If you prefer keeping everything strictly on-device, you don't have to sign in at all, and if you do try it and change your mind, you can delete your cloud account and data at any time without sacrificing your local data.
* **Tablet & Foldable Support:** Now that your data can move between devices, I added official support for iPads, Android tablets, and foldables, improving further with v2.1 so that the layout makes proper use of the extra screen space.
* **Biometric App Lock:** Based on user requests, you can now lock your watch collection behind Face ID or fingerprint authentication in Privacy Settings - for something I hadn't considered before I was asked about it, I have to say I genuinely love this option!
* **Upgraded Pro Tools:** The GMT feature was completely overhauled to support multiple saved timezones and ISO location searches, and the Moonphase Calculator now displays the days since the last new moon and last full moon using the 29.5-day synodic month that mechanical watch movements actually use.

## The WristTrack Merch Store

Building and running an app comes with real ongoing costs, and I’ve always been adamant about keeping WristTrack free from predatory subscriptions or selling user data (WristTrack Pro is a one off payment, and I'll give you a nudge once a year to follow up, but WristTrack has _no recurring payments_ by default). Alongside the free, ad-supported version and the one-off **WristTrack Pro** upgrade, I decided to try something a bit different this year and launched the official merch store at **[merch.wristtrack.app](https://merch.wristtrack.app)**.

I'll be honest, I never expected this to earn much, but it does a couple of things:
* It lets me get my hands on branded gear easily... which let's be honest, as a creator is _cool_.
* It lets me offer you, the users, a way to support the app other than just donating in-app.

I focused on quality with the merch, selecting TeeMill as my supplier - they print on demand (so no need to bulk buy stock), they ship from the UK, EU or USA (covering most, but not all users with local-ish shipping... sorry AU folks!) and make great products - organic cotton T-shirts, hoodies, caps, mugs, water bottles, and notebooks.
I earn about as much from a T-Shirt as I do if you buy me a coffee, so it helps keep the lights on whilst hopefully also giving you more than _just the app_.

A massive **'thank you'** to everyone that has supported it so far!

---

## Wrist Rewind

Before looking to the future, I want to add a few notes on this year's **Wrist Rewind**.
As I write this, Wrist Rewind is sitting dormant on the phones of most users, just waiting for me to turn it on, and I'm excited (and a little nervous) to hear what everyone thinks!

I mentioned that I previously tried to build out Wrist Recap as a kind of 'Spotify Wrapped' for watches, but this year I've worked with the amazingly talented Daire at Edinburgh based [Feesh Animations](https://www.feeshon.com/) to build out a proper, (human) animated end of year summary for you all.

As with most of these "end of year" recaps, its going out before mid-December, but worry not, as WristTrack is a data focused app it calculates all of the outputs on the fly - you can load it up again on or after the 31st December and watch it again based on your whole year of data (if you tracked back from the 1st of January).

Heck, even if you don't use WristTrack, you can load in data from a spreadsheet or another app for free to give it a go - as long as you have at least 30 days of data, the app will generate a recap for you.

It's been a lot of fun putting this together, and great working with _another human_ to do it!

---

## Looking Ahead to 2027

With the local-first cloud sync foundation now in place in WristTrack 2.0, I finally have the runway and tech in place to build some of the bigger ideas I’ve been mulling over:

* **AI-Powered Search & Collection Insights:** Typing out every specification for a new watch can be a chore, so I’m exploring ways to use AI to help look up watch specs quickly, alongside smarter, periodic insights that help you spot patterns in your rotation that standard bar charts might miss. As always, these will be optional, transparent, and built around keeping your data under your control.
* **API Access for Your Own Agents:** A lot of WristTrack users are fellow data nerds who enjoy tinkering with their own workflows. I want to open up API access so that if you want to connect your collection data to your own scripts, dashboards, or personal AI agents, you’ll be able to bring your own tools and query your watch box directly - adding natural language support to a low-cost app isn't easy, but giving you the tools to do it yourself just might be!

---

Thank you to everyone who has used WristTrack this year - whether you’ve been logging wears since 2022, just downloaded 2.x, upgraded to Pro, grabbed a T-shirt, or sent over a bug report or feature idea. None of this happens without the watch community behind it.

Here’s to another year of tracking what’s on the wrist!

Love from Scotland,
Grant
