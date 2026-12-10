import type { SiteTranslations } from "../types";

export const zh: SiteTranslations = {
  nav: {
    features: "核心能力",
    effects: "质感图鉴",
    download: "下载安装",
    privacy: "隐私声明",
    faq: "常见问题",
    languageLabel: "切换语言",
    themeLabel: "主题模式",
    themeLight: "浅色模式",
    themeDark: "深色模式",
    themeSystem: "跟随系统",
    openMenu: "打开菜单",
    openStudio: "立即打开工作台",
  },
  hero: {
    badge: "纯本地离线 · 永久免费开源 · iOS / Android / Web",
    title: "让每一枚水印，都折射冰晶与玉石的光学质感",
    subtitle:
      "水印工坊（Watermark Effect Studio）将 99 款实时光学与水印质感滤镜装进轻量化工作台。100% 本地 Canvas 与 WebGL2 运算，无需登录、永不上传原图。",
    ctaIos: "获取 iOS 版",
    ctaAndroid: "获取 Android 版",
    ctaWeb: "在线 / 离线单文件使用",
    statEffects: "99 款实时光学滤镜",
    statLocal: "100% 本地离线运算",
    statLicense: "MIT 开源永久免费",
    previewTitle: "实时光学工坊预览",
    previewSubtitle: "切换质感系列、底图明暗与折光强度",
    previewPresetLabel: "质感序列",
    previewIntensityLabel: "光学折射强度",
    previewBackdropLight: "浅色画布",
    previewBackdropDark: "暗夜画布",
    previewSampleMark: "水 印 工 坊",
    previewSampleSub: "光学折射 · 本地保护",
    previewPresets: [
      { id: "ancient", label: "冰透凝霜", tag: "古风质感" },
      { id: "sketch", label: "澄波叠影", tag: "稿风立体" },
      { id: "anime", label: "双圈贴纸", tag: "日漫贴纸" },
      { id: "refraction", label: "棱镜折光", tag: "GPU 滤镜" },
      { id: "antitheft", label: "斜向守护", tag: "全屏防盗" },
    ],
  },
  features: {
    eyebrow: "工坊能力矩阵",
    title: "为插画师、摄影师与创作者打造的简约高效体验",
    subtitle:
      "从单枚签名印章到整屏防盗网格，每一项功能都围绕高画质与零隐私风险设计。",
    items: [
      {
        id: "filters",
        badge: "99 款滤镜",
        title: "99 款光学与水印质感滤镜",
        description:
          "涵盖古风冰透凝霜、玄墨凝露、掐丝珐琅、日漫双圈贴纸、WebGL2 折光与全屏防盗等五大序列，所见即所得。",
      },
      {
        id: "coloring",
        badge: "智能填色",
        title: "多段渐变填色与 6 色精选预设",
        description:
          "支持单色、多段渐变、画笔自由分色，内置红笺琉璃、霁色青瓷、绯樱檀翠等多套 6 色和谐配色方案。",
      },
      {
        id: "layers",
        badge: "图层编组",
        title: "多图层编组与一键提取线稿",
        description:
          "支持多图层独立滤镜叠加、文件夹编组、套索局部改色擦除，以及黑素/白底图一键提取线稿并固化透明层。",
      },
      {
        id: "antitheft",
        badge: "全屏守护",
        title: "全屏防盗阵列与批量高清导出",
        description:
          "内置 21 款斜向阵列与自适应平铺防盗方案，支持非正比画布 1:1 匹配尺寸与多图批量无损导出。",
      },
      {
        id: "privacy",
        badge: "本地零上传",
        title: "100% 本地离线运算零上传",
        description:
          "所有底图与水印均在设备内存中由 Canvas 与 WebGL2 处理，自带 IndexedDB 自动草稿快照，防闪退不丢稿。",
      },
      {
        id: "tauri",
        badge: "原生双端",
        title: "Tauri v2 轻量原生 iOS 与 Android 引擎",
        description:
          "基于 Tauri v2 封装原生移动端体验，兼容刘海屏安全区与本地相册/文件直接保存，离线同样流畅。",
      },
    ],
  },
  effects: {
    eyebrow: "五大质感图鉴",
    title: "99 款精选效果，兼顾东方意韵与现代立体工艺",
    subtitle:
      "点击下方标签切换系列，实时预览不同质感下的视觉层次与技术亮点。",
    previewLabel: "效果预览画板",
    tabs: [
      {
        key: "ancient",
        tabLabel: "古风质感",
        countBadge: "冰透 / 玉石 / 珐琅",
        headline: "东方玉石与碎冰折射，通透而不失笔锋",
        description:
          "采用双层 EDT 圆弧水滴真折射算法，模拟冰砖晶面、宣墨浓淡与掐丝金脊内雕亮釉，提供多套冰色与玉石色卡。",
        sampleText: "冰 透 凝 霜",
        sampleSubtext: "双层水滴折射 · 玉石沁色",
        highlights: [
          "冰透凝霜：双层 EDT 圆弧水滴折射与碎冰晶面透底蓝沁",
          "玄墨凝露：宣墨浓淡渐变叠加 1.41 双阶水滴与白缎高光",
          "掐丝珐琅 & 冰感玉石：双脊内雕亮釉与细密冰裂纹理",
        ],
        presets: ["冰透凝霜", "玄墨凝露", "掐丝珐琅", "冰感玉石", "琉璃浮雕"],
      },
      {
        key: "sketch",
        tabLabel: "稿风立体",
        countBadge: "约稿专用质感",
        headline: "丝缎柔光与波浪水影，让约稿展示更具高级感",
        description:
          "专为设图展示与约稿保护打磨的立体工艺序列，融合菱纹浮光、仿 PS 丝缎琉璃与 244px 波浪水面倒影。",
        sampleText: "澄 波 叠 影",
        sampleSubtext: "仿 PS 丝缎 · 琉璃双模式",
        highlights: [
          "澄波叠影：双层水晶水滴外廓结合菱纹浮光与波浪倒影",
          "仿 PS 立体质感：一键切换丝缎光泽与琉璃通透双模式",
          "立体浮雕高光：精准边缘斜角光影，浅色与暗夜画布皆清晰",
        ],
        presets: ["澄波叠影", "仿 PS 丝缎", "琉璃双模式", "立体浮雕", "星屑高光"],
      },
      {
        key: "anime",
        tabLabel: "日漫贴纸",
        countBadge: "31 款常用风格",
        headline: "高纯亮白描边与三重封边，告别贴纸边缘发灰",
        description:
          "精选 31 款二次元与手账贴纸常见样式，提供白芯细深边、流行双圈与三重封边圈，保护亮白描边在深底上依然通透。",
        sampleText: "双 圈 贴 纸",
        sampleSubtext: "亮白防发灰 · 三重封边",
        highlights: [
          "白芯 A · 细深边与白芯 B · 双圈贴纸双方案可选",
          "第三重外轮廓封边圈，复杂背景底图上依旧轮廓分明",
          "内置亮白防发灰保护算法，导出透明底 PNG 边缘干净利落",
        ],
        presets: ["白芯细深边", "流行双圈", "三重封边", "果冻糖彩", "手账剪纸"],
      },
      {
        key: "refraction",
        tabLabel: "折光 GPU & 去白底",
        countBadge: "WebGL2 实时着色器",
        headline: "硬件加速棱镜折光，并可一键去除白底生成透明遮罩",
        description:
          "通过 WebGL2 实时渲染光学玻璃折射、水波棱镜与色散炫光；内置纯净颜色模式，无需抠图即可将白底或灰度素材转为纯净透明层。",
        sampleText: "折 光 棱 镜",
        sampleSubtext: "WebGL2 着色器 · 一键去白底",
        highlights: [
          "WebGL2 实时光学玻璃折射、水波棱镜与微妙色散光晕",
          "纯净颜色（白）：白底贴图无白边去底转全透明",
          "纯净颜色（灰度）：一键提取纯净透明遮罩并原图超清固化",
        ],
        presets: ["光学玻璃折射", "水波棱镜", "色散炫光", "纯净去白底", "灰度提纯"],
      },
      {
        key: "antitheft",
        tabLabel: "全屏防盗",
        countBadge: "21 款守护阵列",
        headline: "自适应斜向网格与百搭铺满，守住每一次公开分享",
        description:
          "提供 21 款全屏防盗铺满与百搭基础方案，自由调节旋转角度、行距密度与混合透明度，兼顾视觉美感与防盗抹除难度。",
        sampleText: "全 屏 守 护",
        sampleSubtext: "斜向阵列 · 自适应间距",
        highlights: [
          "斜向阵列防盗网格，自动适配横屏、长竖图与方形画布",
          "支持与中心主印章编组叠加，兼顾作品观赏性与版权声明",
          "支持批量处理多张成图并保持统一防盗水印参数",
        ],
        presets: ["斜向防盗网格", "交错双排印记", "微光斜纹铺满", "角标签名阵", "百搭轻透款"],
      },
    ],
  },
  download: {
    eyebrow: "全平台获取",
    title: "选择适合你的使用方式",
    subtitle:
      "提供基于 Tauri v2 封装的 iOS 与 Android 原生包，以及开箱即用的 Web 在线版与单文件离线版。",
    appIdLabel: "应用标识",
    cards: [
      {
        id: "ios",
        badge: "iOS 17.0+",
        title: "iPhone 与 iPad 客户端",
        subtitle: "原生 Tauri v2 容器 · 丝滑适配灵动岛与刘海屏安全区",
        meta: "包名：com.gloscai.watermark",
        bullets: [
          "硬件加速 Canvas 与 WebGL2 渲染管线",
          "一键保存高清透明 PNG 至本地「文件」与相册",
          "无联网权限依赖，离线环境完整运行 99 款滤镜",
        ],
        primaryLabel: "前往 GitHub Releases 获取",
        primaryHref: "https://github.com/anzhe7228/watermark-effect-studio/releases",
      },
      {
        id: "android",
        badge: "Android 7.0+ (API 24+)",
        title: "Android 手机与平板客户端",
        subtitle: "轻量安装包 · 支持相册读取与一键导出至下载目录",
        meta: "包名：com.gloscai.watermark",
        bullets: [
          "开启硬件加速渲染，大尺寸画布与批量导出更稳定",
          "支持本地草稿 IndexedDB 自动存盘，重进一键恢复图层",
          "零广告、零后台常驻、零多余权限索取",
        ],
        primaryLabel: "下载 APK 安装包",
        primaryHref: "https://github.com/anzhe7228/watermark-effect-studio/releases",
      },
      {
        id: "web",
        badge: "全平台免安装",
        title: "Web 在线工作台 / 单文件离线版",
        subtitle: "浏览器即开即用，或下载单个 index.html 永久离线保存",
        meta: "单一 HTML · 断网可用 · 永不失联",
        bullets: [
          "无需安装，电脑、平板与手机浏览器直接打开即可创作",
          "下载单文件 index.html 保存在本地，断网环境照常使用",
          "与移动端共享同等 99 款滤镜与全部多图层编组能力",
        ],
        primaryLabel: "打开在线工作台",
        primaryHref: "https://anzhe7228.github.io/watermark-effect-studio/",
        secondaryLabel: "下载离线单文件",
        secondaryHref: "https://github.com/anzhe7228/watermark-effect-studio/blob/main/index.html",
      },
    ],
  },
  privacy: {
    eyebrow: "隐私安全与开源声明",
    title: "你的作品只留在你自己的设备里",
    subtitle:
      "水印工坊（Watermark Effect Studio）采用纯前端本地计算架构，无后端服务器接收图片，也绝不追踪个人创作记录。",
    pillars: [
      {
        title: "零服务器上传",
        description:
          "所有底图加载、水滴折射计算、线稿提取与高清导出都在本地内存中的 Canvas 与 WebGL2 内完成，网络断开亦可正常处理。",
      },
      {
        title: "无账号、无广告、无内购",
        description:
          "打开即用全部 99 款效果与 6 色预设，没有任何付费墙、订阅限制、强制登录或弹窗广告。",
      },
      {
        title: "本地 IndexedDB 容灾保护",
        description:
          "草稿快照仅存放在你自己的设备本地存储中，意外刷新或设备内存紧张重加载后可一键恢复全部图层。",
      },
    ],
    antiScamTitle: "永久免费开源 · 严禁倒卖收费防骗声明",
    antiScamBody:
      "本项目以 MIT 协议开源发布，严禁任何个人、店铺或机构将本开源工具、网址或离线单文件用于闲鱼、电商或社交平台倒卖、引流收费或售卖所谓“内部安装包”。如遇任何付费获取行为均为倒卖骗局，请认准官方 GitHub 仓库。",
    repoButton: "查看 GitHub 开源仓库",
  },
  faq: {
    eyebrow: "常见问题解答",
    title: "使用前你可能想了解的细节",
    subtitle: "覆盖离线运行、导出画质、批量水印、手机权限与开源协议。",
    items: [
      {
        id: "offline",
        question: "完全断网的环境下可以使用水印工坊吗？",
        answer:
          "可以。无论是 iOS/Android 原生客户端，还是从 GitHub 仓库保存的单个 index.html 离线文件，所有 99 款滤镜算法与调色板都内嵌在本地运行，不依赖任何云端接口。",
      },
      {
        id: "privacy",
        question: "我导入的约稿原图或私人照片会上传到服务器吗？",
        answer:
          "绝对不会。图像读写与 WebGL2 渲染完全在设备本地浏览器或系统 WebView 内存中执行，没有任何图片上传接口，断网即可验证。",
      },
      {
        id: "export",
        question: "导出画质如何？是否支持透明背景 PNG 与去白底？",
        answer:
          "支持原图 1:1 比例匹配画布与无损透明底 PNG 导出。通过「纯净颜色(白/灰度)」及「提取线稿」功能，还能把白底印章直接去底固化为纯净透明水印图层。",
      },
      {
        id: "batch",
        question: "支持多张图片批量加水印和保存常用图层配置吗？",
        answer:
          "支持。你可以对多图层进行文件夹编组、套索局部改色并启用批量导出，同时内置本地 IndexedDB 草稿快照防止意外刷新丢稿。",
      },
      {
        id: "mobile",
        question: "iOS 和 Android 客户端需要哪些系统权限？",
        answer:
          "移动端仅在导入本地图片与导出成品时请求相册读取/保存权限（Android 7.0+ / iOS 17.0+），不索取定位、通讯录或后台常驻权限。",
      },
      {
        id: "license",
        question: "项目采用什么开源协议？可以免费用于个人或商稿保护吗？",
        answer:
          "本项目基于 MIT 协议永久免费开源，任何人都可以免费使用它为个人插画、摄影作品或商业稿件添加防盗与美化水印；仅禁止将本软件本身倒卖收费。",
      },
    ],
  },
  footer: {
    tagline: "纯前端免费开源 · 多图层实时水印排版与光学滤镜工作台",
    appIdLabel: "应用标识",
    licenseText: "MIT 开源协议 · 永久免费无广告",
    githubLabel: "GitHub 开源仓库",
    webStudioLabel: "在线工作台",
    languagesHeading: "支持语言（10 种语言直达）",
    copyright: "© 2026 水印工坊 (Watermark Effect Studio) · anzhe7228",
  },
};
