// ─────────────────────────────────────────────────────
//  App.jsx — Chaologies 路由
//  ▸ 2026-11 v2：首页、关于我（+ 完整故事）、超说出品、单品页、超说周日信、跨境财税
//    换成 src/site/ 里的新页面；其余产品页、工具页保持不变。
//    旧首页（左栏资料卡 + 右栏项目格）在 git 历史里，需要时可以找回。
// ─────────────────────────────────────────────────────

import { useState, useEffect, lazy, Suspense } from "react";
import { siteData as staticData } from "./data.js";
import { supabase, transformSiteData } from "./lib/supabase.js";
import Blog from "./Blog.jsx";
import BudgetPage from "./BudgetPage.jsx";
import FCPXPage from "./FCPXPage.jsx";
import NotionWeeklyPage from "./NotionWeeklyPage.jsx";
import WeeklyFocusPage from "./WeeklyFocusPage.jsx";
import LifeInWeeksPage from "./LifeInWeeksPage.jsx";
import ActionBankPage from "./ActionBankPage.jsx";
import ReadingMapPage from "./ReadingMapPage.jsx";
import ReadingMapThanksPage from "./ReadingMapThanksPage.jsx";
import ProductDeliveryPage from "./ProductDeliveryPage.jsx";
import PartnerPage from "./PartnerPage.jsx";
import CreatorAcademyPage from "./CreatorAcademyPage.jsx";
import CreatorMoneyEmbed from "./CreatorMoneyEmbed.jsx";
import FreePage from "./FreePage.jsx";
import HomePage from "./site/HomePage.jsx";
import AboutPage from "./site/AboutPage.jsx";
import ProductsPage from "./site/ProductsPage.jsx";
import ProductPage from "./site/ProductPage.jsx";
import NewsletterPage from "./site/NewsletterPage.jsx";
import TaxPage from "./site/TaxPage.jsx";
import StoryPage from "./site/StoryPage.jsx";
import { useTw } from "./i18n.jsx";

// 買家完整版（含 books.json）走動態 chunk，不進主包
const ReadingMap = lazy(() => import("./ReadingMap.jsx"));

function useSiteData() {
  const [siteData, setSiteData] = useState(staticData);
  useEffect(() => {
    Promise.all([
      supabase.from("profile").select("*").eq("id", 1).single(),
      supabase.from("platforms").select("*").order("sort_order"),
      supabase.from("projects").select("*").order("sort_order"),
    ]).then(([{ data: profile }, { data: platforms }, { data: projects }]) => {
      if (profile && platforms && projects) {
        setSiteData(transformSiteData(profile, platforms, projects));
      }
    });
  }, []);
  return siteData;
}

// keep in-app routing and the URL bar in sync, so /blog and /budget
// are real, shareable links with working back/forward.
const pathToPage = (path) => {
  if (path === "/partner" || path.startsWith("/partner/")) return path;
  if (path === "/creator-money" || path.startsWith("/creator-money/")) return path;
  if (path.startsWith("/products/")) return path;
  const pages = new Set([
    "/budget", "/blog", "/newsletter", "/fcpx", "/notion-weekly",
    "/weekly-focus", "/life-in-weeks", "/action-bank", "/reading-map", "/reading-map/access",
    "/reading-map/thank-you", "/reading-map/start", "/notion-weekly/start",
    "/start/read", "/start/week", "/creator-academy", "/free",
    "/about", "/about/story", "/products", "/tax",
  ]);
  return pages.has(path) ? path : "home";
};
const pageToPath = (page) => (page === "home" ? "/" : page);

// 去掉末尾的斜杠，/about/ 和 /about 一样
const cleanPath = (path) => (path.length > 1 ? path.replace(/\/+$/, "") : path);

