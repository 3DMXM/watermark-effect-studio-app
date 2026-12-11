# Google Play 上架指南与资料（水印工坊）

- **Application ID**：`com.gloscai.watermark`
- **发布包格式**：Android App Bundle (`.aab`)
- **最低 / 目标 API**：`minSdk 24` (Android 7.0) / `targetSdk 37`

---

## 1. 生成密钥库与构建 AAB

### 1.1 生成 Upload Keystore（仅首次需要）
```bash
yarn android:keystore
```
默认生成在 `~/keys/watermark-upload-key.jks`，并自动写入受 `.gitignore` 保护的 `src-tauri/gen/android/keystore.properties`。
> **重要**：请立即将 `.jks` 文件及密码备份到密码管理器或离线安全介质；丢失密钥库将无法更新 Google Play 应用（或需联系 Google Play 支持重置 Upload Key）。

### 1.2 构建并签名 `.aab`
```bash
yarn release:android
```
产物路径：
`src-tauri/gen/android/app/build/outputs/bundle/universalRelease/app-universal-release.aab`

---

## 2. 商店详情文案（可直接复制粘贴）

### 简体中文 (`zh-CN`)
- **应用名称（≤30 字符）**：`水印工坊 - 99款光学质感水印工作室`
- **简短说明（≤80 字符）**：`100% 本地离线多图层水印与光学滤镜工作室：冰透凝霜、掐丝珐琅、日漫贴纸、WebGL2 折光，零上传保护隐私。`
- **完整说明（≤4000 字符）**：
```text
水印工坊（Watermark Effect Studio）是一款专注于高质量创作与图片版权保护的纯本地离线多图层水印工作室，内置 99 款实时光学质感与防盗水印滤镜，无需注册、零广告、不上传任何图片到服务器。

【核心亮点】
• 99 款实时光学质感与水印效果
  - 古风质感：冰透凝霜（双层真折射冰砖与碎冰晶面）、玄墨凝露、掐丝珐琅、冰感玉石、琉璃浮雕、金箔印章等。
  - 稿风 / 立体：澄波叠影（水面倒影）、仿 PS 丝缎/琉璃立体质感、立体浮雕高光。
  - 日漫贴纸：流行双圈贴纸效果、多层封边圈与亮白保护等 31 款二次元常用风格。
  - GPU 折光滤镜：实时 WebGL2 光学玻璃折射、水波棱镜、色散炫光，以及「纯净颜色(白/灰度)」一键去白底提取透明遮罩。
  - 全屏防盗保护：斜向阵列防盗网格、自适应间距平铺等 21 款全屏守护方案。

• 自由填色与多图层编辑
  - 支持单色、多段渐变、画笔自由涂抹分色，内置多套精选 6 色预设方案。
  - 支持多图层文件夹编组、套索局部改色/擦除、黑底/白底一键提取线稿、按图层或底图尺寸一键匹配画布。
  - 支持批量套底图导出与透明底高清 PNG 导出。

• 100% 本地运算 · 防闪退草稿恢复
  - 所有图像与滤镜计算均在设备本地内存完成，断网亦可完整使用。
  - 内置本地 IndexedDB 自动草稿快照，支持一键恢复最近图层，降低高分辨率处理时的意外丢失风险。
```
- **版本更新说明（≤500 字符）**：
```text
水印工坊 v1.0.0 正式上线：
• 完整集成 99 款光学与防盗水印滤镜、多图层分组与 WebGL2 实时渲染；
• 支持原图 / 模糊底图 / 透明底输出及批量套底图导出；
• 100% 本地离线运行，无需登录，无广告追踪。
```

### English (`en-US`)
- **App Name (≤30 chars)**：`Watermark Studio`
- **Short Description (≤80 chars)**：`100% offline multi-layer watermark & 99 optical shader filters. Zero uploads.`
- **Full Description (≤4000 chars)**：
```text
Watermark Effect Studio is an offline-first, privacy-focused multi-layer watermark and optical filter studio featuring 99 real-time effects—no accounts, no ads, and zero remote image uploads.

KEY FEATURES
• 99 Real-Time Optical & Watermark Styles
  - Classical Frost & Craft: True double-layer refraction ice frost, ink dew, cloisonne enamel, frosted jade, glazed relief, and gold-foil stamps.
  - 3D Relief & Reflections: Rippling water reflection, satin/glass bevels, and dimensional highlights.
  - Anime & Sticker Borders: 31 popular dual-ring sticker styles with clean outer outlines.
  - WebGL2 Refraction & Cleanup: Real-time glass refraction, prism dispersion, plus one-tap white/gray background removal for clean transparent overlays.
  - Fullscreen Anti-Theft Grids: 21 tiled and diagonal protective watermark layouts.

• Smart Multi-Layer & Gradient Workflow
  - Single-color, multi-stop gradient, and freehand brush coloring with curated 6-color palettes.
  - Layer folders, lasso partial recolor/erase, one-click line-art extraction, and auto-fit canvas sizing.
  - Export crisp transparent PNGs or batch-apply your watermark setup across multiple photos.

• 100% On-Device Privacy & Crash Recovery
  - All Canvas and WebGL2 rendering executes locally on your device—even in Airplane Mode.
  - Automatic local IndexedDB draft snapshots let you recover your layers anytime.
```
- **Release Notes (≤500 chars)**：
```text
Initial release of Watermark Studio v1.0.0:
• 99 real-time optical & anti-theft watermark filters powered by Canvas & WebGL2;
• Multi-layer editing, gradient/brush coloring, and transparent PNG / batch export;
• 100% local offline processing with zero ads or data collection.
```

