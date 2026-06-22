import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import CountryRedirect from "@/components/CountryRedirect";
import Meta from "@/components/Meta";

// Page imports
import Index from "@/pages/Index";
import SriLankaHome from "@/pages/SriLankaHome";
import MyanmarHome from "@/pages/MyanmarHome";
import BangladeshHome from "@/pages/BangladeshHome";
import PakistanHome from "@/pages/PakistanHome";
import Contact from "@/pages/Contact";
import Services from "@/pages/Services";
import GlobalPresence from "@/pages/GlobalPresence";
import GlobalPresenceM from "@/pages/GlobalPresenceM";
import GlobalPresenceB from "@/pages/GlobalPresenceB";
import AboutUs from "@/pages/aboutus";
import Gallery from "@/pages/Gallery";
import Career from "@/pages/Career";
import Advantages from "@/pages/Advantages";
import Login from "@/pages/Login";
import ForgotPassword from "@/pages/ForgotPassword";
import Dashboard from "@/pages/Dashboard";
import AdminDashboard from "@/pages/AdminDashboard";
import AdminLogin from "@/pages/AdminLogin";
import AdminBlogManagement from "@/pages/admin/BlogManagement";
import BlogEditor from "@/pages/BlogEditor";
import Blog from "@/pages/Blog";
import BlogDetail from "@/components/BlogDetail";
import NewsDetailPage from "@/pages/NewsDetailPage";
import NewsOverviewPage from "@/pages/NewsOverviewPage";
import Projects from "@/pages/Projects";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import TermsAndConditions from "@/pages/TermsAndConditions";
import NotFound from "@/pages/NotFound";

// Service pages
import SeaFreight from "@/pages/services/SeaFreight";
import AirFreight from "@/pages/services/AirFreight";
import CustomsClearance from "@/pages/services/CustomsClearance";
import Warehousing from "@/pages/services/Warehousing";
import Consolidation from "@/pages/services/Consolidation";
import ProjectCargo from "@/pages/services/ProjectCargo";
import LiquidCargo from "@/pages/services/LiquidCargo";
import ThirdPartyLogistics from "@/pages/services/ThirdPartyLogistics";
import LinerAgency from "@/pages/services/LinerAgency";
import LCL from "@/pages/services/LCL";
import CFS from "@/pages/services/fcl";
import OOGShipments from "@/pages/services/OOGShipments";

// FIXED IMPORT
import ImportServices from "@/pages/services/Import";

import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

// Dashboard components
import DashboardOverview from "@/pages/dashboard/Overview";
import DashboardShipments from "@/pages/dashboard/Shipments";
import DashboardDocuments from "@/pages/dashboard/Documents";
import DashboardPayments from "@/pages/dashboard/Payments";
import DashboardSettings from "@/pages/dashboard/Settings";

// Admin components
import AdminOverview from "@/pages/admin/Overview";
import AdminUsers from "@/pages/admin/Users";
import AdminShipmentsManagement from "@/pages/admin/ShipmentsManagement";
import AdminPaymentsManagement from "@/pages/admin/PaymentsManagement";
import AdminSystemSettings from "@/pages/admin/SystemSettings";
import AdminAboutSection from "@/pages/admin/AboutSectionEditor";
import AdminServicesSection from "@/pages/admin/ServicesSectionEditor";
import AdminAdvantagesSection from "@/pages/admin/AdvantagesSectionEditor";
import AdminContactSection from "@/pages/admin/ContactFormEditor";
import AdminContactPageEditor from "@/pages/admin/ContactPageEditor";
import AdminFooterSection from "@/pages/admin/FooterEditor";
import AdminHeroSection from "@/pages/admin/HeroSectionEditor";
import AdminAboutPage from "@/pages/admin/AboutPageEditor";
import AdminServiceDetails from "@/pages/admin/ServiceDetailsEditor";
import AdminCountries from "@/pages/admin/CountriesEditor";
import AdminGlobalPresence from "@/pages/admin/GlobalPresenceEditor";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

// Services array type
type ServiceRoute = {
  path: string;
  component: React.ComponentType;
};

// All services – FIXED IMPORT
const serviceRoutes: ServiceRoute[] = [
  { path: "sea-freight", component: SeaFreight },
  { path: "air-freight", component: AirFreight },
  { path: "customs-clearance", component: CustomsClearance },
  { path: "warehousing", component: Warehousing },
  { path: "consolidation", component: Consolidation },
  { path: "project-cargo", component: ProjectCargo },
  { path: "liquid-cargo", component: LiquidCargo },
  { path: "third-party-logistics", component: ThirdPartyLogistics },
  { path: "liner-agency", component: LinerAgency },
  { path: "lcl", component: LCL },
  { path: "fcl", component: CFS },
  { path: "oog-shipments", component: OOGShipments },
  { path: "import", component: ImportServices }, // FIXED
];

