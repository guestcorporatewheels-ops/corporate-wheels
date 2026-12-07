import "./global.css";
import "./styles/logistifie.css";

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BrowserRouter,
  Routes,
  Route,
  Outlet,
  Navigate,
} from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Help from "./pages/Help";
import Chauffeurs from "./pages/Chauffeurs";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import Contact from "./pages/Contact";
import About from "./pages/About";
import AirportTransfersService from "./pages/AirportTransfersService";
import CorporateTravelService from "./pages/CorporateTravelService";
import BusinessVanFleet from "./pages/BusinessVanFleet";
import CancellationRefundPolicy from "./pages/CancellationRefundPolicy";
import EliteChauffeurs from "./pages/EliteChauffeurs";
import CruisePortTransfers from "./pages/CruisePortTransfers";
import CityTours from "./pages/CityTours";
import PrivateJetTransfers from "./pages/PrivateJetTransfers";
import SafetyFirst from "./pages/SafetyFirst";
import SpecialEvents from "./pages/SpecialEvents";
import TailoredLuxuryFleet from "./pages/TailoredLuxuryFleet";
import Booking from "./pages/Booking";
import BookFleet from "./pages/BookFleet";
import ViewAllServices from "./pages/ViewAllServices";
import LuxuryClass from "./pages/fleet/LuxuryClass";
import SpecialVehicles from "./pages/fleet/SpecialVehicles";
import ElectricClass from "./pages/fleet/ElectricClass";
import VintageCars from "./pages/fleet/VintageCars";
import ExecutiveCars from "./pages/fleet/ExecutiveCars";
import PremiumSuvFleet from "./pages/fleet/PremiumSuvFleet";
import ServiceCategory from "./pages/ServiceCategory";
import TransparentPricing from "./pages/TransparentPricing";
import SocialConnect from "./pages/SocialConnect";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import CookieBanner from "@/components/site/CookieBanner";
import ChatWidget from "@/components/site/ChatWidget";
import ErrorBoundary from "@/components/ErrorBoundary";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import AdminLogin from "./pages/admin/AdminLogin";
import { useEffect } from "react";

const DASHBOARD_LOGIN_URL = "https://corporatewheels.dashboardloginapp.com/login";

function ExternalRedirect({ to }: { to: string }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return null;
}
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminBookingData from "./pages/admin/AdminBookingData";
import AdminVehicleClasses from "./pages/admin/AdminVehicleClasses";
import AdminSettings from "./pages/admin/AdminSettings";
import AdminLayout from "@/components/admin/AdminLayout";
import AdminGuard from "@/components/admin/AdminGuard";
import OrganizationSchema from "@/components/OrganizationSchema";
import { ThemeSync } from "@/hooks/use-theme";
import BookingLeadTimeGuard from "@/components/booking/BookingLeadTimeGuard";

const queryClient = new QueryClient();

function RootLayout({ showFooter = true }: { showFooter?: boolean }) {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <Navbar />
      <ScrollToTop />
      <Outlet />
      <CookieBanner />
      <ChatWidget />
      <BookingLeadTimeGuard />
      {showFooter && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <OrganizationSchema />
        <ErrorBoundary>
          <BrowserRouter>
            <ThemeSync />
              <Routes>
                <Route element={<RootLayout />}>
                  <Route index element={<Index />} />
                  <Route path="business" element={<Navigate to="/services/corporate-travel" replace />} />
                  <Route path="chauffeurs" element={<Navigate to="/services" replace />} />
                  <Route path="chauffeur-careers" element={<Chauffeurs />} />
                  <Route path="chauffeur-hailing" element={<Navigate to="/services" replace />} />
                  <Route path="help" element={<Help />} />
                  <Route path="hourly-hire" element={<Navigate to="/services#hourly-chauffeur-hire" replace />} />
                  <Route path="city-to-city" element={<Navigate to="/services#city-to-city-transfers" replace />} />
                  <Route path="airport-transfer" element={<Navigate to="/services/airport-transfers" replace />} />
                  <Route path="limousine-service" element={<Navigate to="/services" replace />} />
                  <Route path="privacy" element={<Privacy />} />
                  <Route path="terms-and-conditions" element={<Terms />} />
                  <Route path="terms" element={<Navigate to="/terms-and-conditions" replace />} />
                  <Route path="cancellation-refund-policy" element={<CancellationRefundPolicy />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="blog" element={<Navigate to="/" replace />} />
                  <Route path="about" element={<About />} />
                  <Route path="booking/*" element={<Booking />} />
                  <Route path="services" element={<ViewAllServices />} />
                  <Route path="cities" element={<Navigate to="/#uk-coverage" replace />} />
                  <Route path="routes" element={<Navigate to="/services#city-to-city-transfers" replace />} />
                  <Route path="fleet/executive-cars" element={<ExecutiveCars />} />
                  <Route path="fleet/business-vans" element={<BusinessVanFleet />} />
                  <Route path="fleet/premium-suvs" element={<PremiumSuvFleet />} />
                  <Route path="fleet/luxury-class" element={<LuxuryClass />} />
                  <Route path="fleet/special-vehicles" element={<SpecialVehicles />} />
                  <Route path="fleet/electric-class" element={<ElectricClass />} />
                  <Route path="fleet/vintage-cars" element={<VintageCars />} />
                  <Route path="services/airport-transfers" element={<AirportTransfersService />} />
                  <Route path="services/corporate-travel" element={<CorporateTravelService />} />
                  <Route path="services/london-cruise-transfer" element={<CruisePortTransfers />} />
                  <Route path="services/city-tours" element={<CityTours />} />
                  <Route path="services/private-jet-chauffeur" element={<PrivateJetTransfers />} />
                  <Route path="services/special-events" element={<SpecialEvents />} />
                  <Route path="services/:serviceId" element={<ServiceCategory />} />
                  <Route path="why-choose-us/elite-chauffeurs" element={<EliteChauffeurs />} />
                  <Route path="why-choose-us/safety-first" element={<SafetyFirst />} />
                  <Route path="why-choose-us/tailored-luxury-fleet" element={<TailoredLuxuryFleet />} />
                  <Route path="why-choose-us/transparent-pricing" element={<TransparentPricing />} />
                </Route>

                <Route element={<RootLayout showFooter={false} />}>
                  <Route path="Socialconnect" element={<SocialConnect />} />
                  <Route path="socialconnect" element={<Navigate to="/Socialconnect" replace />} />
                </Route>

                <Route path="book-fleet" element={<BookFleet />} />

                <Route path="login" element={<ExternalRedirect to={DASHBOARD_LOGIN_URL} />} />

                <Route path="admin-panel" element={<Navigate to="/admin-panel/login" replace />} />
                <Route path="admin-panel/login" element={<AdminLogin />} />
                <Route
                  element={
                    <AdminGuard>
                      <AdminLayout />
                    </AdminGuard>
                  }
                >
                  <Route path="admin-panel/dashboard" element={<AdminDashboard />} />
                  <Route path="admin-panel/booking-data" element={<AdminBookingData />} />
                  <Route
                    path="admin-panel/vehicle-class-management"
                    element={<AdminVehicleClasses />}
                  />
                  <Route path="admin-panel/settings" element={<AdminSettings />} />
                </Route>

                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </ErrorBoundary>
        </TooltipProvider>
    </QueryClientProvider>
  );
}
