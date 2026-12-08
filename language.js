const copy = {
  ko: {
    pageTitle: "Flare Client · Mindustry 런처 다운로드",
    metaTitle: "Flare Client · Mindustry 런처",
    metaDescription: "버전별 프로필과 세이브, Steam 연동, 플레어 모드를 갖춘 Windows용 Mindustry 런처",
    skip: "본문으로",
    navigation: "홈페이지 메뉴",
    chooseLanguage: "언어 선택",
    features: "기능",
    download: "다운로드",
    launcher: "Mindustry 런처",
    heroDescription: "버전별 세이브부터 Steam 연동과 플레어 모드까지 한곳에서",
    downloadWindows: "Windows용 다운로드",
    releaseNotes: "변경사항",
    profileTitleStart: "버전은 골라서,",
    profileTitleEnd: "세이브는 따로",
    profileDescription: "친구와 v7 멀티, 혼자 v8 캠페인, 플레이할 버전마다 프로필 하나씩",
    shareTitle: "원하는 데이터만 공유",
    shareDescription: "같은 버전 계열이라면 설계도, 설정, 캠페인 중 필요한 것만 골라서 공유",
    syncTitle: "GitHub 동기화",
    syncDescription: "내 비공개 저장소에 프로필과 게임 데이터를 동기화",
    profileAlt: "세르플로 캠페인, 친구와 멀티, 클래식 프로필이 나란히 보이는 Flare Client 화면",
    buildTitle: "플레어 빌드",
    campaignTitle: "개선된 캠페인",
    campaignDescription: "싱글플레이에서 플레어 모드를 켜면 자리를 비운 지역의 전투와 유닛 채굴도 계속",
    squadTitle: "부대 관리",
    squadDescription: "선택한 유닛은 부대로 묶어 한 번에 다시 선택하고, 유닛 종류와 수량도 바로 확인",
    steamTitle: "Steam 연동",
    steamDescription: "Steam에서 Mindustry를 보유했다면 계정을 연결해 Steam 지원 빌드로 실행",
    downloadTitle: "Flare Client 다운로드",
    windowsZip: "Windows용 ZIP",
    originalGame: "게임 원본 · Mindustry",
    webSource: "웹 소스",
  },
  en: {
    pageTitle: "Flare Client · Download the Mindustry launcher",
    metaTitle: "Flare Client · Mindustry launcher",
    metaDescription: "A Windows launcher for Mindustry with separate profiles and saves, Steam integration, and Flare Mods",
    skip: "Skip to content",
    navigation: "Main navigation",
    chooseLanguage: "Choose language",
    features: "Features",
    download: "Download",
    launcher: "Mindustry launcher",
    heroDescription: "Version-specific saves, Steam integration, and Flare Mods in one launcher",
    downloadWindows: "Download for Windows",
    releaseNotes: "Release notes",
    profileTitleStart: "Pick a version,",
    profileTitleEnd: "save separately",
    profileDescription: "Play v7 with friends or start a v8 campaign solo, with a profile for each version",
    shareTitle: "Share only what you want",
    shareDescription: "Choose which schematics, settings, or campaign data to share across compatible profiles",
    syncTitle: "Sync with GitHub",
    syncDescription: "Keep your profiles and game data synced through your private repository",
    profileAlt: "Flare Client showing Serpulo Campaign, Multiplayer, and Classic profiles",
    buildTitle: "Flare Build",
    campaignTitle: "Improved Campaign",
    campaignDescription: "Turn on the single-player Flare Mod to keep battles and unit mining going in sectors you leave",
    squadTitle: "Squad management",
    squadDescription: "Group selected units and reselect the squad in one go, with a count for each unit type",
    steamTitle: "Steam integration",
    steamDescription: "Own Mindustry on Steam? Connect your account to launch a Steam-enabled Flare Build",
    downloadTitle: "Download Flare Client",
    windowsZip: "Windows ZIP",
    originalGame: "Original game · Mindustry",
    webSource: "Website source",
  },
  "zh-CN": {
    pageTitle: "Flare Client · Mindustry 启动器下载",
    metaTitle: "Flare Client · Mindustry 启动器",
    metaDescription: "适用于 Windows 的 Mindustry 启动器，支持独立启动配置和存档、Steam 集成及 Flare 模组",
    skip: "跳到正文",
    navigation: "主导航",
    chooseLanguage: "选择语言",
    features: "功能",
    download: "下载",
    launcher: "Mindustry 启动器",
    heroDescription: "独立管理各版本的存档，Steam 集成和 Flare 模组也在同一个启动器里",
    downloadWindows: "下载 Windows 版",
    releaseNotes: "更新日志",
    profileTitleStart: "版本随心选，",
    profileTitleEnd: "存档分开存",
    profileDescription: "和朋友联机玩 v7，或独自挑战 v8 战役，每个版本都有自己的启动配置",
    shareTitle: "只共享需要的数据",
    shareDescription: "同一版本系列的启动配置可以按需共享蓝图、设置和战役数据",
    syncTitle: "GitHub 同步",
    syncDescription: "通过自己的私有仓库同步启动配置和游戏数据",
    profileAlt: "Flare Client 中并排显示塞普罗战役、好友联机和经典版启动配置",
    buildTitle: "Flare 构建版",
    campaignTitle: "战役改进",
    campaignDescription: "在单人游戏中开启 Flare 模组，离开区块后战斗和单位采矿仍会继续",
    squadTitle: "小队管理",
    squadDescription: "把选中的单位编成小队，一次选中整队，还能查看各类单位的数量",
    steamTitle: "Steam 集成",
    steamDescription: "在 Steam 上拥有 Mindustry 后，关联账号即可启动支持 Steam 的 Flare 构建版",
    downloadTitle: "下载 Flare Client",
    windowsZip: "Windows ZIP 压缩包",
    originalGame: "游戏原作 · Mindustry",
    webSource: "网页源码",
  },
};

const screenshots = {
  ko: "assets/profiles.webp",
  en: "assets/profiles-en.webp",
  "zh-CN": "assets/profiles-zh-cn.webp",
};

const languageSelect = document.querySelector("#language");
const textElements = document.querySelectorAll("[data-i18n]");
const profilesPreview = document.querySelector("#profiles-preview");
const preferenceKey = "flare-client-language";

function initialLanguage() {
  try {
    const saved = localStorage.getItem(preferenceKey);
    if (Object.hasOwn(copy, saved)) return saved;
  } catch {
    // Browser language still works when storage is unavailable.
  }

  for (const locale of navigator.languages.length ? navigator.languages : [navigator.language]) {
    const language = locale.toLowerCase().split("-")[0];
    if (language === "zh") return "zh-CN";
    if (language === "ko" || language === "en") return language;
  }
  return "en";
}

function showLanguage(language) {
  const phrases = copy[language];
  document.documentElement.lang = language;
  languageSelect.value = language;

  for (const element of textElements) {
    const text = phrases[element.dataset.i18n];
    const attribute = element.dataset.i18nAttr;
    if (attribute) element.setAttribute(attribute, text);
    else element.textContent = text;
  }

  const screenshot = screenshots[language];
  if (profilesPreview.getAttribute("src") !== screenshot) profilesPreview.src = screenshot;
}

showLanguage(initialLanguage());
languageSelect.parentElement.hidden = false;
languageSelect.addEventListener("change", () => {
  showLanguage(languageSelect.value);
  try {
    localStorage.setItem(preferenceKey, languageSelect.value);
  } catch {
    // The selected language remains active on this page.
  }
});
