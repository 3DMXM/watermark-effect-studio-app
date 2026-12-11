# Apple App Store 上架指南与资料（水印工坊）

- **Bundle ID**：`com.gloscai.watermark`
- **Development Team**：`SX9SSB25J4` (`Shanghai Glosc Technology Co., Ltd`)
- **最低系统要求**：`iOS 17.0`（支持 iPhone 与 iPad）

---

## 1. Apple Developer 后台前置配置（首次上线必做）

1. 登录 [Certificates, Identifiers & Profiles](https://developer.apple.com/account/resources/identifiers/list)。
2. 检查或新建 App ID：
   - Type: **App**
   - Description: `Watermark Studio`
   - Bundle ID (Explicit): **`com.gloscai.watermark`**
   - Capabilities：无需勾选特殊付费能力（本地相册/相机/文件导出仅依赖 `Info.plist` 权限描述）。
3. 登录 [App Store Connect](https://appstoreconnect.apple.com) -> **My Apps -> `+` -> New App**：
   - Platforms: **iOS**
   - Name: `水印工坊`（或英文主语言 `Watermark Studio`，后续在各语言本地化分别设置）
   - Primary Language: **简体中文 (Simplified Chinese)** 或 **English (U.S.)**
   - Bundle ID: **`com.gloscai.watermark`**
   - SKU: `com.gloscai.watermark`
   - User Access: Full Access

---

## 2. 打包与上传 IPA / Archive

### 方式 A：命令行一键打包并导出 App Store IPA
```bash
yarn release:ios
```
默认输出位置：`src-tauri/gen/apple/build/arm64/WatermarkStudio.ipa`。

使用 `altool` 上传（需提前在 App Store Connect -> Users and Access -> Integrations 生成 API Key `.p8` 并放入 `~/.appstoreconnect/private_keys/`）：
```bash
xcrun altool --upload-app \
  --type ios \
  --file "src-tauri/gen/apple/build/arm64/WatermarkStudio.ipa" \
  --apiKey "$APPLE_API_KEY_ID" \
  --apiIssuer "$APPLE_API_ISSUER"
```
或直接将 `.ipa` 拖入 Mac App Store 的 **Transporter** 应用点击 **Deliver**。

### 方式 B：通过 Xcode Archive 上传（最直观，自动处理描述文件）
```bash
yarn release:ios --archive
# 归档完成后打开 Organizer 校验并点击 Distribute App -> App Store Connect -> Upload
open src-tauri/gen/apple/build/WatermarkStudio.xcarchive
```
或者执行 `yarn release:ios --open` 打开 Xcode，将顶部目标设备切为 **Any iOS Device (arm64)** 后点击 **Product -> Archive**。

---

## 3. App Store Connect 商品元数据（中英双语可直接复制）

### 基本信息与 URL
- **Primary Category（主类别）**：`Graphics & Design`（图形和设计）或 `Photo & Video`（摄影与录像）
- **Secondary Category（副类别）**：`Photo & Video` / `Utilities`
- **Age Rating（年龄分级）**：全部内容问卷选 **None / No** -> **`4+`**
- **Copyright（版权）**：`© 2026 Shanghai Glosc Technology Co., Ltd`
- **Privacy Policy URL（隐私政策）**：
  - 简体中文：`https://watermark.gloscai.com/zh/privacy/`
  - English：`https://watermark.gloscai.com/en/privacy/`
- **Support URL（技术支持）**：
  - 简体中文：`https://watermark.gloscai.com/zh/support/`
  - English：`https://watermark.gloscai.com/en/support/`
- **Marketing URL（营销网址，可选）**：`https://watermark.gloscai.com/zh/` / `https://watermark.gloscai.com/en/`

### 简体中文 (`zh-Hans`) 文案
- **名称（Name，≤30 字符）**：`水印工坊`
- **副标题（Subtitle，≤30 字符）**：`99款光学质感与防盗水印`
- **宣传文本（Promotional Text，≤170 字符）**：
  `纯本地离线运行的光学水印工作室！内置冰透凝霜、掐丝珐琅、日漫贴纸与 WebGL2 折光等 99 款实时滤镜，零广告零上传，保护每张原创作品。`
- **关键词（Keywords，≤100 字符，英文逗号分隔）**：
  `水印,光学滤镜,防盗水印,日漫贴纸,冰透凝霜,去白底,提取线稿,图片编辑,多图层,离线`
- **描述（Description，≤4000 字符）**：
```text
水印工坊（Watermark Effect Studio）是一款纯本地离线运行的多图层水印排版与光学滤镜创作应用，内置 99 款实时视觉质感效果，无账号登录、无广告弹窗、不上传任何图片数据。

【99 款光学质感与水印风格】
• 古风质感：冰透凝霜（双层真折射冰砖 + 碎冰晶面）、玄墨凝露、掐丝珐琅、冰感玉石、琉璃浮雕、金箔印章等。
• 稿风立体：澄波叠影（水面倒影）、仿 PS 丝缎 / 琉璃立体质感、立体浮雕高光。
• 日漫贴纸：31 款二次元流行双圈贴纸、封边描边与亮白保护效果。
• WebGL2 折光滤镜：实时光学玻璃折射、水波棱镜、色散炫光，以及「纯净颜色(白/灰度)」一键去白底提取透明遮罩。
• 全屏防盗保护：21 款斜向阵列网格与自适应平铺方案，为画稿与摄影作品提供全屏守护。

【高效多图层与填色工作台】
• 支持单色、多段渐变、画笔涂抹分色，内置多套精选 6 色方案。
• 支持图层文件夹编组、套索局部改色/擦除、黑底/白底一键提取线稿。
• 支持按当前图层或底图尺寸一键匹配画布，一键导出高清透明底 PNG 或批量套底图导出。

【隐私安全与防闪退】
• 100% 本地 Canvas 与 WebGL2 内存渲染，飞行模式下亦可完整使用。
• 本地自动保存草稿快照，支持随时恢复最近图层；导出文件自动保存至「文件 App -> 水印工坊」目录，并可一键分享保存至系统相册。
```
- **此版本的新增内容（What's New）**：
```text
水印工坊 1.0.0 正式发布：
• 完整上线 99 款实时光学与防盗水印滤镜；
• 原生适配 iPhone 与 iPad 亮暗双主题移动端工作台；
• 支持直接导出高清 PNG 至系统「文件」与批量套底图导出。
```

### English (`en-US`) 文案
- **Name (≤30 chars)**：`Watermark Studio`
- **Subtitle (≤30 chars)**：`99 Optical & Anti-Theft Marks`
- **Promotional Text (≤170 chars)**：
  `100% offline multi-layer watermark & optical shader studio. Explore 99 real-time frost, enamel, sticker & WebGL2 refraction styles with zero uploads or ads.`
- **Keywords (≤100 chars)**：
  `watermark,photo editor,optical filter,glass,refraction,sticker,anti theft,offline,transparent png`
- **Description (≤4000 chars)**：
```text
Watermark Effect Studio is an offline-first, privacy-respecting multi-layer watermark and optical filter workbench for creators, illustrators, and photographers—with 99 real-time effects, no sign-in, no ads, and zero cloud uploads.

99 REAL-TIME OPTICAL & WATERMARK STYLES
• Classical Frost & Craft: Double-layer refractive ice frost, ink dew, cloisonne enamel, frosted jade, glazed relief, and gold-foil stamps.
• Dimensional Craft & Reflections: Rippling water reflection, satin/glass bevels, and embossed highlights.
• Anime & Sticker Borders: 31 dual-ring sticker outlines with crisp white edge protection.
• WebGL2 Refraction & Background Cleanup: Real-time optical glass refraction, prism dispersion, plus one-tap white/gray background removal.
• Fullscreen Anti-Theft Grids: 21 tiled and diagonal protective layouts.

PROFESSIONAL MULTI-LAYER WORKFLOW
• Single color, multi-stop gradients, freehand brush coloring, and curated 6-color presets.
• Layer folders, lasso partial recolor/erase, one-click line-art extraction, and auto-fit canvas dimensions.
• Lossless transparent PNG export and batch watermark application across multiple photos.

100% ON-DEVICE PRIVACY
• Every shader and canvas operation runs locally on your iPhone or iPad, even offline.
• Automatic local draft snapshots prevent lost progress; exported files are saved directly to your device's Files app (WatermarkStudio -> Documents) and can be shared to Photos anytime.
```
- **What's New**：
```text
Welcome to Watermark Studio 1.0.0:
• 99 real-time optical & anti-theft watermark filters powered by Canvas & WebGL2;
• Adaptive mobile & iPad dark/light interface with multi-layer editing and batch export;
• 100% local offline processing with zero tracking.
```

---

## 4. App Privacy、加密合规与审核备注 (Review Notes)

### App Privacy（隐私问卷）
- **Do you or your third-party partners collect data from this app?** -> **`No, we do not collect data from this app`**
- 与 `PrivacyInfo.xcprivacy` 完全一致，无需声明任何追踪或数据收集类型。

### Export Compliance（出口合规）
- `Info.plist` 已设置 `ITSAppUsesNonExemptEncryption = false`，上传 Build 后系统会自动识别或勾选 **No（仅使用标准系统 HTTPS / 不涉及非豁免加密）**。

### App Review Notes（审核备注，直接复制填写）
```text
No login or account is required. All image processing and WebGL2 rendering execute 100% locally on-device with no remote server uploads, ads, or in-app purchases.

How to test core features:
1. Launch the app directly into the editor (preloaded with a sample watermark layer).
2. Tap the bottom "Effects" (效果) tab to switch among 99 optical and anti-theft filters in real time, or tap "Layers" (图层) to import a custom base image / watermark from the Photo Library or Files.
3. Tap the top-right "Export" (导出) button -> "Export PNG" (导出当前画面 PNG). Exported PNG files are saved locally to the app's Documents directory (accessible via the iOS Files app -> On My iPhone/iPad -> 水印工坊/WatermarkStudio) or can be previewed and saved directly.
```

---

## 5. 商店截图规格与采集（含 iPad）

由于工程 `Info.plist` 同时支持 **iPhone** 与 **iPad** 横竖屏，App Store Connect 提交时需至少上传以下两组尺寸截图（每组 3–6 张）：

| 设备规格 | 必填分辨率（竖屏 / 横屏） | 说明 |
|---|---|---|
| **iPhone 6.9" / 6.7"** | `1320 × 2868` 或 `1290 × 2796` | 必须上传（新版 App Store Connect 支持 6.9" 自动缩放兼容其余 iPhone） |
| **iPad 13" (6th/7th Gen)** | `2064 × 2752` 或 `2048 × 2732` | 因支持 iPad 界面方向，**必须上传 iPad 截图** |

**使用 iOS 模拟器快速截图命令**：
```bash
mkdir -p store-assets/app-store/screenshots
# 在模拟器打开对应界面后执行：
xcrun simctl io booted screenshot store-assets/app-store/screenshots/01-iphone.png
```
（可在 Xcode Simulator 中分别选择 **iPhone 16 Pro Max** 与 **iPad Pro 13-inch (M4)** 运行 `yarn tauri:ios:dev` 后截屏。）
