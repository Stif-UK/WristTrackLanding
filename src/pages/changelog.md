---
layout: ../layouts/MarkdownLayout.astro
title: What's New
---

# Change log
Here you can view a change log and version history for **WristTrack** - I try to keep this updated whenever I release a new version, with a little commentary around the changes made and their inspiration. You can always find the latest summarised release notes within the app in the 'About App' section, found within the main sidebar.

Got some suggestions for features, bug fixes or improvements you’d like to see in a future update? Please feel free to mention in an app review via Apple or Google, [drop me an email](mailto:feedback@wristtrack.app) or message me on [Instagram](https://www.instagram.com/wristtrack.app/)!

<br>

### `Latest`
# **Version 2.3.0**
This release will likely land very early in 2027, so I'll start with a quick **Happy New Year** to you all!

This release includes two real headline features, although one will be disabled until I've had time to test it _in the wild_ (it's a biggie, and it'll warrant it's own post...), so let me start by writing about the _other_ main feature - **Tagging**.

This has been floating around my backlog and notebooks for _years_ at this point - it's a feature I first thought about adding way back in year one I'm sure, but I've gone back and forth on the details of the implementation. The concept is simple, you can now add tags to your watches - there are a selection of 18 pre-defined ones _(from memory, it might be 19...)_ or you can add your own. You can then use these tags to filter your collection - the watchbox, gallery and charts are all filterable using them (either via an AND filter, OR filter or a NOT filter if you want to exclude watches from the view!)
For example, if you have some watches you've decided to sell you can tag the 'For Sale' - you could then use this filter to filter the gallery and share images of all of your for sale watches, or filter the watchbox on 'NOT For Sale' and then not see them when picking your watch for the day.
It's a super simple little change, but an incredibly useful one - I'm really looking forward to hearing how people make use of it! (**Note:** Tags is a Pro only feature - it felt like it lands in the 'power user' camp to me, but let me know if you disagree!)

Speaking of sharing your filtered gallery... I had a lot of fun putting together the Wrist Recap share cards in the last release, so I've extended the functionality to two additional places - firstly the gallery, you can now filter the gallery using the tags, and then generate a share card showing off some of your watch images (you can also now switch the gallery between only showing the primary image per watch, or showing all watch images).
Secondly, I've added share cards to the individual watch view - this one is a share card on steroids! When I was building this out I was thinking of different scenarios where you might want to share a watch (it's birthday, a tracking milestone, because you're selling it, because you just sold it etc), so I didn't want to make a one size fits all solution - instead I've built a little space-based system - you can choose between showing any combination of the watch images and it'll re-format, and then you can add multiple 'sections' with various stats - wear count, time owned, latest accuracy measurement - even custom text. Like the other share cards you can also switch between a light or dark theme, and set a custom background, meaning no two share cards need to be the same! Really looking forward to hearing your feedback on this one!

Finally, I've made some requested improvements to the Time Setting page - for Pro users they now have the choice of seeing the moonphase or GMT tags as the primary view (on phones, on tablet these already show side by side). For everyone else, you can now choose between the original digital time display, or a new analogue display (with some fun little Easter eggs on the dial... I couldn't help myself!)

Oh, one last thing - I have _finally_ re-designed the stats landing page. I know not everyone loved the big blue buttons (although to be honest, I was quite attached to them!), so I've replaced them with some more styled buttons, which also show some quick summary data before you click into them - again, would love to hear feedback on this change!

As always thanks for supporting WristTrack!



#### What's New
 - [Pro] Watch Tagging & Filtering - add tags to any watch, from a selection of pre-defined ones, or create your own, then use these to filter the watchbox, gallery or charts.
 - New Share Cards for individual watches or the gallery - customise these and then use them to share your collection.
 - New analogue clock face option in time settings



#### Improvements
 - New UI for the Stats landing tab, with some live summary stats shown before clicking into the details
 - [Pro] Select whether the Moon phase calculator or tracked GMT timezones are the primary view in time settings
 - Brands owned chart added to collection charts (where any one brand has more than one watch)
 - Rose Gold added to case materials
 - Toggle in gallery view to show only the primary image for each watch, or all saved Images
 - System added to help users self-diagnose and remediate cloud sync errors

#### Bug fixes
 - Fixed some hidden 'crashes' identified via crash Logs
 - Fixed an issue where when adding an avatar it didn't show immediately



