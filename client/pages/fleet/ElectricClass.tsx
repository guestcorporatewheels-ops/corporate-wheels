import { BadgeCheck, Briefcase, Car, Clock, Leaf, Luggage, PlaneLanding, Sparkles, Users, VolumeX, Wifi } from "lucide-react";
import DocServicePage from "@/components/doc-pages/DocServicePage";
import { electricClass } from "@/components/doc-pages/content";

/** /fleet/electric-class — writer's Google Doc "electric class". */
export default function ElectricClass() {
  return (
    <DocServicePage
      doc={electricClass}
      path="/fleet/electric-class"
      heroTagline="Zero-Emission Luxury"
      goldSuffix="Sustainable Luxury Chauffeur Service"
      heroImage="/images/client/bmw-i7.jpg"
      sections={[
        { tagline: "The Electric Advantage", subtitle: "Quiet, clean and comfortable journeys for executives and important guests.", icons: [Leaf, VolumeX, Wifi, BadgeCheck], image: "/images/generated/electric-suv.jpg", imageAlt: "Black electric luxury SUV at a charging point in London" },
        { tagline: "Vehicle Specification", subtitle: "Flagship electric saloons and SUVs, with space for passengers and luggage.", icons: [Car, Users, Luggage, Sparkles], image: "/images/fleet-premium/electric-class.jpg", imageAlt: "", variant: "band" },
        { tagline: "Where We Drive", subtitle: "Electric chauffeur journeys for airports, business and hourly bookings.", icons: [PlaneLanding, Briefcase, Clock], image: "/images/client/meet-greet-arrivals.jpg", imageAlt: "Chauffeur greeting a passenger in an airport arrivals hall", reverse: true },
      ]}
    />
  );
}
