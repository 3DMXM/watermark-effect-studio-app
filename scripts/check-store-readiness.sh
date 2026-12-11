#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "${ROOT_DIR}"

FAIL_COUNT=0
ACTION_COUNT=0

pass() { printf "  [OK]              %s\n" "$1"; }
fail() { printf "  [FAIL]            %s\n" "$1"; FAIL_COUNT=$((FAIL_COUNT + 1)); }
action() { printf "  [ACTION REQUIRED] %s\n" "$1"; ACTION_COUNT=$((ACTION_COUNT + 1)); }

echo "=== 1. Version & Identity Consistency ==="
PKG_VER="$(node -p "require('./package.json').version")"
TAURI_VER="$(node -p "require('./src-tauri/tauri.conf.json').version")"
TAURI_ID="$(node -p "require('./src-tauri/tauri.conf.json').identifier")"
IOS_BUILD="$(node -p "require('./src-tauri/tauri.conf.json').bundle.iOS.bundleVersion")"
IOS_TEAM="$(node -p "require('./src-tauri/tauri.conf.json').bundle.iOS.developmentTeam || ''")"
ANDROID_VC="$(node -p "require('./src-tauri/tauri.conf.json').bundle.android.versionCode")"
CARGO_VER="$(awk -F'"' '/^version =/{print $2; exit}' src-tauri/Cargo.toml)"
ANDROID_PROP_VER="$(awk -F'=' '/^tauri\.android\.versionName=/{print $2}' src-tauri/gen/android/app/tauri.properties)"
ANDROID_PROP_VC="$(awk -F'=' '/^tauri\.android\.versionCode=/{print $2}' src-tauri/gen/android/app/tauri.properties)"

if [[ "${PKG_VER}" == "${TAURI_VER}" && "${TAURI_VER}" == "${CARGO_VER}" && "${TAURI_VER}" == "${ANDROID_PROP_VER}" ]]; then
  pass "Version aligned at ${TAURI_VER} (iOS build=${IOS_BUILD}, Android versionCode=${ANDROID_VC}/${ANDROID_PROP_VC})"
else
  fail "Version mismatch: package.json=${PKG_VER}, tauri.conf.json=${TAURI_VER}, Cargo.toml=${CARGO_VER}, tauri.properties=${ANDROID_PROP_VER}"
fi

if [[ "${TAURI_ID}" == "com.gloscai.watermark" ]]; then
  pass "Application/Bundle ID is ${TAURI_ID}"
else
  fail "Unexpected identifier: ${TAURI_ID}"
fi

echo ""
echo "=== 2. iOS App Store Readiness ==="
if [[ -n "${IOS_TEAM}" ]] && grep -q "DEVELOPMENT_TEAM = ${IOS_TEAM};" src-tauri/gen/apple/watermark-studio.xcodeproj/project.pbxproj; then
  pass "iOS DEVELOPMENT_TEAM configured (${IOS_TEAM})"
else
  fail "iOS DEVELOPMENT_TEAM missing in tauri.conf.json or project.pbxproj"
fi

if [[ -f "src-tauri/gen/apple/watermark-studio_iOS/PrivacyInfo.xcprivacy" ]] && grep -q "PrivacyInfo.xcprivacy in Resources" src-tauri/gen/apple/watermark-studio.xcodeproj/project.pbxproj; then
  pass "PrivacyInfo.xcprivacy present and bundled in Xcode Resources"
else
  fail "PrivacyInfo.xcprivacy missing or not bundled in Xcode Resources"
fi

if [[ -f "src-tauri/gen/apple/watermark-studio_iOS/en.lproj/InfoPlist.strings" && -f "src-tauri/gen/apple/watermark-studio_iOS/zh-Hans.lproj/InfoPlist.strings" ]]; then
  pass "Localized InfoPlist.strings (en & zh-Hans) present"
else
  fail "Missing localized InfoPlist.strings for en or zh-Hans"
