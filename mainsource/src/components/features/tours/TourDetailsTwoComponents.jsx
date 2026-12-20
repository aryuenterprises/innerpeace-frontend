import React from "react";
import TourDetailsMainbar from "./TourDetailsMainbar";
import TourDetailsSidebar from "./TourDetailsSidebar";

function TwoComponents() {
  return (
    <div className="flex bg-[#FEFEFE] gap-8 lg:gap-12 flex-col justify-between lg:flex-row bg-gray-50/10 mx-3 md:mx-10 xl:mx-20 items-start font-mulish">
      <TourDetailsMainbar />
      <TourDetailsSidebar />
    </div>
  );
}

export default TwoComponents;
