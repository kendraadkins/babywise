# Babywise (working name)

An iPhone app that helps new and expecting parents figure out what baby gear they actually need, what is nice to have, and where a cheaper "dupe" works just as well.

> **Name note:** "Babywise" is also the name of a well-known parenting book, so this is a working name. Other ideas: **Nestwise**, **Littlelist**. Renaming is easy, see [Renaming the app](#renaming-the-app).

## Why

Baby stuff is expensive, and most "registry checklists" are written by stores that want you to buy more. When my sister got pregnant young, it was hard to tell what was really needed, what was just nice to have, and what had a cheaper version that does the same job. This app sorts that out in one place.

## What's here now

A small working starter you can run on your phone today:

- **Checklist tab:** baby items grouped into *Must-have*, *Nice to have*, and *Probably skip*. Tap an item to see cheaper options. Safety items (car seat, crib) are flagged "buy new".
- **Budget tab:** rough totals for what you still need, popular picks vs. cheaper options, and how much you could save. Items you mark "Got it" drop off the totals.
- Sample data with ~10 items in `src/data/items.ts`. Prices are rough placeholders, so research and update them before launch.

## Tech stack

**Expo + React Native + TypeScript.**

Why this instead of SwiftUI (Apple's native toolkit):

- **No Mac needed to start.** Install the free **Expo Go** app on your iPhone, scan a QR code, and the app runs on your phone. SwiftUI requires a Mac with Xcode.
- **You can ship to the App Store without a Mac too.** Expo's cloud service (EAS) builds and submits the iPhone app for you.
- **It's JavaScript/TypeScript**, which you've likely used in class or group projects, and it's a widely used skill for jobs.
- **Android for free later.** The same code can run on Android if you ever want it.

If you have a Mac and specifically want to learn Swift, SwiftUI is a fine choice too. It's just a steeper start.

### Project layout

```
src/
  app/                 Screens. Every file here is a screen (Expo Router).
    _layout.tsx        Wraps the whole app (tabs + shared state)
    index.tsx          Checklist tab
    budget.tsx         Budget tab
  components/          Reusable pieces (item card, tabs, themed text/views)
  constants/
    app-config.ts      App name and tagline (change the name here)
    theme.ts           Colors and spacing
  data/items.ts        The baby item list, prices, and dupes
  state/               "Got it" checklist state shared between tabs
app.json               App name, icon, iPhone bundle ID, etc.
```

## Running it

You need [Node.js](https://nodejs.org) (the LTS version) on your computer and the **Expo Go** app on your iPhone.

```bash
npm install        # first time only
npx expo start     # starts the dev server and shows a QR code
```

Scan the QR code with your iPhone camera. It opens in Expo Go. Edit a file, save, and the phone updates instantly.

Press `w` in the terminal to open it in a web browser instead.

Useful checks before you commit:

```bash
npm run typecheck  # TypeScript errors
npm run lint       # code style (sets itself up the first time)
```

## MVP (first version, about 3 to 5 weeks)

Small enough to finish, big enough to be useful and show off on a resume.

1. **Item checklist** by category: must-have, nice to have, skip. *(started)*
2. **Dupes:** cheaper alternatives for each item with a price. *(started)*
3. **Budget view:** total cost, popular vs. cheaper, and savings. *(started)*
4. **"Got it" tracking that's saved on the phone** so it survives closing the app (use `@react-native-async-storage/async-storage` or `expo-sqlite`).
5. **Filter by stage:** pregnancy, newborn (0 to 3 months), 3 to 6 months, etc.
6. **Real data:** 30 to 50 items with researched prices and a "last checked" date.
7. **App icon, name, and a simple about/privacy screen.**

## Roadmap (after the MVP)

- Add your own items and custom prices
- "Buy used vs. buy new" guidance for every item (e.g. clothes yes, car seats no)
- Budget goal: "I have $X, what should I prioritize?"
- Share a list with a partner or family as a simple registry
- Links to where to buy (later, possibly affiliate links, which have their own App Store rules)
- Tips from real parents, community-voted dupes
- Accounts and cloud sync (only if really needed, since it adds privacy work)
- Android release

## Getting it on the App Store (plain-language guide)

Here's what's involved, roughly in order. Nothing here costs money until step 2.

1. **Build and test for free.** Use Expo Go on your own phone while you build (what you're doing now).
2. **Join the Apple Developer Program: $99 per year.** Enroll at [developer.apple.com/programs](https://developer.apple.com/programs/) with your Apple ID. You must be the legal age of majority where you live (18 in most US states). As an individual, **your legal name is shown as the seller** on the App Store. If you'd rather show a company name, you'd need a business with a D-U-N-S number, which is more work. Apple only waives the fee for accredited schools and some nonprofits, not for individual students.
3. **Build the real app in the cloud.** Make a free Expo account, then run `npx eas-cli@latest build --platform ios`. EAS signs the app with your Apple account for you. See the [Expo docs on submitting to the App Store](https://docs.expo.dev/submit/ios/).
4. **TestFlight (beta testing).** Upload the build with `npx eas-cli@latest submit --platform ios`. In App Store Connect you can invite testers (your sister, friends) through Apple's TestFlight app. This is the best way to get real feedback before launch.
5. **Fill out the App Store listing** in App Store Connect: name, subtitle, description, keywords, screenshots (iPhone sizes), app icon, age rating, category, and a support URL (a simple GitHub Pages site works).
6. **Privacy requirements.**
   - A **privacy policy URL** is required for every app, even one that collects nothing.
   - The **App Privacy "nutrition label"** asks what data you collect. If the app only stores the checklist on the phone and has no accounts or analytics, you can truthfully answer "Data Not Collected". Adding analytics, accounts, or ads changes that answer.
   - Because the app is for parents, avoid anything that looks like medical advice, and keep a short note that it's not medical or safety advice.
7. **Submit for App Review.** A real person at Apple checks the app, usually within a day or two. Common first-time rejections: crashes, broken links, placeholder content (like "lorem ipsum" or sample data), missing privacy policy, or an app that feels too thin. If rejected, they tell you why, you fix it, and resubmit. That's normal.
8. **Release.** Once approved, you choose when it goes live. Updates go through the same review (smaller text and data fixes can sometimes go out instantly with `eas update`).

Helpful links: [Apple: Submit your apps](https://developer.apple.com/ios/submit/) · [Apple: enrollment help](https://developer.apple.com/support/enrollment/) · [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) · [Expo: build your project for app stores](https://docs.expo.dev/deploy/build-project/)

## Renaming the app

The name lives in two places:

1. `src/constants/app-config.ts` → `name`
2. `app.json` → `name`, `slug`, `scheme`, and `ios.bundleIdentifier`

Change the bundle identifier **before** your first App Store upload. After that it's permanent for that App Store listing.

Search the [App Store](https://apps.apple.com) and the [USPTO trademark search](https://tmsearch.uspto.gov) for your final name before you commit to it.

## Disclaimer

Prices are estimates for planning only. This app is not medical or safety advice. Always follow current safe-sleep and car seat guidance.
