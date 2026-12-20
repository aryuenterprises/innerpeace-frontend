import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import { HelmetProvider } from "react-helmet-async";
import Home from "./pages/Home";
import Schema from "./components/common/Schema";
import { PageLoader } from "./components/ui/Skeleton";

// Lazy-loaded route pages for optimal code splitting
const AboutUs = lazy(() => import("./pages/AboutUs"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const ProgramsDetails = lazy(() => import("./pages/ProgramsDetails"));
const StaysList = lazy(() => import("./pages/StaysList"));
const StaysDetails = lazy(() => import("./pages/StaysDetails"));
const Login = lazy(() => import("./pages/auth/Login"));
const SignUp = lazy(() => import("./pages/auth/SignUp"));
const TourDetails = lazy(() => import("./pages/TourDetails"));
const Destinations = lazy(() => import("./pages/Destinations"));
const DestinationsDetails = lazy(() => import("./pages/DestinationsDetails"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));
const HomeFilter = lazy(() => import("./pages/HomeFilter"));
const FilteredList = lazy(() => import("./pages/FilteredList"));
const PrivacyPolicy = lazy(() => import("./pages/legal/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/legal/TermsOfService"));
const Sitemap = lazy(() => import("./pages/legal/Sitemap"));
const SendEnquiry = lazy(() => import("./pages/SendEnquiry"));
const User_Profile = lazy(() => import("./pages/profile/User_Profile"));
const User_Wishlist = lazy(() => import("./pages/profile/User_Wishlist"));
const User_Enquiries = lazy(() => import("./pages/profile/User_Enquiries"));
const Faq = lazy(() => import("./pages/Faq"));
const CreateEvent = lazy(() => import("./pages/events/CreateEvent"));
const EventsHistory = lazy(() => import("./pages/events/EventsHistory"));
const ManageEvent = lazy(() => import("./pages/events/ManageEvent"));
const EventRegisterPage = lazy(() => import("./pages/events/EventRegisterPage"));

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Suspense fallback={<PageLoader />}>
          <Schema />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/createEvent" element={<CreateEvent />} />
            <Route path="/eventsHistory" element={<EventsHistory />} />
            <Route path="/manageEvent/:id" element={<ManageEvent />} />
            <Route path="/registerEvent" element={<EventRegisterPage />} />
            <Route path="/sendenquiry" element={<SendEnquiry />} />
            <Route path="/aboutus" element={<AboutUs />} />
            <Route path="/contactus" element={<ContactUs />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/:id/:title" element={<TourDetails />} />
            <Route path="/home-filter/:city_name" element={<HomeFilter />} />
            <Route
              path="/tripcategories/:theme_id/:theme_name"
              element={<ProgramsDetails />}
            />
            <Route
              path="/populardestinations/:city_id/:city_name"
              element={<DestinationsDetails />}
            />
            <Route path="/stayslist/:id/:cityname" element={<StaysList />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="/privacypolicy" element={<PrivacyPolicy />} />
            <Route path="/termsofservice" element={<TermsOfService />} />
            <Route path="/sitemap" element={<Sitemap />} />
            <Route path="*" element={<PageNotFound />} />
            <Route path="/profile" element={<User_Profile />} />
            <Route path="/wishlist" element={<User_Wishlist />} />
            <Route path="/enquiries" element={<User_Enquiries />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/staysdetails/:id" element={<StaysDetails />} />
            <Route path="/filteredList/:id" element={<FilteredList />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
