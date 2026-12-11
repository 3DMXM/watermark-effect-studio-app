#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "${ROOT_DIR}"

PROPS_PATH="${ROOT_DIR}/src-tauri/gen/android/keystore.properties"
AAB_PATH="${ROOT_DIR}/src-tauri/gen/android/app/build/outputs/bundle/universalRelease/app-universal-release.aab"
JAVA_HOME="/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home"
JARSIGNER="jarsigner"
if [[ -x "${JAVA_HOME}/bin/jarsigner" ]]; then
  JARSIGNER="${JAVA_HOME}/bin/jarsigner"
fi

has_env_signing=false
if [[ -n "${ANDROID_KEYSTORE_PATH:-}" && -n "${ANDROID_KEY_ALIAS:-}" && ( -n "${ANDROID_STORE_PASSWORD:-}" || -n "${ANDROID_KEY_PASSWORD:-}" ) ]]; then
  if [[ ! -f "${ANDROID_KEYSTORE_PATH}" ]]; then
    echo "Error: ANDROID_KEYSTORE_PATH does not exist: ${ANDROID_KEYSTORE_PATH}" >&2
    exit 1
  fi
  has_env_signing=true
fi

if [[ ! -f "${PROPS_PATH}" && "${has_env_signing}" != "true" ]]; then
  echo "Error: Android release signing is not configured." >&2
  echo "Run 'yarn android:keystore' to generate an upload keystore and ${PROPS_PATH}," >&2
  echo "or export ANDROID_KEYSTORE_PATH, ANDROID_KEY_ALIAS, ANDROID_STORE_PASSWORD, ANDROID_KEY_PASSWORD." >&2
  exit 1
fi

echo "[1/3] Syncing web bundle into app-dist..."
yarn sync:app

echo "[2/3] Building signed Android App Bundle (AAB)..."
bash "${ROOT_DIR}/scripts/tauri-android.sh" build --aab

if [[ ! -f "${AAB_PATH}" ]]; then
  echo "Error: Expected AAB not found at ${AAB_PATH}" >&2
  exit 1
fi

echo "[3/3] Verifying AAB signature..."
"${JARSIGNER}" -verify -verbose -certs "${AAB_PATH}" >/dev/null
SIZE_BYTES="$(stat -f%z "${AAB_PATH}" 2>/dev/null || stat -c%s "${AAB_PATH}")"
echo ""
echo "Android release AAB ready for Google Play:"
echo "  File: ${AAB_PATH}"
echo "  Size: $((SIZE_BYTES / 1024 / 1024)) MB (${SIZE_BYTES} bytes)"
