import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import googleLogo from "../../assets/images/googleLogo.svg";

const REVIEW_DATA = [
  {
    name: "Aarav Nair",
    location: "Kochi, Kerala",
    rating: "★★★★★",
    text: "Booked a 3N/4D Munnar & Bison Valley package with Innerpece. The cottage stay, campfire, and cab coordination were spotless from day one.",
  },
  {
    name: "Ananya Iyer",
    location: "Chennai, Tamil Nadu",
    rating: "★★★★★",
    text: "Our family trip to Kodaikanal was completely stress-free. The itinerary gave us plenty of time to relax without rushing between spots.",
  },
  {
    name: "Karthik Reddy",
    location: "Hyderabad, Telangana",
    rating: "★★★★★",
    text: "Very responsive team on WhatsApp throughout the trip. Hotel rooms were clean, food was great, and pricing had zero hidden surprises.",
  },
  {
    name: "Nithya Ramesh",
    location: "Bangalore, Karnataka",
    rating: "★★★★☆",
    text: "Had an amazing weekend escape to Coorg. The plantation stay they suggested was peaceful and authentic. Will definitely book again.",
  },
  {
    name: "Vikram Rajan",
    location: "Mumbai, Maharashtra",
    rating: "★★★★★",
    text: "Planned our corporate group tour for 22 people to Manali with Innerpece. Transport, stays, and local guide were handled seamlessly.",
  },
  {
    name: "Riya Sharma",
    location: "New Delhi",
    rating: "★★★★★",
    text: "They made our honeymoon in Kerala truly memorable. Loved the houseboat experience and the candlelight dinner arrangement.",
  },
  {
    name: "Arjun Kumar",
    location: "Pune, Maharashtra",
    rating: "★★★★★",
    text: "Everything was arranged exactly as promised in the itinerary. Worth every penny and much better than generic booking portals.",
  },
  {
    name: "Lakshmi Menon",
    location: "Coimbatore, Tamil Nadu",
    rating: "★★★★★",
    text: "Travelled with my parents to Ooty & Coonoor. The driver was polite and punctual, and the resort view was breathtaking.",
  },
  {
    name: "Rajesh Gupta",
    location: "Jaipur, Rajasthan",
    rating: "★★★★☆",
    text: "Smooth booking process and transparent pricing. Our Himachal trip went without a single hiccup.",
  },
  {
    name: "Kavya Verma",
    location: "Lucknow, Uttar Pradesh",
    rating: "★★★★★",
    text: "Loved the offbeat stay options! Way better than crowded tourist hotels. Thank you Innerpece team for the great curation.",
  },
  {
    name: "Harpreet Singh",
    location: "Chandigarh",
    rating: "★★★★★",
    text: "Did a Ladakh road trip with friends through Innerpece. Acclimatization stops and permits were all planned thoughtfully.",
  },
  {
    name: "Rohan Joshi",
    location: "Ahmedabad, Gujarat",
    rating: "★★★★★",
    text: "Best travel agency experience so far. Quick custom quote, flexible dates, and genuine 24/7 support during our Goa trip.",
  },
  {
    name: "Priya Menon",
    location: "Trivandrum, Kerala",
    rating: "★★★★★",
    text: "Our Wayanad group trip was super well organized. The treehouse stay and morning trek were the highlights of our vacation.",
  },
  {
    name: "Sandeep Reddy",
    location: "Vijayawada, Andhra Pradesh",
    rating: "★★★★☆",
    text: "Great hospitality and clean stays. The coordinator checked in every evening to make sure we were comfortable.",
  },
  {
    name: "Divya Krishnan",
    location: "Madurai, Tamil Nadu",
    rating: "★★★★★",
    text: "We booked a custom family holiday to Vagamon. Peaceful locations, tasty local food, and very reasonable package cost.",
  },
  {
    name: "Siddharth Nair",
    location: "Bangalore, Karnataka",
    rating: "★★★★★",
    text: "Third trip with Innerpece and they never disappoint. Their offbeat stays in Himachal are genuinely handpicked.",
  },
  {
    name: "Aditya Rao",
    location: "Pune, Maharashtra",
    rating: "★★★★★",
    text: "Our 5-day Manali & Solang Valley trip was unforgettable. Cozy wooden cottages with mountain views and zero travel stress.",
  },
  {
    name: "Shruti Kulkarni",
    location: "Mumbai, Maharashtra",
    rating: "★★★★★",
    text: "Booked a Himalayan escape covering Manali, Sissu, and Atal Tunnel. The local driver knew every scenic stop and hidden cafe.",
  },
  {
    name: "Manpreet Gill",
    location: "Ludhiana, Punjab",
    rating: "★★★★★",
    text: "Best Manali group trip! Bonfire nights, snow activities at Solang, and comfortable Volvo transfers from Delhi.",
  },
  {
    name: "Pooja Deshmukh",
    location: "Nagpur, Maharashtra",
    rating: "★★★★★",
    text: "Stayed in Old Manali and Jibhi with Innerpece. The riverside camps in the Himalayas felt peaceful and completely safe for solo women.",
  },
  {
    name: "Raghavendra Rao",
    location: "Hyderabad, Telangana",
    rating: "★★★★☆",
    text: "Our Kasol & Tosh Himalayan trek was well paced. Great mountain homestay, hot home-cooked meals, and helpful trek leaders.",
  },
  {
    name: "Meera Nair",
    location: "Kochi, Kerala",
    rating: "★★★★★",
    text: "First time seeing snow in Manali with my family! Innerpece arranged warm stays, reliable cabs, and a flexible itinerary for our kids.",
  },
  {
    name: "Tushar Mehta",
    location: "Surat, Gujarat",
    rating: "★★★★★",
    text: "Did the Spiti Valley circuit in the Himalayas through Innerpece. Every permit, homestay, and oxygen backup was taken care of.",
  },
  {
    name: "Neha Kapoor",
    location: "Gurgaon, Haryana",
    rating: "★★★★★",
    text: "Loved our boutique cottage stay in Manali! Waking up to snow-capped Himalayan peaks with hot chai was pure magic.",
  },
  {
    name: "Abhishek Verma",
    location: "Indore, Madhya Pradesh",
    rating: "★★★★★",
    text: "Booked a Manali–Kullu–Kasol package for 8 friends. River rafting, paragliding, and riverside camping were all smoothly coordinated.",
  },
  {
    name: "Sneha Chatterjee",
    location: "Kolkata, West Bengal",
    rating: "★★★★★",
    text: "Our Tirthan Valley & Jibhi Himalayan getaway was so serene. Exactly the offbeat mountain peace we were looking for.",
  },
  {
    name: "Varun Malhotra",
    location: "New Delhi",
    rating: "★★★★☆",
    text: "Quick weekend trip to Manali and Sethan Valley. Clean rooms, punctual cab, and great recommendations for local Himachali food.",
  },
  {
    name: "Ishita Joshi",
    location: "Dehradun, Uttarakhand",
    rating: "★★★★★",
    text: "Everything from Dharamshala to Bir Billing was planned effortlessly. Paragliding slots and mountain stays were top-notch.",
  },
  {
    name: "Gaurav Tiwari",
    location: "Bhopal, Madhya Pradesh",
    rating: "★★★★★",
    text: "Our Hampta Pass & Manali adventure exceeded all expectations. Experienced guides and super clean campsites in the Himalayas.",
  },
];

