// ─────────────────────────────────────────────────────
//  FreePage.jsx — /free 免费资源
//  置顶：财务体检表（各版本）→ 30 天财务大扫除（进行中才显示）
//  → 我的个人财务总监上线提醒 → 更多免费资源 → 免费小工具
//
//  体检表的链接、大扫除的日期在 site/content.js 里改；
//  以后有新的置顶资源，换掉第一张卡，旧的挪进 MORE。
// ─────────────────────────────────────────────────────

import { useEffect } from "react";
import EditorialLines from "./EditorialLines.jsx";
import { tr } from "./i18n.jsx";
import { EmailForm, Lines, SITE_CSS, SiteFooter, SiteNav, Underline } from "./site/chrome.jsx";
import { CHECKLIST, CHECKUP } from "./site/content.js";
import { CheckupLinks, CleanupCard, FREEBIES_CSS } from "./site/freebies.jsx";

const MORE = [
  {
    id: "year-end-checklist",
    title: CHECKLIST.title,
    cover: CHECKLIST.cover,
    file: CHECKLIST.file,
    downloadName: CHECKLIST.downloadName,
    desc: {
      zh: "一页纸，「2027 年前一定要完成的 9 件事」都在上面，做完一项勾一项。",
      en: "One page with all nine steps from the video. Tick them off as you go.",
    },
    meta: { zh: "PDF · 1 页", en: "PDF · 1 page" },
  },
];

const TOOLS = [
  {
    path: "/budget",
    tag: { zh: "个人财务", en: "Money" },
    title: { zh: "50 / 30 / 20 测算表", en: "50 / 30 / 20 Budget Tool" },
    desc: { zh: "五分钟，看清你的钱都花在了哪儿。", en: "Five minutes to see how your money splits between needs, wants and savings." },
  },
  {
    path: "/weekly-focus",
    tag: { zh: "效率", en: "Focus" },
    title: { zh: "本周专注壁纸", en: "Weekly Focus Wallpaper" },
    desc: { zh: "把本周最重要的三件事，做成每天都能看见的壁纸。", en: "Turn this week's three priorities into a wallpaper you see every day." },
  },
  {
    path: "/life-in-weeks",
    tag: { zh: "人生", en: "Life" },
    title: { zh: "人生周历", en: "Life in Weeks" },
    desc: { zh: "把 90 年摊成 4,680 个星期，看看接下来的时间想留给什么。", en: "Lay out 90 years as 4,680 weeks, then decide what the time ahead is for." },
  },
];

const T = {
  title: { zh: "免费资源 · Chaologies", en: "Free resources · Chaologies" },
  eyebrow: { zh: "免费 · 不用注册 · 拿去就能用", en: "Free · No signup · Take what helps" },
  h1a: { zh: "免费的东西，", en: "Free stuff," },
  h1b: { zh: "都放这儿了。", en: "all in one place." },
  sub: [
    { zh: "我做视频时整理的表格、清单和小工具，\n全部免费。", en: "Sheets, checklists and small tools I make alongside my videos. All free." },
    { zh: "以后做了新的，也会先放在这里。", en: "New ones land here first." },
  ],
  latest: { zh: "最新", en: "New" },
  sample: { zh: "示例", en: "Sample" },
  checkupLines: [
    { zh: "第一次填大概 30 分钟。", en: "About 30 minutes the first time." },
    { zh: "填完就知道三个数：每月最少要花多少、应急金能撑几个月、储蓄率是多少。", en: "Then you'll know three numbers: what you need each month, how long your emergency fund lasts, and your savings rate." },
  ],
  pick: { zh: "挑一个顺手的版本：", en: "Pick the version that suits you:" },
  cfoBadge: { zh: "12 月上线", en: "Coming in December" },
  cfoTitle: { zh: "我的个人财务总监", en: "My Personal CFO" },
  cfoText: [
    { zh: "体检表的进阶版：每月花十分钟，看清钱从哪来、去了哪、还剩多少。", en: "The step up from the check-up: ten minutes a month to see where your money comes from, where it goes, and what's left." },
    { zh: "留个邮箱，上线那天告诉你。", en: "Leave your email and I'll tell you when it's live." },
  ],
  remind: { zh: "上线提醒我", en: "Remind me" },
  fine: { zh: "每周日还会收到我的一封信，随时可以退订。", en: "You'll also get my Sunday letter. Unsubscribe anytime." },
  ok: { zh: "好了，上线那天见。", en: "Done. See you on launch day." },
  moreTitle: { zh: "更多免费资源", en: "More free resources" },
  download: { zh: "下载 PDF", en: "Download PDF" },
  toolsTitle: { zh: "免费小工具", en: "Free tools" },
  toolsSub: { zh: "打开网页就能用。", en: "Open in your browser and go." },
  use: { zh: "打开", en: "Open" },
};

