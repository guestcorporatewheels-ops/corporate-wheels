import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { useToast } from "@/hooks/use-toast";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "@/lib/siteConfig";

// Social profiles shown in the footer brand column.
// Every icon uses the same circular badge (see below) so size, shape and
// alignment stay identical; only the brand background colour differs.
const SOCIAL_LINKS = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61596764169846",
    Icon: FaFacebookF,
    bg: "#1877F2",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/corporate.wheels/",
    Icon: FaInstagram,
    bg: "linear-gradient(45deg, #FEDA75 0%, #FA7E1E 25%, #D62976 50%, #962FBF 75%, #4F5BD5 100%)",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/corporate-wheels-pvt-ltd/",
    Icon: FaLinkedinIn,
    bg: "#0A66C2",
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/_corporatewheel",
    Icon: FaXTwitter,
    bg: "#000000",
    ring: true,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/447351111355?text=Hi%20Corporate%20Wheels%2C%20I%27d%20like%20to%20enquire%20about%20a%20chauffeur%20booking.",
    Icon: FaWhatsapp,
    bg: "#25D366",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/channel/UCOSJtjdCIlGSk0SaNlN3UPA",
    Icon: FaYoutube,
    bg: "#FF0000",
  },
];

export default function Footer() {
  const { toast } = useToast();
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast({
      title: "Subscribed",
      description: "You're on the list for Concierge Dispatch updates.",
    });
    setEmail("");
  };

  return (
    <footer className="border-t border-black/10 dark:border-white/10 bg-white dark:bg-black">

      {/* Primary 6-Column Directory */}
      <div className="container py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-10">

        {/* Column 1: Brand Descriptor (Spans 2 columns for proper spacing) */}
        <div className="md:col-span-2 space-y-6">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/logo.png"
              alt="Corporate Wheels Logo"
              className="h-16 w-auto object-contain shrink-0 rounded-full bg-neutral-950 dark:bg-transparent"
            />

          </Link>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-light">
            Premium, carbon-neutral rides with professional close-protection chauffeurs in over 300 cities globally.
          </p>

          <div className="space-y-4">
            <div className="mt-6 w-24 rounded-lg bg-white p-1.5">
              <img
                src="/images/tfl-logo.png"
                alt="Licensed by Transport for London — Private Hire Operator Licence No. 12096"
                className="w-full h-auto object-contain"
              />
            </div>
          </div>

          {/* Social media + app store badges (left brand column) */}
          <div className="space-y-5 pt-2">
            <div>
              <h4 className="text-neutral-900 dark:text-white font-heading font-semibold text-sm uppercase tracking-wider mb-3">
                Follow Us
              </h4>
              <div className="flex flex-wrap items-center gap-3">
                {SOCIAL_LINKS.map(({ label, href, Icon, bg, ring }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    style={{ background: bg }}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-corporate-gold ${
                      ring ? "ring-1 ring-black/20 dark:ring-white/30" : ""
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Download on the App Store"
                className="transition-opacity duration-200 hover:opacity-80"
              >
                <img
                  src="/images/download-on-the-app-store.svg"
                  alt="Download on the App Store"
                  className="h-10 w-auto"
                />
              </a>
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get it on Google Play"
                className="transition-opacity duration-200 hover:opacity-80"
              >
                <img
                  src="/images/GetItOnGooglePlay_Badge_Web_color_English-01.svg"
                  alt="Get it on Google Play"
                  className="h-10 w-auto"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Column 2: Our Services */}
        <div>
          <h4 className="text-neutral-900 dark:text-white font-heading font-semibold text-sm uppercase tracking-wider mb-4">Our Services</h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground font-light">
            {[
              { label: "Airport Transfers", path: "/services/airport-transfers" },
              { label: "Corporate Travel", path: "/services/corporate-travel" },
              { label: "Special Events", path: "/services/special-events" },
              { label: "City Tours", path: "/services/city-tours" },
              { label: "Private Jet Chauffeur", path: "/services/private-jet-chauffeur" },
              { label: "London Cruise Transfer", path: "/services/london-cruise-transfer" },
            ].map((item) => (
              <li key={item.label}>
                <Link to={item.path} className="hover:text-corporate-gold transition-colors duration-200">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Premium Fleet */}
        <div>
          <h4 className="text-neutral-900 dark:text-white font-heading font-semibold text-sm uppercase tracking-wider mb-4">Premium Fleet</h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground font-light">
            {[
              { label: "Executive Cars", path: "/fleet/executive-cars" },
              { label: "Luxury (VIP Class)", path: "/fleet/luxury-class" },
              { label: "Premium SUVs", path: "/fleet/premium-suvs" },
              { label: "Business Vans", path: "/fleet/business-vans" },
              { label: "Special Vehicles", path: "/fleet/special-vehicles" },
              { label: "Electric Class", path: "/fleet/electric-class" },
              { label: "Vintage Cars", path: "/fleet/vintage-cars" },
            ].map((item) => (
              <li key={item.label}>
                <Link to={item.path} className="hover:text-corporate-gold transition-colors duration-200">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Why Choose Us */}
        <div>
          <h4 className="text-neutral-900 dark:text-white font-heading font-semibold text-sm uppercase tracking-wider mb-4">Why Choose Us</h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground font-light">
            {[
              { label: "Safety First", path: "/why-choose-us/safety-first" },
              { label: "Transparent Pricing", path: "/why-choose-us/transparent-pricing" },
              { label: "Tailored Luxury Fleet", path: "/why-choose-us/tailored-luxury-fleet" },
              { label: "Elite Chauffeurs", path: "/why-choose-us/elite-chauffeurs" },
            ].map((item) => (
              <li key={item.label}>
                <Link to={item.path} className="hover:text-corporate-gold transition-colors duration-200">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 5: Legal & Help */}
        <div>
          <h4 className="text-neutral-900 dark:text-white font-heading font-semibold text-sm uppercase tracking-wider mb-4">Legal & Help</h4>
          <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground font-light">
            {[
              { label: "Privacy Policy", path: "/privacy" },
              { label: "Terms & Conditions", path: "/terms-and-conditions" },
              { label: "Cancellation & Refund Policy", path: "/cancellation-refund-policy" },
              { label: "Contact Us", path: "/contact" },
              { label: "Help Portal", path: "/help" },
              { label: "About Us", path: "/about" },
              { label: "Chauffeur Careers", path: "/chauffeur-careers" }
            ].map((item) => (
              <li key={item.label}>
                <Link to={item.path} className="hover:text-corporate-gold transition-colors duration-200">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

      </div>

      {/* Full-width Newsletter & Social Bar */}
      <div className="border-t border-black/5 dark:border-white/5 bg-black/[0.01] dark:bg-white/[0.01]">
        <div className="container py-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <h4 className="text-neutral-900 dark:text-white font-heading font-bold text-sm tracking-wide mb-1">
              Subscribe to Concierge Dispatch
            </h4>
            <p className="text-xs text-muted-foreground font-light">
              Receive luxury dispatch insights, carbon-neutral travel reports, and premier invitations en route.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-center w-full">
            <form
              onSubmit={handleSubscribe}
              className="flex items-center gap-2.5 w-full sm:flex-1"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter executive email"
                className="flex-1 h-11 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-neutral-900 dark:text-white text-xs px-4 rounded-xl placeholder:text-neutral-900/20 dark:placeholder:text-white/20 focus:outline-none focus:border-corporate-gold/40 focus:ring-1 focus:ring-corporate-gold/20 transition-all font-light"
                required
              />
              <button
                type="submit"
                className="whitespace-nowrap bg-corporate-gold hover:bg-corporate-gold/90 text-black text-xs font-bold px-6 h-11 rounded-xl transition-all duration-200 shadow-glow uppercase tracking-wider"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Footer Bottom copyright */}
      <div className="border-t border-black/10 dark:border-white/10 bg-white/60 dark:bg-black/60">
        <div className="container py-6 text-xs text-muted-foreground flex flex-col md:flex-row items-center justify-between font-light">
          <p>
            © 2024 Corporate Wheels. All rights reserved.
          </p>
          <p className="mt-2 md:mt-0 italic text-neutral-900/30 dark:text-white/30">
            Built for comfort, designed for the future.
          </p>
        </div>
      </div>

    </footer>
  );
}
