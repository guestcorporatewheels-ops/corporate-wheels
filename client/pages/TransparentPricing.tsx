import { CalendarClock, Clock, Fuel, Hourglass, Moon, PlaneLanding, Radar, Receipt, Route, Ruler, Tag, Timer } from "lucide-react";
import DocServicePage from "@/components/doc-pages/DocServicePage";
import { transparentPricing } from "@/components/doc-pages/content";

/** /why-choose-us/transparent-pricing — writer's Google Doc "transparent pricing". */
export default function TransparentPricing() {
  return (
    <DocServicePage
      doc={transparentPricing}
      path="/why-choose-us/transparent-pricing"
      heroTagline="No Hidden Costs"
      goldSuffix="Pricing"
      heroImage="/images/client/account-meeting.jpg"
      sections={[
        { tagline: "All-Inclusive Fares", icons: [Receipt, Route, Fuel, Moon], image: "/images/client/sclass-business-street.jpg", imageAlt: "Business travellers stepping into a black executive saloon" },
        { tagline: "Waiting & Tracking", icons: [PlaneLanding, Radar, Timer, Hourglass], image: "/images/client/vclass-airport-jet.jpg", imageAlt: "", variant: "band" },
        { tagline: "Flexible Pricing", icons: [Tag, Ruler, Clock, CalendarClock], image: "/images/client/sclass-hotel-chauffeurs.jpg", imageAlt: "Chauffeurs waiting beside an executive saloon outside a hotel", reverse: true },
      ]}
    />
  );
}
