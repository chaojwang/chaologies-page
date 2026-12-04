// ─────────────────────────────────────────────────────
//  site/StoryPage.jsx — /about/story 完整的故事（v2）
//  写法：像小说里的一段，场景 + 我做了什么 + 日子怎么变了。
//  不写年份，不点名事务所。改文案就改下面 STORY 里的段落。
//  beat: true 的段落是单独一句、字大一点的「停顿句」。
// ─────────────────────────────────────────────────────

import { tr } from "../i18n.jsx";
import { A, Lines, PageShell } from "./chrome.jsx";

const T = {
  title: { zh: "五百加币，和一条狗 · Chao", en: "Five hundred dollars and a dog · Chao" },
  eyebrow: { zh: "关于我 · 完整的故事", en: "About · The full story" },
  h1: { zh: "五百加币，和一条狗", en: "Five hundred dollars and a dog" },
  meta: { zh: "Chao · 大约 4 分钟读完", en: "Chao · about a 4-minute read" },
  sign: { zh: "—— Chao", en: "— Chao" },
  back: { zh: "回到关于我", en: "Back to About" },
  home: { zh: "去首页看看", en: "Go to the homepage" },
};

const STORY = [
  {
    no: "一",
    paras: [
      { beat: true, zh: "三十岁那年，我在加拿大。", en: "The year I turned thirty, I was in Canada." },
      { zh: "银行卡里的钱，不到 500 加币，身上还欠着一身债。", en: "I had less than 500 Canadian dollars in the bank, and more debt than I liked to think about." },
      { zh: "冰箱里常备两样东西：速冻饺子，方便面。说起来有点好笑，那段时间，我吃的比我的狗还便宜。", en: "The fridge held two things: frozen dumplings and instant noodles. Funny, looking back. For a while, my food cost less than my dog's." },
      { zh: "我是从国内四大辞职过来的，以为凭这几年经验，找份正经工作不难。结果简历一封封投出去，一年半，几乎没有回音。手上只有一份工，一个月一千八加币，老板还经常拖着不发。", en: "I'd quit a Big Four job back in China to come here, sure my experience would land me something decent. Eighteen months of applications later, almost nothing had come back. I had one job, paying 1,800 dollars a month, and my boss was often late paying even that." },
      { zh: "最讽刺的是，我是做财税的。", en: "The irony: I worked in tax." },
      { beat: true, zh: "帮别人把账算得清清楚楚，\n自己的账，一团乱。", en: "Other people's books, in perfect order. Mine, a mess." },
    ],
  },
  {
    no: "二",
    paras: [
      { beat: true, zh: "那年圣诞节，我跟自己说：\n再给自己六个月。", en: "That Christmas, I told myself: six more months." },
      { zh: "每天晚上，我在一个本子上写下目标。白天出去遛狗，就在心里一遍遍练面试要说的话。狗走在前面，我跟在后面，自己问，自己答。", en: "Every night I wrote my goals in a notebook. Every day I walked the dog and rehearsed interview answers in my head. The dog out front, me behind, asking myself questions and answering them." },
      { zh: "我还去考证，做没有工资的实习，约这行里的人喝咖啡，问他们到底在招什么样的人。", en: "I studied for exams, took unpaid internships, and asked people in the industry for coffee so I could find out who they were actually hiring." },
    ],
  },
  {
    no: "三",
    photo: { src: "/photos/desk-still.webp", pos: "50% 55%", alt: { zh: "桌上的电脑、咖啡杯和眼镜", en: "A laptop, a mug and glasses on the desk" } },
    paras: [
      { zh: "也是在那段时间，我做了一件很“笨”的事：", en: "Around the same time, I did something very simple:" },
      { beat: true, zh: "把花出去的每一分钱，都记下来。", en: "I wrote down every dollar I spent." },
      { zh: "大到房租，小到一杯咖啡。我把每个月怎么都省不掉的开销列出来，找到自己的“生存线”。预算里特意留了一样小小的享受，好让自己撑得下去。每个月再自动转一点钱存起来，哪怕真的只有一点点。", en: "Rent, down to a single coffee. I listed the costs I couldn't avoid each month to find my survival line. I kept one small pleasure in the budget so I could stick with it. And every month I moved a little money into savings automatically, even when it really was very little." },
      { zh: "记了半年，我第一次知道，自己每个月最少要多少钱才能活下去，也第一次有了一份真能照着过的预算。", en: "Six months in, I knew for the first time how much I actually needed each month to get by. And for the first time, I had a budget I could really live by." },
    ],
  },
  {
    no: "四",
    photo: { src: "/photos/chao-door-thinking.webp", pos: "50% 45%", alt: { zh: "Chao 在办公室里想事情", en: "Chao thinking at his desk" } },
    paras: [
      { beat: true, zh: "第二年春天，事情开始转了。", en: "The next spring, things started to turn." },
      { zh: "我先进了一家本地的上市公司。没过多久，又拿到了四大的 offer。原来的公司开出一样的价钱留我，我还是去了四大。", en: "First a job at a local listed company. Not long after, an offer from the Big Four. My employer matched it to keep me. I went to the Big Four anyway." },
      { zh: "收入一下子涨了好几倍。可我很快发现：", en: "My income jumped several times over. But I soon found out:" },
      { beat: true, zh: "钱多了，不等于钱就管好了。", en: "More money isn't the same as money well managed." },
      { zh: "第一年，公司有个退休计划，我每存一笔，公司都会再补一部分。我嫌它占着现金，一分没存。后来才反应过来，那是白送的钱。", en: "That first year, the company had a retirement plan: whatever I put in, they'd add to it. I didn't want my cash tied up, so I put in nothing. Only later did it hit me that I'd turned down free money." },
      { zh: "从那以后，我给自己定了个规矩：工资一到账，先给未来的自己发工资。应急金、长期目标、投资，各放一份，剩下的，再安心去花。", en: "After that I made myself a rule: when the salary lands, pay my future self first. Some for emergencies, some for long-term goals, some for investing. Whatever's left, I spend without guilt." },
      { zh: "大概过了半年到一年，日子才看得出变化。没什么捷径，就是照着做。", en: "It took six months to a year before I could see the difference. No shortcut. I just kept doing it." },
    ],
  },
  {
    no: "五",
    paras: [
      { zh: "后来，我离开了四大，一个人开了家公司：做财税咨询，拍视频，做自己的产品。现在住在新加坡。", en: "Later I left the Big Four and started a one-person company: tax consulting, videos, and products of my own. Now I live in Singapore." },
      { zh: "这些年，我服务过很有钱的家庭，也服务过很多普通家庭。我发现，日子过得富足的人，不一定赚得最多，但大多很早就看清了自己的钱。", en: "Over the years I've worked with very wealthy families and plenty of ordinary ones. What I've noticed: the people who live well aren't always the ones who earn the most. Most of them just saw their money clearly, early on." },
      { beat: true, zh: "我说的自由，\n不是游艇，也不是私人飞机，||是能按自己的节奏，\n做自己喜欢的事。", en: "The freedom I mean isn't a yacht or a private jet.||It's doing what I love, at my own pace." },
      { zh: "回头看那段日子，没什么秘诀。就是一个普通人，用了一套笨办法，一天一天地坚持了下来。", en: "Looking back, there was no secret. Just an ordinary person, a simple method, and one day after another." },
    ],
  },
];

