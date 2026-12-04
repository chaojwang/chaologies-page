// ─────────────────────────────────────────────────────
//  site/HomePage.jsx — 新首页（v2）
//  首屏（领清单）→ 信任条 → 四张卡 → 超说出品 → 你好，我是 Chao + 平台 → 超说周日信
// ─────────────────────────────────────────────────────

import EditorialLines from "../EditorialLines.jsx";
import { tr } from "../i18n.jsx";
import {
  A, Circled, Doodle, EmailForm, Lines, PageShell, PlatformGrid, ProductCard, SectionHead, Underline,
} from "./chrome.jsx";
import { ABOUT_SHORT, CHECKUP, NEWSLETTER, PATHS, PRODUCTS, TRUST, WHITE_PAPER } from "./content.js";
import { CheckupLinks, CleanupStrip, FREEBIES_CSS } from "./freebies.jsx";

const T = {
  title: { zh: "Chao · 超说 Chaologies", en: "Chao · Chaologies" },
  h1a: { zh: "普通人，", en: "Ordinary people" },
  h1b: { zh: "也能把日子过富足。", en: "can live well, too." },
  // h1b 拆成三段，中间那个词画手绘下划线
  h1bPre: { zh: "也能把日子过", en: "can live " },
  h1bKey: { zh: "富足", en: "well" },
  h1bEnd: { zh: "。", en: ", too." },
  heroCta: { zh: "免费领体检表", en: "Get the free check-up sheet" },
  photoTag: { zh: "Chao · 财税咨询顾问 · 现居新加坡", en: "Chao · Tax consultant · Singapore" },
  sub: [
    { zh: "我是 Chao，四大出身的财税咨询顾问。", en: "I'm Chao, a Big Four–trained tax consultant." },
    { zh: "我把自己管钱、过日子的方法和小工具，\n都放在这里了，大部分免费。", en: "This is where I keep the methods and little tools I use for money and life. Most are free." },
  ],
  hi: { zh: "你好，我是 Chao", en: "Hi, I'm Chao" },
  lmKicker: { zh: "免费领取", en: "Free" },
  lmCta: { zh: "发给我", en: "Send it" },
  lmLine: { zh: "第一次填大概 30 分钟，填完就知道自己的钱是什么状况。", en: "About 30 minutes the first time. Then you'll know exactly where your money stands." },
  lmFine1: { zh: "留个邮箱就能领，每周日还会收到我的一封信。", en: "Leave your email to get it. You'll also get my Sunday letter." },
  lmFine2: { zh: "不想留邮箱？公众号回复「{kw}」也行。", en: "" },
  lmOk: { zh: "好了，挑一个顺手的版本：", en: "Done. Pick the version that suits you:" },
  lmOkSub: { zh: "周日见。", en: "See you on Sunday." },
  pathsTitle: { zh: "你现在，\n最想先解决哪件事？", en: "What do you most want\nto sort out right now?" },
  productsTitle: { zh: "超说出品", en: "Things I've made" },
  productsSub: { zh: "我自己在用，也愿意为它负责的东西。", en: "Things I use myself and am happy to stand behind." },
  allProducts: { zh: "看全部出品", en: "See everything" },
  aboutTitle: { zh: "你好，我是 Chao。", en: "Hi, I'm Chao." },
  aboutPre: { zh: "你好，\n我是 ", en: "Hi,\nI'm " },
  aboutEnd: { zh: "。", en: "." },
  story: { zh: "听我讲完整的故事", en: "Hear the full story" },
  findMe: { zh: "在这些地方，也能找到我", en: "Find me here, too" },
  nlTitle: { zh: "每周日，\n给你写一封关于钱的信。", en: "Every Sunday,\na letter about money, for you." },
  nlSub: {
    zh: "有时讲个故事，有时答个问题，五分钟就能读完。",
    en: "Sometimes a story, sometimes an answer to a question. Five minutes to read.",
  },
  nlCta: { zh: "订阅", en: "Subscribe" },
  nlOk: { zh: "订好了。", en: "You're in." },
  nlOkSub: { zh: "周日见。", en: "See you on Sunday." },
};

