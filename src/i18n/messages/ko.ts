import type { SiteTranslations } from "../types";

export const ko: SiteTranslations = {
  nav: {
    features: "핵심 기능",
    effects: "효과 갤러리",
    download: "다운로드",
    privacy: "개인정보 보호",
    faq: "자주 묻는 질문",
    languageLabel: "언어 선택",
    themeLabel: "테마",
    themeLight: "라이트",
    themeDark: "다크",
    themeSystem: "시스템",
    openMenu: "메뉴 열기",
    openStudio: "스튜디오 실행",
  },
  hero: {
    badge: "100% 로컬 오프라인 · 무료 오픈소스 · iOS / Android / Web",
    title: "모든 워터마크에 수정과 비취의 광학적 입체감을 담다",
    subtitle:
      "워터마크 공방(Watermark Effect Studio)은 99가지 실시간 광학 질감 및 도용 방지 워터마크 필터를 제공하는 경량 스튜디오입니다. Canvas와 WebGL2 기반 100% 로컬 연산으로 로그인도 서버 업로드도 필요 없습니다.",
    ctaIos: "iOS 버전 받기",
    ctaAndroid: "Android 버전 받기",
    ctaWeb: "웹 / 오프라인 실행",
    statEffects: "99종 실시간 필터",
    statLocal: "100% 로컬 오프라인",
    statLicense: "MIT 무료 오픈소스",
    previewTitle: "실시간 광학 공방 미리보기",
    previewSubtitle: "질감 시리즈, 캔버스 명암, 굴절 강도를 전환해 보세요",
    previewPresetLabel: "질감 시리즈",
    previewIntensityLabel: "광학 굴절 강도",
    previewBackdropLight: "라이트 캔버스",
    previewBackdropDark: "다크 캔버스",
    previewSampleMark: "워 터 마 크 공 방",
    previewSampleSub: "광학 굴절 · 로컬 보호",
    previewPresets: [
      { id: "ancient", label: "빙결 서리", tag: "고전 질감" },
      { id: "sketch", label: "물결 부조", tag: "커미션" },
      { id: "anime", label: "이중 링", tag: "애니 스티커" },
      { id: "refraction", label: "프리즘 굴절", tag: "WebGL2" },
      { id: "antitheft", label: "사선 보호망", tag: "전체 보호" },
    ],
  },
  features: {
    eyebrow: "핵심 역량",
    title: "일러스트레이터와 크리에이터를 위한 미니멀 고성능 작업실",
    subtitle:
      "단일 유리 인장부터 전체 화면 도용 방지 격자까지, 모든 작업이 기기 내부에서 빠르고 안전하게 처리됩니다.",
    items: [
      {
        id: "filters",
        badge: "99종 필터",
        title: "99가지 광학 및 워터마크 필터",
        description:
          "고전 서리, 먹물 이슬, 칠보 에나멜, 애니 이중 링 스티커, WebGL2 굴절, 전체 화면 도용 방지 등 5대 시리즈를 실시간 지원합니다.",
      },
      {
        id: "coloring",
        badge: "스마트 채색",
        title: "다중 그라데이션 & 6색 엄선 프리셋",
        description:
          "단색, 다중 그라데이션, 브러시 자유 채색과 함께 홍전 유리, 청자 안개, 벚꽃 비취 등 엄선된 6색 팔레트를 제공합니다.",
      },
      {
        id: "layers",
        badge: "레이어 그룹",
        title: "멀티 레이어 그룹화 및 원클릭 선화 추출",
        description:
          "레이어별 독립 필터, 폴더 그룹 관리, 올가미 부분 색칠/지우기, 흰 배경 이미지의 투명 선화 추출을 한 번에 처리합니다.",
      },
      {
        id: "antitheft",
        badge: "일괄 보호",
        title: "전체 화면 도용 방지 & 일괄 고화질 내보내기",
        description:
          "21종의 사선 타일 배열을 내장하고 원본 비율 1:1 캔버스 맞춤과 다중 이미지 일괄 무손실 내보내기를 지원합니다.",
      },
      {
        id: "privacy",
        badge: "업로드 제로",
        title: "서버 전송 없는 100% 로컬 프라이버시",
        description:
          "모든 연산이 기기 메모리 내 Canvas와 WebGL2에서 실행되며 IndexedDB 자동 임시 저장으로 새로고침 시에도 작업을 복구합니다.",
      },
      {
        id: "tauri",
        badge: "네이티브 앱",
        title: "Tauri v2 경량 네이티브 iOS & Android 엔진",
        description:
          "노치 및 다이내믹 아일랜드 안전 영역에 맞춘 모바일 UI와 로컬 갤러리/파일 직접 저장을 오프라인에서도 매끄럽게 제공합니다.",
      },
    ],
  },
  effects: {
    eyebrow: "5대 질감 시리즈",
    title: "동양적 수정 질감부터 GPU 프리즘까지 99가지 프리셋",
    subtitle:
      "아래 탭을 전환해 각 시리즈의 광학 표현과 기술 포인트를 확인하세요.",
    previewLabel: "효과 미리보기 보드",
    tabs: [
      {
        key: "ancient",
        tabLabel: "고전 질감",
        countBadge: "서리 / 비취 / 칠보",
        headline: "얼음 결정 굴절과 옥빛 질감을 정교하게 구현",
        description:
          "이중 EDT 원호 물방울 굴절 알고리즘으로 얼음 단면, 수묵 농담, 칠보 에나멜 유약의 입체감을 사실적으로 표현합니다.",
        sampleText: "빙 결 서 리",
        sampleSubtext: "이중 물방울 굴절 · 비취 색조",
        highlights: [
          "빙결 서리: 이중 EDT 물방울 굴절과 푸른 빙정 반사 효과",
          "현묵 응로: 수묵 번짐과 1.41 이중 스페큘러의 은은한 광택",
          "칠보 & 빙비취: 이중 능선 에나멜 광택과 섬세한 빙열 무늬",
        ],
        presets: ["빙결 서리", "현묵 응로", "칠보 에나멜", "빙비취", "유리 부조"],
      },
      {
        key: "sketch",
        tabLabel: "커미션 입체",
        countBadge: "새틴 & 물결 반사",
        headline: "부드러운 실크 광택과 수면 반사로 완성도를 높이다",
        description:
          "커미션 샘플 보호와 포트폴리오 게시에 특화된 입체 시리즈로, 마름모 하이라이트와 244px 물결 반사를 제공합니다.",
        sampleText: "청 파 첩 영",
        sampleSubtext: "새틴 모드 · 수면 물결 반사",
        highlights: [
          "청파 첩영: 수정 외곽선과 마름모 광채, 물결 수면 반사의 조화",
          "새틴 / 유리 듀얼 모드: 부드러운 비단 광택과 투명 유리를 즉시 전환",
          "입체 엠보스 하이라이트: 밝은 배경과 어두운 배경 모두 선명한 윤곽",
        ],
        presets: ["청파 첩영", "새틴 입체", "유리 듀얼", "엣지 엠보스", "별빛 광택"],
      },
      {
        key: "anime",
        tabLabel: "애니 스티커",
        countBadge: "31종 인기 스타일",
        headline: "3중 테두리와 순백 보호로 탁해지지 않는 스티커 효과",
        description:
          "인기 이중 링과 가는 어두운 테두리 등 31종을 수록했습니다. 순백 발색 보호 알고리즘으로 어두운 배경에서도 선명합니다.",
        sampleText: "이 중 링",
        sampleSubtext: "순백 발색 보호 · 3중 실링",
        highlights: [
          "화이트 코어 A(가는 다크 림) 및 화이트 코어 B(이중 링 스티커) 제공",
          "제3 외곽 실링 테두리로 복잡한 일러스트 위에서도 또렷한 가독성",
          "회색화 방지 처리로 투명 배경 PNG 내보내기 시 깔끔한 경계 유지",
        ],
        presets: ["가는 다크 림", "이중 링", "3중 실링", "캔디 팝", "페이퍼 컷"],
      },
      {
        key: "refraction",
        tabLabel: "GPU 굴절 & 누끼",
        countBadge: "WebGL2 셰이더",
        headline: "실시간 유리 굴절과 원클릭 흰 배경 투명화",
        description:
          "WebGL2 실시간 유리 굴절, 물결 프리즘, 색수차 광채를 구현하며 흰 배경이나 흑백 소재를 잔여 테두리 없이 투명 레이어로 변환합니다.",
        sampleText: "프 리 즘",
        sampleSubtext: "WebGL2 굴절 · 흰 배경 제거",
        highlights: [
          "WebGL2 실시간 광학 유리 굴절, 물결 렌즈 및 색수차 글로우",
          "순수 색상(화이트): 흰 배경 스티커를 경계 잔여물 없이 완전 투명화",
          "순수 색상(그레이스케일): 원본 해상도 그대로 투명 마스크 추출",
        ],
        presets: ["유리 프리즘", "물결 렌즈", "색수차", "흰 배경 제거", "마스크 추출"],
      },
      {
        key: "antitheft",
        tabLabel: "전체 화면 보호",
        countBadge: "21종 보호 격자",
        headline: "화면 비율에 맞춰 자동 배열되는 사선 도용 방지 패턴",
        description:
          "회전 각도, 간격, 투명도를 자유롭게 조절하는 21가지 전체 화면 패턴으로 작품 감상성을 유지하면서 무단 도용을 차단합니다.",
        sampleText: "전 체 보 호",
        sampleSubtext: "사선 격자 · 자동 간격 맞춤",
        highlights: [
          "가로·세로·정방형 캔버스에 자동 대응하는 사선 보호 매트릭스",
          "중앙 서명 인장과 배경 보호 격자를 레이어 그룹으로 함께 운용",
          "여러 장의 완성작에 동일한 도용 방지 설정을 일괄 적용 및 내보내기",
        ],
        presets: ["사선 보호망", "교차 이중 인장", "미광 사선", "코너 배열", "시어 타일"],
      },
    ],
  },
  download: {
    eyebrow: "다운로드",
    title: "사용 환경에 맞는 버전을 선택하세요",
    subtitle:
      "Tauri v2 기반 iOS 및 Android 네이티브 앱과 설치가 필요 없는 웹 스튜디오 및 단일 HTML 오프라인 버전을 제공합니다.",
    appIdLabel: "앱 식별자",
    cards: [
      {
        id: "ios",
        badge: "iOS 13.0+",
        title: "iPhone 및 iPad 앱",
        subtitle: "Tauri v2 네이티브 · 다이내믹 아일랜드 및 안전 영역 완벽 대응",
        meta: "Bundle ID: com.gloscai.watermark",
        bullets: [
          "하드웨어 가속 Canvas 및 WebGL2 렌더링 파이프라인",
          "고해상도 투명 PNG를 iOS 파일 및 사진 보관함에 직접 저장",
          "오프라인 환경에서도 99가지 필터 모두 정상 작동",
        ],
        primaryLabel: "GitHub Releases에서 받기",
        primaryHref: "https://github.com/anzhe7228/watermark-effect-studio/releases",
      },
      {
        id: "android",
        badge: "Android 7.0+ (API 24+)",
        title: "Android 스마트폰 및 태블릿",
        subtitle: "경량 APK · 다운로드 폴더 및 갤러리 직접 저장 지원",
        meta: "Package ID: com.gloscai.watermark",
        bullets: [
          "하드웨어 가속 렌더링으로 대형 캔버스와 일괄 내보내기 안정화",
          "IndexedDB 자동 저장으로 예기치 않은 종료 후에도 레이어 복원",
          "광고, 백그라운드 상주, 불필요한 권한 요청 없음",
        ],
        primaryLabel: "APK 설치 파일 받기",
        primaryHref: "https://github.com/anzhe7228/watermark-effect-studio/releases",
      },
      {
        id: "web",
        badge: "설치 불필요",
        title: "웹 스튜디오 / 단일 파일 오프라인판",
        subtitle: "브라우저에서 바로 열거나 index.html 하나를 저장해 영구 오프라인 사용",
        meta: "단일 HTML · 인터넷 없이 영구 사용 가능",
        bullets: [
          "PC, 태블릿, 모바일 브라우저에서 즉시 실행",
          "index.html 파일 하나만 저장하면 오프라인에서도 100% 동작",
          "99종 필터, 레이어 그룹, 일괄 내보내기 기능 동일 제공",
        ],
        primaryLabel: "웹 스튜디오 열기",
        primaryHref: "https://anzhe7228.github.io/watermark-effect-studio/",
        secondaryLabel: "오프라인 HTML 저장",
        secondaryHref: "https://github.com/anzhe7228/watermark-effect-studio/blob/main/index.html",
      },
    ],
  },
  privacy: {
    eyebrow: "개인정보 보호 및 오픈소스",
    title: "당신의 작품은 기기 밖으로 나가지 않습니다",
    subtitle:
      "워터마크 공방은 순수 클라이언트 로컬 연산 구조를 사용합니다. 이미지를 수신하는 서버도, 추적기도, 로그인 장벽도 없습니다.",
    pillars: [
      {
        title: "서버 업로드 제로",
        description:
          "이미지 디코딩, 물방울 굴절, 선화 추출, PNG 인코딩까지 모두 로컬 Canvas와 WebGL2 메모리에서 처리됩니다.",
      },
      {
        title: "무계정 · 무광고 · 무과금",
        description:
          "99가지 효과와 6색 프리셋 전부가 기본 개방되어 있으며 유료 결제나 광고 팝업이 전혀 없습니다.",
      },
      {
        title: "로컬 IndexedDB 안전 복구",
        description:
          "작업 임시 데이터는 사용자 기기의 IndexedDB에만 저장되어 실수로 새로고침해도 모든 레이어를 한 번에 복구할 수 있습니다.",
      },
    ],
    antiScamTitle: "영구 무료 오픈소스 · 무단 재판매 금지 안내",
    antiScamBody:
      "본 프로젝트는 MIT 라이선스로 공개된 무료 오픈소스입니다. 본 도구나 링크, 오프라인 HTML 파일을 중고거래나 쇼핑몰 등에서 유료로 판매하는 행위를 엄격히 금지합니다. 반드시 공식 GitHub 저장소를 이용해 주세요.",
    repoButton: "GitHub 저장소 보기",
  },
  faq: {
    eyebrow: "자주 묻는 질문",
    title: "사용 전 궁금한 점을 확인하세요",
    subtitle: "오프라인 사용, 개인정보 보호, 투명 내보내기, 일괄 처리 및 라이선스 안내.",
    items: [
      {
        id: "offline",
        question: "인터넷 연결이 전혀 없는 상태에서도 사용할 수 있나요?",
        answer:
          "네. iOS/Android 앱과 단일 파일 index.html 모두 모든 필터와 WebGL2 셰이더가 기기 내부에서 실행되므로 완전한 오프라인 환경에서도 정상 작동합니다.",
      },
      {
        id: "privacy",
        question: "불러온 원화나 사진이 서버로 업로드될 가능성이 있나요?",
        answer:
          "절대 없습니다. 모든 픽셀 연산이 브라우저 또는 시스템 WebView 메모리 내에서만 수행되며 이미지 업로드 API가 존재하지 않습니다.",
      },
      {
        id: "export",
        question: "투명 배경 PNG 내보내기와 흰 배경 제거를 지원하나요?",
        answer:
          "네. 원본 이미지 비율에 맞춘 1:1 캔버스 설정과 무손실 투명 PNG 내보내기를 지원하며, 흰 배경이나 흑백 도장을 원클릭으로 투명 레이어화할 수 있습니다.",
      },
      {
        id: "batch",
        question: "여러 이미지에 일괄 워터마크 적용 및 레이어 그룹화가 되나요?",
        answer:
          "네. 다중 레이어 폴더 그룹, 올가미 부분 색칠, 일괄 내보내기 기능을 모두 지원하며 로컬 IndexedDB 자동 저장으로 작업 유실을 방지합니다.",
      },
      {
        id: "mobile",
        question: "iOS와 Android 앱은 어떤 권한을 요청하나요?",
        answer:
          "이미지를 불러오거나 저장할 때 필요한 사진·파일 접근 권한만 요청합니다(iOS 13.0+ / Android 7.0+). 위치 정보나 연락처 권한은 요구하지 않습니다.",
      },
      {
        id: "license",
        question: "어떤 오픈소스 라이선스이며 상업용 커미션 보호에 써도 되나요?",
        answer:
          "MIT 라이선스이며 영구 무료입니다. 개인 창작물과 상업용 커미션 샘플 보호에 자유롭게 사용하실 수 있으며 소프트웨어 자체의 유료 재판매만 금지됩니다.",
      },
    ],
  },
  footer: {
    tagline: "무료 오픈소스 · 로컬 오프라인 멀티 레이어 워터마크 & 광학 스튜디오",
    appIdLabel: "앱 식별자",
    licenseText: "MIT 라이선스 · 영구 무료 및 무광고",
    githubLabel: "GitHub 저장소",
    webStudioLabel: "웹 스튜디오",
    languagesHeading: "지원 언어 (10개 언어 바로가기)",
    copyright: "© 2026 워터마크 공방 (Watermark Effect Studio) · anzhe7228",
  },
};
