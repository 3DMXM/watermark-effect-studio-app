#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "${ROOT_DIR}"

MODE="${1:-ipa}"
APPLE_DIR="${ROOT_DIR}/src-tauri/gen/apple"
XCODE_PROJECT="${APPLE_DIR}/watermark-studio.xcodeproj"
ARCHIVE_PATH="${APPLE_DIR}/build/WatermarkStudio.xcarchive"
IPA_PATH="${APPLE_DIR}/build/arm64/WatermarkStudio.ipa"

echo "[1/3] Running iOS store pre-flight checks..."
if find "${APPLE_DIR}/Assets.xcassets/AppIcon.appiconset" -name '*.png' -exec sips -g hasAlpha {} \; | grep -q 'hasAlpha: yes'; then
  echo "Error: One or more iOS AppIcon PNGs still contain an alpha channel. Run 'python3 scripts/generate-icons.py' first." >&2
  exit 1
fi

if [[ ! -f "${APPLE_DIR}/watermark-studio_iOS/PrivacyInfo.xcprivacy" ]]; then
  echo "Error: Missing PrivacyInfo.xcprivacy in ${APPLE_DIR}/watermark-studio_iOS/" >&2
  exit 1
fi

echo "[2/3] Syncing web bundle into app-dist..."
yarn sync:app

case "${MODE}" in
  --open)
    echo "[3/3] Building & opening Xcode project (use Product -> Archive -> Distribute App)..."
    exec bash "${ROOT_DIR}/scripts/tauri-ios.sh" build --open
    ;;
  --archive)
    echo "[3/3] Creating Xcode Archive at ${ARCHIVE_PATH}..."
    export DEVELOPER_DIR="/Applications/Xcode.app/Contents/Developer"
    rm -rf "${ARCHIVE_PATH}"
    xcodebuild archive \
      -project "${XCODE_PROJECT}" \
      -scheme "watermark-studio_iOS" \
      -configuration release \
      -destination "generic/platform=iOS" \
      -archivePath "${ARCHIVE_PATH}" \
      -allowProvisioningUpdates
    echo ""
    echo "Archive created: ${ARCHIVE_PATH}"
    echo "Open in Xcode Organizer to validate and upload to App Store Connect:"
    echo "  open \"${ARCHIVE_PATH}\""
    ;;
  ipa|--ipa)
    echo "[3/3] Building signed IPA via Tauri iOS (app-store-connect)..."
    bash "${ROOT_DIR}/scripts/tauri-ios.sh" build --export-method app-store-connect
    echo ""
    if [[ -f "${IPA_PATH}" ]]; then
      echo "IPA ready: ${IPA_PATH}"
    else
      echo "Build finished. Check ${APPLE_DIR}/build/ for generated .ipa/.xcarchive."
    fi
    echo "Upload via Transporter app, Xcode Organizer, or:"
    echo "  xcrun altool --upload-app --type ios --file \"${IPA_PATH}\" --apiKey \"\$APPLE_API_KEY_ID\" --apiIssuer \"\$APPLE_API_ISSUER\""
    ;;
  *)
    echo "Usage: $0 [ipa|--archive|--open]" >&2
    exit 1
    ;;
esac
