import fs from 'fs';
import path from 'path';

const admobConfig = JSON.parse(fs.readFileSync('admob-config.json', 'utf8'));

// Sync admob-config.json -> www/admob-config.js
fs.writeFileSync('www/admob-config.js', `window.ADMOB_CONFIG = ${JSON.stringify(admobConfig, null, 2)};\n`);

// 1. Update strings.xml with admob_app_id
const stringsPath = path.join('android', 'app', 'src', 'main', 'res', 'values', 'strings.xml');
let stringsXml = fs.readFileSync(stringsPath, 'utf8');
if (!stringsXml.includes('admob_app_id')) {
  stringsXml = stringsXml.replace(
    '</resources>',
    `    <string name="admob_app_id">${admobConfig.androidAppId}</string>\n</resources>`
  );
  fs.writeFileSync(stringsPath, stringsXml);
}

// 2. Update AndroidManifest.xml with AdMob APPLICATION_ID meta-data
const manifestPath = path.join('android', 'app', 'src', 'main', 'AndroidManifest.xml');
let manifestXml = fs.readFileSync(manifestPath, 'utf8');
if (!manifestXml.includes('com.google.android.gms.ads.APPLICATION_ID')) {
  manifestXml = manifestXml.replace(
    '<application',
    `<!-- AdMob App ID injected by configure-android.mjs -->\n    <application`
  ).replace(
    '</application>',
    `        <meta-data\n            android:name="com.google.android.gms.ads.APPLICATION_ID"\n            android:value="@string/admob_app_id" />\n    </application>`
  );
  fs.writeFileSync(manifestPath, manifestXml);
}

// 3. Ensure targetSdkVersion and compileSdkVersion are 36 (Android 16)
const varsPath = path.join('android', 'variables.gradle');
if (fs.existsSync(varsPath)) {
  let varsGradle = fs.readFileSync(varsPath, 'utf8');
  varsGradle = varsGradle
    .replace(/compileSdkVersion\s*=\s*\d+/g, 'compileSdkVersion = 36')
    .replace(/targetSdkVersion\s*=\s*\d+/g, 'targetSdkVersion = 36');
  fs.writeFileSync(varsPath, varsGradle);
}

// 4. Release Keystore signing appended cleanly at end of app/build.gradle
const keystorePath = process.env.KEYSTORE_PATH;
if (keystorePath && fs.existsSync(keystorePath)) {
  const appGradlePath = path.join('android', 'app', 'build.gradle');
  const appGradle = fs.readFileSync(appGradlePath, 'utf8');
  if (!appGradle.includes('signingConfigs')) {
    const signingAppendix = `

android {
    signingConfigs {
        release {
            storeFile file(System.getenv("KEYSTORE_PATH"))
            storePassword System.getenv("KEYSTORE_PASSWORD")
            keyAlias System.getenv("KEY_ALIAS")
            keyPassword System.getenv("KEY_PASSWORD")
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}
`;
    fs.appendFileSync(appGradlePath, signingAppendix);
    console.log('Release signing configured from environment secrets.');
  }
}

console.log('Android + AdMob configuration complete!');
// 5. Set registered package name, versionCode and versionName
const gradleFile = path.join('android', 'app', 'build.gradle');
if (fs.existsSync(gradleFile)) {
  let gradle = fs.readFileSync(gradleFile, 'utf8');
  gradle = gradle
    .replace(/namespace\s+"[^"]+"/, 'namespace "com.orbittap.game"')
    .replace(/applicationId\s+"[^"]+"/, 'applicationId "com.orbittap.game"')
    .replace(/versionCode\s+\d+/, 'versionCode 3')
    .replace(/versionName\s+"[^"]+"/, 'versionName "1.0.2"');
  fs.writeFileSync(gradleFile, gradle);
}
