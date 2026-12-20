import React from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, SlidersHorizontal, PlaneTakeoff, ArrowRight } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: MapPin,
    title: "Pick Your Destination",
    description:
      "Browse curated offbeat escapes across Himachal, Kerala, Ladakh, Tamil Nadu, and beyond.",
  },
  {
    step: "02",
    icon: SlidersHorizontal,
    title: "Customize Your Plan",
    description:
      "Choose your travel dates, group size, preferred stays, and activities—or send a quick custom enquiry.",
  },
  {
    step: "03",
    icon: PlaneTakeoff,
    title: "Pack & Travel Peacefully",
    description:
      "We handle stays, transfers, and local guidance so you can focus on making unforgettable memories.",
  },
];

function HomeHowItWorks() {
  const navigate = useNavigate();

  const handleExplore = () => {
    navigate("/sendenquiry");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <section className="ms-5 me-5 mt-10 md:ms-16 md:me-16 md:mt-16 rounded-3xl bg-[#F4F8FB] border border-[#E2ECF4] px-5 py-8 md:px-10 md:py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-2xl md:text-3xl lg:text-4xl text-[#141414]">
            <span className="font-jost font-medium">How It </span>
            <span className="font-jost font-bold">Works</span>
          </p>
          <p className="font-mulish text-sm md:text-base text-[#5A5A5A] mt-1">
            From inspiration to itinerary in three effortless steps.
          </p>
        </div>

        <button
          onClick={handleExplore}
          className="micro-btn self-start md:self-auto inline-flex items-center gap-2 bg-[#0F5B92] hover:bg-[#004679] text-white font-jost font-semibold px-6 py-3 rounded-full shadow-md"
        >
          <span>Plan Custom Trip</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        {steps.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.step}
              className="micro-card relative bg-white rounded-2xl p-6 border border-[#E5E7EB] shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-full bg-[#0F5B92] text-white flex items-center justify-center shadow-sm">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-rancho text-4xl text-[#0F5B92]/25 select-none">
                  {item.step}
                </span>
              </div>
              <h3 className="font-jost font-semibold text-xl text-[#141414]">
                {item.title}
              </h3>
              <p className="font-mulish text-sm text-[#5A5A5A] mt-2 leading-relaxed">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default HomeHowItWorks;
