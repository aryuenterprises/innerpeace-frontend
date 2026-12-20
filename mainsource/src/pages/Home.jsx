import { lazy, Suspense, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import HomeHero from "../components/home/HomeHero";
import GoToTop from "../components/common/GoToTop";
import { SectionSkeleton } from "../components/ui/Skeleton";

// Lazy-load below-the-fold sections so HomeHero paints immediately
const HomeTripCategory = lazy(() =>
  import("../components/home/HomeTripCategory")
);
const HomeChoosePerfectTravelType = lazy(() =>
  import("../components/home/HomeChoosePerfectTravelType")
);
const HomePopularPrograms = lazy(() =>
  import("../components/home/HomePopularPrograms")
);
const HomeLetsGetStarted = lazy(() =>
  import("../components/home/HomeLetsGetStarted")
);
const HomePopularStays = lazy(() =>
  import("../components/home/HomePopularStays")
);
const HomePopularStaysHimachal = lazy(() =>
  import("../components/home/HomePopularStaysHimachal")
);
const HomeWhyChooseUs = lazy(() =>
  import("../components/home/HomeWhyChooseUs")
);
const HomeHowItWorks = lazy(() =>
  import("../components/home/HomeHowItWorks")
);
const HomeCuratedMoments = lazy(() =>
  import("../components/home/HomeCuratedMoments")
);
const Reviews = lazy(() => import("../components/common/Reviews"));
const Footer = lazy(() => import("../components/layout/HomeFooter"));

function Home() {
  useEffect(() => {
    document.title = "Home - Innerpece";
  }, []);

  // WebSite Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Innerpece",
    url: "https://www.innerpece.com/",
    description:
      "Innerpece offers curated tour packages, trusted travel services, and memorable experiences across India's top destinations.",
  };

  // Organization Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Innerpece",
    url: "https://www.innerpece.com/",
    logo: "https://www.innerpece.com/favicon.png",
  };

  return (
    <div>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(websiteSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
      </Helmet>

      <GoToTop />

      {/* Above-the-fold Hero renders immediately */}
      <HomeHero />

      {/* Below-the-fold sections stream in with modern shimmer skeletons */}
      <Suspense fallback={<SectionSkeleton height="h-64" />}>
        <HomeTripCategory />
      </Suspense>

      <Suspense fallback={<SectionSkeleton height="h-64" />}>
        <HomeChoosePerfectTravelType />
      </Suspense>

      <Suspense fallback={<SectionSkeleton height="h-80" />}>
        <HomePopularPrograms />
      </Suspense>

      <Suspense fallback={<SectionSkeleton height="h-64" />}>
        <HomeLetsGetStarted />
      </Suspense>

      <Suspense fallback={<SectionSkeleton height="h-80" />}>
        <HomePopularStays />
      </Suspense>

      <Suspense fallback={<SectionSkeleton height="h-80" />}>
        <HomePopularStaysHimachal />
      </Suspense>

      <Suspense fallback={<SectionSkeleton height="h-64" />}>
        <HomeWhyChooseUs />
      </Suspense>

      <Suspense fallback={<SectionSkeleton height="h-64" />}>
        <HomeHowItWorks />
      </Suspense>

      <Suspense fallback={<SectionSkeleton height="h-80" />}>
        <HomeCuratedMoments />
      </Suspense>

      <Suspense fallback={<SectionSkeleton height="h-56" />}>
        <Reviews />
      </Suspense>

      <Suspense fallback={<div className="h-64 w-full skeleton-shimmer" />}>
        <Footer />
      </Suspense>
    </div>
  );
}

export default Home;
