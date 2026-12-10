#!/usr/bin/env bash
set -euo pipefail

export JAVA_HOME="/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home"
export ANDROID_HOME="/Users/xiaom/Library/Android/sdk"
export NDK_HOME="/Users/xiaom/Library/Android/sdk/ndk/29.0.13846066"
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/platform-tools:$PATH"

exec yarn tauri android "$@"