// Country prefixes
const countries = ["singapore", "sri-lanka", "myanmar", "bangladesh", "pakistan", "home"];

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <AuthProvider>
          <CountryRedirect />
          <Meta />
          <div className="App">
            <Routes>
              
              {/* Home routes */}
              <Route path="/" element={<Index />} />
              <Route path="/home" element={<Index />} />
              <Route path="/sri-lanka/home" element={<SriLankaHome />} />
              <Route path="/myanmar/home" element={<MyanmarHome />} />
              <Route path="/bangladesh/home" element={<BangladeshHome />} />
              <Route path="/pakistan/home" element={<PakistanHome />} />

              {/* Global pages */}
              <Route path="/contact" element={<Contact />} />
              <Route path="/services" element={<Services />} />
              <Route path="/global-presence" element={<GlobalPresence />} />
              <Route path="/about-us" element={<AboutUs />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/career" element={<Career />} />
              <Route path="/advantages" element={<Advantages />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blogs" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogDetail />} />
              <Route path="/news" element={<NewsOverviewPage />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
              <Route path="/blog-editor" element={<BlogEditor />} />
              <Route path="/sri-lanka/global-presence" element={<GlobalPresence />} />
              <Route path="/pakistan/global-presence" element={<GlobalPresence />} />
              <Route path="/myanmar/global-presence" element={<GlobalPresenceM />} />
              <Route path="/bangladesh/global-presence" element={<GlobalPresenceB />} />

              {/* Simple Admin Routes */}
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route path="/admin-dashboard" element={<AdminDashboard />} />

              {/* Country-specific pages */}
              {countries.flatMap((country) => [
                <Route key={`${country}-contact`} path={`/${country}/contact`} element={<Contact />} />,
                <Route key={`${country}-about-us`} path={`/${country}/about-us`} element={<AboutUs />} />,
                <Route key={`${country}-gallery`} path={`/${country}/gallery`} element={<Gallery />} />,
                <Route key={`${country}-career`} path={`/${country}/career`} element={<Career />} />,
                <Route key={`${country}-services`} path={`/${country}/services`} element={<Services />} />,
                <Route key={`${country}-blog`} path={`/${country}/blog`} element={<Blog />} />,
                <Route key={`${country}-blogs`} path={`/${country}/blogs`} element={<Blog />} />,
                <Route key={`${country}-blog-slug`} path={`/${country}/blog/:slug`} element={<BlogDetail />} />,
                <Route key={`${country}-projects`} path={`/${country}/projects`} element={<Projects />} />
              ])}

              {/* Service detail pages for global + each country */}
              {serviceRoutes.flatMap(({ path, component: Component }) => [
                <Route key={`global-${path}`} path={`/services/${path}`} element={<Component />} />,
                ...countries.map((country) => (
                  <Route
                    key={`${country}-${path}`}
                    path={`/${country}/services/${path}`}
                    element={<Component />}
                  />
                ))
              ])}

              {/* Auth */}
              <Route path="/login" element={<Login />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />

              {/* User Dashboard */}
              <Route
                path="/dashboard"
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                }
              >
                <Route index element={<DashboardOverview />} />
                <Route path="overview" element={<DashboardOverview />} />
                <Route path="shipments" element={<DashboardShipments />} />
                <Route path="documents" element={<DashboardDocuments />} />
                <Route path="payments" element={<DashboardPayments />} />
                <Route path="settings" element={<DashboardSettings />} />
              </Route>

              {/* Admin Dashboard */}
              <Route
                path="/admin"
                element={<AdminDashboard />}
              >
                <Route index element={<AdminBlogManagement />} />
                <Route path="overview" element={<AdminOverview />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="shipments" element={<AdminShipmentsManagement />} />
                <Route path="payments" element={<AdminPaymentsManagement />} />
                <Route path="settings" element={<AdminSystemSettings />} />
                <Route path="about" element={<AdminAboutSection />} />
                <Route path="services" element={<AdminServicesSection />} />
                <Route path="advantages" element={<AdminAdvantagesSection />} />
                <Route path="contact-component" element={<AdminContactSection />} />
                <Route path="contact-page" element={<AdminContactPageEditor />} />
                <Route path="footer" element={<AdminFooterSection />} />
                <Route path="hero" element={<AdminHeroSection />} />
                <Route path="about-page" element={<AdminAboutPage />} />
                <Route path="service-details" element={<AdminServiceDetails />} />
                <Route path="service-details/:serviceKey" element={<AdminServiceDetails />} />
                <Route path="blog" element={<AdminBlogManagement />} />
                <Route path="blog/edit/:id?" element={<BlogEditor />} />
                <Route path="countries" element={<AdminCountries />} />
                <Route path="global-presence" element={<AdminGlobalPresence />} />
              </Route>

              {/* 404 */}
              <Route path="*" element={<NotFound />} />

            </Routes>
          </div>
          <Toaster />
        </AuthProvider>
      </Router>
    </QueryClientProvider>
  );
};

export default App;
