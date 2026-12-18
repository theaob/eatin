# Eat In for Android

The game wrapped in a full-screen WebView app that turns with the phone
(package `com.onurbaykal.eatin`, Android 7.0+). The game runs offline: three.js
r128 and the two fonts are bundled. The network is only used for ads and
Google Play Games.

## Ads

AdMob, through the Google Mobile Ads SDK:

- a banner at the bottom of the screen whenever you're not playing (menu,
  results, panels); the menus get extra bottom padding so nothing hides under it
- an interstitial when leaving the results screen, after every 2nd round and at
  most once per 150 s (`AD_EVERY` and `AD_GAP` in `../index.html`)
- rewarded ads, only shown when one is loaded: a "+N more coins" button on the
  results screen that doubles the round's coins, and one revive per Battle round
  when you're swallowed. Revived rounds pay coins but skip the leaderboard
  records. A rewarded view also resets the interstitial timer. The page asks
  `EatInAds.rewardedReady(place)` / `showRewarded(place)` and hears back through
  `window.eatInAds.rewarded(place, earned)`
- Google's consent form (UMP) where the law needs one, and an "Ad privacy"
  button on the menu when users must be able to change their choice

Release builds use the real AdMob IDs in `app/src/main/res/values/ads.xml`
(publisher `pub-3615836489279250`). Debug builds use Google's public **test
IDs** from `app/src/debug/res/values/ads.xml`, so testing never shows or taps a
live ad (AdMob can suspend an account for that). The file also holds the three
rewarded units: double coins and Battle revive are live (see below); free booster
waits until boosters exist. `app-ads.txt` on theaob.github.io needs the line
`google.com, pub-3615836489279250, DIRECT, f08c47fec0942fa0`. The page talks to the app
through `window.EatInAds` (in `MainActivity.java`); in a browser that object is
missing and the game has no ads.

## Google Play Games

Play Games Services v2 gives the app automatic sign-in, leaderboards and
achievements. The page talks to it through `window.EatInGames` (the `Games`
class in `MainActivity.java`) and hears back through
`window.eatInGames.status(signedIn, name)`; in a browser that object is missing
and nothing changes. In the app, the menu's **Leaders** button opens the Play
Games leaderboards and **Awards** opens the achievements. A player who isn't
signed in is asked to sign in when they tap either one.

Play Games stays **off** until `app/src/main/res/values/games-ids.xml` holds a
real project ID, so builds with the placeholder file behave as before.

Achievements and scores are worked out from the saved progress (`ACHIEVEMENTS`,
`STEPPED` and `BOARDS` in `../index.html`), and the page re-sends them after
every sign-in and every round, so progress from before sign-in is not lost.

### Set it up in Play Console

1. **Create the game.** Play Console > Eat In > Grow users > Play Games
   Services > Setup and management > Configuration. Choose "No, my game
   doesn't use Google APIs", name it Eat In, and create it. This makes a
   Google Cloud project for it.
2. **OAuth consent screen.** The configuration page links to the Cloud
   project; fill in the OAuth consent screen there (app name, support email,
   `https://theaob.github.io/eatin/privacy.html` as the privacy policy) and
   publish it.
3. **Credentials.** Back on the configuration page, add an Android credential
   for `com.onurbaykal.eatin` once for each key that signs a build you want
   Play Games to work in. Each needs the key's SHA-1, and a key missing here
   makes sign-in fail silently:
   - **App signing key** (what users install from Play): copy its SHA-1 from
     Test and release > App integrity > App signing.
   - **Upload key** (`signing/upload-keystore.jks`, alias `upload`):
     `C0:1E:EA:8E:00:CC:24:A8:9E:08:2E:C8:65:6F:97:34:CF:11:4D:F9`
   - **Debug key** (`debug.keystore`, for side-loaded test APKs):
     `B1:BE:DB:92:1C:29:D2:93:6A:9C:54:A5:BF:6A:DE:CA:87:4D:3E:DB`

   You can get any of these again with
   `keytool -list -v -keystore <file>`.
4. **Leaderboards.** Under Leaderboards, create these five with exactly these
   names (the name decides the resource name the app looks up):

   | Name | Score format | Order | Score sent |
   | --- | --- | --- | --- |
   | Classic | Numeric, 0 decimals | Larger is better | best Classic score |
   | Clean up | Numeric, 0 decimals | Larger is better | best Clean-up score |
   | Battle | Numeric, 0 decimals | Larger is better | best Battle score |
   | Daily city | Numeric, 0 decimals | Larger is better | every Daily city round |
   | Widest hole | Numeric, **1 decimal** | Larger is better | widest hole in m (sent as tenths) |

   Leaders opens the list of all five. Play Games keeps daily, weekly and
   all-time views of each board; its "today" resets at midnight Pacific
   time, while the Daily city changes at midnight UTC.
