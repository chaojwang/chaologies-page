// ─────────────────────────────────────────────────────
//  site/freebies.jsx — 免费资源的公共部件
//  财务体检表的各个版本（Google / 飞书 / Excel）+ 30 天财务大扫除
//  首页首屏和 /free 都用这里。链接在 content.js 的 CHECKUP 里改。
// ─────────────────────────────────────────────────────

import { useState } from "react";
import { tr } from "../i18n.jsx";
import WechatModal from "../WechatModal.jsx";
import { CHECKUP, CLEANUP, cleanupDay } from "./content.js";

const UI = {
  live: { zh: "正在进行 · 第 {n} 天", en: "Happening now · Day {n}" },
  soon: { zh: "12 月 1 日开始", en: "Starts 1 December" },
  cleanupLines: [
    { zh: "12 月 1 日到 30 日，每天一个 5 分钟的小任务，", en: "1–30 December: one five-minute task a day," },
    { zh: "跟着体检表，把自己的钱从头理一遍。", en: "working through the check-up sheet to sort out your money from the ground up." },
  ],
  cleanupWhere: {
    zh: "每天中午 12 点，公众号「Chaologies 超说」发当天的任务，留言区打卡。",
    en: "Each day's task goes up at noon (Singapore time) on the WeChat account 「Chaologies 超说」. Check in in the comments.",
  },
  follow: { zh: "关注公众号", en: "Follow on WeChat" },
  getSheet: { zh: "先领体检表", en: "Get the sheet first" },
  strip: { zh: "30 天财务大扫除 · 正在进行第 {n} 天", en: "30-Day Money Clean-up · Day {n}" },
};

