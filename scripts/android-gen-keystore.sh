#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
JAVA_BIN="/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home/bin"
KEYTOOL="keytool"
if [[ -x "${JAVA_BIN}/keytool" ]]; then
  KEYTOOL="${JAVA_BIN}/keytool"
fi

KEYSTORE_PATH="${KEYSTORE_PATH:-${HOME}/keys/watermark-upload-key.jks}"
KEY_ALIAS="${KEY_ALIAS:-upload}"
KEY_DNAME="${KEY_DNAME:-CN=Watermark Studio, OU=Mobile, O=Shanghai Glosc Technology Co., Ltd, L=Shanghai, S=Shanghai, C=CN}"
PROPS_PATH="${ROOT_DIR}/src-tauri/gen/android/keystore.properties"

if [[ -f "${KEYSTORE_PATH}" ]]; then
  echo "Error: Keystore already exists at ${KEYSTORE_PATH}" >&2
  echo "Refusing to overwrite an existing upload key. If you want to reuse it, configure ${PROPS_PATH} manually." >&2
  exit 1
fi

mkdir -p "$(dirname "${KEYSTORE_PATH}")"

echo "Generating Android upload keystore..."
echo "  Path : ${KEYSTORE_PATH}"
echo "  Alias: ${KEY_ALIAS}"
echo ""

"${KEYTOOL}" -genkeypair -v \
  -keystore "${KEYSTORE_PATH}" \
  -storetype PKCS12 \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000 \
  -alias "${KEY_ALIAS}" \
  -dname "${KEY_DNAME}"

echo ""
echo "Now enter the same keystore/key passwords to write ${PROPS_PATH} (git-ignored):"
read -rsp "Store password: " STORE_PASS
echo ""
read -rsp "Key password (press Enter if same as store password): " KEY_PASS
echo ""
if [[ -z "${KEY_PASS}" ]]; then
  KEY_PASS="${STORE_PASS}"
fi

umask 077
cat > "${PROPS_PATH}" <<EOF
storeFile=${KEYSTORE_PATH}
keyAlias=${KEY_ALIAS}
storePassword=${STORE_PASS}
keyPassword=${KEY_PASS}
EOF
chmod 600 "${PROPS_PATH}"

echo ""
echo "Wrote ${PROPS_PATH} (chmod 600)."
echo "Certificate fingerprints (save for Play Console App Signing verification):"
"${KEYTOOL}" -list -v -keystore "${KEYSTORE_PATH}" -alias "${KEY_ALIAS}" -storepass "${STORE_PASS}" | grep -E "SHA1:|SHA256:" || true
echo ""
echo "IMPORTANT: Back up ${KEYSTORE_PATH} and its passwords in a password manager. Losing this key prevents future Google Play updates."
