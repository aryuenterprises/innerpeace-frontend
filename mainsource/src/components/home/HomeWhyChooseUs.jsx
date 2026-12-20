import React from "react";
import { Compass, ShieldCheck, Headphones, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: Compass,
    title: "Handpicked Offbeat Stays",
    description:
      "Every camp, cottage, and boutique homestay is personally vetted for comfort, views, and authentic local charm.",
  },
  {
    icon: Sparkles,
    title: "100% Tailored Itineraries",
    description:
      "From solo escapes to family & corporate retreats, customize your pace, stays, and experiences effortlessly.",
  },
  {
    icon: Headphones,
    title: "24/7 On-Trip Support",
    description:
      "Travel worry-free with dedicated trip coordinators and local guides available whenever you need us.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Pricing",
    description:
      "Clear inclusions, zero hidden fees, and instant booking assistance from inquiry to check-in.",
  },
];

function HomeWhyChooseUs() {
  return (
    <section className="ms-5 me-5 mt-10 md:ms-16 md:me-16 md:mt-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-2">
        <div>
          <p className="text-2xl md:text-3xl lg:text-4xl leading-loose text-[#141414]">
            <span className="font-jost font-medium">Why Travel With </span>
            <span className="font-jost font-bold">Innerpece</span>
          </p>
          <p className="font-mulish text-sm md:text-base text-[#5A5A5A] max-w-2xl">
            Crafted journeys across India’s most serene mountains, valleys, and
            hidden coastal escapes.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8 md:mt-10">
        {highlights.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="micro-card rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#0F5B92]/10 text-[#0F5B92] flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-jost font-semibold text-lg md:text-xl text-[#141414]">
                  {item.title}
                </h3>
                <p className="font-mulish text-sm text-[#5A5A5A] mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-2 text-xs font-jost font-semibold uppercase tracking-wider text-[#0F5B92]">
                <span>Innerpece Promise</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HomeWhyChooseUs;