fi

if grep -A1 "ITSAppUsesNonExemptEncryption" src-tauri/gen/apple/watermark-studio_iOS/Info.plist | grep -q "<false/>"; then
  pass "ITSAppUsesNonExemptEncryption = false"
else
  fail "ITSAppUsesNonExemptEncryption not set to false in Info.plist"
fi

if find src-tauri/gen/apple/Assets.xcassets/AppIcon.appiconset -name '*.png' -exec sips -g hasAlpha {} \; | grep -q 'hasAlpha: yes'; then
  fail "iOS AppIcons still contain alpha channel (ITMS-90717)"
else
  pass "All 18 iOS AppIcon PNGs are opaque RGB (hasAlpha: no)"
fi

if grep -q "<string>app-store-connect</string>" src-tauri/gen/apple/ExportOptions.plist; then
  pass "ExportOptions.plist configured for app-store-connect"
else
  fail "ExportOptions.plist is not set to app-store-connect"
fi

echo ""
echo "=== 3. Google Play / Android Readiness ==="
if grep -q "READ_MEDIA_IMAGES" src-tauri/gen/android/app/src/main/AndroidManifest.xml; then
  fail "AndroidManifest.xml still requests READ_MEDIA_IMAGES"
else
  pass "AndroidManifest.xml avoids unnecessary READ_MEDIA_IMAGES permission"
fi

if grep -q "LEANBACK_LAUNCHER" src-tauri/gen/android/app/src/main/AndroidManifest.xml; then
  fail "AndroidManifest.xml still declares LEANBACK_LAUNCHER"
else
  pass "AndroidManifest.xml has no unintended Android TV LEANBACK_LAUNCHER"
fi

if [[ -f "src-tauri/gen/android/app/src/main/res/values-zh/strings.xml" ]]; then
  pass "Android localized strings (default EN + values-zh) present"
else
  fail "Missing values-zh/strings.xml"
fi

if grep -q 'signingConfigs' src-tauri/gen/android/app/build.gradle.kts; then
  pass "build.gradle.kts configured with release signingConfigs support"
else
  fail "build.gradle.kts missing release signingConfigs"
fi

echo ""
echo "=== 4. Store Assets & Legal Web Pages ==="
for f in \
  "store-assets/app-store/icon-1024.png" \
  "store-assets/google-play/icon-512.png" \
  "store-assets/google-play/feature-graphic-1024x500.png" \
  "website/dist/en/privacy/index.html" \
  "website/dist/zh/privacy/index.html" \
  "website/dist/en/support/index.html" \
  "website/dist/zh/support/index.html"; do
  if [[ -f "$f" ]]; then
    pass "Exists: $f"
  else
    fail "Missing: $f"
  fi
done

echo ""
echo "=== 5. Local Credentials & Certificates (User-Managed) ==="
if [[ -f "src-tauri/gen/android/keystore.properties" ]]; then
  pass "src-tauri/gen/android/keystore.properties found"
else
  action "Run 'yarn android:keystore' to generate your Google Play upload keystore"
fi

if security find-identity -v -p codesigning 2>/dev/null | grep -q "Apple Distribution"; then
  pass "Apple Distribution certificate found in macOS Keychain"
else
  action "Install Apple Distribution certificate in Keychain / sign into Xcode Accounts"
fi

if ls ~/Library/MobileDevice/Provisioning\ Profiles/*.mobileprovision >/dev/null 2>&1; then
  pass "iOS provisioning profile(s) found in ~/Library/MobileDevice/Provisioning Profiles"
else
  action "Ensure Xcode automatic signing can fetch provisioning profiles (or download from developer.apple.com)"
fi

echo ""
echo "Summary: failures=${FAIL_COUNT}, action_required=${ACTION_COUNT}"
if [[ "${FAIL_COUNT}" -gt 0 ]]; then
  exit 1
fi
