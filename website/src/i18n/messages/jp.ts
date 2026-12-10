import type { SiteTranslations } from "../types";

export const jp: SiteTranslations = {
  nav: {
    features: "主な機能",
    effects: "エフェクト一覧",
    download: "ダウンロード",
    privacy: "プライバシー",
    faq: "よくある質問",
    languageLabel: "言語切替",
    themeLabel: "テーマ",
    themeLight: "ライト",
    themeDark: "ダーク",
    themeSystem: "システム",
    openMenu: "メニューを開く",
    openStudio: "スタジオを開く",
  },
  hero: {
    badge: "完全ローカル動作 · 無料オープンソース · iOS / Android / Web",
    title: "すべての透かしに、氷晶と翡翠のような光学的透明感を",
    subtitle:
      "透かし工房（Watermark Effect Studio）は 99 種類のリアルタイム光学質感＆透かしフィルターを搭載した軽量スタジオです。Canvas と WebGL2 により端末内で完結し、登録もアップロードも一切不要です。",
    ctaIos: "iOS 版を入手",
    ctaAndroid: "Android 版を入手",
    ctaWeb: "Web / オフライン版を開く",
    statEffects: "99 種の光学フィルター",
    statLocal: "100% ローカル処理",
    statLicense: "MIT 無料オープンソース",
    previewTitle: "リアルタイム光学プレビュー",
    previewSubtitle: "質感シリーズ・キャンバス明暗・屈折強度を切り替え",
    previewPresetLabel: "質感シリーズ",
    previewIntensityLabel: "光学屈折の強さ",
    previewBackdropLight: "ライト背景",
    previewBackdropDark: "ダーク背景",
    previewSampleMark: "透 か し 工 房",
    previewSampleSub: "光学屈折 · ローカル保護",
    previewPresets: [
      { id: "ancient", label: "氷結フロスト", tag: "古典質感" },
      { id: "sketch", label: "澄波レリーフ", tag: "コミッション" },
      { id: "anime", label: "二重リング", tag: "アニメ風" },
      { id: "refraction", label: "プリズム屈折", tag: "WebGL2" },
      { id: "antitheft", label: "斜め保護格子", tag: "全画面保護" },
    ],
  },
  features: {
    eyebrow: "機能一覧",
    title: "イラストレーターと写真家のためのシンプルで高精細な設計",
    subtitle:
      "一点物のサイン印章から全画面の無断転載防止グリッドまで、高画質と完全なプライバシーを両立します。",
    items: [
      {
        id: "filters",
        badge: "99 種搭載",
        title: "99 種類の光学＆透かしフィルター",
        description:
          "氷結フロスト、墨滴グラデ、七宝焼、アニメ二重ステッカー、WebGL2 屈折、全画面保護まで 5 系列をリアルタイム描画。",
      },
      {
        id: "coloring",
        badge: "スマート配色",
        title: "多段グラデーションと 6 色プリセット",
        description:
          "単色・多段グラデ・自由ブラシ塗り分けに加え、紅箋琉璃・青磁・桜翡翠など厳選された 6 色パレットを内蔵。",
      },
      {
        id: "layers",
        badge: "レイヤー管理",
        title: "マルチレイヤー統合とワンクリック線画抽出",
        description:
          "レイヤーごとの個別フィルター、フォルダ統合、投げ縄選択による部分着色や、白地イラストからの透過線画抽出に対応。",
      },
      {
        id: "antitheft",
        badge: "一括保護",
        title: "全画面盗用防止＆一括高画質書き出し",
        description:
          "21 種の斜めタイル配列を収録。原寸 1:1 キャンバス合わせと複数画像のまとめて書き出しを高速に実行します。",
      },
      {
        id: "privacy",
        badge: "送信ゼロ",
        title: "サーバー送信ゼロの完全ローカル処理",
        description:
          "すべての処理は端末の Canvas と WebGL2 メモリ内で完結。IndexedDB 自動下書き保存により再読み込み時も即復元できます。",
      },
      {
        id: "tauri",
        badge: "ネイティブ",
        title: "Tauri v2 軽量ネイティブ iOS / Android エンジン",
        description:
          "ノッチ・セーフエリアに最適化されたモバイル UI と写真ライブラリ／ダウンロード保存に対応し、機内でも快適に動作。",
      },
    ],
  },
  effects: {
    eyebrow: "5 大エフェクト系列",
    title: "伝統工芸の艶と GPU 屈折が融合した 99 のレシピ",
    subtitle:
      "下のタブを切り替えて、各シリーズの光学的特徴と表現力を確認できます。",
    previewLabel: "エフェクトプレビュー",
    tabs: [
      {
        key: "ancient",
        tabLabel: "古典質感",
        countBadge: "氷晶 / 翡翠 / 七宝",
        headline: "砕け氷の屈折と翡翠の光沢を繊細に再現",
        description:
          "二重 EDT 円弧水滴屈折アルゴリズムにより、氷塊の結晶面や水墨のにじみ、七宝焼の立体釉薬をリアルに表現します。",
        sampleText: "氷 結 凝 霜",
        sampleSubtext: "二重水滴屈折 · 翡翠カラー",
        highlights: [
          "氷結フロスト：二重 EDT 水滴屈折と青みのある砕氷クリスタル表現",
          "玄墨凝露：墨の濃淡と 1.41 二段階スペキュラによる柔らかな光沢",
          "七宝＆氷翡翠：二重隆起のエナメル釉薬と細密な氷裂模様",
        ],
        presets: ["氷結フロスト", "玄墨凝露", "七宝エナメル", "氷翡翠", "琉璃レリーフ"],
      },
      {
        key: "sketch",
        tabLabel: "立体レリーフ",
        countBadge: "コミッション向け",
        headline: "サテン光沢と水面反射で作品サンプルを格上げ",
        description:
          "有償依頼やポートフォリオ公開に最適化した立体質感。菱形ハイライト、サテン／琉璃切替、244px 波紋反射を搭載。",
        sampleText: "澄 波 畳 影",
        sampleSubtext: "サテン＆琉璃 · 波紋反射",
        highlights: [
          "澄波オーバーレイ：水晶輪郭と菱紋のきらめき、波紋水面反射を融合",
          "サテン／琉璃デュアルモード：絹の艶とガラス透明感をワンタップ切替",
          "立体エンボス光沢：明色・暗色どちらのイラストでも際立つエッジ",
        ],
        presets: ["澄波畳影", "サテン質感", "琉璃モード", "立体エンボス", "星屑グロス"],
      },
      {
        key: "anime",
        tabLabel: "アニメステッカー",
        countBadge: "全 31 スタイル",
        headline: "三重縁取りと純白保護でくすまないステッカー表現",
        description:
          "人気の二重リングや極細ダーク縁取りなど 31 種を収録。白フチが灰ばまない保護処理により濃い背景でも鮮明です。",
        sampleText: "二重リング",
        sampleSubtext: "白フチ保護 · 三重シール",
        highlights: [
          "細濃枠 A・人気二重リング B の 2 系統白芯ステッカーを標準装備",
          "第 3 の外周シールリングで複雑なイラスト上でも視認性を確保",
          "高純度ホワイト保護により透過 PNG 書き出し時も輪郭がくっきり",
        ],
        presets: ["細濃枠白芯", "二重リング", "三重シール", "キャンディ艶", "切り絵風"],
      },
      {
        key: "refraction",
        tabLabel: "GPU 屈折＆白抜き",
        countBadge: "WebGL2 シェーダー",
        headline: "リアルタイムガラス屈折とワンクリック白背景透過",
        description:
          "WebGL2 によるプリズム屈折・波紋・色収差をリアルタイム表示。さらに白紙やグレースケール素材をフチ残りなしで透過化できます。",
        sampleText: "屈 折 プリズム",
        sampleSubtext: "WebGL2 屈折 · 白背景除去",
        highlights: [
          "WebGL2 リアルタイム光学ガラス屈折・水波レンズ・色収差グロウ",
          "純色モード（白）：白背景ステッカーを白フチなしで完全透過化",
          "純色モード（グレースケール）：原寸解像度のまま透過マスクを抽出",
        ],
        presets: ["ガラス屈折", "水波レンズ", "色収差", "白背景除去", "マスク抽出"],
      },
      {
        key: "antitheft",
        tabLabel: "全画面盗用防止",
        countBadge: "21 種の保護格子",
        headline: "縦長・横長に自動適応する斜め配列ガード",
        description:
          "角度・間隔・透過度を自在に調整できる 21 種の全画面パターン。作品の美しさを損なわず無断転載や AI 学習から守ります。",
        sampleText: "全 面 保 護",
        sampleSubtext: "斜め配列 · 自動間隔調整",
        highlights: [
          "斜めグリッドが横長・縦長・正方形キャンバスに自動最適化",
          "中央のロゴ印章と背景パターンをレイヤーグループで併用可能",
          "複数枚の公開用画像へ同一の防盗パターンを一括適用",
        ],
        presets: ["斜め保護網", "交互ダブル印", "微光斜線", "コーナー配列", "シアータイル"],
      },
    ],
  },
  download: {
    eyebrow: "ダウンロード",
    title: "ご利用環境に合わせて選択",
    subtitle:
      "Tauri v2 製の軽量 iOS / Android アプリに加え、インストール不要の Web 版と単一 HTML オフライン版を提供しています。",
    appIdLabel: "アプリ ID",
    cards: [
      {
        id: "ios",
        badge: "iOS 17.0+",
        title: "iPhone・iPad アプリ",
        subtitle: "Tauri v2 ネイティブ構成 · Dynamic Island やセーフエリア対応",
        meta: "Bundle ID: com.gloscai.watermark",
        bullets: [
          "ハードウェアアクセラレーション対応 Canvas & WebGL2",
          "高精細透過 PNG を「ファイル」や写真ライブラリへ直接保存",
          "完全オフラインで 99 種類すべてのフィルターが動作",
        ],
        primaryLabel: "GitHub Releases で入手",
        primaryHref: "https://github.com/anzhe7228/watermark-effect-studio/releases",
      },
      {
        id: "android",
        badge: "Android 7.0+ (API 24+)",
        title: "Android スマホ・タブレット",
        subtitle: "軽量 APK · 端末のダウンロードフォルダへ直接保存",
        meta: "Package ID: com.gloscai.watermark",
        bullets: [
          "GPU 描画有効化により高解像度キャンバスも軽快に動作",
          "IndexedDB 自動保存により意図しない終了後もレイヤーを復元",
          "広告・常駐プロセス・不要な権限要求は一切なし",
        ],
        primaryLabel: "APK をダウンロード",
        primaryHref: "https://github.com/anzhe7228/watermark-effect-studio/releases",
      },
      {
        id: "web",
        badge: "インストール不要",
        title: "Web 版 / 単一ファイルオフライン版",
        subtitle: "ブラウザで即起動、または index.html を 1 つ保存して永久オフライン利用",
        meta: "単一 HTML · オフライン永久利用可能",
        bullets: [
          "PC・タブレット・スマホの最新ブラウザで今すぐ起動",
          "index.html を保存すればネット接続なしでもずっと利用可能",
          "99 種のフィルター・レイヤー統合・一括書き出しを完全搭載",
        ],
        primaryLabel: "Web スタジオを開く",
        primaryHref: "https://anzhe7228.github.io/watermark-effect-studio/",
        secondaryLabel: "オフライン HTML を保存",
        secondaryHref: "https://github.com/anzhe7228/watermark-effect-studio/blob/main/index.html",
      },
    ],
  },
  privacy: {
    eyebrow: "プライバシーとオープンソース",
    title: "あなたの作品は、端末の外へ一歩も出ません",
    subtitle:
      "透かし工房は純フロントエンド完結型です。画像を受け取るサーバーも、行動追跡も、アカウント登録も存在しません。",
    pillars: [
      {
        title: "サーバー送信ゼロ",
        description:
          "画像の読み込み、屈折計算、線画抽出、PNG エンコードまですべて端末メモリ内で処理されるため、機内モードでも同じ動作を確認できます。",
      },
      {
        title: "登録不要・広告なし・完全無料",
        description:
          "99 種類のエフェクトと 6 色プリセットをすべて無制限に開放。課金ロックやサブスクリプションは一切ありません。",
      },
      {
        title: "ローカル IndexedDB 保護",
        description:
          "作業中の下書きは端末内の IndexedDB のみに自動保存され、誤ってタブを閉じてもワンクリックで復元できます。",
      },
    ],
    antiScamTitle: "永久無料オープンソース · 有料転売禁止のお知らせ",
    antiScamBody:
      "本プロジェクトは MIT ライセンスの無料オープンソースです。フリマアプリや EC サイト等で本ツール・URL・オフライン HTML を有償販売する行為は固く禁じられています。公式 GitHub リポジトリからのみ入手してください。",
    repoButton: "GitHub リポジトリを見る",
  },
  faq: {
    eyebrow: "よくある質問",
    title: "ご利用前によく寄せられるご質問",
    subtitle: "オフライン動作、プライバシー、透過書き出し、バッチ処理、ライセンスについて。",
    items: [
      {
        id: "offline",
        question: "インターネットに接続していなくても使えますか？",
        answer:
          "はい。iOS / Android アプリおよび単一ファイル版 index.html のどちらも、99 種類のエフェクトと WebGL2 シェーダーが端末内で動作するため完全オフラインで利用できます。",
      },
      {
        id: "privacy",
        question: "読み込んだイラストや写真がサーバーに送信されることはありますか？",
        answer:
          "一切ありません。すべての画像処理は端末のブラウザまたは WebView メモリ内で完結し、外部へ送信する通信機能自体を持っていません。",
      },
      {
        id: "export",
        question: "透過背景 PNG の書き出しや白背景の除去はできますか？",
        answer:
          "はい。元の画像サイズに 1:1 でキャンバスを合わせる機能や無劣化透過 PNG 書き出しに加え、白背景やグレースケール素材をワンクリックで透明化できます。",
      },
      {
        id: "batch",
        question: "複数画像への一括透かし入れやレイヤーグループ化は可能ですか？",
        answer:
          "可能です。複数レイヤーのフォルダ統合、投げ縄ツールでの部分着色、同一設定での一括書き出しに対応しています。",
      },
      {
        id: "mobile",
        question: "iOS / Android アプリではどのような権限が必要ですか？",
        answer:
          "画像を読み込む際と保存する際の写真・ファイルアクセス権限のみです（iOS 17.0+ / Android 7.0+）。位置情報や連絡先などの権限は要求しません。",
      },
      {
        id: "license",
        question: "商用イラストの保護にも無料で使えますか？",
        answer:
          "はい。MIT ライセンスのもと永久無料でご利用いただけます。有償依頼サンプルや商用作品の保護にも制限なくお使いいただけます（ソフトウェア自体の転売のみ禁止）。",
      },
    ],
  },
  footer: {
    tagline: "無料オープンソース · ローカル動作のマルチレイヤー透かし＆光学スタジオ",
    appIdLabel: "アプリ ID",
    licenseText: "MIT ライセンス · 永久無料・広告なし",
    githubLabel: "GitHub リポジトリ",
    webStudioLabel: "Web スタジオ",
    languagesHeading: "対応言語（10 言語へ直接移動）",
    copyright: "© 2026 透かし工房 (Watermark Effect Studio) · anzhe7228",
  },
};
