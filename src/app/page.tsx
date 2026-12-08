import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import ShortVideo from "@/components/sections/ShortVideo";
import HostFeature from "@/components/sections/HostFeature";
import IgFeed from "@/components/sections/IgFeed";
import Cases from "@/components/sections/Cases";
import Contact from "@/components/sections/Contact";
import JsonLd from "@/components/seo/JsonLd";
import { SEO, SITE, SITE_URL } from "@/constants/site";
import { SERVICES } from "@/constants/services";

// 結構化資料：讓 Google 認得這是一間公司（名稱、網址、Logo、聯絡方式、服務）
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  alternateName: SITE.nameEn,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo.png`,
  image: `${SITE_URL}${SEO.ogImage}`,
  description: SEO.description,
  email: SITE.contact.email,
  sameAs: [SITE.contact.youtube, SITE.contact.instagram, SITE.contact.facebook, SITE.contact.threads],
  areaServed: { "@type": "Country", name: "Taiwan" },
  knowsAbout: [...SEO.keywords],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: SITE.contact.email,
    availableLanguage: ["zh-Hant"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "服務項目",
    itemListElement: SERVICES.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.items.join("、") },
    })),
  },
};

// 結構化資料：告訴 Google 搜尋結果上方要顯示的網站名稱
const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE.name,
  alternateName: SITE.nameEn,
  url: `${SITE_URL}/`,
};

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd data={websiteLd} />
      <Header />
      <main id="main" className="flex-1">
        <Hero />
        <Services />
        <ShortVideo />
        <HostFeature />
        <IgFeed />
        <Cases />
        <Contact />
        <About />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
