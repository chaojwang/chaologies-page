// ─────────────────────────────────────────────────────
//  site/AboutPage.jsx — /about 关于我（v2，短版）
//  只讲一个短故事 + 现在在做什么 + 几件小事 + 平台。
//  完整的故事在 /about/story（StoryPage.jsx）。
// ─────────────────────────────────────────────────────

import { tr } from "../i18n.jsx";
import { A, Lines, PageShell, PlatformGrid, Underline } from "./chrome.jsx";
import { ABOUT_SHORT, IDENTITY } from "./content.js";

const T = {
  title: { zh: "关于我 · Chao", en: "About · Chao" },
  eyebrow: { zh: "关于我", en: "About" },
  h1: { zh: "你好，我是 Chao。", en: "Hi, I'm Chao." },
  now: {
    zh: "现在我住在新加坡，一个人开了家小公司：做财税咨询，拍视频，也做一些自己用得上的小工具。",
    en: "These days I live in Singapore and run a one-person company: tax consulting, videos, and small tools I actually use.",
  },
  storyKicker: { zh: "完整的故事", en: "The full story" },
  storyTitle: { zh: "五百加币，和一条狗", en: "Five hundred dollars and a dog" },
  storyCta: { zh: "听我讲完整的故事", en: "Hear the full story" },
  factsTitle: { zh: "几件小事", en: "A few small things" },
  facts: [
    { zh: "17 岁一个人去英国，第一份工作是超市收银员。", en: "Moved to the UK alone at 17. First job: supermarket cashier." },
    { zh: "大学在星巴克做咖啡师，拿过 Coffee Master。", en: "Was a Starbucks barista at uni, and a Coffee Master." },
    { zh: "天生内向，到现在也是。", en: "Introvert by nature. Still am." },
    { zh: "从大学起，就喜欢拍照和写东西。", en: "Have loved taking photos and writing since uni." },
  ],
  findMe: { zh: "在这些地方，也能找到我", en: "Find me here, too" },
  galleryLabel: { zh: "几张照片", en: "A few photos" },
};

// 关于页下方的三张照片（换图只改这里）
const GALLERY = [
  { src: "/photos/chao-smile.webp", w: 1170, h: 1600, pos: "50% 22%", alt: { zh: "Chao 靠在走廊墙边", en: "Chao leaning against a hallway wall" } },
  { src: "/photos/chao-glasses.webp", w: 1600, h: 1200, pos: "45% 50%", alt: { zh: "手里拿着眼镜，桌上是电脑和手机", en: "Glasses in hand over a laptop and phone" } },
  { src: "/photos/chao-profile.webp", w: 1200, h: 1600, pos: "50% 35%", alt: { zh: "Chao 的侧脸，看向窗外", en: "Chao in profile, looking out the window" } },
];

export default function AboutPage({ lang, setLang, onNavigate, data }) {
  return (
    <PageShell lang={lang} setLang={setLang} onNavigate={onNavigate} current="/about" platforms={data.platforms} title={tr(T.title, lang)}>
      <style>{CSS}</style>

      <header className="ab-hero">
        <div className="sx-narrow">
          <img className="ab-photo" src="/photos/chao-tweed.webp" alt="Chao" width="1200" height="1600" />
          <div className="sx-eyebrow"><span className="sx-dot" />{tr(T.eyebrow, lang)}</div>
          <h1 className="sx-h1 ab-h1"><span className="sx-u">{tr(T.h1, lang)}<Underline /></span></h1>
          <p className="ab-id"><Lines text={tr(IDENTITY.long, lang)} /></p>
        </div>
      </header>

      <article className="sx-narrow ab-body">
        {ABOUT_SHORT.map((p, i) => <p key={i}>{tr(p, lang)}</p>)}
        <p>{tr(T.now, lang)}</p>

        <A to="/about/story" onNavigate={onNavigate} className="ab-story">
          <span className="ab-story-k">{tr(T.storyKicker, lang)}</span>
          <span className="ab-story-t">{tr(T.storyTitle, lang)}</span>
          <span className="ab-story-go">{tr(T.storyCta, lang)} <span className="sx-arr">→</span></span>
        </A>

        <aside className="ab-facts">
          <p className="ab-facts-t sx-hand">{tr(T.factsTitle, lang)}</p>
          <ul>
            {T.facts.map((f, i) => <li key={i}>{tr(f, lang)}</li>)}
          </ul>
        </aside>
      </article>

      <section className="sx-wrap ab-gallery" aria-label={tr(T.galleryLabel, lang)}>
        {GALLERY.map((g) => (
          <figure key={g.src} className="sx-photo">
            <img src={g.src} alt={tr(g.alt, lang)} width={g.w} height={g.h} loading="lazy" style={{ objectPosition: g.pos }} />
          </figure>
        ))}
      </section>

      <section className="sx-wrap ab-find">
        <p className="ab-find-t">{tr(T.findMe, lang)}</p>
        <PlatformGrid lang={lang} platforms={data.platforms} />
      </section>
    </PageShell>
  );
}