5. **Achievements.** Under Achievements, press **Import achievements** and
   upload `eatin-achievements.zip`. It holds all 21 achievements with their
   icons (925 of the 1000 points), and they arrive as drafts.
   `play-games/` makes the zip: `node render.js icons` draws the 512x512
   icons, then `python3 achievements.py icons` writes the zip. The list lives
   in `achievements.py`; a new achievement also needs an entry in
   `ACHIEVEMENTS` or `STEPPED` in `../index.html` and in `games-ids.xml`.

   | Name | Description | Type | Points |
   | --- | --- | --- | --- |
   | First round | Finish your first round. | Standard | 5 |
   | Winner | Win a round. | Standard | 10 |
   | Last hole standing | Win a Battle. | Standard | 30 |
   | Spotless | Finish a Clean-up. | Standard | 30 |
   | Black hole | Grow 20 m wide. | Standard | 25 |
   | Supermassive | Grow 40 m wide. | Standard | 60 |
   | High score | Score 10000 points in one round. | Standard | 50 |
   | Combo master | Reach a 40 combo. | Standard | 40 |
   | Sightseer | Swallow a landmark. | Standard | 30 |
   | Golden snack | Swallow a golden object. | Standard | 20 |
   | Rival eater | Swallow a rival hole. | Standard | 20 |
   | World tour | Play on every map. | Standard | 40 |
   | New look | Buy a skin. | Standard | 15 |
   | Solid gold | Buy the Solid gold skin. | Standard | 75 |
   | Collector | Fill your whole collection book. | Standard | 100 |
   | Regular | Play 50 rounds. | Incremental, 50 steps | 50 |
   | Bottomless | Swallow 10000 things. | Incremental, 10000 steps | 75 |
   | Challenger | Finish 30 daily challenges. | Incremental, 30 steps | 60 |
   | On a roll | Play 7 days in a row. | Standard | 50 |
   | Devoted | Play 30 days in a row. | Standard | 100 |
   | Weekly winner | Finish a weekly event goal. | Standard | 40 |

   Published achievements can't be deleted, and their type can't change.

6. **IDs into the app.** On the configuration page press **Get resources**,
   copy the Android XML, paste it over `app/src/main/res/values/games-ids.xml`
   and push. Check the names in it match the placeholder file.
7. **Testers, then publish.** Add your Google account under Testers so you
   can sign in before the Play Games project is published. When it all works,
   Review and publish the Play Games project (separately from the app
   release).


This is a normal Gradle project. Google's Maven repository is needed for the
Android plugin and the ads SDK, so it builds anywhere except Claude's cloud
container, which can't reach it.

- **GitHub Actions** (`.github/workflows/android.yml`) builds on every push that
  touches the game or `android/`. The run's artifact holds `app-debug.apk`
  (signed with the runner's own debug key) and `app-release.aab` (unsigned).
  Pushes (not pull requests) also replace the `android-latest` pre-release on
  GitHub with the same two files, which is the easiest way to get the APK onto
  a phone. That APK has a different key from earlier builds, so uninstall the
  old app first, or re-sign it with `debug.keystore` as below.
- **Locally** with JDK 17 and the Android SDK (or Android Studio):
  `./gradlew assembleDebug bundleRelease`.

`sync.py` runs as part of the build: it copies `../index.html` into
`app/src/main/assets/` and swaps the three.js CDN script and Google Fonts link
for the bundled copies in `vendor/`. Pass `-PversionCode=N -PversionName=X` to
set the version; CI uses 100 plus the run number as `versionCode`, above
every old apktool build.

## Streak reminder

`Reminders.java` keeps at most one local notification waiting, for a day the player
has not played yet ("Keep your 5-day streak going"). The page decides the time
(the `reminder` object in `index.html`, near the hour the player usually starts)
and moves it on after every round through `window.EatInReminder`. The game asks
first, on the results of the third day in a row; on Android 13+ that is followed
by the system's notification permission prompt. Settings has an on/off switch.
Alarms are inexact (no exact-alarm permission) and are set again after a reboot
or an app update. Nothing is sent anywhere, so the Play data safety form doesn't
change; the privacy policy describes it.

## Signing

Keys stay out of the repo. A local build picks them up when present:

- `debug.keystore` in this folder (password `android`) signs the debug APK, so
  it installs over earlier builds and keeps saved progress
- `../signing/keystore.properties` (or `KEYSTORE_PROPS`) signs the release bundle

To sign CI output yourself:

```
java -jar uber-apk-signer.jar -a app-debug.apk --ks debug.keystore \
  --ksAlias androiddebugkey --ksPass android --ksKeyPass android
jarsigner -keystore <upload keystore> app-release.aab <alias>
```

## Layout

- `app/src/main/AndroidManifest.xml`: follows the phone rotation, full screen, notch-aware
- `app/src/main/java/com/onurbaykal/eatin/MainActivity.java`: the WebView
  activity (JS and localStorage on, sound without a tap, immersive mode, pauses
  in background), the ads and Play Games
- `app/src/main/res/`: app name, theme, launcher icon, ad IDs, Play Games IDs
- `vendor/`: three.min.js and the font files
- `app/src/main/assets/`: generated by `sync.py`, do not edit
