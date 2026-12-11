# 双端应用商店发布总览（Google Play & Apple App Store）

本文档整理了 **水印工坊（Watermark Effect Studio）** 发布至 **Google Play Console** 与 **Apple App Store Connect** 所需的全部工程配置、视觉素材、合规问答与打包上传流程。

---

## 1. 应用身份与版本信息

| 项目 | 值 |
|---|---|
| 中文名称 | 水印工坊 |
| 英文名称 | Watermark Studio / Watermark Effect Studio |
| Bundle ID / Application ID | `com.gloscai.watermark` |
| 版本号 (`version`) | `1.0.0` |
| iOS Build (`bundleVersion`) | `1` |
| Android `versionCode` | `1` |
| Apple Development Team | `SX9SSB25J4` (`Shanghai Glosc Technology Co., Ltd`) |
| 最低系统要求 | iOS `17.0+` / Android `7.0+ (minSdk 24, targetSdk 37)` |
| 隐私政策 URL（中 / 英） | `https://watermark.gloscai.com/zh/privacy/` / `https://watermark.gloscai.com/en/privacy/` |
| 技术支持 URL（中 / 英） | `https://watermark.gloscai.com/zh/support/` / `https://watermark.gloscai.com/en/support/` |
| 开源仓库 | `https://github.com/anzhe7228/watermark-effect-studio` |

---

## 2. 仓库内已完成的商店合规整改

- **iOS 合规与签名**
  - 已补充 `src-tauri/gen/apple/watermark-studio_iOS/PrivacyInfo.xcprivacy`（声明零追踪、零数据收集及 Required Reason API 用途 `C617.1` / `CA92.1` / `E174.1`）。
  - 已剥离 `src-tauri/gen/apple/Assets.xcassets/AppIcon.appiconset/` 下全部 18 张图标的 Alpha 透明通道（避免 `ITMS-90717` 拒审）。
  - 已配置 `en.lproj/InfoPlist.strings` 与 `zh-Hans.lproj/InfoPlist.strings` 双语应用名及相册/相机权限说明。
  - 已配置 `ITSAppUsesNonExemptEncryption = false`，`DEVELOPMENT_TEAM = SX9SSB25J4`，`ExportOptions.plist` 为 `app-store-connect`。
- **Google Play 合规与签名**
  - 已从 `AndroidManifest.xml` 移除 `READ_MEDIA_IMAGES`（使用系统 Photo Picker，避免照片与视频权限政策拒审）与不必要的 Android TV `LEANBACK_LAUNCHER`。
  - 已配置 `values/strings.xml`（英文默认 `Watermark Studio`）与 `values-zh/strings.xml`（中文 `水印工坊`）。
  - 已在 `src-tauri/gen/android/app/build.gradle.kts` 配置 release 签名支持（自动读取 `src-tauri/gen/android/keystore.properties` 或 CI 环境变量）。
- **视觉与网页法律页面**
  - 已生成商店素材：`store-assets/app-store/icon-1024.png`、`store-assets/google-play/icon-512.png`、`store-assets/google-play/feature-graphic-1024x500.png`。
  - 已在 `website/` 新增 `/<lang>/privacy/` 与 `/<lang>/support/` 页面，并通过 `prerender-seo.mjs` 生成静态 `<noscript>` HTML 供商店审核爬虫直接抓取。

---

## 3. 发布执行顺序（Runbook）

1. **先部署更新后的官网 (`website/dist/`)**：
   确保 `https://watermark.gloscai.com/zh/privacy/`、`https://watermark.gloscai.com/en/privacy/`、`https://watermark.gloscai.com/zh/support/`、`https://watermark.gloscai.com/en/support/` 已可公开访问并返回 `200 OK`。
2. **运行商店发布前体检**：
   ```bash
   yarn check:store
   ```
3. **Google Play 打包**：
   - 首次发布先生成签名密钥库（仅需执行一次并妥善备份）：
     ```bash
     yarn android:keystore
     ```
   - 构建并校验签名 `.aab`：
     ```bash
     yarn release:android
     ```
   - 详细上传与表单填写见 [google-play.md](./google-play.md)。
4. **iOS App Store 打包**：
   - 直接构建并导出 `.ipa`：
     ```bash
     yarn release:ios
     ```
   - 或打 `.xcarchive` / 打开 Xcode Organizer 归档分发：
     ```bash
     yarn release:ios --archive
     # 或
     yarn release:ios --open
     ```
   - 详细上传与审核填写见 [app-store.md](./app-store.md)。

---

## 4. 后续版本迭代（Bump Checklist）

每次发布新版本前，请同步递增以下 4 个位置的版本号与构建号：

1. `package.json` -> `"version"`
2. `src-tauri/Cargo.toml` -> `version`
3. `src-tauri/tauri.conf.json` -> `"version"`、`"bundle.iOS.bundleVersion"`（每次上传必须严格递增）、`"bundle.android.versionCode"`（每次上传必须严格递增）
4. `src-tauri/gen/apple/project.yml` -> `CFBundleShortVersionString` 与 `CFBundleVersion`（修改后在 `src-tauri/gen/apple` 下执行 `xcodegen generate`）
