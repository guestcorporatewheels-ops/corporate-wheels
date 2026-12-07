import {
  Accessibility, BadgeCheck, Briefcase, Bus, CalendarClock, Clapperboard, EyeOff, FileCheck2, Handshake, MapPin,
  PackageCheck, Receipt, ShieldCheck, Thermometer, Wrench,
} from "lucide-react";
import DocServicePage from "@/components/doc-pages/DocServicePage";
import { specialVehicles } from "@/components/doc-pages/content";

/** /fleet/special-vehicles — writer's Google Doc "special vehicles (on request)". */
export default function SpecialVehicles() {
  return (
    <DocServicePage
      doc={specialVehicles}
      path="/fleet/special-vehicles"
      heroTagline="Bespoke Transport"
      goldSuffix="(On Request)"
      heroImage="/images/client/stretch-limousine.jpg"
      sections={[
        { tagline: "Tailored Vehicles", icons: [ShieldCheck, Accessibility, Bus, Clapperboard], image: "/images/client/sprinter-vip.jpg", imageAlt: "Black VIP Mercedes Sprinter minibus" },
        { tagline: "Safety & Compliance", icons: [BadgeCheck, FileCheck2, Wrench, MapPin], image: "/images/client/sclass-chauffeur-door.jpg", imageAlt: "", variant: "band" },
        { tagline: "In-Cabin Amenities", icons: [EyeOff, Briefcase, Thermometer, PackageCheck], image: "/images/client/vclass-hotel-night.jpg", imageAlt: "Black luxury MPV outside a hotel at night", reverse: true },
        { tagline: "Plan Your Booking", icons: [Receipt, Handshake, CalendarClock], image: "/images/client/range-rover-hotel.jpg", imageAlt: "Chauffeurs beside a black Range Rover outside a hotel" },
      ]}
    />
  );
}
