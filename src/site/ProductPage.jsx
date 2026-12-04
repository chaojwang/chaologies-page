// ─────────────────────────────────────────────────────
//  site/ProductPage.jsx — /products/:slug 单品页（v2）
//  模板：一句结果 + 价格 + 购买（上线前是「上线提醒我」）→ 你是不是也这样 →
//  里面有什么 → 怎么用 → 适合 / 不适合 → 常见问题 → 再放一次购买。
//  购买链接在 content.js 的 PRODUCTS[].buy 里填；没填的平台不显示按钮。
// ─────────────────────────────────────────────────────

import { tr } from "../i18n.jsx";
import { A, EmailForm, PageShell, ProductCover, launchLabel } from "./chrome.jsx";
import { IDENTITY, PRODUCTS } from "./content.js";

const UI = {
  back: { zh: "超说出品", en: "Products" },
  remindT: { zh: "留个邮箱，上线那天告诉你。", en: "Leave your email and I'll tell you when it's live." },
  remind: { zh: "上线提醒我", en: "Remind me" },
  remindFine: { zh: "每周日还会收到我的一封信，随时可以退订。", en: "You'll also get my Sunday letter. Unsubscribe anytime." },
  remindOk: { zh: "好了，上线那天见。", en: "Done. See you on launch day." },
  buyCn: { zh: "国内购买", en: "Buy in China" },
  buyIntl: { zh: "海外购买", en: "Buy outside China" },
  search: { zh: "在小红书、B 站搜「{q}」就能买到。", en: "Search \"{q}\" on Xiaohongshu or Bilibili to buy." },
  by: { zh: "做这套东西的人", en: "Made by" },
  faq: { zh: "常见问题", en: "Questions" },
  fit: { zh: "适合", en: "For you if" },
  notFit: { zh: "不适合", en: "Not for you if" },
};

const PLATFORM_LABEL = {
  xiaohongshu: { label: "小红书", icon: "/icons/xiaohongshu.png", region: "cn" },
  bilibili: { label: "B 站", icon: "/icons/bilibili.png", region: "cn" },
  gumroad: { label: "Gumroad", icon: "/icons/gumroad.png", region: "intl" },
};

// ── 每个产品的详情文案 ─────────────────────────────
// 【待 Chao 核对】上线前对照实际做出来的模板再过一遍「里面有什么」和常见问题
const DETAILS = {
  "personal-cfo": {
    searchName: "我的个人财务总监",
    pains: [
      { zh: "工资到账没几天，就说不清花哪了。", en: "A few days after payday, you can't say where it went." },
      { zh: "记过账，坚持不到两周就放弃了。", en: "You've tried tracking before and quit within two weeks." },
      { zh: "有副业收入，年底才发现该留的税没留。", en: "You have side income, and only find out at year end you didn't set aside the tax." },
    ],
    inside: [
      { zh: "飞书多维表格版，和 Excel / Google Sheets 版，选你顺手的。", en: "A Feishu Base version and an Excel / Google Sheets version. Use whichever suits you." },
      { zh: "两种记法：一笔一笔记，或者每月花十分钟汇总一次。", en: "Two ways to track: every transaction, or a ten-minute monthly summary." },
      { zh: "你自己的资产负债表和现金流，像公司财报一样一目了然。", en: "Your own balance sheet and cash flow, as clear as a company's financial statements." },
      { zh: "副业和个体户单独一块：收入、利润、该留的税。", en: "A separate section for side income: revenue, profit and the tax to set aside." },
      { zh: "第一个月的上手指南，还有让 AI 帮你填表的方法。", en: "A first-month guide, plus how to let AI fill it in for you." },
    ],
    steps: [
      { t: { zh: "选一个版本", en: "Pick a version" }, d: { zh: "飞书，或 Excel / Google Sheets，复制到你自己的账号里。", en: "Feishu, or Excel / Google Sheets. Copy it into your own account." } },
      { t: { zh: "填好第一个月", en: "Fill in month one" }, d: { zh: "跟着上手指南走一遍。账单可以交给 AI 帮你整理。", en: "Follow the guide once. AI can sort your statements for you." } },
      { t: { zh: "每月十分钟", en: "Ten minutes a month" }, d: { zh: "汇总一次，看一眼报表，就知道下个月该怎么调。", en: "Summarise once, glance at the report, and you'll know what to adjust." } },
    ],
    fit: { zh: "上班族，尤其是有副业或做个体户的；想看清自己的钱，又不想天天记账的。", en: "Employees, especially with a side business; anyone who wants clarity without logging every day." },
    notFit: { zh: "想让人推荐买哪只基金、哪个理财产品的。", en: "Anyone looking for fund or investment product picks." },
    faq: [
      {
        q: { zh: "在哪买？", en: "Where do I buy it?" },
        a: { zh: "国内在小红书和 B 站，商品名是「我的个人财务总监」记账模板。", en: "In China, on Xiaohongshu and Bilibili, listed as the \"My Personal CFO\" tracker template." },
      },
      {
        q: { zh: "要会 Excel 吗？", en: "Do I need to know Excel?" },
        a: { zh: "不用。打开就能填，公式都设好了。", en: "No. Open it and start filling it in. The formulas are already set up." },
      },
      {
        q: { zh: "会推荐我买什么理财产品吗？", en: "Will it tell me what to invest in?" },
        a: { zh: "不会。我不荐股，也不卖理财产品，这套表只帮你看清自己的钱。", en: "No. I don't give stock tips or sell financial products. It just helps you see your own money." },
      },
    ],
  },
};