function Hero({ lang, onNavigate }) {
  const fine2 = tr(T.lmFine2, lang).replace("{kw}", CHECKUP.wechatKeyword);
  const toCard = (e) => {
    e.preventDefault();
    document.getElementById("checkup-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  return (
    <section className="hp-hero">
      <div className="sx-wrap">
        <div className="hp-hero-copy">
          <CleanupStrip lang={lang} onClick={() => onNavigate("/free")} />
          <h1 className="sx-h1 hp-h1">
            <span className="hp-h1-line">{tr(T.h1a, lang)}</span>
            <span className="hp-h1-line">
              {tr(T.h1bPre, lang)}<span className="sx-u">{tr(T.h1bKey, lang)}<Underline /></span>{tr(T.h1bEnd, lang)}
            </span>
          </h1>
          <EditorialLines className="sx-lead hp-sub" lines={T.sub.map((l) => <Lines key={l.en} text={tr(l, lang)} />)} />
          <div className="hp-hero-btns">
            <a href="#checkup-card" className="sx-btn sx-btn-honey" onClick={toCard}>{tr(T.heroCta, lang)}</a>
            <A to="/about/story" onNavigate={onNavigate} className="sx-textlink">
              {tr(T.story, lang)} <span className="sx-arr">›</span>
            </A>
          </div>
        </div>

        <div className="hp-bento">
          <figure className="hp-photo">
            <img src="/photos/chao-studio.webp" alt="Chao" width="1100" height="1331" />
            <figcaption className="hp-photo-tag">{tr(T.photoTag, lang)}</figcaption>
          </figure>

          <aside className="hp-lm" id="checkup-card" aria-labelledby="hp-lm-title">
            <Doodle kind="arrow" className="hp-lm-arrow" />
            <span className="hp-lm-kicker">{tr(T.lmKicker, lang)}</span>
            <h2 className="hp-lm-title" id="hp-lm-title">{tr(CHECKUP.title, lang)}</h2>
            <p className="hp-lm-line">{tr(T.lmLine, lang)}</p>
            <A to="/free" onNavigate={onNavigate} className="hp-lm-cover" aria-label={tr(CHECKUP.title, lang)}>
              <img src={CHECKUP.cover} alt="" width="1377" height="790" />
            </A>
            <EmailForm
              lang={lang}
              source="home-checkup"
              tone="honey"
              cta={T.lmCta}
              fine={<>{tr(T.lmFine1, lang)}{fine2 && <><br />{fine2}</>}</>}
              success={(
                <>
                  <strong>✓ {tr(T.lmOk, lang)}</strong>
                  <CheckupLinks lang={lang} compact />
                  <p className="sx-fine">{tr(T.lmOkSub, lang)}</p>
                </>
              )}
            />
          </aside>
        </div>
      </div>
    </section>
  );
}

function TrustBar({ lang }) {
  return (
    <section className="hp-trust" aria-label={lang === "en" ? "About Chao in numbers" : "关于 Chao"}>
      <ul className="sx-wrap hp-trust-list">
        {TRUST.map((item, i) => (
          <li key={i}>
            <span className="hp-trust-big">{tr(item.big, lang)}</span>
            <span className="hp-trust-small">{tr(item.small, lang)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Paths({ lang, onNavigate }) {
  return (
    <section className="sx-sec hp-paths-sec">
      <div className="sx-wrap">
        <SectionHead lang={lang} title={T.pathsTitle} center />
        <div className="hp-paths">
          {PATHS.map((path, i) => (
            <A key={path.id} to={path.href} onNavigate={onNavigate} className={`hp-path hp-path-${path.id}`}>
              <span className="hp-path-top">
                <span className="hp-path-label">{tr(path.label, lang)}</span>
                <span className="hp-path-no">0{i + 1}</span>
              </span>
              <span className="hp-path-big"><Lines text={tr(path.big, lang)} breakAt="always" /></span>
              <span className="hp-path-small"><Lines text={tr(path.small, lang)} breakAt="always" /></span>
              <span className="hp-path-go">
                {tr(path.ctaReady && WHITE_PAPER.ready ? path.ctaReady : path.cta, lang)} <span className="sx-arr">›</span>
              </span>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}

function Products({ lang, onNavigate }) {
  return (
    <section className="sx-sec hp-products">
      <div className="sx-wrap">
        <div className="hp-row-head">
          <SectionHead lang={lang} title={T.productsTitle} sub={T.productsSub} />
          <A to="/products" onNavigate={onNavigate} className="sx-textlink hp-all">
            {tr(T.allProducts, lang)} <span className="sx-arr">›</span>
          </A>
        </div>
        <div className="sx-pgrid">
          {PRODUCTS.map((p) => <ProductCard key={p.slug} product={p} lang={lang} onNavigate={onNavigate} />)}
        </div>
      </div>
    </section>
  );
}

function AboutShort({ lang, onNavigate, platforms }) {
  return (
    <section className="sx-sec hp-about">
      <div className="sx-wrap">
        <figure className="hp-about-photo">
          <img src="/photos/chao-desk.webp" alt={lang === "en" ? "Chao in his study" : "Chao 在书房"} width="1800" height="1200" loading="lazy" />
        </figure>
        <div className="hp-about-grid">
          <h2 className="sx-h2 hp-about-h">
            <Lines text={tr(T.aboutPre, lang)} breakAt="always" /><Circled>Chao</Circled>{tr(T.aboutEnd, lang)}
          </h2>
          <div className="hp-about-copy">
            <div className="hp-about-text">
              {ABOUT_SHORT.map((p, i) => <p key={i}>{tr(p, lang)}</p>)}
            </div>
            <A to="/about/story" onNavigate={onNavigate} className="sx-textlink hp-story">
              {tr(T.story, lang)} <span className="sx-arr">›</span>
            </A>
            <div className="hp-find">
              <p className="hp-find-t">{tr(T.findMe, lang)}</p>
              <PlatformGrid lang={lang} platforms={platforms} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function NewsletterBand({ lang, source = "home-newsletter" }) {
  return (
    <section className="hp-nl" id="newsletter">
      <div className="sx-wrap hp-nl-in">
        <div className="sx-eyebrow hp-nl-kicker">{tr(NEWSLETTER.name, lang)}</div>
        <h2 className="sx-h2 hp-nl-title"><Lines text={tr(T.nlTitle, lang)} breakAt="always" /></h2>
        <p className="hp-nl-sub">{tr(T.nlSub, lang)}</p>
        <EmailForm
          lang={lang}
          source={source}
          tone="honey"
          cta={T.nlCta}
          fine={tr(NEWSLETTER.fine, lang)}
          success={<><strong>✓ {tr(T.nlOk, lang)}</strong>{tr(T.nlOkSub, lang)}</>}
        />
      </div>
    </section>
  );
}

export default function HomePage({ lang, setLang, onNavigate, data }) {
  return (
    <PageShell
      lang={lang}
      setLang={setLang}
      onNavigate={onNavigate}
      current="home"
      platforms={data.platforms}
      title={tr(T.title, lang)}
    >
      <style>{CSS}</style>
      <style>{FREEBIES_CSS}</style>
      <Hero lang={lang} onNavigate={onNavigate} />
      <TrustBar lang={lang} />
      <Paths lang={lang} onNavigate={onNavigate} />
      <Products lang={lang} onNavigate={onNavigate} />
      <AboutShort lang={lang} onNavigate={onNavigate} platforms={data.platforms} />
      <NewsletterBand lang={lang} />
    </PageShell>
  );
}

export const NEWSLETTER_BAND_CSS = `
.hp-nl { background: var(--surface); padding: 112px 0; }
.hp-nl-in { max-width: 760px; text-align: center; display: flex; flex-direction: column; align-items: center; }
.hp-nl-kicker { margin-bottom: 14px; }
.hp-nl-sub { font-size: 19px; line-height: 1.7; color: var(--ink-500); margin: 18px 0 30px; }
.hp-nl .sx-formwrap { width: 100%; max-width: 480px; }
.hp-nl .sx-form { margin: 0 auto; }
@media (max-width: 720px) { .hp-nl { padding: 80px 0; } .hp-nl-sub { font-size: 17px; } }
`;

const CSS = `
/* HERO */
.hp-hero { padding: 72px 0 32px; }
.hp-hero-copy { display: flex; flex-direction: column; align-items: center; text-align: center; }
.hp-hero .fb-strip { margin: 0 0 32px; }
.hp-h1 { font-size: clamp(34px, 9.2vw, 104px); margin-bottom: 26px; }
.hp-h1-line { display: block; }
.hp-sub { max-width: 34em; margin: 0 auto; }
.hp-hero-btns { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 12px 28px; margin-top: 36px; }

.hp-bento { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.12fr); gap: 20px; margin-top: 80px; align-items: stretch; }
.hp-photo { position: relative; margin: 0; min-height: 460px; border-radius: 32px; overflow: hidden; background: #e3e2e7; }
.hp-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 18%; }
.hp-photo-tag { position: absolute; left: 18px; bottom: 18px; padding: 9px 16px; border-radius: 999px; background: rgba(255,255,255,.88); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); font-size: 14px; font-weight: 500; color: var(--ink); }

.hp-lm { position: relative; display: flex; flex-direction: column; gap: 14px; padding: clamp(28px, 3.6vw, 48px); border-radius: 32px; background: var(--surface); }
.hp-lm-arrow { width: 92px; height: 70px; left: -78px; top: -42px; transform: rotate(-8deg); }
.hp-lm-kicker { font-size: 15px; font-weight: 600; color: var(--honey); }
.hp-lm-title { font-size: clamp(32px, 3.2vw, 44px); font-weight: 800; letter-spacing: -0.03em; line-height: 1.12; margin: 0; }
.hp-lm-line { font-size: 17px; line-height: 1.65; color: var(--ink-500); }
.hp-lm-cover { display: block; margin: 8px 0 10px; border-radius: 16px; overflow: hidden; background: #fff; box-shadow: 0 1px 2px rgba(0,0,0,.05), 0 14px 32px -18px rgba(0,0,0,.22); transition: transform var(--ease); }
.hp-lm-cover:hover { transform: translateY(-3px); }
.hp-lm-cover img { width: 100%; height: auto; }
.hp-lm .sx-ok strong { margin-bottom: 12px; }

/* TRUST */
.hp-trust { padding: 72px 0 8px; }
.hp-trust-list { list-style: none; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 32px 24px; text-align: center; }
.hp-trust-list li { display: flex; flex-direction: column; gap: 8px; }
.hp-trust-big { font-family: var(--font-display); font-size: clamp(34px, 3.8vw, 52px); font-weight: 800; letter-spacing: -0.04em; line-height: 1.05; color: var(--ink); }
.hp-trust-small { font-size: 15.5px; line-height: 1.5; color: var(--ink-400); }

/* PATHS */
.hp-paths { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.hp-path { display: flex; flex-direction: column; gap: 12px; background: var(--surface); border-radius: 32px; padding: 40px 40px 34px; min-height: 300px; transition: transform var(--ease), box-shadow var(--ease); }
.hp-path:hover { transform: translateY(-4px); box-shadow: var(--lift); }
.hp-path-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 4px; }
.hp-path-label { font-size: 15px; font-weight: 600; color: var(--honey); }
.hp-path-no { font-size: 15px; font-weight: 600; color: var(--ink-300); font-variant-numeric: tabular-nums; }
.hp-path-big { font-family: var(--font-display); font-size: clamp(24px, 2.4vw, 31px); font-weight: 800; line-height: 1.3; letter-spacing: -0.025em; color: var(--ink); }
.hp-path-small { font-size: 17px; line-height: 1.7; color: var(--ink-500); flex: 1; }
.hp-path-go { display: inline-flex; align-items: center; gap: 6px; font-size: 17px; font-weight: 600; color: var(--honey); margin-top: 8px; }

/* PRODUCTS */
.hp-products { padding-top: 32px; }
.hp-row-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; flex-wrap: wrap; }
.hp-row-head .sx-head { margin-bottom: 40px; }
.hp-all { margin-bottom: 40px; }

/* ABOUT */
.hp-about { padding-top: 32px; }
.hp-about-photo { margin: 0; border-radius: 32px; overflow: hidden; background: #e9e8e4; }
.hp-about-photo img { width: 100%; height: clamp(320px, 44vw, 620px); object-fit: cover; object-position: 38% 40%; }
.hp-about-grid { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 32px 80px; margin-top: 56px; }
.hp-about-h { font-size: clamp(36px, 4.6vw, 60px); }
.hp-about-text { display: grid; gap: 18px; margin-bottom: 14px; }
.hp-about-text p { font-size: clamp(17.5px, 1.5vw, 20px); line-height: 1.8; color: var(--ink-700); }
.hp-find { margin-top: 48px; }
.hp-find-t { font-size: 15px; font-weight: 600; color: var(--ink-400); margin-bottom: 14px; }

${NEWSLETTER_BAND_CSS}

/* RESPONSIVE */
@media (max-width: 960px) {
  .hp-bento { grid-template-columns: minmax(0, 1fr); margin-top: 56px; }
  .hp-photo { min-height: 0; aspect-ratio: 4 / 4.2; }
  .hp-lm-arrow { display: none; }
  .hp-trust-list { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .hp-about-grid { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 720px) {
  .hp-hero { padding: 40px 0 16px; }
  .hp-hero .fb-strip { margin-bottom: 24px; }
  .hp-hero-btns { margin-top: 28px; flex-direction: column; gap: 4px; }
  .hp-bento { margin-top: 44px; gap: 14px; }
  .hp-photo, .hp-lm, .hp-path, .hp-about-photo { border-radius: 26px; }
  .hp-lm { padding: 28px 22px; }
  .hp-paths { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .hp-path { min-height: 0; padding: 30px 24px 26px; }
  .hp-trust { padding-top: 56px; }
  .hp-about-grid { margin-top: 36px; }
}
@media (max-width: 420px) {
  .hp-photo-tag { font-size: 12.5px; left: 12px; bottom: 12px; }
}
`;
