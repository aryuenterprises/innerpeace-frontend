import React, { useState } from "react";

/**
 * Progressive image component with native lazy loading, async decoding,
 * shimmer placeholder, and smooth fade-in micro-animation.
 */
function LazyImage({
  src,
  alt = "",
  className = "",
  wrapperClassName = "",
  priority = false,
  onError,
  ...props
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && (
        <div
          className="absolute inset-0 skeleton-shimmer pointer-events-none"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        onLoad={() => setLoaded(true)}
        onError={(e) => {
          setLoaded(true);
          if (onError) onError(e);
        }}
        className={`${className} transition-opacity duration-500 ease-out ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        {...props}
      />
    </div>
  );
}

export default LazyImage;