const SEC = {
  pains: { zh: "你是不是也这样", en: "Sound familiar?" },
  inside: { zh: "里面有什么", en: "What's inside" },
  steps: { zh: "怎么用", en: "How it works" },
};

function BuyBox({ product, detail, lang, source }) {
  const live = product.live !== false;
  const soon = launchLabel(product, lang);

  if (!live) {
    return (
      <div className="pd-buy">
        <p className="pd-buy-t">
          <span className="sx-soon">{soon}</span>
          {tr(UI.remindT, lang)}
        </p>
        <EmailForm
          lang={lang}
          source={source}
          tone="honey"
          cta={UI.remind}
          fine={tr(UI.remindFine, lang)}
          success={<strong>✓ {tr(UI.remindOk, lang)}</strong>}
        />
      </div>
    );
  }

  const links = Object.entries(product.buy || {}).filter(([, url]) => url);
  if (!links.length) {
    return (
      <div className="pd-buy">
        <p className="pd-buy-t">{tr(UI.search, lang).replace("{q}", detail.searchName)}</p>
      </div>
    );
  }
  return (
    <div className="pd-buy">
      <div className="pd-buy-btns">
        {links.map(([key, url]) => {
          const meta = PLATFORM_LABEL[key];
          return (
            <a key={key} className={`sx-btn ${meta.region === "cn" ? "sx-btn-dark" : "sx-btn-light"}`} href={url} target="_blank" rel="noopener noreferrer">
              <img src={meta.icon} alt="" className="pd-buy-ic" />
              {meta.label}
              <span className="pd-buy-region">{tr(meta.region === "cn" ? UI.buyCn : UI.buyIntl, lang)}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default function ProductPage({ slug, lang, setLang, onNavigate, data }) {
  const product = PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0];
  const detail = DETAILS[product.slug];
  const source = `product-${product.slug}`;

  return (
    <PageShell
      lang={lang}
      setLang={setLang}
      onNavigate={onNavigate}
      current="/products"
      platforms={data.platforms}
      title={`${tr(product.name, lang)} · Chaologies`}
    >
      <style>{CSS}</style>

      <header className="sx-wrap pd-hero">
        <div className="pd-hero-copy">
          <A to="/products" onNavigate={onNavigate} className="pd-back">← {tr(UI.back, lang)}</A>
          <p className="pd-kind">{tr(product.kind, lang)}</p>
          <h1 className="sx-h1 pd-h1">{tr(product.name, lang)}</h1>
          {lang !== "en" && <p className="pd-en">{product.name.en}</p>}
          <p className="sx-lead pd-one">{tr(product.one, lang)}</p>
          {product.price && <p className="pd-price">{product.price}</p>}
          {detail && <BuyBox product={product} detail={detail} lang={lang} source={source} />}
        </div>
        <div className="pd-hero-cover">
          <ProductCover product={product} lang={lang} size="lg" />
        </div>
      </header>

      {detail && (
        <>
          <section className="sx-wrap sx-sec pd-sec">
            <h2 className="sx-h2 pd-h2">{tr(SEC.pains, lang)}</h2>
            <ul className="pd-pains">
              {detail.pains.map((p, i) => <li key={i}><span className="pd-q">“</span>{tr(p, lang)}</li>)}
            </ul>
          </section>

          <section className="pd-band">
            <div className="sx-wrap pd-inside">
              <h2 className="sx-h2 pd-h2">{tr(SEC.inside, lang)}</h2>
              <ul className="pd-list">
                {detail.inside.map((p, i) => <li key={i}>{tr(p, lang)}</li>)}
              </ul>
            </div>
          </section>

          <section className="sx-wrap sx-sec pd-sec">
            <h2 className="sx-h2 pd-h2">{tr(SEC.steps, lang)}</h2>
            <ol className="pd-steps">
              {detail.steps.map((s, i) => (
                <li key={i}>
                  <span className="pd-step-n">{i + 1}</span>
                  <span className="pd-step-t">{tr(s.t, lang)}</span>
                  <span className="pd-step-d">{tr(s.d, lang)}</span>
                </li>
              ))}
            </ol>

            <div className="pd-fit">
              <div className="pd-fit-yes"><p className="pd-fit-t">✓ {tr(UI.fit, lang)}</p><p>{tr(detail.fit, lang)}</p></div>
              <div className="pd-fit-no"><p className="pd-fit-t">✕ {tr(UI.notFit, lang)}</p><p>{tr(detail.notFit, lang)}</p></div>
            </div>
          </section>

          <section className="sx-narrow pd-faq">
            <h2 className="sx-h2 pd-h2">{tr(UI.faq, lang)}</h2>
            {detail.faq.map((f, i) => (
              <details key={i} open={i === 0}>
                <summary>{tr(f.q, lang)}</summary>
                <p>{tr(f.a, lang)}</p>
              </details>
            ))}
          </section>

          <section className="sx-wrap pd-end">
            <div className="pd-end-box">
              <div className="pd-end-copy">
                <p className="sx-h3">{tr(product.name, lang)} <span className="pd-end-price">{product.price}</span></p>
                <p className="pd-end-one">{tr(product.one, lang)}</p>
                <div className="pd-by">
                  <img src="/avatar.jpg" alt="" />
                  <span><strong>Chao</strong> · {tr(IDENTITY.short, lang)}</span>
                </div>
              </div>
              <BuyBox product={product} detail={detail} lang={lang} source={source} />
            </div>
          </section>
        </>
      )}
    </PageShell>
  );
}

const CSS = `
.pd-hero { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: 64px; align-items: center; padding-top: 40px; padding-bottom: 72px; }
.pd-back { display: inline-block; font-size: 13.5px; font-weight: 600; color: var(--ink-400); margin-bottom: 26px; }
.pd-back:hover { color: var(--ink); }
.pd-kind { font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: var(--honey-600); margin-bottom: 12px; }
.pd-h1 { margin-bottom: 6px; }
.pd-en { font-family: var(--font-serif); font-style: italic; font-size: 20px; color: var(--ink-400); margin-bottom: 22px; }
.pd-one { max-width: 30em; margin-bottom: 22px; }
.pd-price { font-family: var(--font-serif); font-size: 40px; font-weight: 600; letter-spacing: -0.02em; margin-bottom: 22px; }
.pd-buy { max-width: 480px; }
.pd-buy-t { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: 15.5px; color: var(--ink-700); margin-bottom: 12px; }
.pd-buy-btns { display: flex; flex-wrap: wrap; gap: 10px; }
.pd-buy-ic { width: 18px; height: 18px; object-fit: contain; border-radius: 4px; }
.pd-buy-region { font-size: 12px; font-weight: 600; opacity: .6; }
.pd-hero-cover { max-width: 420px; width: 100%; justify-self: center; transform: rotate(2deg); }

.pd-h2 { margin-bottom: 28px; }
.pd-sec { padding-top: 72px; padding-bottom: 72px; }
.pd-pains { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.pd-pains li { position: relative; background: var(--surface); border: 1px solid var(--line-2); border-radius: 18px; padding: 30px 24px 24px; font-family: var(--font-serif); font-size: 19px; font-weight: 600; line-height: 1.6; text-wrap: pretty; }
.pd-q { position: absolute; top: 4px; left: 18px; font-size: 44px; color: var(--honey); line-height: 1; }
.pd-band { background: var(--surface); border-top: 1px solid var(--line-2); border-bottom: 1px solid var(--line-2); padding: 72px 0; }
.pd-inside { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 48px; align-items: start; }
.pd-list { list-style: none; margin: 0; padding: 0; border-top: 1px dashed var(--line-dashed); }
.pd-list li { position: relative; padding: 16px 0 16px 34px; border-bottom: 1px dashed var(--line-dashed); font-size: 16.5px; line-height: 1.7; color: var(--ink-700); text-wrap: pretty; }
.pd-list li::before { content: "✓"; position: absolute; left: 4px; top: 16px; width: 20px; height: 20px; border-radius: 50%; background: var(--honey-soft); color: var(--honey-600); font-size: 11px; font-weight: 800; display: flex; align-items: center; justify-content: center; }
.pd-steps { list-style: none; margin: 0 0 48px; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; counter-reset: s; }
.pd-steps li { display: flex; flex-direction: column; gap: 8px; padding: 24px; border-radius: 18px; border: 1px solid var(--line-2); background: var(--surface); }
.pd-step-n { width: 34px; height: 34px; border-radius: 50%; background: var(--ink); color: #fff; font-family: var(--font-serif); font-weight: 600; display: flex; align-items: center; justify-content: center; margin-bottom: 6px; }
.pd-step-t { font-size: 17px; font-weight: 700; }
.pd-step-d { font-size: 14.5px; line-height: 1.7; color: var(--ink-500); text-wrap: pretty; }
.pd-fit { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.pd-fit > div { padding: 24px 26px; border-radius: 18px; }
.pd-fit p { font-size: 15.5px; line-height: 1.75; color: var(--ink-700); text-wrap: pretty; }
.pd-fit-yes { background: #e9f1e6; }
.pd-fit-no { background: var(--surface-2); }
.pd-fit-t { font-weight: 800; margin-bottom: 6px; color: var(--ink) !important; }
.pd-faq { padding-top: 24px; padding-bottom: 72px; }
.pd-faq details { border-bottom: 1px solid var(--line); }
.pd-faq summary { cursor: pointer; list-style: none; padding: 20px 36px 20px 0; position: relative; font-size: 17px; font-weight: 700; }
.pd-faq summary::-webkit-details-marker { display: none; }
.pd-faq summary::after { content: "+"; position: absolute; right: 4px; top: 16px; font-size: 22px; font-weight: 400; color: var(--ink-400); transition: transform .2s; }
.pd-faq details[open] summary::after { transform: rotate(45deg); }
.pd-faq details p { font-size: 15.5px; line-height: 1.8; color: var(--ink-500); padding: 0 0 22px; }
.pd-end { padding-bottom: 88px; }
.pd-end-box { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 32px; align-items: center; padding: 36px 40px; background: var(--honey-soft); border-radius: 24px; }
.pd-end-price { font-family: var(--font-serif); color: var(--honey-600); margin-left: 8px; }
.pd-end-one { font-size: 15px; color: var(--ink-700); margin: 6px 0 18px; }
.pd-by { display: flex; align-items: center; gap: 10px; font-size: 13.5px; color: var(--ink-500); }
.pd-by img { width: 34px; height: 34px; border-radius: 50%; object-fit: cover; }
.pd-end .sx-form { background: var(--surface); }

@media (max-width: 960px) {
  .pd-hero { grid-template-columns: minmax(0, 1fr); gap: 40px; }
  .pd-hero-cover { max-width: 300px; justify-self: start; transform: rotate(1.5deg); }
  .pd-inside { grid-template-columns: minmax(0, 1fr); gap: 8px; }
  .pd-end-box { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 720px) {
  .pd-hero { padding-top: 24px; padding-bottom: 48px; }
  .pd-hero-cover { max-width: 220px; }
  .pd-price { font-size: 34px; }
  .pd-pains, .pd-steps, .pd-fit { grid-template-columns: minmax(0, 1fr); }
  .pd-sec { padding-top: 56px; padding-bottom: 56px; }
  .pd-band { padding: 56px 0; }
  .pd-end-box { padding: 26px 22px; }
}
`;
