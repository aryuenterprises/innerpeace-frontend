import React from "react";

/**
 * Modern shimmer card skeleton matching travel destination/stay/program cards.
 */
export function SkeletonCard({ className = "h-80 md:h-96" }) {
  return (
    <div
      className={`max-sm:hidden mx-2 ${className} flex-grow rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-sm flex flex-col justify-between p-3`}
      aria-hidden="true"
    >
      <div className="w-full h-[68%] rounded-xl skeleton-shimmer relative">
        <div className="absolute top-3 left-3 h-5 w-16 rounded-full bg-white/60" />
      </div>
      <div className="space-y-2.5 pt-3 pb-1 px-1">
        <div className="h-4 w-3/4 rounded-md skeleton-shimmer" />
        <div className="h-3 w-1/2 rounded-md skeleton-shimmer" />
        <div className="flex items-center justify-between pt-1">
          <div className="h-4 w-20 rounded-md skeleton-shimmer" />
          <div className="h-6 w-14 rounded-full skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}

/**
 * Mobile carousel shimmer skeleton card.
 */
export function SkeletonCarouselCard({ className = "h-80" }) {
  return (
    <div
      className={`w-[90vw] sm:w-[70vw] mx-auto ${className} sm:hidden rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-sm flex flex-col justify-between p-3`}
      aria-hidden="true"
    >
      <div className="w-full h-[68%] rounded-xl skeleton-shimmer relative">
        <div className="absolute top-3 left-3 h-5 w-16 rounded-full bg-white/60" />
      </div>
      <div className="space-y-2.5 pt-3 pb-1 px-1">
        <div className="h-4 w-3/4 rounded-md skeleton-shimmer" />
        <div className="h-3 w-1/2 rounded-md skeleton-shimmer" />
        <div className="flex items-center justify-between pt-1">
          <div className="h-4 w-20 rounded-md skeleton-shimmer" />
          <div className="h-6 w-14 rounded-full skeleton-shimmer" />
        </div>
      </div>
    </div>
  );
}

/**
 * Section-level Suspense fallback skeleton to avoid layout shifts on lazy sections.
 */
export function SectionSkeleton({ height = "h-96" }) {
  return (
    <div className="w-full px-4 md:px-14 py-8" aria-hidden="true">
      <div className="h-7 w-56 rounded-lg skeleton-shimmer mb-6" />
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${height}`}>
        {[0, 1, 2, 3].map((idx) => (
          <div
            key={idx}
            className="rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-sm p-3 flex flex-col justify-between"
          >
            <div className="w-full h-[68%] rounded-xl skeleton-shimmer" />
            <div className="space-y-2 pt-3">
              <div className="h-4 w-3/4 rounded-md skeleton-shimmer" />
              <div className="h-3 w-1/2 rounded-md skeleton-shimmer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Modern route-level Suspense fallback with top progress bar + clean skeleton layout.
 */
export function PageLoader() {
  return (
    <div className="min-h-screen w-full bg-white" aria-busy="true" aria-label="Loading page">
      {/* Top slim progress bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-slate-100 overflow-hidden">
        <div className="h-full w-1/2 bg-gradient-to-r from-sky-500 via-blue-600 to-cyan-400 animate-top-progress rounded-full" />
      </div>

      {/* Subtle header skeleton */}
      <div className="w-full h-16 md:h-20 px-6 md:px-14 flex items-center justify-between border-b border-slate-100">
        <div className="h-8 w-32 rounded-lg skeleton-shimmer" />
        <div className="hidden md:flex gap-6">
          <div className="h-4 w-16 rounded skeleton-shimmer" />
          <div className="h-4 w-20 rounded skeleton-shimmer" />
          <div className="h-4 w-20 rounded skeleton-shimmer" />
          <div className="h-4 w-16 rounded skeleton-shimmer" />
        </div>
        <div className="h-9 w-24 rounded-full skeleton-shimmer" />
      </div>

      {/* Hero skeleton */}
      <div className="w-full px-4 md:px-14 pt-6">
        <div className="w-full h-[42vh] md:h-[52vh] rounded-3xl skeleton-shimmer" />
      </div>

      {/* Cards row skeleton */}
      <SectionSkeleton height="h-72" />
    </div>
  );
}