/** 财务体检表的所有版本，按 Google / 飞书 / Excel 分组 */
export function CheckupLinks({ lang, groups = CHECKUP.groups, compact = false }) {
  return (
    <div className={`fb-groups${compact ? " fb-compact" : ""}`}>
      {groups.map((g) => (
        <div key={g.id} className="fb-group">
          <p className="fb-group-t">{tr(g.label, lang)}</p>
          <div className="fb-chips">
            {g.items.map((it) => (
              <a key={it.href} className={`fb-chip fb-chip-${g.id}`} href={it.href} target="_blank" rel="noopener noreferrer">
                {tr(it.label, lang)}
                {it.hint && <span className="fb-hint">{tr(it.hint, lang)}</span>}
                <span className="fb-ext" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
          {!compact && <p className="fb-note">{tr(g.note, lang)}</p>}
        </div>
      ))}
    </div>
  );
}

/** 30 天财务大扫除：进行中显示第几天，结束后返回 null */
export function CleanupCard({ lang, onGetSheet }) {
  const [qr, setQr] = useState(false);
  const day = cleanupDay();
  if (day > CLEANUP.days) return null;
  const badge = day >= 1 ? tr(UI.live, lang).replace("{n}", day) : tr(UI.soon, lang);

  return (
    <section className="fb-cleanup" id="cleanup">
      <div className="fb-cleanup-copy">
        <span className="fb-live"><span className="fb-pulse" aria-hidden="true" />{badge}</span>
        <h2 className="fb-cleanup-t">{tr(CLEANUP.title, lang)}</h2>
        <p className="fb-cleanup-lines">
          {UI.cleanupLines.map((l, i) => <span key={i}>{tr(l, lang)}</span>)}
        </p>
        <p className="fb-cleanup-where">{tr(UI.cleanupWhere, lang)}</p>
      </div>
      <div className="fb-cleanup-btns">
        <button type="button" className="sx-btn sx-btn-honey" onClick={() => setQr(true)}>
          {tr(UI.follow, lang)}
        </button>
        {onGetSheet && (
          <button type="button" className="sx-btn fb-btn-ghost" onClick={onGetSheet}>
            {tr(UI.getSheet, lang)} <span className="sx-arr">↑</span>
          </button>
        )}
      </div>
      {qr && <WechatModal lang={lang === "en" ? "en" : "zh"} onClose={() => setQr(false)} />}
    </section>
  );
}

/** 首页首屏下面的一行小字：正在进行的 30 天大扫除 */
export function CleanupStrip({ lang, onClick }) {
  const day = cleanupDay();
  if (day < 1 || day > CLEANUP.days) return null;
  return (
    <a className="fb-strip" href="/free" onClick={(e) => { e.preventDefault(); onClick(); }}>
      <span className="fb-pulse" aria-hidden="true" />
      <span>{tr(UI.strip, lang).replace("{n}", day)}</span>
      <span className="sx-arr">›</span>
    </a>
  );
}

export const FREEBIES_CSS = `
.fb-groups { display: grid; gap: 20px; }
.fb-group-t { font-size: 14px; font-weight: 600; color: var(--ink); margin-bottom: 10px; }
.fb-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.fb-chip { display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0 16px; border-radius: 999px; background: #fff; border: 1px solid #d2d2d7; font-size: 15px; font-weight: 600; color: var(--ink); white-space: nowrap; transition: border-color .15s, transform .15s, color .15s; }
.fb-chip:hover { border-color: var(--honey); color: var(--honey); transform: translateY(-1px); }
.fb-hint { font-size: 13px; font-weight: 500; color: var(--ink-400); }
.fb-ext { font-size: 12px; color: var(--ink-300); }
.fb-note { font-size: 14px; color: var(--ink-400); margin-top: 8px; }
.fb-compact { gap: 14px; }
.fb-compact .fb-group-t { margin-bottom: 8px; }
.fb-compact .fb-chip { min-height: 40px; padding: 0 14px; font-size: 14.5px; }

.fb-cleanup { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 24px 48px; align-items: center; padding: 44px 48px; border-radius: 32px; background: var(--ink); color: #fff; }
.fb-live { display: inline-flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 600; color: #8ea0ff; margin-bottom: 12px; }
.fb-pulse { width: 8px; height: 8px; border-radius: 50%; background: #34c759; box-shadow: 0 0 0 0 rgba(52,199,89,.6); animation: fb-pulse 1.8s infinite; flex-shrink: 0; }
@keyframes fb-pulse { 0% { box-shadow: 0 0 0 0 rgba(52,199,89,.55); } 70% { box-shadow: 0 0 0 8px rgba(52,199,89,0); } 100% { box-shadow: 0 0 0 0 rgba(52,199,89,0); } }
.fb-cleanup-t { font-family: var(--font-display); font-size: clamp(30px, 3.4vw, 42px); font-weight: 800; letter-spacing: -0.03em; margin: 0 0 14px; color: #fff; }
.fb-cleanup-lines { font-size: 18px; line-height: 1.75; color: rgba(255,255,255,.84); }
.fb-cleanup-lines span { display: block; }
.fb-cleanup-where { font-size: 15px; line-height: 1.7; color: rgba(255,255,255,.62); margin-top: 12px; }
.fb-cleanup-btns { display: flex; flex-direction: column; gap: 10px; }
.fb-btn-ghost { background: transparent; color: #fff; border-color: rgba(255,255,255,.28); }
.fb-btn-ghost:hover { border-color: rgba(255,255,255,.7); }

.fb-strip { display: inline-flex; align-items: center; gap: 10px; min-height: 40px; padding: 0 18px; border-radius: 999px; background: var(--surface); font-size: 15px; font-weight: 500; color: var(--ink); transition: background .15s; }
.fb-strip:hover { background: var(--surface-2); }
.fb-strip .sx-arr { font-weight: 600; }

@media (max-width: 720px) {
  .fb-cleanup { grid-template-columns: minmax(0, 1fr); padding: 32px 24px; border-radius: 26px; }
  .fb-cleanup-lines { font-size: 16.5px; }
  .fb-cleanup-lines span { display: inline; }
  .fb-cleanup-btns { flex-direction: row; flex-wrap: wrap; }
  .fb-strip { font-size: 14px; padding: 0 14px; }
}
@media (prefers-reduced-motion: reduce) { .fb-pulse { animation: none; } }
`;