const CSS = `
.ab-hero { padding: 56px 0 8px; }
.ab-photo { width: 100%; height: auto; aspect-ratio: 16 / 10; object-fit: cover; object-position: 50% 28%; border-radius: 28px; margin-bottom: 44px; background: #e9e6e1; }
.ab-h1 { margin-bottom: 18px; }
.ab-id { font-size: 16px; line-height: 1.7; color: var(--ink-500); }
.ab-body { padding-top: 36px; padding-bottom: 72px; }
.ab-body > p { font-size: 18px; line-height: 1.95; color: var(--ink-700); margin-bottom: 20px; text-wrap: pretty; }
.ab-story { display: flex; flex-direction: column; gap: 6px; margin: 36px 0 0; padding: 26px 28px; background: var(--ink); color: #fff; border-radius: 20px; transition: transform var(--ease), box-shadow var(--ease); }
.ab-story:hover { transform: translateY(-3px); box-shadow: var(--lift); }
.ab-story-go .sx-arr { color: inherit; }
.ab-story-k { font-size: 11.5px; font-weight: 700; letter-spacing: .14em; text-transform: uppercase; color: rgba(255,255,255,.55); }
.ab-story-t { font-family: var(--font-serif); font-size: clamp(24px, 3vw, 30px); font-weight: 600; letter-spacing: -0.01em; }
.ab-story-go { display: inline-flex; gap: 6px; margin-top: 8px; font-size: 15px; font-weight: 700; color: var(--teal); }
.ab-facts { margin-top: 48px; padding: 28px 30px; background: var(--honey-soft); border-radius: 18px; transform: rotate(-0.6deg); }
.ab-facts-t { font-size: 22px; color: var(--honey-600); margin-bottom: 14px; }
.ab-facts ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.ab-facts li { position: relative; padding-left: 20px; font-size: 15.5px; line-height: 1.7; color: var(--ink-700); }
.ab-facts li::before { content: ""; position: absolute; left: 2px; top: .72em; width: 7px; height: 7px; border-radius: 50%; background: var(--honey); }
.ab-gallery { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; padding-bottom: 80px; }
.ab-gallery .sx-photo { aspect-ratio: 4 / 5; }
.ab-find { padding-bottom: 88px; }
.ab-find-t { font-size: 13px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-400); margin-bottom: 16px; }
@media (max-width: 720px) {
  .ab-hero { padding-top: 32px; }
  .ab-gallery { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; padding-bottom: 56px; }
  .ab-gallery .sx-photo { border-radius: 20px; }
  .ab-gallery .sx-photo:first-child { grid-column: 1 / -1; aspect-ratio: 4 / 4.2; }
  .ab-photo { aspect-ratio: 4 / 4.4; border-radius: 24px; margin-bottom: 32px; }
  .ab-body > p { font-size: 17px; line-height: 1.9; }
  .ab-story { padding: 22px; }
  .ab-facts { padding: 22px; }
}
`;
