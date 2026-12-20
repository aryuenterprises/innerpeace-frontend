import React from "react";
import { useNavigate } from "react-router-dom";
import img1 from "../../assets/images/home-hero-image1.webp";
import img2 from "../../assets/images/home-hero-image2.webp";
import img3 from "../../assets/images/home-hero-image5.webp";
import img4 from "../../assets/images/mountain.webp";

const moments = [
  {
    image: img1,
    title: "Misty Mountain Mornings",
    subtitle: "Offbeat Valleys & Trails",
    tag: "Adventure",
  },
  {
    image: img2,
    title: "Serene Backwater Escapes",
    subtitle: "Slow Living & Nature",
    tag: "Wellness",
  },
  {
    image: img3,
    title: "Campfire & Stargazing",
    subtitle: "Boutique Glamping Stays",
    tag: "Stays",
  },
  {
    image: img4,
    title: "High-Altitude Passes",
    subtitle: "Curated Road Expeditions",
    tag: "Expeditions",
  },
];

function HomeCuratedMoments() {
  const navigate = useNavigate();

  const handleNavigate = () => {
    navigate("/destinations");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <section className="ms-5 me-5 mt-10 md:ms-16 md:me-16 md:mt-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="text-2xl md:text-3xl lg:text-4xl leading-loose text-[#141414]">
            <span className="font-jost font-medium">Curated Travel </span>
            <span className="font-jost font-bold">Moments</span>
          </p>
          <p className="font-mulish text-sm md:text-base text-[#5A5A5A]">
            Experiences designed to help you slow down, reconnect, and explore
            deeper.
          </p>
        </div>

        <button
          onClick={handleNavigate}
          className="micro-btn self-start sm:self-auto font-jost font-semibold text-sm md:text-base text-[#0F5B92] hover:text-[#004679] underline underline-offset-4"
        >
          Explore All Destinations →
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8 md:mt-10">
        {moments.map((item, idx) => (
          <div
            key={idx}
            onClick={handleNavigate}
            className="micro-card relative h-72 md:h-80 rounded-2xl overflow-hidden group cursor-pointer shadow-sm"
          >
            <img
              loading="lazy"
              decoding="async"
              src={item.image}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/80" />
            <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[#0F5B92] text-xs font-jost font-semibold px-3 py-1 rounded-full">
              {item.tag}
            </span>
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="font-rancho text-2xl md:text-3xl leading-tight">
                {item.title}
              </p>
              <p className="font-mulish text-xs md:text-sm text-white/85 mt-1">
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HomeCuratedMoments;