export default function App() {
  const [lang, setLang] = useState("zh"); // "zh" 简 | "tw" 繁 | "en"
  const [currentPage, setCurrentPage] = useState(
    pathToPage(cleanPath(window.location.pathname))
  );
  const siteData = useSiteData();
  useTw(lang); // 切到繁体时懒加载字典并触发一次重渲染

  // 还没接三语的页面：繁体先按简体显示
  const coerced = lang === "tw" ? "zh" : lang;

  // sync state when the user hits the browser back/forward buttons
  useEffect(() => {
    const onPop = () => setCurrentPage(pathToPage(cleanPath(window.location.pathname)));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
    const path = pageToPath(page);
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
  };

  const shared = { lang, setLang, onNavigate: handleNavigate, data: siteData };

  if (currentPage === "/about") return <AboutPage {...shared} />;
  if (currentPage === "/about/story") return <StoryPage {...shared} />;
  if (currentPage === "/products") return <ProductsPage {...shared} />;
  if (currentPage.startsWith("/products/")) {
    return <ProductPage {...shared} slug={currentPage.slice("/products/".length)} />;
  }
  if (currentPage === "/newsletter") return <NewsletterPage {...shared} />;
  if (currentPage === "/tax") return <TaxPage {...shared} />;

  if (currentPage === "/partner" || currentPage.startsWith("/partner/")) {
    return (
      <PartnerPage
        lang={lang}
        setLang={setLang}
        data={siteData}
        onBack={() => handleNavigate("home")}
        onNavigate={handleNavigate}
        brandSlug={currentPage.startsWith("/partner/") ? currentPage.slice("/partner/".length) : null}
      />
    );
  }

  if (currentPage === "/free") {
    return (
      <FreePage
        lang={lang}
        setLang={setLang}
        onNavigate={handleNavigate}
        data={siteData}
      />
    );
  }

  if (currentPage === "/blog") {
    return (
      <Blog
        lang={lang}
        setLang={setLang}
        data={siteData}
        onBack={() => handleNavigate("home")}
      />
    );
  }

  if (currentPage === "/budget") {
    return (
      <BudgetPage
        lang={lang}
        setLang={setLang}
        onBack={() => handleNavigate("home")}
        onNavigate={handleNavigate}
      />
    );
  }

  if (currentPage === "/notion-weekly") {
    return (
      <NotionWeeklyPage
        lang={coerced}
        setLang={setLang}
        onBack={() => handleNavigate("home")}
      />
    );
  }

  if (currentPage === "/weekly-focus") {
    return (
      <WeeklyFocusPage
        lang={coerced}
        setLang={setLang}
        onBack={() => handleNavigate("home")}
        onNavigate={handleNavigate}
      />
    );
  }

  if (currentPage === "/life-in-weeks") {
    return <LifeInWeeksPage onBack={() => handleNavigate("home")} />;
  }

  if (currentPage === "/fcpx") {
    return (
      <FCPXPage
        lang={coerced}
        onBack={() => handleNavigate("home")}
      />
    );
  }

  if (currentPage === "/reading-map") {
    return (
      <ReadingMapPage
        lang={coerced}
        setLang={setLang}
        onBack={() => handleNavigate("home")}
      />
    );
  }

  if (currentPage === "/reading-map/access") {
    return (
      <Suspense fallback={<div style={{ minHeight: "100vh", background: "#faf9f4" }} />}>
        <ReadingMap accessCode={import.meta.env.VITE_RM_CODE ?? null} noindex />
      </Suspense>
    );
  }

  if (currentPage === "/reading-map/thank-you") {
    return (
      <ReadingMapThanksPage
        lang={coerced}
        setLang={setLang}
        onBack={() => handleNavigate("home")}
        onNavigate={handleNavigate}
      />
    );
  }

  if (currentPage === "/reading-map/start" || currentPage === "/start/read") {
    return <ProductDeliveryPage product="reading" onNavigate={handleNavigate} />;
  }

  if (currentPage === "/notion-weekly/start" || currentPage === "/start/week") {
    return <ProductDeliveryPage product="weekly" onNavigate={handleNavigate} />;
  }

  if (currentPage === "/action-bank") {
    return (
      <ActionBankPage
        lang={coerced}
        setLang={setLang}
        onBack={() => handleNavigate("home")}
      />
    );
  }

  if (currentPage === "/creator-academy") {
    return (
      <CreatorAcademyPage
        lang={lang}
        setLang={setLang}
        onBack={() => handleNavigate("home")}
      />
    );
  }

  if (currentPage === "/creator-money" || currentPage.startsWith("/creator-money/")) {
    return <CreatorMoneyEmbed route={currentPage} />;
  }

  return <HomePage {...shared} />;
}