const Reviews = () => {
  const reviews = useMemo(
    () => Array.from({ length: 48 }, (_, i) => REVIEW_DATA[i % REVIEW_DATA.length]),
    []
  );

  const [distance, setDistance] = useState(0);
  const [duration, setDuration] = useState(25);
  const containerRef = useRef(null);

  useEffect(() => {
    const updateSettings = () => {
      const containerHeight = containerRef.current?.clientHeight || 500;
      setDistance(containerHeight);

      if (window.innerWidth < 640) {
        setDuration(45);
      } else if (window.innerWidth < 1024) {
        setDuration(35);
      } else {
        setDuration(25);
      }
    };

    updateSettings();
    window.addEventListener("resize", updateSettings);
    return () => window.removeEventListener("resize", updateSettings);
  }, []);

  return (
    <div className="ms-5 me-5 mt-10 md:ms-16 md:me-16  md:mt-16">
      <p className="text-2xl md:text-3xl  lg:text-4xl  leading-loose text-[#141414]">
        <span className="font-jost font-medium ">Our </span>{" "}
        <span className="font-jost font-bold">Reviews</span>
      </p>

      <div className="flex flex-col lg:flex-row gap-10 md:gap-16 lg:gap-28 xl:gap-36">
        <div
          ref={containerRef}
          className="overflow-hidden h-[450px] sm:h-[500px] flex justify-center mt-8 md:mt-10 font-jost w-full lg:w-[60%]"
        >
          <div className="flex flex-col sm:flex-row gap-5 w-full max-w-6xl">
            {/* Left Column */}
            <motion.div
              className="flex flex-col gap-5 w-full sm:w-1/2 flex-grow"
              animate={{ y: [0, -distance] }}
              transition={{
                duration,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {reviews.map((item, index) => (
                <div
                  key={index}
                  className="border border-[#707070]/50 rounded-xl p-4 sm:p-5 bg-white shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div>
                      <p className="font-semibold text-sm sm:text-base text-[#141414]">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-500">{item.location}</p>
                    </div>
                    <p className="text-yellow-500 text-sm sm:text-base tracking-wide">
                      {item.rating}
                    </p>
                  </div>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </motion.div>

            {/* Right Column */}
            <motion.div
              className="flex flex-col gap-5 w-full sm:w-1/2 flex-grow"
              animate={{ y: [-distance, 0] }}
              transition={{
                duration,
                repeat: Infinity,
                ease: "linear",
              }}
            >
              {reviews.map((item, index) => (
                <div
                  key={index}
                  className="border border-[#707070]/50 rounded-xl p-4 sm:p-5 bg-white shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div>
                      <p className="font-semibold text-sm sm:text-base text-[#141414]">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-500">{item.location}</p>
                    </div>
                    <p className="text-yellow-500 text-sm sm:text-base tracking-wide">
                      {item.rating}
                    </p>
                  </div>
                  <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* ===== Right Section (Rating + Description) ===== */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
          <div className="flex gap-5 items-center font-PlusJakartaSansMedium p-5 w-fit rounded-xl mx-auto lg:mx-0 shadow-[0_0_15px_rgba(0,0,0,0.2)]">
            <div className="flex flex-col items-center">
              <p className="text-[#4285F4] font-nunito font-bold text-3xl sm:text-5xl">
                5.0
              </p>
              <p className="text-yellow-400 text-2xl sm:text-3xl">★★★★★</p>
            </div>

            <div className="flex flex-col items-center gap-1 sm:gap-2">
              <p className="text-[#6A6A6A] font-bold text-lg sm:text-xl">
                Google
              </p>
              <p className="text-[#6A6A6A] text-xs sm:text-sm">
                average rating
              </p>
              <img
                loading="lazy"
                decoding="async"
                src={googleLogo}
                alt="Google"
                className="w-10 h-10 sm:w-12 sm:h-12"
              />
            </div>
          </div>

          <div className="flex flex-col gap-4 mt-6">
            <div className="font-jost">
              <p className="font-medium text-2xl sm:text-3xl md:text-4xl">
                Check our
              </p>
              <p className="font-bold text-2xl sm:text-3xl md:text-4xl">
                Reviews
              </p>
            </div>

            <p className="text-gray-700 text-sm sm:text-base leading-relaxed max-w-md">
              We are not just making your travel comfortable but also giving you
              the best deals.
            </p>

            <a
              href="https://www.google.com/search?sca_esv=a468913120da2fdd&sxsrf=AE3TifP-907ftx8bZ6L-WBjmkNZ_KqdVgg:1760788722276&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-E0ZLvNPWsLLR7Un4N24OXGxPvUaONb_Dr0IVUNDKl4DBUFyhDzKqVJlR6JfDe469L3teuLQQRPiaQ0hqx6UfhbXgRJja&q=Innerpece+Reviews&sa=X&ved=2ahUKEwinkMOS2a2QAxWF1TgGHdf5L70Q0bkNegQIIBAE&biw=1536&bih=695&dpr=1.25"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="micro-btn bg-gradient-to-r from-[#0F5B92] to-[#003D74] rounded-lg px-4 py-2 text-white text-sm sm:text-base">
                Check Reviews
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
