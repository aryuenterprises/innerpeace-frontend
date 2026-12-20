import { lazy, Suspense } from "react";
let Header = lazy(() => import("../components/layout/Header"));
let Featuredhero = lazy(() => import("../components/features/programs/FeaturedHero"));
let Featured = lazy(() => import("../components/features/programs/Featured"));
let TourDetailsTwoComponents = lazy(() =>
  import("../components/features/tours/TourDetailsTwoComponents")
);
let Footer = lazy(() => import("../components/layout/Footer"));
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import GoToTop from "../components/common/GoToTop";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { useProgramDetails } from "../hooks/useSiteQueries";

function TourDetails() {
  let navigate = useNavigate();
  useEffect(() => {
    document.title = "Tour Details - Innerpece";
  }, []); // Empty dependency array ensures it runs once on mount
  const location = useLocation();
  const { id, cameFrom } = location.state || {};
  const [apiData, setApiData] = useState([]);
  const pathName = window.location.pathname;
  const slicedPathName = window.location.pathname.split("/")[1];
  const [priceSelected, setPriceSelected] = useState("");
  const [selectedPackage, setSelectedPackage] = useState("");
  const [show, setShow] = useState(false);
  const [homeImage, setHomeImage] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [apiError, setApiError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === homeImage.length - 1 ? 0 : prevIndex + 1
      );
    }, 2500); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [homeImage.length]);

  const slicedUserId = window.location.href.split("#")[1];

  const storedUserDetails = localStorage.getItem("loginDetails");
  const parsedUserDetails = storedUserDetails
    ? JSON.parse(storedUserDetails)
    : null;

  const { data: programData, error: programError } = useProgramDetails({
    programId: id ? id : slicedPathName,
    userId: parsedUserDetails?.id || null,
    specificProgramId: slicedUserId || null,
  });

  useEffect(() => {
    if (programData) {
      setApiData(programData);
      setHomeImage(programData.gallery_img);
      setSelectedPackage(programData.price_title?.[0]);
      setPriceSelected(programData.price_amount?.[0]);
    }
  }, [programData]);

  useEffect(() => {
    if (programError) {
      const msg = programError?.response?.data?.message;
      if (msg) console.log(msg);
      if (programError?.response?.status === 404 || programError?.status === 404) {
        setApiError(msg);
      }
    }
  }, [programError]);

  return (
    <div className="bg-[#FEFEFE]">
      <GoToTop />

      <Suspense
        fallback={
          <div className="fixed inset-0 flex items-center justify-center backdrop-blur-md bg-transparent">
            <div className="w-16 h-16 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin"></div>
          </div>
        }
      >
        {!apiError ? (
          <>
            <Header />
            
            {/* breadcrumbs */}
            {cameFrom === "tripcategories" ? (
              <div className="flex gap-1 sm:gap-2  py-0.5 items-center  mx-3 md:mx-10 xl:mx-20">
                <Link to="/">
                  <p className="text-xs sm:text-sm">Home</p>
                </Link>
                <MdOutlineKeyboardArrowRight className="text-xl" />

                {/* Go back when Trip Categories is clicked */}
                <p
                  className="text-xs sm:text-sm cursor-pointer "
                  onClick={() => navigate(-1)}
                >
                  Trip Categories
                </p>

                <MdOutlineKeyboardArrowRight className="text-xl" />
                <p className="text-blue-500 font-medium sm:font-semibold">
                  Trip Details
                </p>
              </div>
            ) : (
              <div className="flex gap-1 sm:gap-2 py-0.5 items-center">
                <Link to="/">
                  <p className="text-xs sm:text-sm">Home</p>
                </Link>
                <MdOutlineKeyboardArrowRight className="text-xl" />

                {/* Go back when Trip Categories is clicked */}
                <p
                  className="text-xs sm:text-sm cursor-pointer "
                  onClick={() => navigate(-1)}
                >
                  Popular Programs
                </p>

                <MdOutlineKeyboardArrowRight className="text-xl" />
                <p className="text-blue-500 font-medium sm:font-semibold">
                  Program Details
                </p>
              </div>
            )}

            <Featuredhero />
            <Featured />
            <TourDetailsTwoComponents />
            <Footer className="pb-36 md:pb-0" />
          </>
        ) : (
          <div className="flex flex-col gap-3 justify-center items-center h-screen">
            <p className="text-xl md:text-2xl lg:text-3xl">Package not found</p>

            <NavLink
              to="/"
              className="bg-blue-600 text-white px-5  py-2 rounded-lg font-semibold"
            >
              Go back
            </NavLink>
          </div>
        )}
      </Suspense>
    </div>
  );
}

export default TourDetails;
