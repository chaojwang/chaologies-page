// ─────────────────────────────────────────────────────
//  site/NewsletterPage.jsx — /newsletter 超说周日信（v2）
//  只有一个动作：留邮箱。
// ─────────────────────────────────────────────────────

import EditorialLines from "../EditorialLines.jsx";
import { tr } from "../i18n.jsx";
import { EmailForm, Lines, PageShell, Underline } from "./chrome.jsx";
import { IDENTITY, NEWSLETTER } from "./content.js";

const T = {
  title: { zh: "超说周日信 · Chao", en: "Chaoshuo Sunday Letter · Chao" },
  eyebrow: { zh: "每周来信", en: "Weekly letter" },
  sub: [
    { zh: "每周日，给你写一封关于钱的信。", en: "Every Sunday, a letter about money, for you." },
    { zh: "五分钟就能读完。", en: "Five minutes to read." },
  ],
  cta: { zh: "订阅", en: "Subscribe" },
  ok: { zh: "订好了。", en: "You're in." },
  okSub: { zh: "周日见。", en: "See you on Sunday." },
  getT: { zh: "每周轮着写这三种", en: "Three kinds of letters, in rotation" },
  get: [
    { n: "01", t: { zh: "一个故事", en: "A story" }, d: { zh: "我自己管钱路上的事，好的坏的都讲。", en: "Things from my own money journey, the good and the bad." } },
    { n: "02", t: { zh: "一份合集", en: "A roundup" }, d: { zh: "这周看到的好文章、好书和好工具。", en: "Good articles, books and tools I came across this week." } },
    { n: "03", t: { zh: "一个问答", en: "A Q&A" }, d: { zh: "挑一个大家问我的钱的问题，认真回答。", en: "One money question someone asked me, answered properly." } },
  ],
  photoTag: { zh: "周日，一杯咖啡的时间", en: "Sunday, one coffee long" },
  fromT: { zh: "写信的人", en: "Who's writing" },
  from: { zh: "Chao，{id}", en: "Chao, {id}" },
};

export default function NewsletterPage({ lang, setLang, onNavigate, data }) {
  return (
    <PageShell lang={lang} setLang={setLang} onNavigate={onNavigate} current="/newsletter" platforms={data.platforms} title={tr(T.title, lang)}>
      <style>{CSS}</style>

      <header className="sx-wrap sx-hero2 nl-hero">
        <div className="nl-hero-in">
          <div className="sx-eyebrow"><span className="sx-dot" />{tr(T.eyebrow, lang)}</div>
          <h1 className="sx-h1 nl-h1"><span className="sx-u">{tr(NEWSLETTER.name, lang)}<Underline /></span></h1>
          <EditorialLines className="sx-lead nl-sub" lines={T.sub.map((l) => tr(l, lang))} />
          <div className="nl-form">
            <EmailForm
              lang={lang}
              source="newsletter-page"
              tone="honey"
              cta={T.cta}
              fine={tr(NEWSLETTER.fine, lang)}
              success={<><strong>✓ {tr(T.ok, lang)}</strong>{tr(T.okSub, lang)}</>}
            />
          </div>
        </div>
        <figure className="sx-photo nl-photo">
          <img src="/photos/chao-coffee-phone.webp" alt={lang === "en" ? "Chao reading on his phone, coffee by the window" : "Chao 在窗边看手机，旁边一杯咖啡"} width="1200" height="1600" />
          <figcaption className="sx-photo-tag">{tr(T.photoTag, lang)}</figcaption>
        </figure>
      </header>

      <section className="sx-wrap nl-get">
        <p className="nl-get-t">{tr(T.getT, lang)}</p>
        <ol className="nl-cards">
          {T.get.map((g) => (
            <li key={g.n}>
              <span className="nl-n">{g.n}</span>
              <span className="nl-ct">{tr(g.t, lang)}</span>
              <span className="nl-cd">{tr(g.d, lang)}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="sx-narrow nl-from">
        <img src="/avatar.jpg" alt="Chao" width="500" height="500" />
        <div>
          <p className="nl-from-t">{tr(T.fromT, lang)}</p>
          <p className="nl-from-d"><Lines text={tr(T.from, lang).replace("{id}", tr(IDENTITY.long, lang))} /></p>
        </div>
      </section>
    </PageShell>
  );
}

const CSS = `
.nl-hero { padding-top: 64px; padding-bottom: 88px; }
.nl-hero-in { display: flex; flex-direction: column; align-items: flex-start; }
.nl-h1 { font-size: clamp(44px, 7vw, 84px); margin-bottom: 26px; }
.nl-sub { margin-bottom: 32px; }
.nl-form { width: 100%; max-width: 460px; }
.nl-photo img { object-position: 62% 30%; }
.nl-get { padding-bottom: 72px; }
.nl-get-t { text-align: center; font-size: 13px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-400); margin-bottom: 20px; }
.nl-cards { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.nl-cards li { display: flex; flex-direction: column; gap: 8px; background: var(--surface); border: 1px solid var(--line-2); border-radius: 18px; padding: 26px 24px; }
.nl-n { font-family: var(--font-serif); font-size: 15px; font-weight: 600; color: var(--honey-600); }
.nl-ct { font-family: var(--font-serif); font-size: 21px; font-weight: 600; }
.nl-cd { font-size: 15px; line-height: 1.7; color: var(--ink-500); text-wrap: pretty; }
.nl-from { display: grid; grid-template-columns: 88px minmax(0, 1fr); gap: 24px; align-items: start; padding-bottom: 96px; }
.nl-from img { width: 88px; height: 88px; border-radius: 50%; object-fit: cover; border: 4px solid var(--surface); box-shadow: 0 0 0 1px var(--line); }
.nl-from-t { font-size: 13px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--ink-400); margin-bottom: 6px; }
.nl-from-d { font-size: 16.5px; line-height: 1.7; color: var(--ink-700); margin-bottom: 16px; }
@media (max-width: 720px) {
  .nl-hero { padding-top: 36px; padding-bottom: 56px; }
  .nl-cards { grid-template-columns: minmax(0, 1fr); }
  .nl-from { grid-template-columns: 64px minmax(0, 1fr); gap: 16px; }
  .nl-from img { width: 64px; height: 64px; }
}
`;
