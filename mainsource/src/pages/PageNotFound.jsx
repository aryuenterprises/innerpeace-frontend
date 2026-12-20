import React, { lazy, Suspense, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Compass, Home, MapPin, ArrowLeft, Send } from "lucide-react";

const Header = lazy(() => import("../components/layout/Header"));
const Footer = lazy(() => import("../components/layout/Footer"));

export default function PageNotFound() {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Page Not Found - Innerpece";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const goTo = (path) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <Suspense fallback={<div className="h-16 bg-black/85" />}>
        <Header />
      </Suspense>

      <main className="relative flex-grow flex items-center justify-center px-5 py-14 md:py-20 overflow-hidden">
        {/* Soft ambient travel-blue glows */}
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#0F5B92]/10 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-sky-400/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="micro-fade-in relative z-10 max-w-2xl w-full bg-white/90 backdrop-blur-md border border-[#E2ECF4] rounded-3xl shadow-xl shadow-[#0F5B92]/5 px-6 py-10 md:px-12 md:py-14 text-center">
          {/* Floating Compass Badge */}
          <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br from-[#0F5B92] to-[#003D74] text-white flex items-center justify-center shadow-lg shadow-[#0F5B92]/25 mb-6">
            <Compass className="w-10 h-10 animate-[spin_12s_linear_infinite]" />
          </div>

          {/* 404 Display */}
          <h1 className="font-jost font-extrabold text-6xl sm:text-7xl md:text-8xl tracking-tight bg-gradient-to-r from-[#0F5B92] via-[#0c6aac] to-sky-500 bg-clip-text text-transparent select-none">
            404
          </h1>

          <p className="font-rancho text-3xl sm:text-4xl text-[#141414] mt-2">
            Looks like you’ve wandered off the trail!
          </p>

          <p className="font-mulish text-sm sm:text-base text-[#5A5A5A] mt-3 max-w-lg mx-auto leading-relaxed">
            The destination, tour package, or page you’re looking for may have
            moved or doesn’t exist. Let’s get you back to your next adventure.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={() => goTo("/")}
              className="micro-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#0F5B92] to-[#003D74] hover:opacity-95 text-white font-jost font-semibold px-7 py-3 rounded-full shadow-md shadow-[#0F5B92]/20"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </button>

            <button
              onClick={() => goTo("/destinations")}
              className="micro-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F4F8FB] text-[#0F5B92] border border-[#0F5B92]/30 font-jost font-semibold px-7 py-3 rounded-full"
            >
              <MapPin className="w-4 h-4" />
              <span>Explore Destinations</span>
            </button>
          </div>

          {/* Quick Helpful Links */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-jost text-[#5A5A5A]">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1.5 hover:text-[#0F5B92] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Go Back</span>
            </button>
            <span className="text-slate-300">•</span>
            <button
              onClick={() => goTo("/sendenquiry")}
              className="inline-flex items-center gap-1.5 hover:text-[#0F5B92] transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Plan a Custom Trip</span>
            </button>
            <span className="text-slate-300">•</span>
            <button
              onClick={() => goTo("/contactus")}
              className="hover:text-[#0F5B92] transition-colors"
            >
              Contact Support
            </button>
          </div>
        </div>
      </main>

      <Suspense fallback={<div className="h-40 bg-slate-100" />}>
        <Footer />
      </Suspense>
    </div>
  );
}