export default function StoryPage({ lang, setLang, onNavigate, data }) {
  return (
    <PageShell lang={lang} setLang={setLang} onNavigate={onNavigate} current="/about" platforms={data.platforms} title={tr(T.title, lang)}>
      <style>{CSS}</style>

      <header className="sx-narrow st-hero">
        <div className="sx-eyebrow"><span className="sx-dot" />{tr(T.eyebrow, lang)}</div>
        <h1 className="sx-h1 st-h1">{tr(T.h1, lang)}</h1>
        <p className="st-meta">
          <img src="/avatar.jpg" alt="" width="500" height="500" />
          {tr(T.meta, lang)}
        </p>
      </header>

      <figure className="sx-narrow st-photo">
        <img src="/photos/chao-gallery.webp" alt={lang === "en" ? "Chao today, in Singapore" : "现在的 Chao，在新加坡"} width="1200" height="1600" />
      </figure>

      <article className="sx-narrow st-body">
        {STORY.map((section) => (
          <section key={section.no} className="st-sec">
            {lang !== "en" && <p className="st-no" aria-hidden="true">{tr(section.no, lang)}</p>}
            {lang === "en" && <p className="st-no" aria-hidden="true">·</p>}
            {section.paras.map((p, i) => (
              <p key={i} className={p.beat ? "st-beat" : undefined}>
                {p.beat ? <Lines text={tr(p, lang)} /> : tr(p, lang)}
              </p>
            ))}
            {section.photo && (
              <figure className="st-break">
                <img src={section.photo.src} alt={tr(section.photo.alt, lang)} width="1600" height="1200" loading="lazy" style={{ objectPosition: section.photo.pos }} />
              </figure>
            )}
          </section>
        ))}
        <p className="st-sign sx-hand">{tr(T.sign, lang)}</p>

        <nav className="st-next">
          <A to="/about" onNavigate={onNavigate} className="sx-textlink">← {tr(T.back, lang)}</A>
          <A to="/" onNavigate={onNavigate} className="sx-textlink">{tr(T.home, lang)} <span className="sx-arr">→</span></A>
        </nav>
      </article>
    </PageShell>
  );
}

