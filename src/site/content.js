// ─────────────────────────────────────────────────────
//  site/content.js — 新版网站（v2）的共享内容
//  产品、链接、身份描述都在这里改，页面会自动跟着变。
//  文案统一写 { zh, en }；zh 写简体，繁体由 i18n 自动转换。
// ─────────────────────────────────────────────────────

// 身份描述：全站统一口径（不写年份、不写执业会计师、不点名事务所）
export const IDENTITY = {
  short: { zh: "四大出身的财税咨询顾问", en: "Big Four–trained tax consultant" },
  long: {
    zh: "四大出身的财税咨询顾问，\n专注个人跨境财税，15 年+。",
    en: "Big Four–trained tax consultant focused on global mobility tax for individuals, 15+ years.",
  },
};

// 关于我·短版：首页和 /about 共用（完整故事在 StoryPage.jsx）
export const ABOUT_SHORT = [
  {
    zh: "三十岁那年，我在加拿大，卡里只剩不到 500 加币，身边还有一条狗。那时候我已经在财税行业做了好几年，帮别人把账算得清清楚楚，自己的账却一团乱。",
    en: "At thirty, I was in Canada with less than 500 Canadian dollars and a dog. I'd spent years in tax by then, keeping other people's books in perfect order. My own were a mess.",
  },
  {
    zh: "后来，我用一套看起来很“笨”的办法，一步一步，慢慢把日子理顺了。",
    en: "Then, with a method that looked almost too simple, I slowly put my life back in order, one step at a time.",
  },
];

// 信任条：只放可以核实的事实（粉丝数手动写，过了新整数再改）
export const TRUST = [
  { big: { zh: "15 年+", en: "15+ yrs" }, small: { zh: "财税咨询", en: "in tax consulting" } },
  { big: { zh: "四大", en: "Big Four" }, small: { zh: "会计师事务所出身", en: "accounting firm trained" } },
  { big: { zh: "20 余年", en: "20+ yrs" }, small: { zh: "旅居英国、加拿大、新加坡", en: "living in the UK, Canada and Singapore" } },
  { big: { zh: "50 万+", en: "500K+" }, small: { zh: "全网关注", en: "followers" } },
];

// 每周来信
export const NEWSLETTER = {
  name: { zh: "超说周日信", en: "Chaoshuo Sunday Letter" },
  fine: { zh: "随时可以退订。", en: "Unsubscribe anytime." },
};

// ── 免费资源 ─────────────────────────────────────────
// 现在置顶的：财务体检表（首页首屏 + /free 第一张卡）
const GSHEET = (id, mode) => `https://docs.google.com/spreadsheets/d/${id}/${mode}`;
const SHEETS = {
  zh: "1Xj2aduOq-xsF03LjE63TvzCRdr08QIZTeNSghgHtpV8",
  tw: "11hA3JmDo7C5msxGbTRSPCUkCKR5tTTdx5idIze41NOE",
  en: "1pUcrgyH-JPHsBQiQkRhugTUeq7I5FHbN2J6eVEHtbF0",
};

export const CHECKUP = {
  title: { zh: "财务体检表", en: "Money Check-up Sheet" },
  cover: "/free/checkup-report.webp", // 示例版「体检报告」页截图
  wechatKeyword: "体检", // 公众号回复这个词，拿到免费资源合集
  groups: [
    {
      id: "google",
      label: { zh: "Google 表格（海外）", en: "Google Sheets" },
      note: { zh: "打开会提示建立副本，点一下就是你自己的。", en: "It asks you to make a copy. One click and it's yours." },
      items: [
        { label: "简体中文", href: GSHEET(SHEETS.zh, "copy") },
        { label: "繁體中文", href: GSHEET(SHEETS.tw, "copy") },
        { label: "English", href: GSHEET(SHEETS.en, "copy") },
      ],
    },
    {
      id: "feishu",
      label: { zh: "飞书（国内）", en: "Feishu (China)" },
      note: { zh: "登录飞书，点右上角「…」→「创建副本」。", en: "Log in, then \u201c…\u201d → \u201cMake a copy\u201d." },
      items: [
        { label: { zh: "空白版", en: "Blank" }, href: "https://qb895q16v9.feishu.cn/wiki/OowBw19fRi0dY3k6Do0citCYngc" },
        { label: { zh: "示例版", en: "Sample" }, href: "https://qb895q16v9.feishu.cn/wiki/X23qwIzN8i9Krik4bQAc8Cbcnif" },
      ],
    },
    {
      id: "excel",
      label: { zh: "Excel 文件", en: "Excel file" },
      note: { zh: "Excel、WPS、Numbers 都能打开。", en: "Opens in Excel, WPS or Numbers." },
      items: [
        { label: "简体中文", href: GSHEET(SHEETS.zh, "export?format=xlsx") },
        { label: "繁體中文", href: GSHEET(SHEETS.tw, "export?format=xlsx") },
        { label: "English", href: GSHEET(SHEETS.en, "export?format=xlsx") },
        { label: { zh: "国内版 · 百度网盘", en: "China version · Baidu" }, href: "https://pan.baidu.com/s/1jNTUcma6Hdz2NyMaJTB51w?pwd=ii69", hint: { zh: "提取码 ii69", en: "code ii69" } },
      ],
    },
  ],
};

