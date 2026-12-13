/**
 * =========================================================================
 * 全站主題設定檔（長期擴充維護的核心檔案）
 * -------------------------------------------------------------------------
 * 以後每次新增或完成一個基督教主題，只需要：
 *   1. 在 topics/<主題資料夾>/index.html 放入該主題的網頁
 *   2. 在下方的 TOPICS 陣列中新增一筆資料（或把 status 從 "planned" 改為 "ready"）
 * 主畫面就會自動更新，不需要修改主畫面程式碼！
 * =========================================================================
 */

window.SITE_CONFIG = {
  title: "真道與足跡",
  subtitle: "教會弟兄姊妹的聖經地圖、歷史與信仰學習小站",
  verse: "你的話是我腳前的燈，是我路上的光。",
  verseRef: "詩篇 119:105（和合本）",
  footerNote: "本站持續慢慢整理與更新中，願主的話語成為我們日常的亮光與力量。",
  lastUpdated: "2026 年 12 月"
};

window.TOPIC_CATEGORIES = [
  { id: "all", label: "全部主題" },
  { id: "map-history", label: "聖經地圖與歷史" },
  { id: "jesus", label: "耶穌生平與教導" },
  { id: "books", label: "聖經書卷與人物" },
  { id: "life", label: "信仰與靈修生活" }
];

window.TOPICS = [
  {
    id: "paul-journeys",
    title: "保羅宣教旅程：互動地圖與書信導覽",
    category: "map-history",
    status: "ready", // "ready" = 已上線可閱讀 | "planned" = 籌備中
    url: "topics/paul-journeys/index.html",
    updatedAt: "2026-12",
    summary: "透過地中海互動地圖，按宣教順序與年份走訪保羅四次宣教旅程共 27 個站點，點擊地圖閱讀各城故事、使徒行傳經文與十三卷保羅書信。",
    highlights: ["四次宣教路線圖", "27 站故事與經文", "十三卷書信索引"]
  },
  {
    id: "prophets-timeline",
    title: "大小先知書：南北國歷史時間軸與事奉地圖",
    category: "books",
    status: "ready",
    url: "topics/prophets-timeline/index.html",
    updatedAt: "2026-12",
    summary: "上下分欄對照：上方以北王、西元年分與大小先知、南王三主軸及輔助線呈現先知發言對象，移入可看重要經文與南北王善惡行為；下方點擊先知即呈現事奉地點地圖。",
    highlights: ["三主軸歷史時間軸", "南北王善惡對照", "先知事奉地點地圖"]
  },
  {
    id: "jesus-footsteps",
    title: "耶穌的腳蹤：四福音書生平地圖",
    category: "jesus",
    status: "planned",
    url: "topics/coming-soon.html?id=jesus-footsteps",
    summary: "從伯利恆降生、拿撒勒成長、加利利海邊傳道與神蹟，一路走向耶路撒冷受難與復活，結合地理路線對照四福音記載。",
    plannedOutline: [
      "加利利事工路線與主要神蹟地點",
      "撒瑪利亞與猶太地往返行程",
      "受難週最後七日在耶路撒冷的足跡",
      "四福音書平行經文對照"
    ]
  },
  {
    id: "exodus-wilderness",
    title: "出埃及與曠野四十年：以色列人行進路線",
    category: "map-history",
    status: "planned",
    url: "topics/coming-soon.html?id=exodus-wilderness",
    summary: "跟隨以色列百姓從埃及歌珊地出發，過紅海、在西乃山領受十誡與會幕藍圖，歷經曠野操練直到進入迦南應許之地。",
    plannedOutline: [
      "十災背景與逾越節的救贖預表",
      "西乃半島行進地圖與安營站點",
      "會幕結構圖解與敬拜意義",
      "曠野四十年的信心功課"
    ]
  },
  {
    id: "bible-66-overview",
    title: "聖經 66 卷書全覽與救贖時間軸",
    category: "books",
    status: "planned",
    url: "topics/coming-soon.html?id=bible-66-overview",
    summary: "用簡明清楚的時間軸與分類卡片，一次掌握舊約 39 卷與新約 27 卷的寫作背景、作者、核心信息與前後呼應。",
    plannedOutline: [
      "舊約與新約歷史年代總覽軸",
      "律法書、歷史書、詩歌智慧書、先知書導讀",
      "福音書、書信與啟示錄結構整理",
      "適合教會讀經進度的搭配建議"
    ]
  },
  {
    id: "jesus-parables",
    title: "耶穌的比喻：天國的奧秘",
    category: "jesus",
    status: "planned",
    url: "topics/coming-soon.html?id=jesus-parables",
    summary: "整理撒種、浪子回頭、好撒瑪利亞人、十個童女等經典比喻，透過第一世紀猶太生活背景，體會耶穌話語中的恩典與提醒。",
    plannedOutline: [
      "按主題分類的天國比喻導讀",
      "當時農耕、婚宴與日常文化背景小百科",
      "比喻核心信息與小組分享思考題"
    ]
  },
  {
    id: "ot-biographies",
    title: "舊約人物誌：信心見證人的生命故事",
    category: "books",
    status: "planned",
    url: "topics/coming-soon.html?id=ot-biographies",
    summary: "認識亞伯拉罕、約瑟、摩西、路得、大衛、以利亞與但以理等人物的真實掙扎與信心腳步，看見信實之神的帶領。",
    plannedOutline: [
      "人物生平年代與關鍵轉折事件",
      "軟弱與成長中的屬靈功課",
      "如何指向新約基督的救恩"
    ]
  },
  {
    id: "faith-devotion",
    title: "初信與靈修指引：讀經、禱告與教會生活",
    category: "life",
    status: "planned",
    url: "topics/coming-soon.html?id=faith-devotion",
    summary: "給慕道朋友、初信弟兄姊妹或家庭靈修使用的樸實指南，包含每日讀經方法、禱告陪伴與常見信仰問答。",
    plannedOutline: [
      "如何開始讀聖經（給新手的溫和建議）",
      "禱告的意義與主禱文逐句默想",
      "教會團契、洗禮與聖餐的基本認識"
    ]
  }
];