const CSS = `
.st-hero { padding-top: 64px; padding-bottom: 8px; }
.st-h1 { font-size: clamp(32px, 8.4vw, 60px); margin-bottom: 20px; }
.st-meta { display: flex; align-items: center; gap: 10px; font-size: 14px; color: var(--ink-400); }
.st-meta img { width: 32px; height: 32px; border-radius: 50%; object-fit: cover; }
.st-photo { margin: 36px auto 0; }
.st-photo img { width: 100%; height: auto; aspect-ratio: 16 / 10; object-fit: cover; object-position: 40% 42%; border-radius: 28px; background: #e9e6e1; }
.st-body { padding-top: 24px; padding-bottom: 96px; }
.st-break { margin: 44px 0 20px; }
.st-break img { display: block; width: 100%; height: auto; aspect-ratio: 3 / 2; object-fit: cover; border-radius: 28px; background: var(--surface-2); }
.st-sec { padding-top: 28px; }
.st-no { font-family: var(--font-serif); font-size: 15px; font-weight: 600; color: var(--honey-600); text-align: center; margin: 12px 0 26px; letter-spacing: .2em; }
.st-body p:not(.st-no):not(.st-sign) { font-size: 18px; line-height: 2; color: var(--ink-700); margin-bottom: 22px; text-wrap: pretty; }
.st-body p.st-beat:not(.st-no):not(.st-sign) { font-family: var(--font-serif); font-size: 22px; line-height: 1.7; font-weight: 600; color: var(--ink); margin: 32px 0; }
.st-sign { font-size: 22px; color: var(--ink-500); margin-top: 48px; text-align: right; }
.st-next { display: flex; justify-content: space-between; gap: 16px; flex-wrap: wrap; margin-top: 64px; padding-top: 28px; border-top: 1px dashed var(--line-dashed); }
@media (max-width: 720px) {
  .st-hero { padding-top: 36px; }
  .st-break { margin: 32px 0 14px; }
  .st-break img { border-radius: 22px; }
  .st-body p:not(.st-no):not(.st-sign) { font-size: 17px; line-height: 1.95; }
  .st-body p.st-beat:not(.st-no):not(.st-sign) { font-size: 20px; margin: 26px 0; }
}
`;
