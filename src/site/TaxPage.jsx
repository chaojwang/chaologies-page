// ─────────────────────────────────────────────────────
//  site/TaxPage.jsx — /tax 跨境财税（v2）
//  白皮书上线前是「登记」版：留邮箱，上线时第一时间发。
//  上线后：在 content.js 的 WHITE_PAPER 里改 ready 和 file，按钮会变成「领白皮书」。
// ─────────────────────────────────────────────────────

import EditorialLines from "../EditorialLines.jsx";
import { tr } from "../i18n.jsx";
import { EmailForm, Lines, PageShell } from "./chrome.jsx";
import { IDENTITY, WHITE_PAPER } from "./content.js";

const T = {
  title: { zh: "跨境财税 · Chao", en: "Cross-border tax · Chao" },
  eyebrow: { zh: "跨境财税", en: "Cross-border tax" },
  h1: { zh: "要出国？||打算回流？", en: "Moving abroad?||Moving back?" },
  sub: [
    { zh: "把税务的问题捋明白，少走一些弯路。", en: "Get the tax side straight and skip the detours." },
    { zh: "我在写一份免费的跨境税务白皮书，先从加拿大开始，之后还有美国。", en: "I'm writing a free cross-border tax white paper, starting with Canada, then the US." },
  ],
  badge: { zh: "2027 年上线 · 免费", en: "Out in 2027 · Free" },
  cta: { zh: "上线通知我", en: "Tell me when it's out" },
  fine: { zh: "每周日还会收到我的一封信，随时可以退订。", en: "You'll also get my Sunday letter. Unsubscribe anytime." },
  ok: { zh: "好了。", en: "Done." },
  okSub: { zh: "白皮书一上线，我就发到你的邮箱。", en: "I'll send the white paper as soon as it's out." },
  download: { zh: "领白皮书", en: "Get the white paper" },
  risksT: { zh: "这几种情况，\n最容易出问题", en: "Where people most often get it wrong" },
  risks: [
    { zh: "人回国了，那边还按居民身份零申报。", en: "You've moved back, but still file there as a resident with zero income." },
    { zh: "一家人分两地：一个在国外带孩子，一个在国内挣钱。", en: "The family is split: one parent abroad with the kids, the other earning back home." },
    { zh: "心想：一直这么报，也没出过事。", en: "You figure: \"I've always filed this way and nothing has happened.\"" },
  ],
  doT: { zh: "这份白皮书帮你做两件事", en: "What the white paper does" },
  do: [
    { zh: "弄清楚你在两边各算什么身份、要报什么。", en: "Work out your status on each side, and what you need to file." },
    { zh: "整理出一张清单，直接拿给你的会计师。", en: "Put together a checklist to hand straight to your accountant." },
  ],
  note: {
    zh: "这不是税务建议。它帮你先把情况理清楚，再去找会计师，省时间也省钱。",
    en: "This isn't tax advice. It helps you get clear first, so seeing an accountant saves you time and money.",
  },
};

