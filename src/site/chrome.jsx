// ─────────────────────────────────────────────────────
//  site/chrome.jsx — 新版网站（v2）的公共部件
//  导航 · 页尾 · 邮箱表单 · 平台列表 · 小标题，以及全站共用的 CSS（前缀 sx-）。
//  v3 外观：白底 · 石墨黑 · 克莱因蓝，加一点手绘笔画（下划线、圈、箭头）。
//  换外观时，主要改这里的 SITE_CSS 和 index.css 里的变量。
// ─────────────────────────────────────────────────────

import { useEffect, useState } from "react";
import { tr } from "../i18n.jsx";
import WechatModal from "../WechatModal.jsx";
import { DOUYIN_URL, FREE_TOOLS, NEWSLETTER, PRODUCTS } from "./content.js";

export const NAV = [
  { path: "/free", label: { zh: "免费资源", en: "Free" } },
  { path: "/products", label: { zh: "超说出品", en: "Products" } },
  { path: "/newsletter", label: { zh: "每周来信", en: "Newsletter" } },
  { path: "/about", label: { zh: "关于我", en: "About" } },
];

const UI = {
  cta: { zh: "免费领体检表", en: "Free check-up sheet" },
  menu: { zh: "菜单", en: "Menu" },
  close: { zh: "关闭", en: "Close" },
  emailPh: { zh: "你的邮箱", en: "Your email" },
  err: { zh: "没成功，请稍后再试一次。", en: "Something went wrong. Please try again." },
  footTag: { zh: "普通人，也能把日子过富足。", en: "Ordinary people can live well, too." },
  colFree: { zh: "免费", en: "Free" },
  colProducts: { zh: "超说出品", en: "Products" },
  colMore: { zh: "更多", en: "More" },
  freeAll: { zh: "免费资源", en: "Free resources" },
  allProducts: { zh: "全部出品", en: "All products" },
  about: { zh: "关于我", en: "About" },
  newsletter: NEWSLETTER.name,
  tax: { zh: "跨境财税", en: "Cross-border tax" },
  partner: { zh: "品牌合作", en: "For brands" },
  sign: { zh: "新加坡出品。靠南洋咖啡和椰香面包供能。", en: "Made in Singapore. Fueled by kopi and kaya toast." },
  wechat: { zh: "公众号", en: "WeChat" },
  wechatSub: { zh: "扫码关注", en: "Scan to follow" },
  followers: { zh: "关注", en: "followers" },
  visit: { zh: "去看看", en: "Visit" },
};

// ── 小工具 ─────────────────────────────────────────

export function useDocTitle(title) {
  useEffect(() => {
    if (!title) return undefined;
    const previous = document.title;
    document.title = title;
    return () => { document.title = previous; };
  }, [title]);
}

const isExternal = (to) => /^(https?:|mailto:)/.test(to);

