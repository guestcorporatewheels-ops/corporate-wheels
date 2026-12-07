import { Armchair, Camera, CalendarCheck2, Droplets, Flower2, Luggage, Sun, UserCheck, Users } from "lucide-react";
import DocServicePage from "@/components/doc-pages/DocServicePage";
import { vintageCars } from "@/components/doc-pages/content";

/** /fleet/vintage-cars — writer's Google Doc "vintage cars for weddings". */
export default function VintageCars() {
  return (
    <DocServicePage
      doc={vintageCars}
      path="/fleet/vintage-cars"
      heroTagline="Weddings & VIP Events"
      goldSuffix="for Weddings"
      heroImage="/images/generated/bentley-s2.jpg"
      sections={[
        { tagline: "Timeless Craftsmanship", icons: [Camera, Armchair, Sun], image: "/images/generated/vintage-landaulette.jpg", imageAlt: "Vintage landaulette with its roof open, decorated for a wedding" },
        { tagline: "Your Day, Your Way", icons: [UserCheck, Flower2, Droplets], image: "/images/generated/vintage-interior.jpg", imageAlt: "", variant: "band" },
        { tagline: "Planning Your Booking", subtitle: "What to know about seating, luggage and booking a vintage car.", icons: [Users, Luggage, CalendarCheck2], image: "/images/special-events/events-wedding.jpg", imageAlt: "Chauffeur holding the door of a vintage car for a bride", reverse: true },
      ]}
    />
  );
}
