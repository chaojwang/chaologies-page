// ─────────────────────────────────────────────────────
//  site/ProductsPage.jsx — /products 超说出品（v2）
//  按四条路径分组；已上线的放卡片，即将上线的只放一行。
//  加新产品：在 content.js 的 PRODUCTS / UPCOMING 里加一条。
// ─────────────────────────────────────────────────────

import { tr } from "../i18n.jsx";
import { A, Lines, PageShell, ProductCard, Underline } from "./chrome.jsx";
import { PATHS, PRODUCTS, UPCOMING } from "./content.js";

const T = {
  title: { zh: "超说出品 · Chaologies", en: "Products · Chaologies" },
  eyebrow: { zh: "超说出品", en: "Products" },
  h1a: { zh: "我自己在用，", en: "Things I use myself" },
  h1b: { zh: "也愿意为\n它负责的东西。", en: "and stand behind." },
  sub: {
    zh: "每一样都写清楚：它是什么，适合谁，多少钱，去哪买。",
    en: "Each one says what it is, who it's for, what it costs and where to get it.",
  },
  soon: { zh: "即将上线", en: "Coming" },
  freeT: { zh: "想先试试免费的？", en: "Want to try something free first?" },
  freeS: { zh: "清单、测算表和小工具，都在免费资源里。", en: "Checklists, calculators and small tools are all on the free page." },
  freeCta: { zh: "去免费资源", en: "Go to free resources" },
};

export default function ProductsPage({ lang, setLang, onNavigate, data }) {
  return (
    <PageShell lang={lang} setLang={setLang} onNavigate={onNavigate} current="/products" platforms={data.platforms} title={tr(T.title, lang)}>
      <style>{CSS}</style>

      <header className="sx-wrap pr-hero">
        <div className="sx-eyebrow"><span className="sx-dot" />{tr(T.eyebrow, lang)}</div>
        <h1 className="sx-h1">
          <span className="pr-line">{tr(T.h1a, lang)}</span>
          <span className="pr-line"><span className="sx-u"><Lines text={tr(T.h1b, lang)} breakAt="mobile" /><Underline /></span></span>
        </h1>
        <p className="sx-lead">{tr(T.sub, lang)}</p>
      </header>

      <div className="sx-wrap pr-groups">
        {PATHS.map((path) => {
          const live = PRODUCTS.filter((p) => p.group === path.id);
          const soon = UPCOMING.filter((u) => u.group === path.id);
          if (!live.length && !soon.length) return null;
          return (
            <section key={path.id} className="pr-group" aria-labelledby={`pr-${path.id}`}>
              <div className="pr-group-head">
                <h2 className="sx-h3" id={`pr-${path.id}`}>{tr(path.label, lang)}</h2>
                <p className="pr-group-big">{tr(path.big, lang).replace("\n", "")}</p>
              </div>
              {live.length > 0 && (
                <div className="sx-pgrid pr-grid">
                  {live.map((p) => <ProductCard key={p.slug} product={p} lang={lang} onNavigate={onNavigate} />)}
                </div>
              )}
              {soon.map((u) => (
                <A key={u.href + u.name.en} to={u.href} onNavigate={onNavigate} className="pr-soon">
                  <span className="pr-soon-tag">{tr(T.soon, lang)}</span>
                  <span className="pr-soon-name">{tr(u.name, lang)}</span>
                  <span className="pr-soon-when">{tr(u.when, lang)}</span>
                  <span className="pr-soon-cta">{tr(u.cta, lang)} <span className="sx-arr">→</span></span>
                </A>
              ))}
            </section>
          );
        })}
      </div>

      <section className="sx-wrap pr-free">
        <div className="pr-free-box">
          <div>
            <p className="sx-h3">{tr(T.freeT, lang)}</p>
            <p className="pr-free-s">{tr(T.freeS, lang)}</p>
          </div>
          <A to="/free" onNavigate={onNavigate} className="sx-btn sx-btn-dark">{tr(T.freeCta, lang)} <span className="sx-arr">→</span></A>
        </div>
      </section>
    </PageShell>
  );
}

const CSS = `
.pr-hero { padding-top: 56px; padding-bottom: 24px; }
.pr-hero .sx-lead { max-width: 36em; }
.pr-line { display: block; }
.pr-groups { display: grid; gap: 64px; padding-top: 32px; padding-bottom: 72px; }
.pr-group-head { display: flex; align-items: baseline; gap: 8px 18px; flex-wrap: wrap; padding-bottom: 16px; margin-bottom: 22px; border-bottom: 1px solid var(--line); }
.pr-group-big { font-size: 15px; color: var(--ink-400); }
.pr-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; }
.pr-grid .sx-pcard { flex-direction: row; }
.pr-grid .sx-cover { flex: 0 0 300px; aspect-ratio: auto; min-height: 220px; border-bottom: none; border-right: 1px solid var(--line-2); }
.pr-grid .sx-pcard-body { padding: 28px 30px; justify-content: center; }
.pr-grid .sx-pcard-name { font-family: var(--font-serif); font-size: 24px; font-weight: 600; }
.pr-grid .sx-pcard-one { font-size: 15.5px; flex: 0 1 auto; max-width: 34em; }
.pr-grid .sx-pcard-foot { margin-top: 14px; max-width: 34em; }
.pr-soon { display: grid; grid-template-columns: auto minmax(0, 1fr) auto auto; align-items: center; gap: 14px; margin-top: 14px; padding: 16px 20px; background: rgba(255,255,255,.5); border: 1px dashed var(--line-dashed); border-radius: 14px; transition: background .15s, border-color .15s; }
.pr-soon:hover { background: var(--surface); border-color: var(--line); }
.pr-soon-tag { font-size: 11px; font-weight: 700; letter-spacing: .06em; color: #7d5711; background: var(--honey-soft); padding: 3px 9px; border-radius: 999px; white-space: nowrap; }
.pr-soon-name { font-size: 15.5px; font-weight: 700; }
.pr-soon-when { font-size: 13.5px; color: var(--ink-400); white-space: nowrap; }
.pr-soon-cta { font-size: 13.5px; font-weight: 700; white-space: nowrap; display: inline-flex; gap: 6px; }
.pr-free { padding-bottom: 88px; }
.pr-free-box { display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap; padding: 28px 32px; background: var(--honey-soft); border-radius: 20px; }
.pr-free-s { font-size: 15px; color: var(--ink-500); margin-top: 6px; }
@media (max-width: 720px) {
  .pr-hero { padding-top: 32px; }
  .pr-groups { gap: 48px; padding-bottom: 56px; }
  .pr-soon { grid-template-columns: auto minmax(0, 1fr); row-gap: 6px; }
  .pr-soon-when { grid-column: 2; }
  .pr-soon-cta { grid-column: 2; }
  .pr-free-box { padding: 24px; }
}
@media (max-width: 640px) {
  .pr-grid .sx-pcard { flex-direction: column; }
  .pr-grid .sx-cover { flex: none; aspect-ratio: 16 / 9; min-height: 0; border-right: none; border-bottom: 1px solid var(--line-2); }
  .pr-grid .sx-pcard-body { padding: 20px 22px 22px; }
  .pr-grid .sx-pcard-name { font-size: 20px; }
}
`;
