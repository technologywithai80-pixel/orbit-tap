# Orbit Tap — Android (.aab) & AdMob Project

यह प्रोजेक्ट आपके **Samsung Galaxy Tab S7** से सीधे **GitHub Actions** के ज़रिए Android `.apk` (टेस्टिंग के लिए) और `.aab` (Google Play Store के लिए) बनाने के लिए तैयार किया गया है।

## 1. GitHub पर कैसे अपलोड करें (Tab S7 से)
1. [github.com](https://github.com) पर लॉग-इन करें और **New repository** बनाएँ (नाम: `orbit-tap`, Public या Private)।
2. **uploading an existing file** पर क्लिक करके इस ZIP के अंदर की सारी फ़ाइलें (`.github` फ़ोल्डर सहित) अपलोड करें और **Commit changes** दबाएँ।
3. **Actions** टैब में जाएँ—वहाँ **Build Orbit Tap Android (.aab & .apk)** अपने आप चलना शुरू हो जाएगा।
4. 3–5 मिनट बाद बिल्ड पूरा होने पर नीचे **Artifacts** में से `orbit-tap-debug-apk` और `orbit-tap-release-aab` डाउनलोड कर लें।

## 2. असली Google AdMob IDs कैसे जोड़ें
जब आपका AdMob अकाउंट तैयार हो जाए, तो `admob-config.json` फ़ाइल खोलकर ये 3 चीज़ें बदल दें:
- `androidAppId`: अपनी असली AdMob App ID (`ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY`)
- `rewardedAdUnitId`: अपनी असली Rewarded Ad Unit ID (`ca-app-pub-XXXXXXXXXXXXXXXX/ZZZZZZZZZZ`)
- `isTesting`: `false`

## 3. Play Store के लिए Signed .aab (बाद का स्टेप)
Play Console पर अपलोड करने से पहले GitHub Repo की **Settings > Secrets and variables > Actions** में `SIGNING_KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, और `KEY_PASSWORD` जोड़ने होंगे, जिससे `.aab` डिजिटल रूप से साइन हो जाएगा।