// 30 天财务大扫除：start 是第 1 天（新加坡时间），过了 30 天自动隐藏
export const CLEANUP = {
  title: { zh: "30 天财务大扫除", en: "30-Day Money Clean-up" },
  start: "2026-12-01",
  days: 30,
};

/** 今天是第几天：<1 还没开始，>days 已经结束 */
export function cleanupDay(now = Date.now()) {
  const start = new Date(`${CLEANUP.start}T00:00:00+08:00`).getTime();
  return Math.floor((now - start) / 86400000) + 1;
}

// 之前的置顶资源，现在放在 /free 的「更多免费资源」
export const CHECKLIST = {
  title: { zh: "年底个人财务整理清单", en: "Year-End Money Checklist" },
  file: "/free/year-end-money-checklist.pdf",
  downloadName: "年底个人财务整理清单.pdf",
  cover: "/free/year-end-checklist-cover.webp",
};

// 跨境税务白皮书：上线后把 ready 改成 true、填上 file，按钮自动变成「领白皮书」
export const WHITE_PAPER = {
  ready: false,
  file: null, // 例如 "/free/cross-border-tax-white-paper.pdf"
};

// ── 超说出品 ─────────────────────────────────────────
// live：已经能买了就写 true；没上线写 false，再在 soon 里写「12 月上线」这类字。
//       没上线时单品页显示「上线提醒我」，上线后显示购买按钮。
// buy：购买链接。填了才会出现按钮；没填的平台不显示。
// cover：卡片封面的底色和字色（以后换成真实产品图时，填 image 即可）。
export const PRODUCTS = [
  {
    slug: "personal-cfo",
    group: "money",
    name: { zh: "我的个人财务总监", en: "My Personal CFO" },
    kind: { zh: "记账模板", en: "Money tracker template" },
    one: {
      zh: "每月花十分钟，看清钱从哪来、去了哪、还剩多少。",
      en: "Ten minutes a month to see where your money comes from, where it goes, and what's left.",
    },
    price: "¥98",
    live: false,
    soon: { zh: "12 月上线", en: "Coming in December" },
    href: "/products/personal-cfo",
    cover: { bg: "#e9edff", ink: "#1c2fb8", line: "#cdd5ff", no: "01" },
    buy: {
      // 【待填】上线后把商品链接贴进来
      xiaohongshu: null,
      bilibili: null,
      gumroad: null,
    },
  },
  {
    slug: "reading-map",
    group: "habits",
    name: { zh: "超说阅读地图", en: "Chaologies Reading Map" },
    kind: { zh: "101 本书 · 8 个能力", en: "101 books · 8 abilities" },
    one: {
      zh: "我这几年读过的 101 本书，每本的精华和我的想法。永久免费更新。",
      en: "101 books I've read in recent years, each boiled down with my own take. Free updates, forever.",
    },
    price: "¥39",
    live: true,
    href: "/reading-map",
    cover: { bg: "#e4f0fc", ink: "#123f66", line: "#c6dcf2", no: "02" },
  },
  {
    slug: "weekly-planner",
    group: "habits",
    name: { zh: "极简每周规划", en: "My Minimalist Weekly Planner" },
    kind: { zh: "Notion 模板", en: "Notion template" },
    one: {
      zh: "每周花十分钟，想清楚这周最重要的几件事。",
      en: "Ten minutes a week to work out what matters most this week.",
    },
    price: "¥52",
    live: true,
    href: "/notion-weekly",
    cover: { bg: "#fff5d6", ink: "#5e4500", line: "#f0dfa2", no: "03" },
  },
  {
    slug: "fcpx",
    group: "create",
    name: { zh: "Final Cut Pro 剪辑课", en: "Final Cut Pro Editing Course" },
    kind: { zh: "视频课", en: "Video course" },
    one: {
      zh: "我自己剪口播视频的整套流程，从导入素材到导出成片。",
      en: "The whole workflow I use to edit my talking-head videos, from import to export.",
    },
    price: "¥365",
    live: true,
    href: "/fcpx",
    cover: { bg: "#ffece5", ink: "#86301a", line: "#f6cfc2", no: "04" },
  },
];