export default function FreePage({ lang, setLang, onNavigate, data }) {
  useEffect(() => {
    const previous = document.title;
    document.title = tr(T.title, lang);
    return () => { document.title = previous; };
  }, [lang]);

  const scrollToCheckup = () => document.getElementById("checkup")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="sx frx">
      <style>{SITE_CSS}</style>
      <style>{FREEBIES_CSS}</style>
      <style>{CSS}</style>
      <SiteNav lang={lang} setLang={setLang} onNavigate={onNavigate} current="/free" />

      <header className="sx-wrap frx-hero">
        <div className="sx-eyebrow"><span className="sx-dot" />{tr(T.eyebrow, lang)}</div>
        <h1 className="sx-h1 frx-h1">
          <span className="frx-line">{tr(T.h1a, lang)}</span>
          <span className="frx-line"><span className="sx-u">{tr(T.h1b, lang)}<Underline /></span></span>
        </h1>
        <EditorialLines className="sx-lead" lines={T.sub.map((l) => <Lines key={l.en} text={tr(l, lang)} />)} />
      </header>

      <main className="sx-wrap frx-main">
        {/* 置顶：财务体检表 */}
        <article className="frx-feature" id="checkup">
          <div className="frx-cover">
            <img src={CHECKUP.cover} alt={tr(CHECKUP.title, lang)} width="1377" height="790" />
            <span className="frx-sample">{tr(T.sample, lang)}</span>
          </div>
          <div className="frx-info">
            <span className="frx-new">{tr(T.latest, lang)}</span>
            <h2 className="sx-h2 frx-h2">{tr(CHECKUP.title, lang)}</h2>
            <EditorialLines className="frx-lines" lines={T.checkupLines.map((l) => tr(l, lang))} />
            <p className="frx-pick">{tr(T.pick, lang)}</p>
            <CheckupLinks lang={lang} />
          </div>
        </article>

        {/* 正在进行：30 天财务大扫除（结束后自动不显示） */}
        <CleanupCard lang={lang} onGetSheet={scrollToCheckup} />

        {/* 我的个人财务总监 上线提醒 */}
        <section className="frx-cfo">
          <div>
            <span className="sx-soon">{tr(T.cfoBadge, lang)}</span>
            <h3 className="sx-h3 frx-cfo-t">
              {tr(T.cfoTitle, lang)}
              {lang !== "en" && <span className="frx-cfo-en">My Personal CFO</span>}
            </h3>
            <EditorialLines className="frx-cfo-text" lines={T.cfoText.map((l) => tr(l, lang))} />
          </div>
          <EmailForm
            lang={lang}
            source="free-cfo"
            cta={T.remind}
            fine={tr(T.fine, lang)}
            success={<strong>✓ {tr(T.ok, lang)}</strong>}
          />
        </section>

        {/* 更多免费资源 */}
        <section className="frx-sec">
          <h2 className="sx-h3 frx-sec-t">{tr(T.moreTitle, lang)}</h2>
          <div className="frx-more">
            {MORE.map((item) => (
              <div key={item.id} className="frx-more-card">
                <a href={item.file} target="_blank" rel="noopener noreferrer" className="frx-more-cover">
                  <img src={item.cover} alt="" width="960" height="1357" loading="lazy" />
                </a>
                <div className="frx-more-body">
                  <p className="frx-more-t">{tr(item.title, lang)}</p>
                  <p className="frx-more-d">{tr(item.desc, lang)}</p>
                  <div className="frx-more-foot">
                    <a className="sx-textlink" href={item.file} download={item.downloadName}>
                      {tr(T.download, lang)} <span className="sx-arr">↓</span>
                    </a>
                    <span className="frx-meta">{tr(item.meta, lang)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 免费小工具 */}
        <section className="frx-sec">
          <div className="frx-sec-head">
            <h2 className="sx-h3 frx-sec-t">{tr(T.toolsTitle, lang)}</h2>
            <p className="frx-sec-sub">{tr(T.toolsSub, lang)}</p>
          </div>
          <div className="frx-grid">
            {TOOLS.map((tool) => (
              <a
                key={tool.path}
                className="frx-tool"
                href={tool.path}
                onClick={(e) => { e.preventDefault(); onNavigate(tool.path); }}
              >
                <span className="frx-tool-tag">{tr(tool.tag, lang)}</span>
                <span className="frx-tool-t">{tr(tool.title, lang)}</span>
                <span className="frx-tool-d">{tr(tool.desc, lang)}</span>
                <span className="frx-tool-go">{tr(T.use, lang)} <span className="sx-arr">→</span></span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <SiteFooter lang={lang} onNavigate={onNavigate} platforms={data?.platforms} />
    </div>
  );
}

const CSS = `
.frx-hero { padding-top: 48px; padding-bottom: 36px; }
.frx-line { display: block; }
.frx .frx-main { display: grid; gap: 28px; padding-bottom: 96px; }

.frx-feature { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 56px); align-items: center; padding: clamp(24px, 4vw, 44px); background: var(--surface); border: 1px solid var(--line-2); border-radius: 24px; box-shadow: 0 24px 50px -38px rgba(70,55,25,.45); }
.frx-cover { position: relative; transform: rotate(-1.5deg); }
.frx-cover img { width: 100%; height: auto; border-radius: 10px; border: 1px solid var(--line); box-shadow: 0 26px 44px -22px rgba(70,55,25,.5); background: #fff; }
.frx-sample { position: absolute; top: -12px; right: -10px; font-size: 12px; font-weight: 800; color: #fff; background: var(--honey); padding: 6px 12px; border-radius: 999px; transform: rotate(6deg); box-shadow: 0 8px 16px -8px rgba(120,80,10,.6); }
.frx-new { display: inline-block; font-size: 11px; font-weight: 700; letter-spacing: .08em; color: #fff; background: var(--honey); padding: 4px 11px; border-radius: 999px; margin-bottom: 12px; }
.frx-h2 { margin-bottom: 12px; }
.frx-lines { font-size: 16px; line-height: 1.7; color: var(--ink-500); margin-bottom: 22px; --editorial-line-gap: .05em; }
.frx-pick { font-size: 14px; font-weight: 700; color: var(--ink); margin-bottom: 12px; }

.frx-cfo { display: grid; grid-template-columns: minmax(0, 1fr) minmax(280px, 420px); gap: 20px 40px; align-items: center; padding: 26px 30px; background: var(--honey-soft); border-radius: 20px; }
.frx-cfo-t { margin: 10px 0 8px; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; }
.frx-cfo-en { font-family: var(--font-serif); font-style: italic; font-weight: 400; font-size: 15px; color: var(--ink-400); }
.frx-cfo-text { font-size: 15px; line-height: 1.7; color: var(--ink-700); --editorial-line-gap: .05em; }

.frx-sec { padding-top: 32px; }
.frx-sec-head { display: flex; align-items: baseline; gap: 14px; flex-wrap: wrap; margin-bottom: 16px; }
.frx-sec-t { margin-bottom: 16px; }
.frx-sec-head .frx-sec-t { margin-bottom: 0; }
.frx-sec-sub { font-size: 14.5px; color: var(--ink-400); }
.frx-more { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.frx-more-card { display: grid; grid-template-columns: 96px minmax(0, 1fr); gap: 18px; align-items: center; padding: 18px; background: var(--surface); border: 1px solid var(--line-2); border-radius: 18px; }
.frx-more-cover img { width: 100%; height: auto; border-radius: 4px; border: 1px solid var(--line); transform: rotate(-2deg); }
.frx-more-t { font-size: 16.5px; font-weight: 700; margin-bottom: 4px; }
.frx-more-d { font-size: 14px; line-height: 1.65; color: var(--ink-500); margin-bottom: 10px; text-wrap: pretty; }
.frx-more-foot { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; }
.frx-meta { font-size: 12.5px; color: var(--ink-300); }

.frx-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.frx-tool { display: flex; flex-direction: column; gap: 8px; padding: 22px; background: var(--surface); border: 1px solid var(--line-2); border-radius: 18px; transition: transform var(--ease), box-shadow var(--ease), border-color var(--ease); }
.frx-tool:hover { transform: translateY(-3px); box-shadow: var(--lift); border-color: var(--line); }
.frx-tool-tag { align-self: flex-start; font-size: 11.5px; font-weight: 700; color: var(--ink-500); background: var(--paper); border: 1px solid var(--line); padding: 3px 10px; border-radius: 999px; }
.frx-tool-t { font-size: 17px; font-weight: 700; }
.frx-tool-d { font-size: 14px; line-height: 1.65; color: var(--ink-500); flex: 1; text-wrap: pretty; }
.frx-tool-go { font-size: 13.5px; font-weight: 700; display: inline-flex; gap: 6px; }

@media (max-width: 960px) {
  .frx-feature { grid-template-columns: minmax(0, 1fr); }
  .frx-cover { max-width: 560px; }
  .frx-cfo { grid-template-columns: minmax(0, 1fr); }
  .frx-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .frx-more { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 720px) {
  .frx-hero { padding-top: 28px; padding-bottom: 24px; }
  .frx .frx-main { gap: 20px; padding-bottom: 64px; }
  .frx-cfo { padding: 22px; }
  .frx-grid { grid-template-columns: minmax(0, 1fr); }
  .frx-more-card { grid-template-columns: 72px minmax(0, 1fr); }
}
`;
