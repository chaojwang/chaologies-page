// ─────────────────────────────────────────────────────
//  /api/subscribe — 网站上所有「留邮箱」表单都走这里
//  主：超说周日信（Substack，chaologies.substack.com）
//  备份：Beehiiv（只存一份名单，不发欢迎信）。Substack 偶尔会拦服务器发来的请求，
//        有这份备份就不会丢人；万一 Substack 没加上，去 Beehiiv 导出再导入 Substack 即可。
//  Substack 没有公开的订阅 API，这里用的是它自己订阅表单调用的接口。
// ─────────────────────────────────────────────────────

const SUBSTACK = "https://chaologies.substack.com";
const BEEHIIV_PUB_ID = "pub_045bdfc9-d6b0-454a-b284-ea9b5aa2de74";

// 订阅来源 → 备份名单里的 utm_campaign，方便之后按来源筛人
const CAMPAIGNS = {
  "life-in-weeks": "life-in-weeks",
  "free-checklist": "free-year-end-checklist",
  // v2 新站
  "home-checklist": "home-year-end-checklist",
  "home-checkup": "home-checkup-sheet",
  "free-cfo": "personal-cfo-launch",
  "home-newsletter": "home-newsletter",
  "about-newsletter": "about-newsletter",
  "newsletter-page": "newsletter-page",
  "product-personal-cfo": "personal-cfo-launch",
  "tax-waitlist": "tax-white-paper-waitlist",
};

async function addToSubstack(email, pageUrl) {
  const response = await fetch(`${SUBSTACK}/api/v1/free?nojs=true`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: SUBSTACK,
      Referer: `${SUBSTACK}/`,
    },
    body: JSON.stringify({
      email,
      first_url: pageUrl,
      first_referrer: "",
      current_url: pageUrl,
      current_referrer: "",
      referral_code: "",
      source: "embed",
    }),
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Substack ${response.status}: ${text.slice(0, 300)}`);
  }
}

async function addToBeehiiv(email, source, pageUrl) {
  const apiKey = process.env.BEEHIIV_API_KEY;
  if (!apiKey) throw new Error("Beehiiv key missing");
  const response = await fetch(`https://api.beehiiv.com/v2/publications/${BEEHIIV_PUB_ID}/subscriptions`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({
      email,
      reactivate_existing: true,
      send_welcome_email: false, // 欢迎信由 Substack 发，这里只存名单
      utm_source: "chaologies.com",
      utm_medium: "organic",
      utm_campaign: CAMPAIGNS[source] || "website-subscribe",
      referring_site: pageUrl,
    }),
  });
  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Beehiiv ${response.status}: ${text.slice(0, 300)}`);
  }
}

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const response = await fetch(`${SUBSTACK}/api/v1/archive?limit=1`);
      return response.ok
        ? res.status(200).json({ ok: true, provider: "substack", backup: Boolean(process.env.BEEHIIV_API_KEY) })
        : res.status(502).json({ error: "Newsletter provider unavailable" });
    } catch {
      return res.status(500).json({ error: "Server error" });
    }
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { email, source } = req.body || {};
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Invalid email" });
  }

  const pageUrl = req.headers.referer || "https://chaologies.com/";
  const [substack, beehiiv] = await Promise.allSettled([
    addToSubstack(email, pageUrl),
    addToBeehiiv(email, source, pageUrl),
  ]);

  if (substack.status === "rejected") console.error("Substack subscribe failed:", substack.reason?.message);
  if (beehiiv.status === "rejected") console.error("Beehiiv backup failed:", beehiiv.reason?.message);

  // 只要有一边存下了，就算成功；两边都失败才报错
  if (substack.status === "fulfilled" || beehiiv.status === "fulfilled") {
    return res.status(200).json({ ok: true, substack: substack.status === "fulfilled" });
  }
  return res.status(502).json({ error: "Subscription failed" });
}