/** 站内链接走 onNavigate（保留前进后退），站外链接新窗口打开 */
export function A({ to, onNavigate, className, children, ...rest }) {
  if (isExternal(to) || to.endsWith(".pdf")) {
    return (
      <a href={to} className={className} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  const onClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    onNavigate(to === "/" ? "home" : to);
  };
  return (
    <a href={to} className={className} onClick={onClick} {...rest}>
      {children}
    </a>
  );
}

/** 手绘下划线：包在关键词外面 <span className="sx-u">词<Underline /></span> */
export function Underline({ className = "sx-u-svg" }) {
  return (
    <svg className={className} viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">
      <path className="sx-u-a" d="M4 14 C 58 7, 138 6, 198 9 S 278 13, 296 8" />
      <path className="sx-u-b" d="M26 20 C 92 15, 172 14, 268 17" />
    </svg>
  );
}

/** 手绘圈：把一个词圈起来 */
export function Circled({ children }) {
  return (
    <span className="sx-c">
      {children}
      <svg className="sx-c-svg" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M44 14 C 92 2, 168 4, 189 28 C 207 50, 160 74, 98 75 C 42 76, 8 63, 10 42 C 12 22, 46 9, 84 8" />
      </svg>
    </span>
  );
}

/** 手绘箭头（装饰），方向用 CSS transform 调 */
export function Doodle({ kind = "arrow", className = "" }) {
  if (kind === "sparks") {
    return (
      <svg className={`sx-dd sx-dd-sparks ${className}`} viewBox="0 0 40 40" aria-hidden="true">
        <path d="M20 4 L22 14" /><path d="M6 16 L15 19" /><path d="M33 10 L26 17" />
      </svg>
    );
  }
  return (
    <svg className={`sx-dd sx-dd-arrow ${className}`} viewBox="0 0 120 90" aria-hidden="true">
      <path d="M8 12 C 40 2, 82 10, 96 40 C 104 58, 98 72, 88 80" />
      <path d="M74 70 L 88 81 L 100 66" />
    </svg>
  );
}

/** 文字字标：chaologies. + 超说 */
export function Wordmark({ small = false }) {
  return (
    <span className={`sx-word${small ? " sx-word-sm" : ""}`}>
      <span className="sx-word-en">chaologies<span className="sx-word-dot">.</span></span>
      <span className="sx-word-zh">超说</span>
    </span>
  );
}

/**
 * 文案里标出语义断行：
 *   "||" 任何宽度都断；
 *   "\n" 按 breakAt 决定：「tablet」≤1040px 才断，「mobile」≤720px 才断，「always」永远断。
 * 宽屏放得下一行时就不硬断，窄屏按语义断，不让浏览器乱折。
 */
export function Lines({ text, breakAt = "mobile" }) {
  return String(text).split("||").map((chunk, i) => (
    <span key={i}>
      {i > 0 && <br />}
      {chunk.split("\n").map((part, j) => (
        <span key={j}>
          {j > 0 && <br className={`sx-br sx-br-${breakAt}`} />}
          {part}
        </span>
      ))}
    </span>
  ));
}

export function SectionHead({ eyebrow, title, sub, lang, center = false, id }) {
  return (
    <div className={`sx-head${center ? " sx-head-c" : ""}`}>
      {eyebrow && (
        <div className="sx-eyebrow"><span className="sx-dot" />{tr(eyebrow, lang)}</div>
      )}
      <h2 className="sx-h2" id={id}><Lines text={tr(title, lang)} /></h2>
      {sub && <p className="sx-head-sub">{tr(sub, lang)}</p>}
    </div>
  );
}

// ── 邮箱表单 ───────────────────────────────────────
// source 会传给 /api/subscribe，对应 Beehiiv 里的 utm_campaign（见 api/subscribe.js）

export function EmailForm({ source, lang, cta, success, fine, tone = "light", autoFocus = false }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle"); // idle | loading | success | error

  async function onSubmit(e) {
    e.preventDefault();
    if (!email || state === "loading") return;
    setState("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      setState(res.ok ? "success" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "success") {
    return <div className={`sx-ok sx-ok-${tone}`} role="status">{success}</div>;
  }

  return (
    <div className={`sx-formwrap sx-form-${tone}`}>
      <form className="sx-form" onSubmit={onSubmit}>
        <input
          type="email"
          required
          autoFocus={autoFocus}
          value={email}
          onChange={(e) => { setEmail(e.target.value); if (state === "error") setState("idle"); }}
          placeholder={tr(UI.emailPh, lang)}
          aria-label={tr(UI.emailPh, lang)}
        />
        <button type="submit" disabled={state === "loading"}>
          {state === "loading" ? "…" : tr(cta, lang)}
        </button>
      </form>
      {state === "error" && <p className="sx-err">{tr(UI.err, lang)}</p>}
      {fine && <p className="sx-fine">{fine}</p>}
    </div>
  );
}

// ── 平台 ───────────────────────────────────────────

const PLATFORM_ORDER = [/youtube/i, /bilibili|b\s*站/i, /rednote|小红书/i, /douyin|抖音/i, /zhihu|知乎/i, /instagram/i, /wechat|微信/i];

export function normalizePlatforms(list = []) {
  const nameOf = (p) => `${p.name || ""} ${p.nameZh || ""}`;
  return list
    .filter((p) => !p.isPage)
    .map((p) => (/douyin|抖音/i.test(nameOf(p)) && (!p.url || /user\/self/.test(p.url)) ? { ...p, url: DOUYIN_URL } : p))
    .sort((a, b) => {
      const ai = PLATFORM_ORDER.findIndex((re) => re.test(nameOf(a)));
      const bi = PLATFORM_ORDER.findIndex((re) => re.test(nameOf(b)));
      return (ai < 0 ? 99 : ai) - (bi < 0 ? 99 : bi);
    });
}

const isWechat = (p) => /wechat|微信/i.test(`${p.name || ""} ${p.nameZh || ""}`);

export function PlatformGrid({ lang, platforms }) {
  const [qr, setQr] = useState(false);
  const list = normalizePlatforms(platforms);
  return (
    <>
      <ul className="sx-plats">
        {list.map((p) => {
          const name = lang === "en" ? p.name : tr(p.nameZh || p.name, lang);
          const wechat = isWechat(p);
          const meta = wechat
            ? tr(UI.wechatSub, lang)
            : p.followers
              ? `${p.followers} ${tr(UI.followers, lang)}`
              : tr(UI.visit, lang);
          const inner = (
            <>
              <img src={p.logoUrl} alt="" />
              <span className="sx-plat-name">{wechat ? tr(UI.wechat, lang) : name}</span>
              <span className="sx-plat-meta">{meta}</span>
            </>
          );
          return (
            <li key={p.name}>
              {wechat ? (
                <button type="button" className="sx-plat" onClick={() => setQr(true)}>{inner}</button>
              ) : (
                <a className="sx-plat" href={p.url} target="_blank" rel="noopener noreferrer">{inner}</a>
              )}
            </li>
          );
        })}
      </ul>
      {qr && <WechatModal lang={lang === "en" ? "en" : "zh"} onClose={() => setQr(false)} />}
    </>
  );
}

function SocialIcons({ lang, platforms }) {
  const [qr, setQr] = useState(false);
  return (
    <>
      <div className="sx-icons">
        {normalizePlatforms(platforms).map((p) =>
          isWechat(p) ? (
            <button key={p.name} type="button" onClick={() => setQr(true)} aria-label={tr(UI.wechat, lang)}>
              <img src={p.logoUrl} alt="" />
            </button>
          ) : (
            <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" aria-label={p.name}>
              <img src={p.logoUrl} alt="" />
            </a>
          ),
        )}
      </div>
      {qr && <WechatModal lang={lang === "en" ? "en" : "zh"} onClose={() => setQr(false)} />}
    </>
  );
}

// ── 导航 ───────────────────────────────────────────

function LangPills({ lang, setLang }) {
  return (
    <div className="sx-lang" role="group" aria-label="Language">
      {[["zh", "简"], ["tw", "繁"], ["en", "EN"]].map(([v, label]) => (
        <button key={v} type="button" className={lang === v ? "on" : ""} onClick={() => setLang(v)}>{label}</button>
      ))}
    </div>
  );
}

export function SiteNav({ lang, setLang, onNavigate, current }) {
  const [open, setOpen] = useState(false);
  const nav = (path) => { setOpen(false); onNavigate(path === "/" ? "home" : path); };

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={`sx-top${open ? " is-open" : ""}`}>
      <nav className="sx-nav" aria-label={lang === "en" ? "Main" : "主导航"}>
        <A to="/" onNavigate={nav} className="sx-brand" aria-label="Chaologies 超说">
          <Wordmark />
        </A>
        <div className="sx-links">
          {NAV.map((item) => (
            <A
              key={item.path}
              to={item.path}
              onNavigate={nav}
              className={current === item.path || current?.startsWith(`${item.path}/`) ? "on" : ""}
              aria-current={current === item.path ? "page" : undefined}
            >
              {tr(item.label, lang)}
            </A>
          ))}
        </div>
        <div className="sx-right">
          <LangPills lang={lang} setLang={setLang} />
          <A to="/free" onNavigate={nav} className="sx-cta">{tr(UI.cta, lang)}</A>
          <button
            type="button"
            className="sx-burger"
            aria-expanded={open}
            aria-controls="sx-menu"
            aria-label={tr(open ? UI.close : UI.menu, lang)}
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span />
          </button>
        </div>
      </nav>
      <div className="sx-menu" id="sx-menu" hidden={!open}>
        {NAV.map((item) => (
          <A key={item.path} to={item.path} onNavigate={nav} className={current === item.path ? "on" : ""}>
            {tr(item.label, lang)}
          </A>
        ))}
        <LangPills lang={lang} setLang={setLang} />
      </div>
    </header>
  );
}

// ── 页尾 ───────────────────────────────────────────

export function SiteFooter({ lang, onNavigate, platforms = [] }) {
  const col = (title, links) => (
    <div className="sx-fcol">
      <p className="sx-fcol-t">{tr(title, lang)}</p>
      <ul>
        {links.map(([to, label]) => (
          <li key={to}><A to={to} onNavigate={onNavigate}>{tr(label, lang)}</A></li>
        ))}
      </ul>
    </div>
  );

  return (
    <footer className="sx-foot">
      <div className="sx-foot-in">
        <div className="sx-fbrand">
          <span className="sx-flogo"><Wordmark /></span>
          <p className="sx-ftag">{tr(UI.footTag, lang)}</p>
          <SocialIcons lang={lang} platforms={platforms} />
        </div>
        {col(UI.colFree, [["/free", UI.freeAll], ...FREE_TOOLS.map((t) => [t.path, t.title])])}
        {col(UI.colProducts, [...PRODUCTS.map((p) => [p.href, p.name]), ["/products", UI.allProducts]])}
        {col(UI.colMore, [["/about", UI.about], ["/newsletter", UI.newsletter], ["/tax", UI.tax], ["/partner", UI.partner]])}
      </div>
      <div className="sx-foot-base">
        <div className="sx-foot-base-in">
          <p className="sx-sign">{tr(UI.sign, lang)}</p>
          <p className="sx-copy">© {new Date().getFullYear()} Chaologies</p>
        </div>
      </div>
    </footer>
  );
}

// ── 产品卡片 ───────────────────────────────────────

const PRODUCT_UI = {
  look: { zh: "看看", en: "Take a look" },
  brand: { zh: "超说出品", en: "Chaologies" },
};

/** 没上线的产品返回「12 月上线」这类小标签，已上线返回 null */
export function launchLabel(product, lang) {
  if (product.live !== false) return null;
  return product.soon ? tr(product.soon, lang) : null;
}

/** 封面：没有产品图时，用排版做一张「书封」 */
export function ProductCover({ product, lang, size = "md" }) {
  const c = product.cover || {};
  if (c.image) {
    return <div className={`sx-cover sx-cover-${size} sx-cover-img`}><img src={c.image} alt="" /></div>;
  }
  return (
    <div
      className={`sx-cover sx-cover-${size}`}
      style={{ "--cv-bg": c.bg, "--cv-ink": c.ink, "--cv-line": c.line }}
      aria-hidden="true"
    >
      <span className="sx-cover-top">
        <span>{tr(PRODUCT_UI.brand, lang)}</span>
        <span>{c.no}</span>
      </span>
      <span className="sx-cover-title">{tr(product.name, lang === "en" ? "zh" : lang)}</span>
      <span className="sx-cover-en">{product.name.en}</span>
      <span className="sx-cover-kind">{tr(product.kind, lang)}</span>
    </div>
  );
}

export function ProductCard({ product, lang, onNavigate }) {
  const soon = launchLabel(product, lang);
  return (
    <A to={product.href} onNavigate={onNavigate} className="sx-pcard">
      <ProductCover product={product} lang={lang} />
      <span className="sx-pcard-body">
        <span className="sx-pcard-name">{tr(product.name, lang)}</span>
        <span className="sx-pcard-one">{tr(product.one, lang)}</span>
        <span className="sx-pcard-foot">
          <span className="sx-pcard-price">
            {product.price}
            {soon && <span className="sx-soon">{soon}</span>}
          </span>
          <span className="sx-pcard-go">{tr(PRODUCT_UI.look, lang)} <span className="sx-arr">→</span></span>
        </span>
      </span>
    </A>
  );
}

/** 一个完整页面：导航 + 内容 + 页尾 */
export function PageShell({ lang, setLang, onNavigate, current, platforms, title, children }) {
  useDocTitle(title);
  return (
    <div className="sx">
      <style>{SITE_CSS}</style>
      <SiteNav lang={lang} setLang={setLang} onNavigate={onNavigate} current={current} />
      <main>{children}</main>
      <SiteFooter lang={lang} onNavigate={onNavigate} platforms={platforms} />
    </div>
  );
}

export const SITE_CSS = `
.sx { background: var(--paper); color: var(--ink); min-height: 100vh; font-family: var(--font-sans); font-size: 17px; line-height: 1.6; letter-spacing: -0.005em; -webkit-font-smoothing: antialiased; }
.sx main { display: block; }
.sx-wrap { max-width: 1200px; margin: 0 auto; padding: 0 48px; }
.sx-narrow { max-width: 780px; margin: 0 auto; padding: 0 48px; }
.sx-sec { padding-top: 112px; padding-bottom: 112px; }
.sx-sec-tight { padding-top: 64px; padding-bottom: 64px; }
.sx-arr { color: var(--honey); transition: transform var(--ease); display: inline-block; }
a:hover > .sx-arr, button:hover > .sx-arr { transform: translateX(3px); }
.sx :focus-visible { outline: 2px solid var(--honey); outline-offset: 3px; border-radius: 8px; }

/* photos: 圆角照片卡 + 左下角白色小标签；hero 左文右图 */
.sx-photo { position: relative; margin: 0; border-radius: 28px; overflow: hidden; background: var(--surface-2); }
.sx-photo img { display: block; width: 100%; height: 100%; object-fit: cover; }
.sx-photo-tag { position: absolute; left: 16px; bottom: 16px; padding: 8px 15px; border-radius: 999px; background: rgba(255,255,255,.9); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); font-size: 13.5px; font-weight: 500; line-height: 1.4; color: var(--ink); }
.sx-hero2 { display: grid; grid-template-columns: minmax(0, 1.12fr) minmax(0, .88fr); gap: 64px; align-items: center; }
.sx-hero2 > .sx-photo { aspect-ratio: 4 / 5; }
@media (max-width: 900px) {
  .sx-hero2 { grid-template-columns: minmax(0, 1fr); gap: 40px; }
  .sx-hero2 > .sx-photo { aspect-ratio: 4 / 4.2; border-radius: 26px; }
}
@media (max-width: 720px) { .sx-photo-tag { font-size: 12.5px; left: 12px; bottom: 12px; padding: 7px 13px; } }

/* type */
.sx-eyebrow { display: inline-flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 600; letter-spacing: 0; color: var(--honey); margin-bottom: 16px; }
.sx-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--honey); flex-shrink: 0; }
.sx-h1 { font-family: var(--font-sans); font-size: clamp(40px, 7.4vw, 96px); font-weight: 800; line-height: 1.08; letter-spacing: -0.035em; margin: 0 0 28px; }
.sx-h2 { font-family: var(--font-sans); font-size: clamp(32px, 4.2vw, 54px); font-weight: 800; line-height: 1.15; letter-spacing: -0.03em; margin: 0; }
.sx-h3 { font-family: var(--font-sans); font-size: 24px; font-weight: 700; line-height: 1.35; letter-spacing: -0.015em; margin: 0; }
.sx-lead { font-size: clamp(18px, 1.6vw, 21px); line-height: 1.7; color: var(--ink-500); --editorial-line-gap: .1em; }
.sx-head { margin-bottom: 44px; max-width: 760px; }
.sx-head-c { margin-left: auto; margin-right: auto; text-align: center; }
.sx-head-sub { font-size: 18px; line-height: 1.7; color: var(--ink-500); margin-top: 14px; }
.sx-hand { font-family: var(--font-hand); }
.sx-br { display: none; }
.sx-br-always { display: inline; }
@media (max-width: 1040px) { .sx-br-tablet { display: inline; } }
@media (max-width: 720px) { .sx-br-mobile { display: inline; } }

.sx :is(h1, h2, .sx-h1, .sx-h2, .sx-h3, .sx-pcard-name, .sx-cover-title, .sx-pcard-price) { font-family: var(--font-display); }

/* hand-drawn marks */
.sx-u { position: relative; display: inline-block; }
.sx-u-svg { position: absolute; left: -2%; bottom: -0.2em; width: 104%; height: 0.32em; overflow: visible; pointer-events: none; }
.sx-u-svg path { fill: none; stroke: var(--honey); stroke-linecap: round; vector-effect: non-scaling-stroke; }
.sx-u-a { stroke-width: max(3px, .06em); }
.sx-u-b { stroke-width: max(2px, .035em); opacity: .55; }
.sx-c { position: relative; display: inline-block; white-space: nowrap; }
.sx-c-svg { position: absolute; left: -0.28em; right: -0.28em; top: -0.2em; bottom: -0.24em; width: calc(100% + .56em); height: calc(100% + .44em); overflow: visible; pointer-events: none; }
.sx-c-svg path { fill: none; stroke: var(--honey); stroke-width: max(2.5px, .045em); stroke-linecap: round; vector-effect: non-scaling-stroke; }
.sx-dd { position: absolute; overflow: visible; pointer-events: none; }
.sx-dd path { fill: none; stroke: var(--ink); stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
.sx-dd-sparks path { stroke: var(--honey); stroke-width: 3; }

/* buttons */
.sx-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 50px; border-radius: 999px; padding: 0 26px; font-size: 16px; font-weight: 600; white-space: nowrap; border: 1px solid transparent; cursor: pointer; transition: background .15s, border-color .15s, transform .15s; font-family: inherit; }
.sx-btn-dark { background: var(--ink); color: #fff; }
.sx-btn-dark:hover { background: #000; transform: translateY(-1px); }
.sx-btn-honey { background: var(--honey); color: #fff; }
.sx-btn-honey:hover { background: var(--honey-600); transform: translateY(-1px); }
.sx-btn-light { background: var(--surface); color: var(--ink); }
.sx-btn-light:hover { background: var(--surface-2); }
.sx-textlink { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; font-size: 17px; font-weight: 600; color: var(--honey); }
.sx-textlink:hover { color: var(--honey-600); }
.sx-textlink .sx-arr { color: currentColor; }

/* wordmark */
.sx-word { display: inline-flex; align-items: baseline; gap: 10px; color: var(--ink); }
.sx-word-en { font-family: "Inter", sans-serif; font-weight: 800; font-size: 22px; letter-spacing: -0.045em; line-height: 1; }
.sx-word-dot { color: var(--honey); }
.sx-word-zh { font-size: 13px; font-weight: 500; color: var(--ink-400); letter-spacing: .06em; }
.sx-word-sm .sx-word-en { font-size: 19px; }

/* NAV */
.sx-top { position: sticky; top: 0; z-index: 50; background: rgba(255,255,255,.84); backdrop-filter: saturate(1.6) blur(16px); -webkit-backdrop-filter: saturate(1.6) blur(16px); border-bottom: 1px solid var(--line); }
.sx-nav { max-width: 1200px; margin: 0 auto; padding: 0 48px; height: 64px; display: flex; align-items: center; gap: 32px; }
.sx-brand { display: inline-flex; align-items: center; min-height: 44px; }
.sx-links { display: flex; align-items: center; gap: 4px; margin-right: auto; }
.sx-links a { font-size: 15px; font-weight: 500; color: var(--ink-500); padding: 8px 12px; border-radius: 999px; transition: color .15s, background .15s; white-space: nowrap; }
.sx-links a:hover { color: var(--ink); }
.sx-links a.on { color: var(--ink); font-weight: 600; }
.sx-right { display: flex; align-items: center; gap: 12px; }
.sx-lang { display: flex; gap: 2px; background: var(--surface); border-radius: 999px; padding: 3px; }
.sx-lang button { border: none; cursor: pointer; font-family: var(--font-sans); font-size: 12.5px; font-weight: 600; padding: 5px 11px; border-radius: 999px; background: none; color: var(--ink-400); transition: all .15s; }
.sx-lang button.on { background: #fff; color: var(--ink); box-shadow: 0 1px 3px rgba(0,0,0,.08); }
.sx-cta { display: inline-flex; align-items: center; min-height: 38px; font-size: 14.5px; font-weight: 600; color: #fff; background: var(--honey); padding: 0 18px; border-radius: 999px; white-space: nowrap; transition: background .15s; }
.sx-cta:hover { background: var(--honey-600); }
.sx-burger { display: none; width: 44px; height: 44px; border: none; background: var(--surface); border-radius: 999px; cursor: pointer; flex-direction: column; align-items: center; justify-content: center; gap: 5px; }
.sx-burger span { display: block; width: 16px; height: 1.8px; background: var(--ink); border-radius: 2px; transition: transform .2s; }
.is-open .sx-burger span:first-child { transform: translateY(3.4px) rotate(45deg); }
.is-open .sx-burger span:last-child { transform: translateY(-3.4px) rotate(-45deg); }
.sx-menu { padding: 8px 20px 24px; display: flex; flex-direction: column; gap: 2px; border-top: 1px solid var(--line); background: #fff; }
.sx-menu[hidden] { display: none; }
.sx-menu a { font-size: 22px; font-weight: 700; letter-spacing: -0.02em; padding: 14px 4px; border-bottom: 1px solid var(--line-2); }
.sx-menu a.on { color: var(--honey); }
.sx-menu .sx-lang { align-self: flex-start; margin-top: 18px; }

/* FORM */
.sx-form { display: flex; align-items: center; gap: 8px; max-width: 480px; }
.sx-form input { flex: 1; min-width: 0; width: 100%; height: 50px; border: 1px solid #d2d2d7; border-radius: 999px; background: #fff; font: inherit; font-size: 16px; color: var(--ink); outline: none; padding: 0 20px; transition: border-color .15s, box-shadow .15s; }
.sx-form input:focus { border-color: var(--honey); box-shadow: 0 0 0 4px rgba(37,65,242,.14); }
.sx-form input::placeholder { color: var(--ink-300); }
.sx-form button { flex-shrink: 0; height: 50px; border: none; cursor: pointer; background: var(--ink); color: #fff; font: inherit; font-size: 16px; font-weight: 600; padding: 0 24px; border-radius: 999px; white-space: nowrap; transition: background .15s; }
.sx-form button:hover { background: #000; }
.sx-form button:disabled { opacity: .6; cursor: default; }
.sx-form-honey .sx-form button { background: var(--honey); }
.sx-form-honey .sx-form button:hover { background: var(--honey-600); }
.sx-form-dark .sx-form input { background: rgba(255,255,255,.08); border-color: rgba(255,255,255,.22); color: #fff; }
.sx-form-dark .sx-form input::placeholder { color: rgba(255,255,255,.5); }
.sx-form-dark .sx-form button { background: var(--honey); }
.sx-form-dark .sx-form button:hover { background: var(--honey-600); }
.sx-fine { font-size: 14px; line-height: 1.65; color: var(--ink-400); margin: 12px 6px 0; }
.sx-form-dark .sx-fine { color: rgba(255,255,255,.6); }
.sx-err { font-size: 14px; color: #c0392b; margin: 8px 6px 0; }
.sx-ok { font-size: 16px; line-height: 1.6; }
.sx-ok-dark { color: #fff; }
.sx-ok strong { display: block; font-size: 18px; color: #1f8a4c; margin-bottom: 6px; }
.sx-ok-dark strong { color: #8fd6a9; }

/* PLATFORMS */
.sx-plats { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
.sx-plat { width: 100%; display: grid; grid-template-columns: 32px minmax(0, 1fr); grid-template-rows: auto auto; column-gap: 12px; align-items: center; text-align: left; background: var(--surface); border: none; border-radius: 18px; padding: 16px; cursor: pointer; font: inherit; color: inherit; transition: transform var(--ease), background var(--ease); }
.sx-plat:hover { transform: translateY(-2px); background: var(--surface-2); }
.sx-plat img { grid-row: span 2; width: 32px; height: 32px; object-fit: contain; }
.sx-plat-name { font-size: 15px; font-weight: 600; white-space: nowrap; }
.sx-plat-meta { font-size: 13px; color: var(--ink-400); white-space: nowrap; }

/* FOOTER */
.sx-foot { background: var(--surface); margin-top: 0; }
.sx-foot-in { max-width: 1200px; margin: 0 auto; padding: 64px 48px 40px; display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 40px; }
.sx-flogo { display: block; margin-bottom: 14px; }
.sx-ftag { font-size: 17px; font-weight: 600; color: var(--ink); margin-bottom: 20px; }
.sx-icons { display: flex; flex-wrap: wrap; gap: 8px; }
.sx-icons a, .sx-icons button { width: 40px; height: 40px; display: inline-flex; align-items: center; justify-content: center; border-radius: 12px; border: none; background: #fff; cursor: pointer; padding: 0; transition: transform .15s; }
.sx-icons a:hover, .sx-icons button:hover { transform: translateY(-2px); }
.sx-icons img { width: 20px; height: 20px; object-fit: contain; }
.sx-fcol-t { font-size: 13px; font-weight: 600; color: var(--ink); margin-bottom: 14px; }
.sx-fcol ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.sx-fcol a { font-size: 14.5px; color: var(--ink-400); transition: color .15s; }
.sx-fcol a:hover { color: var(--ink); }
.sx-foot-base { max-width: 1200px; margin: 0 auto; padding: 0 48px 36px; }
.sx-foot-base-in { padding-top: 20px; border-top: 1px solid var(--line); display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
.sx-sign { font-family: var(--font-hand); font-size: 15px; color: var(--ink-400); }
.sx-copy { font-size: 13px; color: var(--ink-400); }

/* PRODUCT CARDS */
.sx-pgrid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 20px; }
.sx-pcard { display: flex; flex-direction: column; background: var(--surface); border-radius: 28px; overflow: hidden; transition: transform var(--ease), box-shadow var(--ease); }
.sx-pcard:hover { transform: translateY(-4px); box-shadow: var(--lift); }
.sx-pcard .sx-cover { border-radius: 0; border: none; }
.sx-pcard-body { display: flex; flex-direction: column; gap: 8px; padding: 22px 24px 24px; flex: 1; }
.sx-pcard-name { font-size: 19px; font-weight: 700; letter-spacing: -0.015em; color: var(--ink); line-height: 1.35; }
.sx-pcard-one { font-size: 15px; line-height: 1.65; color: var(--ink-500); flex: 1; }
.sx-pcard-foot { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 10px; }
.sx-pcard-price { display: inline-flex; align-items: center; gap: 8px; flex-wrap: wrap; font-size: 18px; font-weight: 700; color: var(--ink); }
.sx-soon { font-size: 12px; font-weight: 600; color: var(--honey); background: var(--honey-soft); padding: 3px 10px; border-radius: 999px; }
.sx-pcard-go { font-size: 15px; font-weight: 600; color: var(--honey); white-space: nowrap; display: inline-flex; gap: 6px; }

.sx-cover { position: relative; display: flex; flex-direction: column; justify-content: center; aspect-ratio: 5 / 4; padding: 22px 24px; background: var(--cv-bg, var(--surface-2)); color: var(--cv-ink, var(--ink)); border-radius: 20px; overflow: hidden; }
.sx-cover-img { padding: 0; }
.sx-cover-img img { width: 100%; height: 100%; object-fit: cover; }
.sx-cover-top { position: absolute; top: 22px; left: 24px; right: 24px; display: flex; justify-content: space-between; font-size: 12px; font-weight: 600; letter-spacing: .02em; opacity: .75; }
.sx-cover-title { font-size: clamp(22px, 2.1vw, 26px); font-weight: 800; line-height: 1.25; letter-spacing: -0.02em; padding: 0 2px; }
.sx-cover-en { font-size: 14px; font-weight: 500; opacity: .7; margin-top: 6px; padding: 0 2px; }
.sx-cover-kind { position: absolute; bottom: 22px; left: 24px; font-size: 13px; font-weight: 600; opacity: .75; }
.sx-cover-lg { aspect-ratio: 4 / 5; padding: 36px; border-radius: 28px; }
.sx-cover-lg .sx-cover-top { top: 34px; left: 36px; right: 36px; font-size: 13px; }
.sx-cover-lg .sx-cover-title { font-size: clamp(32px, 3.8vw, 46px); }
.sx-cover-lg .sx-cover-en { font-size: 18px; margin-top: 10px; }
.sx-cover-lg .sx-cover-kind { bottom: 34px; left: 36px; font-size: 14px; }

@media (max-width: 1040px) { .sx-pgrid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 560px) { .sx-pgrid { grid-template-columns: 1fr; } .sx-cover:not(.sx-cover-lg) { aspect-ratio: 16 / 9; } }

/* RESPONSIVE */
@media (max-width: 960px) {
  .sx-links { display: none; }
  .sx-nav { justify-content: space-between; }
  .sx-right .sx-lang { display: none; }
  .sx-burger { display: inline-flex; }
  .sx-foot-in { grid-template-columns: 1fr 1fr; }
  .sx-fbrand { grid-column: 1 / -1; }
}
@media (max-width: 720px) {
  .sx { font-size: 16.5px; }
  .sx-wrap, .sx-narrow, .sx-nav, .sx-foot-in, .sx-foot-base { padding-left: 20px; padding-right: 20px; }
  .sx-nav { height: 58px; gap: 12px; }
  .sx-sec { padding-top: 76px; padding-bottom: 76px; }
  .sx-sec-tight { padding-top: 48px; padding-bottom: 48px; }
  .sx-head { margin-bottom: 32px; }
  .sx-word-en { font-size: 20px; }
  .sx-word-zh { display: none; }
}
@media (max-width: 420px) {
  .sx-plats li:last-child:nth-child(odd) { grid-column: 1 / -1; }
  .sx-cta { padding: 0 14px; font-size: 13.5px; }
  .sx-form button { padding: 0 18px; }
  .sx-plats { grid-template-columns: 1fr 1fr; }
  .sx-foot-in { grid-template-columns: 1fr 1fr; gap: 32px 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .sx *, .sx *::before, .sx *::after { transition: none !important; }
}
`;
