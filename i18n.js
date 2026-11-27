// Shared translations and language selection for the portal and project directory.
(() => {
    const locales = [
    {
        "code": "zh-CN",
        "label": "简体中文（大陆）"
    },
    {
        "code": "en",
        "label": "English"
    },
    {
        "code": "zh-TW",
        "label": "繁體中文-國語"
    },
    {
        "code": "yue-HK",
        "label": "繁體中文-廣東話"
    },
    {
        "code": "id",
        "label": "Bahasa Indonesia"
    },
    {
        "code": "ja",
        "label": "日本語"
    },
    {
        "code": "ko",
        "label": "한국어"
    }
];
    const messages = {
    "zh-CN": {
        "nav_home": "首页",
        "nav_blog": "博客",
        "nav_projects": "项目",
        "nav_about": "关于",
        "hero_title": "我欲穿花寻路，直入白云深处。",
        "hero_desc": "欢迎造访百品入口网站。",
        "photo_title": "浙江丽水 · 云和梯田",
        "photo_desc": "摄于2023年旅行时。",
        "news_title": "最新文章",
        "bio": "Student / Dennis",
        "btn_follow": "关于我",
        "enter_blog": "进入博客",
        "projects": "查看项目",
        "pp": "私隐政策",
        "showcase_title": "项目导航",
        "showcase_desc": "探索百品正在运行和曾经制作的项目",
        "project_visit": "访问项目",
        "project_unavailable": "项目已停止",
        "p1_title": "百品博客",
        "p2_title": "百品导航",
        "p3_title": "百品电台",
        "p4_title": "知识花园",
        "p8_title": "都市天际线2 模组",
        "p1_desc": "站长的个人博客。",
        "p2_desc": "简洁的客制化上网首页。包含RSS订阅、自定义书签、自定义搜索引擎、自定义背景、夜间模式。同时支持导入导出所有自定义设置。",
        "p3_desc": "轻量化在线客制化电台，支持批量导入电台源。",
        "p4_desc": "使用AI Agent自动整理日常想法及知识点，生成思维导图和PPT。",
        "p8_desc": "由我制作的都市天际线2的模组。",
        "p5_title": "百品论坛",
        "p5_desc": "该项目已于2018年停止。",
        "p6_title": "百品网络电视",
        "p6_desc": "该项目已于2026年4月21日正式停止。",
        "p7_title": "百品MC助手",
        "p7_desc": "我的世界（Minecraft）资讯站，该项目已于2018年终止。",
        "menu": "菜单",
        "language": "选择语言",
        "theme": "切换主题",
        "scroll_prev": "向左浏览",
        "scroll_next": "向右浏览",
        "feed_error": "文章加载失败",
        "home_title": "百品 - 入口网站",
        "projects_title": "项目 - 百品",
        "p9_title": "全球大学申请要求聚合",
        "p9_desc": "根据各大排名综合的全球各大学的申请要求列表，支持以排名、学科排名、入学要求等检索。"
    },
    "en": {
        "nav_home": "Home",
        "nav_blog": "Blog",
        "nav_projects": "Projects",
        "nav_about": "About",
        "hero_title": "Seeking paths through flowers, straight into the clouds.",
        "hero_desc": "Welcome to Baipin Portal.",
        "photo_title": "Yunhe Terraces · Lishui",
        "photo_desc": "Shot during travelling in 2023.",
        "news_title": "Latest Posts",
        "bio": "Student / Dennis",
        "btn_follow": "About Me",
        "enter_blog": "Enter Blog",
        "projects": "View Projects",
        "pp": "Privacy Policy",
        "showcase_title": "Project Directory",
        "showcase_desc": "Explore current and past Baipin projects",
        "project_visit": "Visit project",
        "project_unavailable": "Project discontinued",
        "p1_title": "Baipin Blog",
        "p2_title": "Baipin Navigation",
        "p3_title": "Baipin Radio",
        "p4_title": "Knowledge Garden",
        "p8_title": "Cities: Skylines II Mods",
        "p1_desc": "The personal blog of the site owner.",
        "p2_desc": "A concise customized homepage. Features RSS, custom bookmarks, search engines, backgrounds, and dark mode. Supports full settings export/import.",
        "p3_desc": "Lightweight online customized radio, supports batch importing station sources.",
        "p4_desc": "An AI-powered knowledge garden for organizing ideas and generating mind maps and presentations.",
        "p8_desc": "List of Cities: Skylines II mods created by me",
        "p5_title": "Baipin Forum",
        "p5_desc": "This project was discontinued in 2018.",
        "p6_title": "Baipin Web TV",
        "p6_desc": "This project officially ended on April 21, 2026.",
        "p7_title": "Baipin MC Helper",
        "p7_desc": "Minecraft info station, discontinued in 2018.",
        "menu": "Menu",
        "language": "Select language",
        "theme": "Toggle theme",
        "scroll_prev": "Scroll left",
        "scroll_next": "Scroll right",
        "feed_error": "Failed to load posts",
        "home_title": "Baipin - Portal",
        "projects_title": "Projects - Baipin",
        "p9_title": "Global Universities Application Requirements List",
        "p9_desc": "A comprehensive list of application requirements for universities worldwide, with search by overall rankings, subject rankings, admission requirements and more."
    },
    "zh-TW": {
        "nav_home": "首頁",
        "nav_blog": "部落格",
        "nav_projects": "專案",
        "nav_about": "關於",
        "hero_title": "我欲穿花尋路，直入白雲深處。",
        "hero_desc": "歡迎造訪百品入口網站。",
        "photo_title": "浙江麗水 · 雲和梯田",
        "photo_desc": "攝於2023年旅行時。",
        "news_title": "最新文章",
        "bio": "學生 / Dennis",
        "btn_follow": "關於我",
        "enter_blog": "進入部落格",
        "projects": "查看專案",
        "pp": "隱私權政策",
        "showcase_title": "專案導覽",
        "showcase_desc": "探索百品目前運作中與過往製作的專案",
        "project_visit": "前往專案",
        "project_unavailable": "專案已停止",
        "menu": "選單",
        "language": "選擇語言",
        "theme": "切換主題",
        "scroll_prev": "向左瀏覽",
        "scroll_next": "向右瀏覽",
        "feed_error": "文章載入失敗",
        "home_title": "百品 - 入口網站",
        "projects_title": "專案 - 百品",
        "p1_title": "百品部落格",
        "p1_desc": "站長的個人部落格。",
        "p2_title": "百品導覽",
        "p2_desc": "簡潔的客製化上網首頁，提供 RSS 訂閱、自訂書籤、搜尋引擎、背景與深色模式，並支援匯入及匯出所有自訂設定。",
        "p3_title": "百品電台",
        "p3_desc": "輕量化的線上客製化電台，支援批次匯入電台來源。",
        "p4_title": "知識花園",
        "p4_desc": "使用 AI Agent 自動整理日常想法與知識，產生心智圖和簡報。",
        "p5_title": "百品論壇",
        "p5_desc": "此專案已於2018年停止。",
        "p6_title": "百品網路電視",
        "p6_desc": "此專案已於2026年4月21日正式停止。",
        "p7_title": "百品 MC 助手",
        "p7_desc": "Minecraft 資訊網站，此專案已於2018年終止。",
        "p8_title": "Cities: Skylines II 模組",
        "p8_desc": "由我製作的 Cities: Skylines II 模組。",
        "p9_title": "全球大學申請要求彙整",
        "p9_desc": "彙整各大排名中全球大學的申請要求，支援依綜合排名、學科排名、入學要求等條件搜尋。"
    },
    "yue-HK": {
        "nav_home": "主頁",
        "nav_blog": "網誌",
        "nav_projects": "項目",
        "nav_about": "關於",
        "hero_title": "我欲穿花尋路，直入白雲深處。",
        "hero_desc": "歡迎嚟到百品入口網站。",
        "photo_title": "浙江麗水 · 雲和梯田",
        "photo_desc": "2023年去旅行嗰陣影嘅。",
        "news_title": "最新文章",
        "bio": "學生 / Dennis",
        "btn_follow": "關於我",
        "enter_blog": "入去網誌",
        "projects": "睇吓項目",
        "pp": "私隱政策",
        "showcase_title": "項目導覽",
        "showcase_desc": "睇吓百品而家運作緊同以前整過嘅項目",
        "project_visit": "開啟項目",
        "project_unavailable": "項目已經停止",
        "menu": "選單",
        "language": "揀語言",
        "theme": "切換主題",
        "scroll_prev": "向左睇",
        "scroll_next": "向右睇",
        "feed_error": "載入唔到文章",
        "home_title": "百品 - 入口網站",
        "projects_title": "項目 - 百品",
        "p1_title": "百品網誌",
        "p1_desc": "站長嘅個人網誌。",
        "p2_title": "百品導航",
        "p2_desc": "簡潔嘅自訂上網主頁，有 RSS 訂閱、自訂書籤、搜尋器、背景同深色模式，亦可以匯入同匯出所有自訂設定。",
        "p3_title": "百品電台",
        "p3_desc": "輕巧嘅網上自訂電台，可以批量匯入電台來源。",
        "p4_title": "知識花園",
        "p4_desc": "用 AI Agent 自動整理日常諗法同知識，整成思維導圖同簡報。",
        "p5_title": "百品論壇",
        "p5_desc": "呢個項目喺2018年已經停止咗。",
        "p6_title": "百品網絡電視",
        "p6_desc": "呢個項目喺2026年4月21日已經正式停止咗。",
        "p7_title": "百品 MC 助手",
        "p7_desc": "Minecraft 資訊網站，呢個項目喺2018年已經結束咗。",
        "p8_title": "Cities: Skylines II 模組",
        "p8_desc": "我整嘅 Cities: Skylines II 模組。",
        "p9_title": "全球大學申請要求整合",
        "p9_desc": "整理各大排名入面全球大學嘅申請要求，可以按綜合排名、學科排名、入學要求等條件搵資料。"
    },
    "id": {
        "nav_home": "Beranda",
        "nav_blog": "Blog",
        "nav_projects": "Proyek",
        "nav_about": "Tentang",
        "hero_title": "Mencari jalan di antara bunga, menuju jauh ke dalam awan putih.",
        "hero_desc": "Selamat datang di Portal Baipin.",
        "photo_title": "Terasering Yunhe · Lishui, Zhejiang",
        "photo_desc": "Diambil saat bepergian pada tahun 2023.",
        "news_title": "Artikel Terbaru",
        "bio": "Pelajar / Dennis",
        "btn_follow": "Tentang Saya",
        "enter_blog": "Buka Blog",
        "projects": "Lihat Proyek",
        "pp": "Kebijakan Privasi",
        "showcase_title": "Direktori Proyek",
        "showcase_desc": "Jelajahi proyek Baipin yang aktif maupun terdahulu",
        "project_visit": "Buka proyek",
        "project_unavailable": "Proyek dihentikan",
        "menu": "Menu",
        "language": "Pilih bahasa",
        "theme": "Ganti tema",
        "scroll_prev": "Gulir ke kiri",
        "scroll_next": "Gulir ke kanan",
        "feed_error": "Gagal memuat artikel",
        "home_title": "Baipin - Portal",
        "projects_title": "Proyek - Baipin",
        "p1_title": "Blog Baipin",
        "p1_desc": "Blog pribadi pemilik situs.",
        "p2_title": "Navigasi Baipin",
        "p2_desc": "Halaman beranda yang dapat disesuaikan dengan RSS, markah, mesin pencari, latar belakang, dan mode gelap. Mendukung impor dan ekspor semua pengaturan.",
        "p3_title": "Radio Baipin",
        "p3_desc": "Radio daring ringan yang dapat disesuaikan, mendukung impor sumber stasiun secara massal.",
        "p4_title": "Kebun Pengetahuan",
        "p4_desc": "Menggunakan agen AI untuk menata ide dan pengetahuan sehari-hari secara otomatis serta membuat peta pikiran dan presentasi.",
        "p5_title": "Forum Baipin",
        "p5_desc": "Proyek ini dihentikan pada tahun 2018.",
        "p6_title": "TV Web Baipin",
        "p6_desc": "Proyek ini resmi dihentikan pada 21 April 2026.",
        "p7_title": "Asisten MC Baipin",
        "p7_desc": "Situs informasi Minecraft yang dihentikan pada tahun 2018.",
        "p8_title": "Mod Cities: Skylines II",
        "p8_desc": "Mod Cities: Skylines II buatan saya.",
        "p9_title": "Daftar Persyaratan Pendaftaran Universitas Global",
        "p9_desc": "Daftar persyaratan pendaftaran universitas di seluruh dunia yang dihimpun dari berbagai pemeringkatan, dengan pencarian berdasarkan peringkat keseluruhan, peringkat bidang studi, persyaratan masuk, dan lainnya."
    },
    "ja": {
        "nav_home": "ホーム",
        "nav_blog": "ブログ",
        "nav_projects": "プロジェクト",
        "nav_about": "このサイトについて",
        "hero_title": "花の間に道を探し、白雲の奥深くへ。",
        "hero_desc": "百品ポータルへようこそ。",
        "photo_title": "浙江省麗水 · 雲和の棚田",
        "photo_desc": "2023年の旅行中に撮影。",
        "news_title": "最新の記事",
        "bio": "学生 / Dennis",
        "btn_follow": "自己紹介",
        "enter_blog": "ブログへ",
        "projects": "プロジェクトを見る",
        "pp": "プライバシーポリシー",
        "showcase_title": "プロジェクト一覧",
        "showcase_desc": "百品の公開中のプロジェクトと過去の作品をご覧ください",
        "project_visit": "プロジェクトを開く",
        "project_unavailable": "公開終了",
        "menu": "メニュー",
        "language": "言語を選択",
        "theme": "テーマを切り替え",
        "scroll_prev": "左へスクロール",
        "scroll_next": "右へスクロール",
        "feed_error": "記事を読み込めませんでした",
        "home_title": "百品 - ポータル",
        "projects_title": "プロジェクト - 百品",
        "p1_title": "百品ブログ",
        "p1_desc": "サイト管理者の個人ブログ。",
        "p2_title": "百品ナビ",
        "p2_desc": "RSS、ブックマーク、検索エンジン、背景、ダークモードに対応したシンプルでカスタマイズ可能なスタートページ。すべての設定のインポートとエクスポートにも対応。",
        "p3_title": "百品ラジオ",
        "p3_desc": "放送局のソースを一括インポートできる、軽量でカスタマイズ可能なオンラインラジオ。",
        "p4_title": "知識の庭",
        "p4_desc": "AI エージェントで日々のアイデアや知識を自動整理し、マインドマップやプレゼンテーションを作成。",
        "p5_title": "百品フォーラム",
        "p5_desc": "このプロジェクトは2018年に終了しました。",
        "p6_title": "百品ウェブテレビ",
        "p6_desc": "このプロジェクトは2026年4月21日に正式に終了しました。",
        "p7_title": "百品 MC ヘルパー",
        "p7_desc": "Minecraft の情報サイト。2018年に終了しました。",
        "p8_title": "Cities: Skylines II MOD",
        "p8_desc": "私が制作した Cities: Skylines II の MOD。",
        "p9_title": "世界の大学出願要件一覧",
        "p9_desc": "主要なランキングに基づいて世界各地の大学の出願要件をまとめた一覧。総合順位、分野別順位、入学要件などで検索できます。"
    },
    "ko": {
        "nav_home": "홈",
        "nav_blog": "블로그",
        "nav_projects": "프로젝트",
        "nav_about": "소개",
        "hero_title": "꽃 사이로 길을 찾아, 흰 구름 깊은 곳으로.",
        "hero_desc": "바이핀 포털에 오신 것을 환영합니다.",
        "photo_title": "저장성 리수이 · 윈허 계단식 논",
        "photo_desc": "2023년 여행 중 촬영.",
        "news_title": "최신 글",
        "bio": "학생 / Dennis",
        "btn_follow": "자기소개",
        "enter_blog": "블로그 방문",
        "projects": "프로젝트 보기",
        "pp": "개인정보 처리방침",
        "showcase_title": "프로젝트 목록",
        "showcase_desc": "바이핀의 운영 중인 프로젝트와 이전 작품을 살펴보세요",
        "project_visit": "프로젝트 방문",
        "project_unavailable": "운영 종료",
        "menu": "메뉴",
        "language": "언어 선택",
        "theme": "테마 변경",
        "scroll_prev": "왼쪽으로 스크롤",
        "scroll_next": "오른쪽으로 스크롤",
        "feed_error": "글을 불러오지 못했습니다",
        "home_title": "바이핀 - 포털",
        "projects_title": "프로젝트 - 바이핀",
        "p1_title": "바이핀 블로그",
        "p1_desc": "사이트 운영자의 개인 블로그입니다.",
        "p2_title": "바이핀 내비게이션",
        "p2_desc": "RSS, 사용자 지정 북마크, 검색 엔진, 배경 및 다크 모드를 지원하는 간결한 시작 페이지입니다. 모든 설정을 가져오고 내보낼 수 있습니다.",
        "p3_title": "바이핀 라디오",
        "p3_desc": "방송국 소스 일괄 가져오기를 지원하는 가볍고 맞춤 설정 가능한 온라인 라디오입니다.",
        "p4_title": "지식 정원",
        "p4_desc": "AI 에이전트로 일상의 생각과 지식을 자동으로 정리하고 마인드맵과 프레젠테이션을 만듭니다.",
        "p5_title": "바이핀 포럼",
        "p5_desc": "2018년에 운영이 종료된 프로젝트입니다.",
        "p6_title": "바이핀 웹 TV",
        "p6_desc": "2026년 4월 21일에 공식적으로 운영이 종료된 프로젝트입니다.",
        "p7_title": "바이핀 MC 도우미",
        "p7_desc": "2018년에 운영이 종료된 Minecraft 정보 사이트입니다.",
        "p8_title": "시티즈: 스카이라인 II 모드",
        "p8_desc": "제가 제작한 시티즈: 스카이라인 II 모드입니다.",
        "p9_title": "세계 대학 지원 요건 모음",
        "p9_desc": "주요 대학 순위를 바탕으로 전 세계 대학의 지원 요건을 정리한 목록입니다. 종합 순위, 전공별 순위, 입학 요건 등으로 검색할 수 있습니다."
    }
};
    const isSupported = code => Object.prototype.hasOwnProperty.call(messages, code);
    let current = 'zh-CN';
    try {
        const saved = localStorage.getItem('lang');
        if (isSupported(saved)) current = saved;
    } catch (_) { /* Keep the default if browser storage is unavailable. */ }

    function t(key) {
        return messages[current][key] ?? messages['zh-CN'][key] ?? key;
    }

    function apply(lang) {
        current = isSupported(lang) ? lang : 'zh-CN';
        document.documentElement.lang = current;
        document.title = t(document.body.dataset.page === 'projects' ? 'projects_title' : 'home_title');
        document.querySelectorAll('[data-i18n]').forEach(el => {
            el.textContent = t(el.dataset.i18n);
        });
        document.querySelectorAll('[data-i18n-label]').forEach(el => {
            const label = t(el.dataset.i18nLabel);
            el.setAttribute('aria-label', label);
            el.setAttribute('title', label);
        });
        document.querySelectorAll('[data-language]').forEach(item => {
            item.selected = item.dataset.language === current;
            item.setAttribute('aria-current', item.selected ? 'true' : 'false');
        });
        try { localStorage.setItem('lang', current); } catch (_) { /* Storage is optional. */ }
        document.dispatchEvent(new CustomEvent('languagechange', { detail: current }));
    }

    function init() {
        const menu = document.getElementById('language-menu');
        locales.forEach(locale => {
            const item = document.createElement('mdui-menu-item');
            item.dataset.language = locale.code;
            item.lang = locale.code;
            item.textContent = locale.label;
            item.addEventListener('click', () => {
                apply(locale.code);
                document.getElementById('language-dropdown').open = false;
            });
            menu.appendChild(item);
        });
        apply(current);
    }

    window.BAIPIN_I18N = { t, apply, get language() { return current; } };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
