import React from "react";

import bgImg_groupimage from "../../../assets/images/groupimage.png";
function GroupImage() {
  return (
 <div style={{ backgroundImage: `url(${bgImg_groupimage})` }} className='relative mt-8 md:mt-20 h-[215px] md:h-[500px] w-full bg-no-repeat bg-cover bg-center'>
    {/* Top Gradient */}
    <div className="absolute top-0 left-0 w-full h-28 bg-gradient-to-b from-white to-transparent z-10"></div>
  
    {/* Bottom Gradient */}
    <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-white to-transparent z-10"></div>
  </div>  
  

  );
}

export default GroupImage;