export default function TaxPage({ lang, setLang, onNavigate, data }) {
  const ready = WHITE_PAPER.ready && Boolean(WHITE_PAPER.file);
  return (
    <PageShell lang={lang} setLang={setLang} onNavigate={onNavigate} current="/tax" platforms={data.platforms} title={tr(T.title, lang)}>
      <style>{CSS}</style>

      <header className="sx-wrap sx-hero2 tx-hero">
        <div className="tx-hero-in">
          <div className="sx-eyebrow"><span className="sx-dot" />{tr(T.eyebrow, lang)}</div>
          <h1 className="sx-h1 tx-h1"><Lines text={tr(T.h1, lang)} /></h1>
          <EditorialLines className="sx-lead tx-sub" lines={T.sub.map((l) => tr(l, lang))} />
          <div className="tx-form">
            {ready ? (
              <a className="sx-btn sx-btn-dark" href={WHITE_PAPER.file} target="_blank" rel="noopener noreferrer">
                {tr(T.download, lang)} <span className="sx-arr">↓</span>
              </a>
            ) : (
              <>
                <span className="sx-soon tx-badge">{tr(T.badge, lang)}</span>
                <EmailForm
                  lang={lang}
                  source="tax-waitlist"
                  tone="honey"
                  cta={T.cta}
                  fine={tr(T.fine, lang)}
                  success={<><strong>✓ {tr(T.ok, lang)}</strong>{tr(T.okSub, lang)}</>}
                />
              </>
            )}
          </div>
        </div>
        <figure className="sx-photo tx-photo">
          <img src="/photos/chao-ipad-skyline.webp" alt={lang === "en" ? "Chao reviewing a file on his iPad" : "Chao 拿着 iPad 看资料"} width="1200" height="1600" />
          <figcaption className="sx-photo-tag">Chao · {tr(IDENTITY.short, lang)}</figcaption>
        </figure>
      </header>

      <section className="sx-wrap tx-sec">
        <h2 className="sx-h2 tx-h2"><Lines text={tr(T.risksT, lang)} breakAt="mobile" /></h2>
        <ol className="tx-risks">
          {T.risks.map((r, i) => (
            <li key={i}><span className="tx-n">0{i + 1}</span><span>{tr(r, lang)}</span></li>
          ))}
        </ol>
      </section>

      <section className="tx-band">
        <div className="sx-wrap tx-do">
          <h2 className="sx-h2 tx-h2">{tr(T.doT, lang)}</h2>
          <div>
            <ul className="tx-list">
              {T.do.map((d, i) => <li key={i}>{tr(d, lang)}</li>)}
            </ul>
            <p className="tx-note">{tr(T.note, lang)}</p>
          </div>
        </div>
      </section>

      <section className="sx-narrow tx-by">
        <img src="/avatar.jpg" alt="Chao" width="500" height="500" />
        <p><strong>Chao</strong> · <Lines text={tr(IDENTITY.long, lang)} /></p>
      </section>
    </PageShell>
  );
}

const CSS = `
.tx-hero { padding-top: 56px; padding-bottom: 80px; }
.tx-photo img { object-position: 55% 30%; }
.tx-h1 { max-width: 14em; }
.tx-sub { max-width: 34em; margin-bottom: 30px; }
.tx-form { max-width: 480px; }
.tx-badge { display: inline-block; margin-bottom: 12px; }
.tx-sec { padding-bottom: 72px; }
.tx-h2 { margin-bottom: 26px; }
.tx-risks { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.tx-risks li { display: flex; flex-direction: column; gap: 12px; background: var(--surface); border: 1px solid var(--line-2); border-radius: 18px; padding: 26px 24px; font-size: 17px; font-weight: 600; line-height: 1.65; text-wrap: pretty; }
.tx-n { font-family: var(--font-serif); font-size: 15px; color: var(--honey-600); }
.tx-band { background: var(--surface); border-top: 1px solid var(--line-2); border-bottom: 1px solid var(--line-2); padding: 72px 0; }
.tx-do { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 48px; }
.tx-list { list-style: none; margin: 0 0 24px; padding: 0; border-top: 1px dashed var(--line-dashed); }
.tx-list li { position: relative; padding: 16px 0 16px 34px; border-bottom: 1px dashed var(--line-dashed); font-size: 17px; line-height: 1.7; }
.tx-list li::before { content: "✓"; position: absolute; left: 4px; top: 17px; width: 20px; height: 20px; border-radius: 50%; background: var(--honey-soft); color: var(--honey-600); font-size: 11px; font-weight: 800; display: flex; align-items: center; justify-content: center; }
.tx-note { font-size: 14.5px; line-height: 1.75; color: var(--ink-500); padding: 16px 18px; background: var(--paper); border-radius: 12px; }
.tx-by { display: flex; align-items: center; gap: 14px; padding-top: 56px; padding-bottom: 88px; font-size: 15px; color: var(--ink-500); }
.tx-by img { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; flex-shrink: 0; }
.tx-by strong { color: var(--ink); }
@media (max-width: 860px) {
  .tx-risks { grid-template-columns: minmax(0, 1fr); }
  .tx-do { grid-template-columns: minmax(0, 1fr); gap: 8px; }
}
@media (max-width: 720px) {
  .tx-hero { padding-top: 32px; padding-bottom: 56px; }
  .tx-band { padding: 56px 0; }
}
`;