### `Previous versions`

 - [v2.2.2](#version-222)
 - [v2.1.0](#version-210)
 - [v2.0](#version-200)
 - [v1.20.0](#version-1200)
 - [v1.19.7](#version-1197)
 - [v1.19.5](#version-1195)
 - [v1.18.2](#version-1182)
 - [v1.17.1](#version-1171)
 - [v1.16.1](#version-1161)
 - [v1.15.1](#version-1151)
 - [v1.14.0](#version-1140)
 - [v1.13.0](#version-1130)
 - [v1.12.1](#version-1121)
 - [v1.11.0](#version-1110)
 - [v1.10.0](#version-1100)
 - [v1.9.1](#version-191)
 - [v1.9.0](#version-190)
 - [v1.8.0](#version-180)
 - [v1.7.1](#version-171)
 - [v1.6.4](#version-164)
 - [v1.6.1](#version-161)
 - [v1.5.1](#version-151)
 - [v1.4.1](#version-141)
 - [v1.3](#version-13)
 - [v1.2](#version-12)
 - [v1.1](#version-11)
 - [v1.0](#version-10)

 <br>

 # **Version 2.2.2**
 I'm now launching an update that been in the works for quite some time - v2.2.0 sees **WristTrack** jumping onto the _AI Bandwagon_ with the introduction of **Wrist Reason _Intelligence_**, a suite of tools aimed at improving the user experience.

 The first tool is something I've wanted to include for a long time - the ability to search for watch details to have them automatically populate when adding a new watch. You can either search by watch details (Make, model, serial number/SKU or free text notes) or by watch image... or a combination of each, and the AI response will return what it believes the watch is.

 Now, I've seen other apps integrating image based watch search, usually confidently declaring that you can add a watch with just an image... and honestly, I've often been disappointed with the results. AI is good at identifying common, big brand watches, but isn't always great at identifying different variants of the same model (e.g. watches that have minor changes year on year, or that are available in different sizes - how do you know if a watch is 38mm or 40mm from an image if everyone has differently sized wrists?)
 I'm not going to claim my system is any better, however by allowing you to add _both_ an image, and additional context (e.g. snap a pic and add a quick description, e.g. "39mm Highlander") can _massively_ improve the accuracy of the results - always check the details returned though!

 The second set of AI tools... _is a secret_, but I'll update this note when I turn it on in in the new year!

 ---
 **Update:** As I draft the v2.3 notes I wanted to quickly update this post, as I'll be turning on **Wrist Reason: _Insights_** in the next couple of days. There are actually two parts to this part of **Wrist Reason** - _Insights_ and _Insults_, and I think they're some of the most fun features I've ever added!

 These form a part of **Wrist Recap** - when you view your monthly or annual dashboard you now have the option to generate an Insight (or optional Insult...) - the app sends a summary of your monthly data to the AI model, and it generates a quick summary of the month (or year)... or if you're feeling extra fun, toggle it to _'Insults'_ to get a fun roast instead (this should always be fun and never truly insulting - as always, [drop me an email](mailto:feedback@wristtrack.app) if you have any concerns).

 Being Scottish I've also enabled an optional 'swearing' toggle for _Insults_ - off by default, but if you're not averse to strong language you can turn it on the first time you run things (or at anytime in settings) for a roast with stronger language involved...

 If you generate a share card of your Recap you can also choose to share a summary of the insights/roast instead of the summarised charts.

 As with all AI based features, they can be turned off fully in settings, and are not available in all regions due to regional restrictions. As with Search this is free to Pro users, or available via the AI Credit wallet for free users (I've said it before, but I wish I didn't have to gate this behind bigger ads, but the bills to add AI tools into the app are _pretty huge!_)

 I hope you all find this as much fun as I do!

 Now back to the original release notes...

---
 Whilst talking about AI I feel I should also mention costs, as AI doesn't come for free unfortunately - but I have made sure to make it available to all users in as fair a manner as possible.
 All WristTrack Pro users get access to the AI tools completely free, without being tied into a subscription _(I would really appreciate if you'd consider making a follow up donation every year to keep the app going if you can though!)_, whilst free users will now have a new 'AI Credits Wallet' available to fund the use of AI tools (which syncs to your cloud account and between devices if you use a phone and tablet to access _WristTrack_).
 Free users will be able to earn credits by watching rewarded ads, saving up to 10 credits, and then use them to trigger the AI tools - I honestly wish I didn't have to do this, but it's the only way to make the financials work (and depending on your region and the ads you'll see, in some cases I'm potentially barely breaking even...)

 You know how important fairness and an unobtrusive ad experience is to me though, so if you don't want to use AI credits (or if you're a Pro user and just want to use a more powerful AI model...) then I have also implemented a _BYOK (Bring your own Key)_ system - sign up for your own AI API account with Google, Anthropic or OpenAI and then connect that up to WristTrack to totally bypass _my AI system_ and have the app speak directly to your own choice of model (be aware, you'll then be responsible for your own billing with the AI model providers - see the FAQ section for more info).

 **What if I hate AI?** I can hear some of you say (and I think that's a very valid question!) - if you don't want the AI tools to show _at all_ in the app, then you can check out the new section in _Settings > App Preferences > AI Features_ and just turn it all off.

 Of course I didn't stop there!

 This update also brings a new onboarding experience - brand new users now see a new onboarding flow when they first open the app, starting with a page letting them pick the language they wanting the app to use, giving updates on some of the key features (such as a summary of AI features and details of cloud sync) and ending with the ability to set their preferred currency and some other optional options.

 I've also added new **Share Cards** to Wrist Recap - when you check your monthly or annual stats you'll now see a small 'share' button - pressing this opens a new screen letting you generate and customise a share card, eitehr in small portrait size (great of instagram posts) or a larger 'story' size (great for instagram stories).

 The card shows your top three watches, some highlights of the period (total wear count, number of watches worn, % of wrist time the top watch got and the longest wear streak in the period) along with a little bar chart with the top 3 or 6 watches (depending on size selected)... you can even add a custom image as a background, and switch between a light and dark theme, so everyones cards can look different!
 It felt like I spent ages getting the layout right, so I'd love to hear your thoughts on this, and can't wait to see the cards popping up on the social networks soon!

 Finally, I made some amendments to the calendar screen... I've tried a few different options to make the view work better on various screen sizes in recent releases, but they've led to as many issues as they solved, so I've done a little refactoring:
 * The screen now has three distinct tabs (removing the weird button to switch to the warranty/servicing schedule).
 * The calendars add/remove wear buttons now sit side by side, rather than vertically split.
 * The warranty/servicing list view has been replaced with a timeline view, showing all tracked past and future dates.
 * I added a new 'image scrubber' page, that lets you slide a slider back to show an image of the watch worn on any previous date.

 So that's version 2.2.0 _in a fairly big nutshell_ - if you've read this far, thanks for giving up your time! As always I'd love to hear your thoughts on the latest updates!


 #### What's New
  - Wrist Reason _Search_
  - Wrist Reason _[redacted]_ - Check back in January when other tools come online!
  - New share cards for Wrist Recap - Quickly share your monthly stats to your favourite social platform
  - Added a new scrubbable timeline view to the Calendar section - swipe through your year to see what you wore on any day.
  - New and improved user onboarding journey - get a better intro to the app and pick key settings like language and currency during onboarding.



 #### Improvements
  - Amended the layout of the calendar page, and split out a new timeline view and servicing/warranty timeline page

 #### Bug fixes
  - Fixed some hidden 'crashes' identified via crash Logs
  - Fixed an issue where when adding an avatar it didn't show immediately

  <br>

 # **Version 2.1.0**
 Hot on the heels of the v2.0 update comes v2.1, which this time _is more evolution than revolution!_

 The sync in v2.0 works well (better than I had hoped!), but I identified some efficiencies to make it faster (and we all like speed, right!) as well as more fault tolerant.

 I also spent a bit more time working on WristTrack's large screen support - being able to run it on a tablet is great,but my initial build pretty much just scaled things to the bigger screens and added more columns in the watch grids... I felt I could make better use of the extra space available, so I've made a series of improvements:
  * Pages showing multiple charts (e.g Collections Stats and Wrist Recap) now switch to a column layout on a larger screen, showing charts side by side.
  * For Pro users, the Time Setting page shows the Moon phase and GMT systems side by side if space allows (and as an added little bonus, on a bigger screen there's a realistic Earth image above the GMT section, to mirror the realistic moon of the moon phase section!)
  * Navigation bars are shorter and move to the side, rather than being stretched across the whole screen (the behaviour and side can also be adjusted in Settings > App Preferences if you prefer a left, right or centered option)
  * The iPhone Duo, when closed, has a _kinda weird_ screen shape, so to maximise usability when closed the navigation bar shifts vertically to the wide 'notification' column on the right, instead of sitting at the bottom of the screen.

  The combination of these changes hopefully makes the big-screen experience even better (I've loved using the app on my MacBook Pro, running the iPad version available via the Mac App Store!)

  Of course I didn't stop there though...

  Charts in Collection view and Wrist Recap that are based on partial data (e.g. Watch Category, where not all watches have the info populated) now let you know this and give you a shortcut to the data completeness view.

  I've added a sync status page in the sidebar > app data, that lets you see the current sync status with more detail than the small on-screen icon (as well as providing a legend of all available statuses).

  I also built a fully functioning data import functionality (I actually started this _months ago_ and then shelved it as felt a bit stuck and needed to get a patch out...) - this feature is long overdue, and allows you to input data from a spreadsheet or from another app easily - I even pre-generated an AI prompt that you can copy and paste along with your spreadsheet to help get it into a format that WristTrack can ingest!

  There are a few other bug fixes and improvements, but that feels like _the big stuff_ this time.
  As always I hope you're enjoying the app, feel free to drop me a message or mail if you have any thoughts or suggestions you'd like to share!


 #### What's New
  - Faster, more robust synchronise
  - Improved screen layouts on tablets & foldables
  - New chart types available for all Charts
  - Charts based on partial data (e.g. fields not fully populated in the collection) now highlight This
  - Data import via CSV added


 #### Improvements
  - Watchbox header now hides on scroll, giving more screen space for your Collection
  - [Pro] GMT records can be re-ordered
  - Sync status page added, showing all possible status icons

 #### Bug fixes
  - Colour charts now resize gracefully based on the number of data points _(I know I said this was in v2.0, but looks like I missed the commit!)_
  - Back gesture navigation works again on the Watch page when on iOS
  - Fixed an issue that prevented dates and watches being selected on the Calendar view

<br>

 # **Version 2.0.0**
 Over four years on from WristTrack v1.0 I'm releasing an update so big that it feels like it justifies a _major_ version bump, taking us up to **WristTrack 2.0**

 WristTrack has always been built around a _fast_, _local_ database - it works offline because it doesn't need an internet connection to find your watches, and you can filter your charts and data quickly because the core data lives in memory as you use the app... but this causes some challenges, as up until now moving to a new device has meant extracting the database and then restoring it elsewhere. It has also meant that officially supporting tablets and iPads hasn't been a priority, as using the app across two (or more) devices wasn't easy.

 **WristTrack 2.0 changes that...**

 **First,** there is now a **new login option** - you can create an account and have _WristTrack_ back your data up to the cloud. Now I fully appreciate that not everyone wants to trust me (or anyone else) with the details of their watch collection, so logging in remains completely optional - you can keep the data on-device only by simply doing nothing... but if you do want to backup to the cloud, the option is now there.
 The app database remains _local first_ (i.e. your phone is the source of truth and _continues to work offline_), it simply pushes any changes made locally to the cloud, which then notifies any other devices to update in near real-time. _(A small word of warning, this does mean that if using multiple devices the cloud database takes a 'newest update wins' approach - so proceed with caution if using multiple devices at the same time!)_

 **Second,** now that WristTrack is easy to use across multiple devices, it felt only right to **add _official_ support to include tablets (including iPads) and the new kid on the block the iPhone Duo** (the app should already have worked ok on Android devices, but Apple needed a little more work - although across the board it should now make better use of space where available!)

 ...and despite those two changes being _pretty huge_, I've included a bunch of other _big_ updates in this release!

 **Biometric app lock:** I hadn't considered this before, but I was asked about the possibility of allowing users to lock the app behind a fingerprint or Face ID barrier. I thought this was an interesting problem to solve, and fully understand why many users might want to secure the data they store about their watches, so now (if your device supports it) you can toggle on a biometric lock that will prompt every time you open the app - find it in Privacy Settings.

 **GMT Function:** In version 1.19 I added the ability to save an offset to then show a second time based on this - this was useful to some, but really wasn't a fully realised feature in hindsight. I had some great feedback and suggestions though so I have replaced this with an improved version.
 Now you can save multiple timezones and see the time in each, either by searching for ISO standard locations (e.g. London, New York etc) or by saving your own offset. Either way you can title the record whatever you like (note, the GMT option remains a WristTrack Pro feature)

 **Moonphase calculator:** In the last release I added more information to the Moonphase calculator (another Pro feature). In the last release I added the ability to see the upcoming dates of the next four moon quarter, in this release I add the _number of days since the last new moon_.
 The moon phase values in **WristTrack** are calculated using the synodic month (29.5 days) rather than the sidereal month (27.3 days) which many other moon phase systems use - this matters to us watch nerds as watch movements utilise the synodic month in their mechanisms (usually the mechanisms are set to rotate over 59 days - 2 x 29.5). Thus the calculation in WristTrack is aligned specifically to give you the best value to set your moonphase watch with!





 #### What's New
  - Accounts & Cloud Sync - login to WristTrack to backup your data to the cloud and have it automatically synchronise to any device you use
  - Improved device support, including both iPad and iPhone Duo support
  - Optional biometric app lock - keep your watch data private by enabling face or fingerprint authentication


 #### Improvements
  - Image gallery view now shows all saved images, not only the primary image for each watch
  - 'Luxury' added to categories
  - Turkish Lira added to currencies
  - Subtle animation added to the watchbox view (can be toggled off in settings)
  - Charts in Wrist Recap can now be manually expanded to increase their size by 50%
  - [Pro] Moonphase calculator now shows days since last new moons
  - [Pro] GMT system overhauled - now you can search and save multiple locations and time offsets

 #### Bug fixes
  - Colour charts now resize gracefully based on the number of data points

<br>

# **Version 1.20.0**
The jump to v1.20 acts as a stepping stone to the next phase of WristTrack development (if you're reading this, we're probably getting quite close to launch, as I forgot to post this when v1.20 actually landed!).
I've held off making database changes for a few months, but now that I have a clear plan for _the future_ this release goes ahead and makes some long requested updates.

These include the ability to track a primary and secondary colour for your watches (along with charts to show the distribution in your collection, and filters on the wear charts), a new 'Value' field where you can (manually!) track the value of a watch (with consolidated info in the collection stats) and 'Year of Manufacture' for those that love to collect vintage pieces. The associated chart and wear chart filters for the last one can also display your collection/wear stats by either the exact year or by decade.

Now that there is a huge amount of data that you can track about your watches, it's easy to get into a position where you have a stat you care about that hasn't been entered or recorded for all watches. To support with this I've also added a 'Data Completeness' view (find it within 'App Data' in the sidebar) that shows each potential data point and how many watches have it captured, with the ability to drill down into a detailed list showing the status for each watch - hopefully this will make finding and filling in that missing data easy!

For Pro users I've added further enhancements to the Moonphase calculator, to now also show the dates of the next four quarter moons.

Finally - partly driven by the previous version highlighting some issues when iOS27 released (I got lots of emails when Apple dropped that, as the Time Setting feature started freezing for users!) - I've added the ability to remotely trigger an in app banner to users. Writing that down I can't help but think it sounds sinister, but in reality it's quite simple - the small banner that pops up when you have a new monthly Wrist Recap dashboard available can now be remotely triggered via some server-side setup, to give unobtrusive messages (such as _"Apple have broken the app with iOS27, but I'm working on a fix!"_ ), enabling me to keep users updated with key info.

As always I hope you find the updates useful, and please feel free to reach out with any thoughts or suggestions!


#### What's New
 - New data fields, with associated charts and filters (Primary & Secondary colour, watch value, year of manufacture and [Pro only] power reserve)
 - Data completeness view added to help you plug data gaps
 - Server driven banner notifications added to keep you updated

#### Improvements
 - Database updated to the latest library version with long term support
 - App startup sequence further reviewed for better offline support
 - New case material option 'white gold'
 - New date complication options 'Pointer day-date' and 'Subdial day-date'

#### Bug fixes
 - Fixed memory leak on Time Setting screen causing crashes on iOS27 devices
 - Fixed issue with date handling when using the app in languages other than English


 <br>

# **Version 1.19.7**
This was a small point release adding some small improvements, bug fixes and refinements.


#### What's New
 - Additional categories added for selection and filtering ('General', 'Digital', 'Casual', 'Smart Watch')
 - Chart sizes in Wrist Recap now behave better for very large collections
 - Fixed some pages where the floating navigation bar would overlap images or notifications
 - Extra whitespace removed from the Watch views
 - [Pro] GMT offset updated to +16 hours
 - App startup sequence reviewed to improve stability and ensure full offline support

 <br>

# **Version 1.19.5**
The slow march of progress continues! Whilst I always have a massive list of little changes to add to WristTrack, it's the overarching _'big picture'_ that's driving me forward at the moment - I have some key changes that I'd like to make (hopefully before the end of 2026, but don't quote me on that...) but some of these likely additional ongoing costs that I can't ignore, so in preparation I'm looking to hopefully increase the revenue coming in from WristTrack, or at least make it a bit more consistent.

This release includes some small steps towards that aim.

Firstly, I've added a link (in the more menu) to the new [_WristTrack Merch Store_](https://wristtrack.teemill.com/) - I have no idea if this will interest _anyone_, but I love a good T-Shirt and I hope you do too! Initially its quite a small selection of items, but if there's interest (and income...) I can look to expand it further (I already have some more design ideas, and items I'd love to add...).

Secondly, I've added some small 'nudges' that will occasionally appear at the top of the main page, similar to the monthly _Wrist Recap_ nudge.

 - For those using the free, ad-supported version of the app a pop-up encouraging them to upgrade to _WristTrack Pro_ will pop up every 90 days or so.
 - For _WristTrack Pro_ users, they'll see a pop up once a year, asking if they'd consider a follow on donation.

Hopefully these are infrequent enough that they're not annoying (I'm open to feedback!), but may generate a little more revenue without changing the payment model to a subscription for new users (rest assured, I have no plans to do that!)

There are a few other additions to the new version too.

The search button has returned to the main page! I'm sure I've talked in the past about adding it to the main page as a primary navigation choice, but in the last release I moved it into the updated watchbox menu instead. Well I've seen the error of my ways and it's now returned to the main header.
I've also further improved Search, building on the changes in the last update. For Pro users you can now choose to search by lug width if you want to quickly find all the watches that might fit your favourite strap (and if you toggle this on, the watch cards in the search results show the lug width value). In addition, everyone can filter the results by watch status. By default search now only returns 'In Collection' and 'On Loan' watches, but all other statuses can be toggled on or off via the menu.

Wrist Recap also sees some further updates, and now as well as monthly or annual reports you can generate based on all of the the same choices as the wear charts (last 30, 90, 365 days, since last purchase, between two dates etc)

I've also further refined the app UI - every time I do this I'm hopefully moving a little further away from the 'made in my garden shed' look, to something a little more modern. This time I've removed the block coloured headers so that the page colour expands edge to edge. Additionally, the bottom navigation bar is no longer a slab at the bottom, but now appears as a tile that floats above the page. These changes are subtle, but I think they make for a more immersive UI.

Next, I've completely re-written the moon phase calculator _(available to Pro users)_ to allow me to display the name of the current moon phase, as well as letting me swap out the previous eclipsing yellow circle for a detailed image of the moon _(I think this looks super cool, especially if you use the app in dark mode!)_.
In the same part of the app I've also added a GMT setting option. To keep things simple this just asks for a time offset (so you still need to look that up externally... for now) and it then displays a second time synced clock at the given time.

I did stress about including fractional times (India for example has a 30 minute deviation in some locations), but I figured most people will use this to set a mechanical watch, which can't account for that anyway, so I kept things simple!

Finally, I've added a new 'Wear Frequency' metric (thanks to my friend Sven for the suggestion!) - this takes the number of wears since the first tracked wear for a watch and represents it as a percentage of the days since that first data point. This just gives one simple number, but in practice it gives a very interesting metric for each watch, giving a quick at a glance view of the ones that hold onto your wrist more.

Oh, and I've added Italian to the list of supported languages! As before, if you'd like to see other languages supported drop me an email - happy to add them as long as you can help with testing.



#### What's New
 - New [_WristTrack Merch Store_](https://wristtrack.teemill.com/)
 - Wrist Recap time period updates - multiple options added to generate the report you want to see
 - Search updates - you can now search by the watches lug width (pro users) and filter results by selected watch statuses
 - Nudges (small banners) to drive app support
 - Wear Frequency metric added to watch records
 - GMT time setting - view a second time zone (WristTrack Pro only)
 - Italian Translation

#### Improvements
 - UI improvements to the page headers and bottom navigation bars
 - Improved Moon Phase UI (WristTrack Pro only)
 - Database structural improvements to make chart generation more efficient
 - Updates to validation to allow continental decimals to be used in data fields
 - Swapped the order of the Add / Remove wear buttons on the calendar view
 - Removed the hard coded privacy policy from the app and link out to the website instead to improve maintainability

#### Bug fixes
 - (Pro) 2nd daily reminder showed the time selected for the first reminder
 - Button text on the add wear button was the wrong colour on the calendar screens
 - Fixed a bug that could cause crashes if the user opened and closed the time setting page quickly


 <br>


# **Version 1.18.2**
In early 2025 I added Wrist Recap to WristTrack - initially as a beta of the feature, the idea was to allow a user to see an annual summary of their collection, with a bit more insight into what they had bought, sold and worn throughout the year.
Whilst the feature was fun, it never felt _finished_ - so in v1.18 I've revisited and completely overhauled it.
To date, when using WristTrack to track what you wear you would then need to look yourself at the stats and charts generated, but with the latest version, once a month your stats will come to you!
Firstly, there's a new monthly banner that will appear above the watchbox (until either followed or dismissed). When followed it takes you to Wrist Recap displaying a summmary of your data for the past month (or the past year!).
The page then generates dynamically - it will always show your watches worn and a monthly wear chart, but other elements of the page are included only where they might add value - for example, if you have worn multiple watches by the same manufacturer a breakdown of wears by brand will appear.
If you're looking at a summary of the full year then along with the the standard wear chart you'll also see a summary of the number one watches for each month of the year.
...and the best bit? You can generate any of this anytime you want - just head to Stats > Wrist Recap and you can view for any month or year that you've already tracked data for!

Additionally I've made a start on a wider review of the Watchbox itself - firstly with the addition of a new Gallery view option (to go along with the existing list and grid views). This creates a smaller grid that only includes the primary watch images with no other surrounding data.

I've also update the search option - it still does a real-time search of the watch database (refreshing as every letter is entered...) but now returns a more detailed card view of the results, including watch images where possible. It also now includes the ability to search the notes field of the watch, in addition to (or instead of) the watch name.


#### What's New
 - Huge update to Wrist Recap - now dynamically generates summaries and insights for months or years
 - Monthly Wrist Recap prompt highlighting when new reports are available
 - New image only Gallery view option available for the main Watchbox
 - Updates to Search - more detailed cards (with images) returned, and the ability to search notes added

#### Improvements
 - Updated the underlying build framework to the latest SDK version.
 - Multiple internal libraries updated.

#### Bug fixes
 - Fixed a significant issue preventing data backups from completing on iOS26
 - The v1.18.2 patch fixed some _awful_ navigation bugs, which led to silent crashes and users being unable to close alert dialogs!


 <br>

# **Version 1.17.1**
A fairly major update this time, as I've spent the past few _months_ working on internationalising the app - which involved stripping every piece of text out into a single file, generating translation files in multiple languages and implementing the under the hood framework to then allow instant switching between chosen languages!
When I started this seemed like it would be fairly straightforward... oh how naive I was! Different languages use different groupings for numbers and plurals - the framework handled these, but it meant a bit more thought had to go into how some of the app was laid out and held together (so custom code I'd written in some places was binned in favour of the language framework alternatives).
In some languages phrases were significantly longer or shorter, leading to text overflows and other layout challenges, so I reworked some of the UI in the app to ensure text fit as expected - in some places, like the watchbox this led to a significant UI update. In other areas I just needed to be smarted about how text could dynamically scale.

I think the end result is worth it though. When I created WristTrack I didn't expect it to find such a large, globally diverse audience, but it has and so it feels only right to make it available in users languages of choice. The current list in by no means complete - as a starter, the app supports **French, Spanish, German, Russian and Czech**. These were picked not necessarily because these are the most used, but they're languages where users came forward to offer support with the translation activity - I was able to use AI tools to support the translation, but I'm not happy releasing the app without at least a review by some native speakers.

In addition to the changes mentioned above the list of currencies that can be set as the apps default has grown quite a bit, to the extent that as well as adding the currencies I also added the ability to search the list to choose the option required.

Finally, I added a new status to the watch collection - "On Loan". I know I've got a few users who get watches in hand to review, and others who share watches with friends, so now there's a status to track these! On loan watches sit in their own list, separate to the main watch box, but can be included in the charts with a quick toggle in the chart settings.

This has probably been one of the longest gaps I've gone between releasing updates, thanks to everyone who has bore with me whilst I put this one together!


#### What's New
 - Ability to select the primary app language (English, French, German, Russian, Czech)
 - UI improvements to the Watch Box List view - watch details are now on larger cards, with improved image size
 - UI improvements to the Watch Box Grid view - borders removed and larger images are presented with watch information below.
 - Wear count and last worn date can now be toggled on or off in the watch box view
 - UI improvements to the Watch Gallery
 - Multiple additional currencies added (Canadian Dollars, Swedish Krona, Danish Krone, Brazilian Real, Korean Won, Philippine Peso)
 - Currency list is now searchable to make selection easier


#### Improvements
 - Pro data sections are expanded by default, but can be shrunk as required, rather than the other way around.
 - App anonymous ID has been added to the Settings page to make it easy to copy - this aids payment troubleshooting.
 - When wearing a watch, snackbars (small text pop-ups) have been moved to the top, rather than bottom of the screen.

#### Bug fixes
 - Fixed issue where some button text overflowed on some screen sizes.
 - Fixed an issue where Wrist Recap always calculated wears per day using the full year, even if only partial tracking data was available.

# **Version 1.16.1**
Ok, despite there being over a month between v1.16 and this 1.16.1 _point release,_ I'm going to group the update together here because it looks like I forgot to write a proper one for v1.16!

The biggest change here is the addition of accuracy tracking - by creating different checkpoints, where the time on your watch is tracked along with the accurate atomic time, the app can compare the change in these times to calculate the rate of drift (I'll implement some charts in future releases!)

Another feature that I've been meaning to add for a long time is the ability to add multiple dates to a watches wear history quickly - to access this, access the calendar from the individual watch pages. From here, you can now choose to either select multiple dates or quickly add a range by selecting the first and last wear dates.

Finally I've made a small, but hopefully useful, update to the watch images - any image can now be set as the 'primary' image for a watch. The primary image will be shown in the watchbox view, as well as in the watch gallery. Useful if you often switch between straps and want to be able to pick a different main image depending on the current strap pairing.


#### What's New
 - Accuracy Tracking: take checkpoints and calculate the time deviation in seconds per day, month or year
 - Add multiple dates to the watch Calendar
 - Any watch image can now be set as the _primary_ image for the watch, which will show in all other views (e.g. gallery or watchbox)


#### Improvements
 - Watch charts updated with _'last 12 months'_ and _'between two dates'_ filters
 - Removed the unnecessary leading zero on the time setting view when time is set to AM/PM
 - Malaysian Ringgit added to currency listen
 - Spring drive added to movements
 - PVD Steel and Tungsten added to materials

#### Bug fixes
 - Fixed issue where clock preferences weren't saving on the time setting tab
 - Fixed bug where some calendar views didn't respect the user selected first day of the week
 - On Android the app icon is now adaptive, so should show a 'full' icon on all devices

# **Version 1.15.1**
This latest version is long overdue - partly because I started working on some new features that turned out to be a little _too big_ (watch out for that in the next release hopefully!), but also because this release required quite a bit of work to get the app builds working when targeting the latest versions of Android and iOS (to keep the app in the stores these updates are required every year). This process often grows arms and legs, as updating one dependency then requires additional change and testing to keep things working - this years update proved to be a bit of a headache!

Due to these, whilst this update took a while to deliver it's also relatively small, but hopefully useful! The first major update is a change to the watch images - instead of the previous front / back images, there's now a three image gallery for each watch, with a much nicer UI:
If no image is in a space tapping on it brings up the image picker. If an image does exist, the image is enlarged to bring up a larger gallery for the watch.
In the gallery images can be replaced or deleted with a long press (can you believe that until now there was no way to delete an image in the app, only to replace it!).

Another update in this release is a new 'delete watch' button - of all the messages I receive the most common question has been "how do I delete a watch I've added in error?".
Until now, this process was to edit the watch, change it's status to 'Archived' and then delete from the Archive... long winded, and not super obvious! Now, if you edit the watch a 'delete' button appears, and when pressed a confirmation dialog appears asking the user if they want to continue.
The watch is still 'soft deleted' first, by moving it to the Archive (so it can be restored to the collection easily), but hopefully this is a much nicer user experience!

Finally, there are now three new currencies available to select (as below) - as always, if there's something missing feel free to reach out and ask, always happy to add these in :)

#### What's New
- Improved watch image gallery and ability to save third picture, as well as ability to delete pictures
- Improved UX flow for deleting a watch
- New currencies added: Norwegian Krone, Thai Baht & Czeck Koruna

#### Improvements
- Updates to the calendar view to ensure all appropriate watch statuses display
- Updates to the CSV data extract options to include all the recently added
- Updates to numerous libraries to support latest OS versions

<br>

# **Version 1.14.0**
This update is more evolution than revolution - and as always heavily influenced by comments in reviews and messages I've received from app users. Firstly, there was a suggestion of laying out the key dates tracked in a timeline - a way to see what watches had been bought and sold and when, along with other dates like warranty expiries and tracked services. I loved this idea, so in the 'More' section of the app I've implemented a TimeLine view, this shows any dates tracked in the app, with the ability to toggle on or off different types to change the view.
Another request I received related to the ability to add watch names in Russian or other Cyrillic alphabets, so the validation rules have been updated to allow watch names using these characters to be saved (and a huge 'thank you' to Egor for providing some sample watch information to help me test this out!).
Other changes are smaller - such as adding some text with watch info to the gallery view (which can be toggled on or off with a tap) and adding additional information to the Pro data section.

#### What's New
- New TimeLine view Added
- Updated validation rules to support Cyrillic alphabet
- Polish Zloty added to currency options
- Watch details added to Gallery View
- (Pro) Toggle added to hide monetary values from the cost per wear charts
- (Pro) Ability to track date complication added to the Pro data section, along with associated charts
- (Pro) Ability to save watch winder settings added

#### Improvements
- Background colour added to watch box and selection drop downs to improve visibility
- 'Not Entered' value removed from case material charts
- 'All' option added to the Gallery view (showing all non-archived watches).
- (Pro) 'Nerd Data' renamed to 'Pro Data' on the Watch detail view

#### Bug fixes
- Fixed an issue where some collection charts would fail to load where null values were encountered
<br>

# **Version 1.13.0**
I recently visited my first watch group meetup - a Redbar Glasgow event where representatives of Christopher Ward were on hand to show off their range of watches (for anyone who follows my Instagram account, that's where I fell in love with the 38mm Twelve in peach that I later went on to purchase...). During the event I was chatting with some people about our collections and I instinctively pulled out the app to show them some stats... and realised that it was _useless_ for the purpose of _showing off your collection_. I honestly thought nothing of it and mumbled an apology before loading up Google Photos and searching for the watch I wanted to show them.

A few weeks later though I got a suggestion from a user (I've said it so many times, but I really do listen to these!) who said "why not add a gallery view to quickly show off your watch collection" and that prior event sprang back to mind! Could I do that? Would the images saved be high enough quality to show full screen (I purposely crop and compress images in the app when taken, as the photos are meant to act as thumbnails)... would this make sense from in the UI?

So I went away and did what I often do and started prototyping on a safe code branch... and you know what... the answer to the above questions were all _'yes!'_

So the main update in this release is a new watch gallery view - you can look at all the watches in your collection, or use variations on existing filters to look at your favourites, sold watches, wishlist, or other options where you may have saved pictures in the app! (and of course I'll use these foundations to add to future improvements too!).

Additionally I continued to extend the 'nerd stats' section available to Pro users to add some more data points - this time adding a field for water resistance ratings, and another for case materials... and of course you can also see aggregate charts for these in the collection stats pages, or use them to filter the wear charts!

#### What's New
- Gallery View
- Additional 'Nerd' data and charts for Pro users - Water Resistance and Case Material

#### Improvements
- Any feedback email triggered from the app adds the app version and platform to the email subject
- Keyboard triggers updated for iOS users to ensure that they can include decimals (where appropriate) in case dimensions

#### Bug fixes
- Pie Charts now work for all Pro related chart filters (case dimensions etc)
- Fixed an issue where Android 15 users were unable to save watch images
- Updated daily reminder text to amend _WristCheck_ to _WristTrack_
- Defensive code added to help reduce Google Admob related soft crashes



<br>

# **Version 1.12.1**
I started this release with some good intentions - I really wanted to release a new feature, _Wrist Recap_, before the end of 2024, to act similar to _'Spotify Wrapped'_, giving users a summary of their collection and wearing habits over the course of the year... however the more I looked at it, the _bigger_ it got! Which was proving detrimental to getting it finished and moving onto other, long promised work... and past the point where it would arrive in 2024!

Instead I got it to a point where the foundations were in place - it will let you pick a year from any with data, create some data sets based on this and structure the data for easy access and handle things like empty values... it only shows changes in collections size, overall wear count and the top three watches worn in a year though - but the _potential_ is there! So in this release it's got a _'BETA'_ tag on it as it's just a starting point for something more to come. I considered turning it off, but thought releasing it would gather more input and feedback (and if you have any, please reach out!)

This let me then move onto something I've been promising for a while - _more data!_ I've limited this to Pro users, as a way of adding additional value to the Pro upgrade and started off with case dimensions (diameter, thickness, lug to lug and lug width). These can all now be added on the new 'Nerd' tab Pro users will see on the watch pages... and of course _more data_ means _more charts_, so within Collection Stats each data point has it's own chart summarising your collection, and within Wear Stats you can now group your wear stats by these (which case size do you wear most?).
This builds on the foundations I laid out in v1.11, and is the start of a wider push to expand the data in the app. My intention is to add a few points in each release going forward.

Next up, a couple of new currencies available as options (both requested by users, so please reach out if you'd like to see more) - Swiss Francs (CHF) and Hungarian Forint (HUF). It was nice to revisit this and see how simple I'd kept the code for currency, as adding these was super easy... thanks past me!

Another pro only feature is the new Moon Phase calculator on the Time Setting tab - for non-pro users I show an ad at the bottom of this screen, but for Pro users there was lots of unused space, so filling it with a representation of the current moon phase made sense, and is hopefully useful for those with this complication (I _love_ the idea of a moon phase complication, but find most options to _dressy_ for me!).

Finally, I've made it easier to get in touch with me from within the app by adding an email link directly in the sidebar!


#### What's New
- Wrist Recap (BETA).
- New Case Dimension data points, charts and filters.
- _'Wear this Watch today'_ button dynamically changes to _'Worn Today'_ once pressed.
- Added Swiss Franc and Hungarian Forint to the currency options.
- Moon Phase calculator added to the Time Setting page for Pro users.
- Developer feedback email link added to the app sidebar.

#### Known Issues
- There is now a bug with Android 15 preventing images from cropping successfully - a fix has been identified and included in v1.13 which is due _imminently!_

<br>

# **Version 1.11.0**
A relatively light update, with a lot of the change incremental and behind the scenes, with many small changes made based on user feedback. A key example being the new 'Retired' status - perfect for those older watches you may have lying around that don't get worn anymore, but that you'll also never let go of! Retired watches don't show in the main collection, but can be filtered from the main view in the same was as Wishlist or Sold watches.

In addition, at a user request, I've added a 'Since last Purchase' filter option to the Wear charts - you can now see how you've been wearing your watches since you last added a new one to the collection - just how strong is that _honeymoon pull!_

#### What's New
- Added a new 'Retired' status for Watches.
- The first day of the week is now manually selectable in settings for all calendar views.
- 'Since last Purchase' filter added to the Wear Charts.
- Added manual selection of Light/Dark theme, rather than relying on system default only.
- When tracking wear directly from the calendar view, the searchable watch picker dropdown now shows watches in the same order as the watchbox view preference.
- Updated 'What's New' pop-up, giving more space and a cleaner look.
- [Hidden] Refactor of the Watch detail page in advance of upcoming changes to add more data.

#### Bug Fixes
- The Cost per Wear chart now resizes based on the size of the collection, to ensure all entries are visible.

<br>

# **Version 1.10.0**
I had planned a larger release for v1.10, since its the 10th major release of the app (time flies!), but I also got a new laptop recently which meant migrating all the parts of my dev setup that aren't backed up in Github (such as API and signing keys), so decided to focus on one main feature that I've wanted to add for a while and make available to everyone - a new network synchronised clock!

There's now a new tab on the main page labelled 'time' which opens up a clock displaying the current time - it starts of based on the device system time, but quickly gets responses from network time servers (and will continue to improve accuracy as more servers respond) to show the most accurate time possible. I've also implemented an optional audible countdown of the last few seconds each minute (with a larger 'chime' when the clock hits "00") to help accurate time setting. (As an aside, I find it a little amusing that despite mechanical watches often only being accurate to a few seconds a day, I still *really want* to make sure they're accurate when I set them!)

When I added the calendar view in v1.8 I was also asked if I could provide an option to make it the main screen (as some users like to look at the calendar and quickly see if they've missed any dates), so with the addition of the time page I was happy to oblige, and there's now an 'app preferences' screen within Settings to allow selection of either the Collection, Calendar or Time screens as the app home screen.
Whilst making this settings page I also included the option to amend the collection ordering and List / Grid setting here too (previously this was only available in the pop-up screen found on the collection view, but no harm in having these options in two places!).

Finally, I made a few under the hood updates - Google notified me that I needed to update the app to target to the current Android version (ahead of the new version coming out) as well as to use the latest version of the Play Billing library (which for me is packaged as part of the RevenueCat SDK I utilise for in-app billing) - these changes need to be made once a year to keep up to date with the latest Android standards, so with these updates made I can look forward to doing the same again next summer (although similar updates for Apple are likely required later in the year!). Since I'm on a new laptop I also updated the Flutter SDK version and had to make some smaller updates to the app build scripts... all boring tech stuff!

Oh, and I had a couple of references to WristCheck that I found and updated to WristTrack!

So that's it for v1.10 - as always feedback is appreciated!

#### What's New
- New Time page - get the accurate time (with optional audible countdown) for setting your watches.
- Home page selection - choose whether the app should open to your collection, calendar or clock.
- Tidied up some leftover references to 'WristCheck'.
- Under the hood updates to use the latest versions of the Flutter development SDK and RevenueCat libraries, as well as incrementing the Android SDK build target (the latter two changes are required to keep the app in line with Android policies).

<br>

# **Version 1.9.1**
A super quick, but important update - version 1.9.1 updates the app name from *WristCheck* to **WristTrack**.

When I set up the app I naively didn't think to check if the name was already being used elsewhere, so was surprised to find _WristCheck_ is a registered trademark - full credit to the team at [WristCheck.com](https://www.wristcheck.com) (the holders of the trademark) though, they were excellent about it and I was able to get an update together for the app within around a week.

I'm sure I've missed a reference or two to 'WristCheck' within the app, but I'll get those tidied up in the next release (which is just around the corner!) - for now though, I hope you all enjoy **WristTrack** as much as you did when it had it's old name!

#### What's New
- An app rename (along with associated update to this website!) from _WristCheck_ to _**WristTrack**_

<br>

# **Version 1.9.0**
A relatively big update this time, with some nice new additions and the first 'WristCheck Pro' feature drops - to date all functionality has been free to everyone, and it's important to me that the app provides value to everyone (I didn't set out to make money, I set out to make an app for fellow watch nerds!) but I think the app has now reached the point where it's got a really solid set of core features (watch data tracking, wear tracking and charts, a visual representation of what you've worn via the calendar etc) so felt it was time to add a few wee extras for the extra nerdy amongst us!

But first up, I wanted to include some more features that improve the app experience for everyone...

First, the app logo has been added to the sidebar - I know this is a really minor update, but I think it really improves the whole sidebar! This goes hand in hand with some slight adjustments to add a new 'App Data' menu item, to bring together the existing Backup/Restore features and the new **CSV Extracts** option.

This allows you to export your data in two forms, either a simple list of each watch with all their data and a consolidated wear count (useful if you need a quick list for insurance purposes perhaps?) or a second more complex option, that has one line for every recorded wear (so multiple lines per watch) - perfect if you want to do your own data analysis!

Next up, I've also replaced the old date-list view with a calendar view, showing wear dates, servicing and warranty dates on a per-watch basis. From here you can quickly review, add and delete wear records for the chosen watch.

So, onto those 'WristCheck Pro' features - as mentioned, I don't do this to make money (I'm _not even close_ to the point I could claim to earn minimum wage from my wee apps!), but I did want to start adding some little extras for supporters, and wanted to focus on exactly that - **extras** - fun wee additions that just add a bit more value for the _real nerds_ among us!

First up - and something I've had a few requests for - the ability to set a second daily reminder. Quite a few people wear a work watch and then swap over in the evening, so now they can get reminded to log into the app twice a day to track what they're wearing.

Then, last but by no means least, I've added some per-watch graphs (currently accessed via a link from the watch page, but I'll add something to the 'stats' page in the next drop) - initially two options are available - a breakdown of wears by month, and another of wears by weekday. Not going to lie, I _love_ wee graphs so this is my favourite addition and works well! I'm planning to further refine these in future releases and will probably add more - as always please feel free to drop me a note with any ideas or suggestions.

#### What's New
- The WristCheck logo has been added in the sidebar menu, along with a slight menu re-design.
- The Calendar view is now extended to give calendar breakdowns for individual watches - quickly review, add or delete wear dates.
- CSV data extracts - generate simple (one line per watch) or complex (one line per wear record) CSV extracts, to quickly summarise your collection or to draw your own charts!
- (Pro) WristCheck Pro users can now set a second daily reminder.
- (Pro) New watch data charts are available to Pro users, showing a breakdown of wearing habits for individual watches, by weekday or by month.

<br>

# **Version 1.8.0**
When I first built WristCheck I was relatively new to watch collecting, having recently purchased my first mechanical watch... I was also clearly quite naive as I thought a schedule of when services were due would be a headline feature of the app! Instead, I got quite a bit of feedback that, whilst it's useful to know when servicing is due per manufacturers suggestions, many owners only get their watches serviced at the point where they notice a drop in accuracy.
I've also never been happy with the lack of visualisation of how your wear tracking is going, which was visible as a big list of dates per watch... so this fix hopefully addresses this with the addition of a new **Calendar View**.
From the main landing page, this replaces the third page tab, and populates a calendar quickly highlighting each day where a watch wear has been recorded, as well as showing upcoming service due dates (if tracked) and **warranty expiry dates.**
Speaking of which - you can now also add a warranty expiry date to your watches!

But what about the old servicing view? It wasn't useless, but definitely was a _secondary feature_ (i.e. not necessarily a primary use case for most) of the app and therefore rather than getting rid of it, I've simply moved it to a more appropriate place.
On the calendar view there's a small circular button that changes from a month/day calendar view to the old servicing view, however it's now been tidied up and includes tabs along the top to switch between a service schedule and a warranty end schedule.

With this release I think I'm now happy with the primary features of the app, so going forward the next few updates will all be about just making things _better_. As always, if you have any feedback please feel free to drop an email to [feedback@wristcheck.app](mailto:feedback@wristcheck.app) or write an app review on your favourite app store - user input genuinely does help me continue to improve the app!

#### What's New
- New Calendar view (replacing original Servicing schedule as a main tab), visualising all wear data.
- Ability to see a list of all watches worn on a selected date, as well as other scheduled events such as service due dates.
- Ability to add wear records directly to the calendar.
- New warranty expiry date field added to the Watch model.
- Updated Schedule view, allowing a user to view a chronological service due schedule or a warranty expiry schedule.
- Website link (www.wristcheck.app) added to the About App info, along with some smaller cosmetic updates here.

#### Bug Fixes
- Updated the calculation algorithm for the 'cost per wear' value - this now takes into account any returned value when a watch is sold.

<br>

# **Version 1.7.1**
Another self-contained, _big_ release, and one that I'm really proud of! When I built **WristCheck** I initially wanted to be able to use data to really _understand_ my collection and how I interacted with that. The _Wear Charts_ were the first manifestation of this, however they were quite basic, only showing individual watches with counts which could be filtered by a combination of month and year...
With version 1.7.1 though I've attempted to supercharge that! You can now see the charts over alternative time periods (such as last 30 or 90 days), have additional options to group the results (by watch, by manufacturer, by category or by movement type!) and you can filter the results to include or exclude sold and archived watches, or to only show specific movement types or watch categories!

#### What's New
- Update to Wear Chart screen to include new filter and grouping options.
- Group charts by watch, manufacturer, category or movement type.
- Filter chart by new time periods, by movement type or by category.
- Include or exclude Sold and Archived watches from the reports.

#### Bug Fixes
- The new implementation of the Wear Charts will extend past the bottom of the screen and become scrollable if there are a lot of records returned. This fixes an old bug where if you had ~30 watches being displayed, the names of every second chart line disappeared.
- In line with the above, the chart Screenshot functionality has been updated to automatically capture the full size of the chart and any current filter information when the button is pressed.

<br>

# **Version 1.6.4**
This release includes a few small improvements and bug fixes which didn't feel like they warranted a large version bump. Behind the scenes updates include implementation of improved crash logging and analytics to help me to make the app _better,_ as well as a new pre-order status to provide a countdown to a watches target release/delivery date.

#### What's New
- Updated notification code to work with the latest versions of Android and iOS.
- New Pre-Order status to allow a countdown to watch release.
- Option added to do a bulk export of all watch images, making it easier to move to a new device.
- Implemented Crashlytics logging and Firebase Analytics to help to quickly address performance issues and to better understand app usage to guide future updates.

#### Bug Fixes
- Fixed an old bug where the in-app version history wouldn't fully scroll to the bottom.
- Slight adjustment to notification code to keep the notification at the scheduled time during daylight savings time changes.

<br>

# **Version 1.6.1**
In version 1.6 I have focused on improving the add/view/edit watch user interface, to (hopefully) make it more intuitive to use, and easier to find the details you want quickly!

Additionally, this release includes new data points that you can save for each watch, including: category, movement type, and purchase and sale information (such as date, price and who the watch was bought from/sold to).

Of course more data also means more analysis, so the app can now also provide a 'cost per wear' value for each watch, charts showing the movement types and watch categories that make up your collection as well as calculations of collection spend amongst others.

#### What's New
- UI overhaul of the add/view/edit watch pages
- Capture more watch details such as category and movement types
- Capture watch value data such as purchase and sale dates, prices and who the watch was purchased from/sold to
- Additional information added to the collection stats section, including additional charts and data analysis

#### Bug Fixes
- The way database backup works has been changed to avoid a crash issue on iOS - now rather than the app attempting to write a copy of the database to a new location, it pushes a copy to the platforms 'share' function, allowing you to send the database copy wherever you like quickly (I'd recommend sending to iCloud/Google Drive or similar every so often!).

<br>

### **Version 1.5.1**
In version 1.5 the main update is a change to the user interface of the main watch box view. The page now shows watch images (if you've added them!), adds various options to change the display order of the watches and lets you choose between the original list view, or a grid view with larger images.
It also makes access to search more prominent and makes it easier to switch between your various 'watch boxes' (e.g. your wishlist or sold watches)

#### What's New
- UI overhaul of the main watch box
- Watch images now show in watch box view
- Quicker access to search
- Choose the display order of your collection
- Choose a list or grid view for the UI
- Updates to software libraries and OS target levels

#### Bug Fixes
- Includes a fix to the original v1.5 which caused overlapping text on the grid view when on a smaller screened device.

<br>

### **Version 1.4.1**
This update focuses on making me rich... wait, sorry! It focuses on letting users remove ads from the app with a quick and simple in-app payment. I rely on the ad income to help me cover the development costs of the app (sadly it's not free!) but in this release have added a way to remove these, and allowed the user to pick the price they pay to do so.

#### What's New
- WristCheck Pro added!
- Remove Ads with an in-app purchase
- Pick chart default order options

#### Bug Fixes
- Bug fix related to saving images with special characters in the watch name

<br>

### **Version 1.3**
I love looking at the back of some of my watches almost as much as I love looking at their dials! So in this update I've added the ability to capture a second picture for each watch - nobody is forcing you to use this for the case back of course, but that's why I put it in there!
The update also adds the ability to upload the watch images at the same time you add the watch record to the app, rather than having to go in and do it as a second action (which I'm sure you'll agree is an improvement!).
To improve the chart experience I've also included the ability to set defaults for the chart view (so you can have it always show the current year, current month, previous month or all time stats).
Lastly I've included logic that will prompt to leave a rating or review after a period of time using the app - please consider using this as ratings really help with app visibility!

#### What's New
- Caseback images - add a second photo to each watch
- Add images when creating new watch records
- Chart Preferences - set default filters and chart types
- Added 'review app' prompt

#### Bug Fixes and minor improvements
- Refactor of code for better image management
- Auto Capialise Watch Names
- Help text improvements for watch wear history view
- Improved placement of image picker (Gallery/Camera) option

<br>

### **Version 1.2**
A relatively small release, v1.2 introduces small ads throughout the app - I've tried to keep these as unobtrusive as possible - most are small banner ads, with some pages with more whitespace showing slightly larger banners.

#### What's New
- Implemented unobtrusive banner ads throughout the app
- Added a button to save and share screenshots directly from the wear chart screeen

#### Bug Fixes and minor improvements
- Fixed permission prompt issue for Android notifications.


<br>

### **Version 1.1**
In the first major update to WristCheck a _'what's new'_ pop-up has been included, that displays whenever the app is updated to advise of any new features - and to make use of it this release also includes an option to backup and restore the app database, as well as introducing the option to setup a helpful daily reminder to track what watch you're wearing.

#### What's New
- Implemented a 'what's new' pop-up that shows when the app version updates
- Backup & Restore the watch database
- Set up daily wear reminders

#### Bug Fixes and minor improvements
- Reference number field added to watch model


<br>
________
<br>

### `Initial Release`
# **Version 1.0**
Welcome to WristCheck!
I've built this app as a digital watch box companion - you can use it to track the watches you own and how often you're wearing them, as well as to track a wish list of watches that you'd like to purchase in the future.

#### Main Features
- Create a database of your watches
- Keep a wish list of watches you'd like to buy, and track watches sold
- Track when you wear your Watches
- Draw graphs to show what watches you're wearing most over time
<br>