// 即将上线：只放一行，不单独做卡片
export const UPCOMING = [
  {
    group: "money",
    name: { zh: "我的个人财务总监 · 完整版", en: "My Personal CFO · Full Edition" },
    when: { zh: "春节前", en: "Before Chinese New Year" },
    href: "/newsletter",
    cta: { zh: "上线通知我", en: "Tell me when it's out" },
  },
  {
    group: "tax",
    name: { zh: "跨境税务白皮书（免费）", en: "Cross-border tax white paper (free)" },
    when: { zh: "2027 年", en: "2027" },
    href: "/tax",
    cta: { zh: "上线通知我", en: "Tell me when it's out" },
  },
  {
    group: "create",
    name: { zh: "口播课", en: "Talking-to-camera course" },
    when: { zh: "春节后", en: "After Chinese New Year" },
    href: "/creator-academy",
    cta: { zh: "上线通知我", en: "Tell me when it's out" },
  },
];

// 四条路径（首页四张卡 + 出品页分组共用）。\n 是窄屏时的断行位置。
export const PATHS = [
  {
    id: "money",
    label: { zh: "管好钱", en: "Money" },
    big: { zh: "收入不低，\n却总是说不清钱花哪了。", en: "Decent income, but no idea where it all goes?" },
    small: { zh: "先搞清楚钱的流向。", en: "Start by seeing where your money flows." },
    cta: { zh: "领取财务体检表", en: "Get the check-up sheet" },
    href: "/free",
  },
  {
    id: "tax",
    label: { zh: "跨境财税", en: "Cross-border tax" },
    big: { zh: "要出国？\n打算回流？", en: "Moving abroad? Moving back?" },
    small: { zh: "把税务的问题捋明白，\n少走一些弯路。", en: "Get the tax side straight and skip the detours." },
    cta: { zh: "白皮书上线通知我", en: "Tell me when the white paper is out" },
    ctaReady: { zh: "领白皮书", en: "Get the white paper" },
    href: "/tax",
  },
  {
    id: "habits",
    label: { zh: "习惯、效率与读书", en: "Habits, focus & reading" },
    big: { zh: "好习惯，\n会让好事顺理成章地发生。", en: "Good habits make good things happen on their own." },
    small: { zh: "读书不只是输入，\n更是把思考变成能用的方法。", en: "Reading isn't just input. It turns thinking into something you can use." },
    cta: { zh: "做本周专注壁纸", en: "Make a weekly focus wallpaper" },
    href: "/weekly-focus",
  },
  {
    id: "create",
    label: { zh: "做内容 · 一人公司", en: "Creating · One-person company" },
    big: { zh: "想让好运更容易找到你，\n就得开始输出。", en: "Want luck to find you more easily? Start putting things out." },
    small: { zh: "一个人，也能做成一家公司。", en: "One person can build a whole company." },
    cta: { zh: "口播课上线通知我", en: "Tell me when the course is out" },
    href: "/creator-academy",
  },
];

// 免费小工具（页尾 + 免费资源页）
export const FREE_TOOLS = [
  { path: "/budget", title: { zh: "50 / 30 / 20 测算表", en: "50 / 30 / 20 Budget Tool" } },
  { path: "/weekly-focus", title: { zh: "本周专注壁纸", en: "Weekly Focus Wallpaper" } },
  { path: "/life-in-weeks", title: { zh: "人生周历", en: "Life in Weeks" } },
];

// 抖音：数据库里的链接是坏的（user/self），这里统一修正
export const DOUYIN_URL = "https://www.douyin.com/user/MS4wLjABAAAAjSP4Ar84_MZCXxInh8wMJGiMgDfYxzthddlZH5SUpIQ";