---

## 3. 视觉素材清单与截图采集

| 素材项 | 要求尺寸 | 仓库内路径 / 说明 |
|---|---|---|
| 应用图标 | `512 × 512` PNG (32-bit, ≤1MB) | `store-assets/google-play/icon-512.png`（已生成） |
| 置顶大图 (Feature Graphic) | `1024 × 500` PNG / JPG | `store-assets/google-play/feature-graphic-1024x500.png`（已生成） |
| 手机截图 (Phone Screenshots) | 2–8 张，建议 `1080 × 2400` (16:9 或 9:16，边长 320–3840px) | 需在真机或模拟器运行后截取（建议覆盖：首页多图层编辑、冰透凝霜效果、WebGL2 折光、导出/亮暗双主题） |
| 平板截图 (可选 7"/10") | 建议 `1600 × 2560` | 如需面向平板重点展示可补充截取 |

**快速真机/模拟器截图命令**（连接 Android 设备或启动 AVD 后执行）：
```bash
mkdir -p store-assets/google-play/screenshots
adb exec-out screencap -p > store-assets/google-play/screenshots/01-editor.png
```

---

## 4. Play Console「应用内容 (App Content)」填报参考

1. **隐私权政策 (Privacy Policy)**：
   - 填写：`https://watermark.gloscai.com/en/privacy/`（或中文区主推 `https://watermark.gloscai.com/zh/privacy/`）
2. **应用访问权限 (App Access)**：
   - 选择 **「所有功能均可无需特殊访问权限直接使用 (All functionality is available without special access)」**（无登录墙）。
3. **广告 (Ads)**：
   - 选择 **「否，我的应用不包含广告 (No, my app does not contain ads)」**。
4. **内容分级 (Content Rating / IARC)**：
   - 类别选 **实用工具 / 图像编辑 (Utility / Photo)**，全部暴力/敏感/社交/内购/位置共享问题均选 **「否 (No)」**，预计获得全年龄分级（PEGI 3 / Everyone）。
5. **目标受众群体 (Target Audience)**：
   - 建议选择 **13 岁及以上 / 18 岁及以上**（非专门面向儿童的亲子应用，避免触发 Designed for Families 额外审核，同时隐私政策已满足全年龄无收集标准）。
6. **新闻 / COVID-19 / 金融 / 健康 / 政府应用声明**：
   - 均选 **「否 (No)」**。
7. **数据安全 (Data Safety)**：
   - **您的应用是否会收集或分享任何必需的用户数据类型？** -> **「否 (No)」**
   - **应用内处理的数据是否全部在用户设备上本地完成且不发送至服务器？** -> **「是 (Yes)」**
   - 注：因为本应用完全不收集、不传输用户数据且未集成第三方统计/广告 SDK，可如实声明「不收集也不分享任何用户数据」。
8. **Google Play App Signing**：
   - 首次发布创建应用时启用 **Play App Signing（Google 托管应用签名密钥）**，我们生成的 `upload` keystore 即作为 Upload Key 使用。

---

## 5. 测试轨道与正式发布提示

- **个人开发者账号新规提示**：若您的 Google Play Console 为 2023 年 11 月后注册的**个人账号**，正式发布生产版（Production）前通常需要完成至少 **12 名测试人员连续 14 天的封闭式测试（Closed Testing）**；若为 **组织/公司账号（Organization）** 则可直接提交生产版审核。
- **首次提交流程**：
  1. 在 Play Console 新建应用 -> 设置默认语言 -> 启用 Play App Signing。
  2. 先完善「商品详情」与「应用内容」所有问卷（确保显示绿色对勾）。
  3. 上传 `app-universal-release.aab` 到测试轨道（Internal / Closed）或生产轨道 -> 点击「提交审核」。
