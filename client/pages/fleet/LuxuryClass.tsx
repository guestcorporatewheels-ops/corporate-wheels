import { Armchair, BadgeCheck, Droplets, EyeOff, Lightbulb, Luggage, PlugZap, Users, Wifi } from "lucide-react";
import DocServicePage from "@/components/doc-pages/DocServicePage";
import { luxuryClass } from "@/components/doc-pages/content";

/** /fleet/luxury-class — writer's Google Doc "luxury (VIP class)". */
export default function LuxuryClass() {
  return (
    <DocServicePage
      doc={luxuryClass}
      path="/fleet/luxury-class"
      heroTagline="Flagship Saloons"
      goldSuffix="(VIP Class)"
      heroImage="/images/client/sclass-london-hotel.jpg"
      sections={[
        { tagline: "Uncompromised Prestige", icons: [Armchair, Lightbulb, EyeOff], image: "/images/client/sclass-big-ben.jpg", imageAlt: "Chauffeur beside a black Mercedes-Benz S-Class in Westminster" },
        { tagline: "Mobile Office", icons: [Wifi, PlugZap, Droplets], image: "/images/client/sclass-starlight.jpg", imageAlt: "", variant: "band" },
        { tagline: "Vehicle Specification", subtitle: "Space for you, your luggage and a professional chauffeur.", icons: [Users, Luggage, BadgeCheck], image: "/images/client/sclass-hotel-luggage.jpg", imageAlt: "Chauffeur with luggage beside a luxury saloon at a hotel", reverse: true },
      ]}
    />
  );
}
