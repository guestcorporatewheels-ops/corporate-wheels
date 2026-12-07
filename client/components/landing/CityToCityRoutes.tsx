import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "./SectionHeading";
const topCities = [
  {
    name: "London",
    desc: "Luxurious chauffeur transfer services to all major business districts of the capital.",
    features: [
      "Long-haul & cross-country journeys",
      "Luxury chauffeur car hire services",
      "VIP terminal and event transfers",
    ],
    image: "/images/cities/london.jpg",
  },
  {
    name: "Manchester",
    desc: "First-class ground transportation service for the major commercial and media centre of the North.",
    features: [
      "Airport & FBO transfers",
      "Corporate account management",
      "Venue and corporate event transfers",
    ],
    image: "/images/cities/manchester.jpg",
  },
  {
    name: "Birmingham",
    desc: "High-quality chauffeur transportation throughout the major business network of the West Midlands.",
    features: [
      "VVIP-class travel",
      "Meet and greet at the terminal",
      "NEC and venue transfers",
    ],
    image: "/images/cities/birmingham.jpg",
  },
  {
    name: "Edinburgh",
    desc: "Exclusive private transport in Scotland's historical capital and financial centre.",
    features: [
      "City tours and roadshow services",
      "VIP private transfer services",
      "Luxury saloons and flagship fleet",
    ],
    image: "/images/cities/edinburgh.jpg",
  },
];

const topRoutes = [
  {
    from: "London",
    to: "Manchester",
    duration: "4h 00m",
    distance: "208 mi",
    price: "From £700",
    perks: ["WiFi", "Refreshments", "Flexible pickup"],
  },
  {
    from: "London",
    to: "Oxford",
    duration: "1h 45m",
    distance: "60 mi",
    price: "From £210",
    perks: ["University service", "Corporate class", "Door-to-door"],
  },
  {
    from: "London",
    to: "Birmingham",
    duration: "2h 30m",
    distance: "126 mi",
    price: "From £370",
    perks: ["Business class", "Meet & greet", "VIP service"],
  },
  {
    from: "London",
    to: "Farnborough Airport",
    duration: "1h 00m",
    distance: "38 mi",
    price: "From £149",
    perks: ["Meet & Greet", "Professional Chauffeur", "Refreshment"],
  },
  {
    from: "London",
    to: "Edinburgh",
    duration: "7h 30m",
    distance: "402 mi",
    price: "From £1200",
    perks: ["Long distance", "Comfort stop", "Business Car"],
  },
  {
    from: "London",
    to: "Stansted Airport",
    duration: "1h 15m",
    distance: "40 mi",
    price: "From £280",
    perks: ["WiFi", "Executive sedan", "Fixed rate"],
  },
  {
    from: "London",
    to: "Gatwick",
    duration: "1h 15m",
    distance: "30 mi",
    price: "From £160",
    perks: ["City Transfer", "Airport Link", "WiFi and Water"],
  },
  {
    from: "Heathrow",
    to: "London",
    duration: "0h 45m",
    distance: "18 mi",
    price: "From £70*",
    perks: ["Airport transfer", "Flight tracking", "Meet & greet"],
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

export default function CityToCityRoutes() {
  // Animation variants for route lines
  const pathVariants: any = {
    hidden: { pathLength: 0 },
    visible: {
      pathLength: 1,
      transition: { duration: 2, ease: "easeInOut" },
    },
  };

  // Animation variants for dots
  const dotVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Themed Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(230,167,0,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(230,167,0,0.05),transparent_40%)]" />
      </div>

      {/* Animated Route Network */}
      <motion.svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-10"
        viewBox="0 0 100 100"
      >
        <defs>
          <linearGradient
            id="routeLineGrad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#F4C430" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FF6B35" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Animated Route Lines */}
        <motion.path
          d="M10,50 Q30,20 50,50 T90,50"
          stroke="url(#routeLineGrad)"
          strokeWidth="0.5"
          fill="none"
          variants={pathVariants}
          initial="hidden"
          animate="visible"
        />
        <motion.path
          d="M10,70 Q30,90 50,70 T90,70"
          stroke="url(#routeLineGrad)"
          strokeWidth="0.5"
          fill="none"
          variants={pathVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.5 }}
        />

        {/* City Markers */}
        {[
          [10, 50],
          [90, 50],
          [10, 70],
          [90, 70],
        ].map(([cx, cy], i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={cy}
            r="1.5"
            fill="#F4C430"
            variants={dotVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: i * 0.3 }}
          />
        ))}
      </motion.svg>

      {/* Floating Icons */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-20"
          animate={{
            y: [0, -20, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg
            className="w-8 h-8 text-corporate-gold opacity-20"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
          </svg>
        </motion.div>
        <motion.div
          className="absolute bottom-1/3 right-24"
          animate={{
            y: [0, 20, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
        >
          <svg
            className="w-12 h-12 text-corporate-gold opacity-10"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
          </svg>
        </motion.div>
      </div>

      <div className="container relative z-10">
        <SectionHeading
          tagline="Nationwide Coverage"
          title="City-to-City Routes"
          subtitle="Seamless intercity chauffeur transportation with affordable prices, Wi-Fi-enabled premium cars, and professional chauffeurs."
        />

        {/* Top Cities Section */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 flex flex-wrap items-center justify-between gap-4"
          >
            <h3 className="text-2xl font-heading text-neutral-900 dark:text-white">Popular Cities</h3>
            <a
              href="#uk-coverage"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("uk-coverage")?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="group inline-flex items-center gap-2 rounded-full border border-corporate-gold/50 px-5 py-2.5 text-sm font-medium text-corporate-gold transition-colors hover:bg-corporate-gold hover:text-black"
            >
              View all cities →
            </a>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topCities.map((city, i) => (
              <motion.div
                key={city.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="group relative rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-card"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={city.image}
                    alt={city.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/80 dark:from-black/80 via-white/40 dark:via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-heading text-xl text-neutral-900 dark:text-white mb-1">
                      {i + 1}. {city.name}
                    </h3>
                    <p className="text-sm text-neutral-900/80 dark:text-white/80">{city.desc}</p>
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  {city.features.map((feature, j) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + j * 0.1 }}
                      className="flex items-center space-x-2"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-4 h-4 text-corporate-gold"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-sm text-muted-foreground">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </div>
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-corporate-gold to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Top Routes Section */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <h3 className="text-2xl font-heading text-neutral-900 dark:text-white">Popular Routes</h3>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topRoutes.map((route, i) => (
              <motion.div
                key={`${route.from}-${route.to}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="group relative p-6 rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.03] hover:bg-black/[0.05] dark:hover:bg-white/[0.05]"
              >
                <div className="mb-4">
                  <div className="text-lg font-medium text-neutral-900 dark:text-white">
                    {route.from} → {route.to}
                  </div>
                  <div className="mt-1 flex items-center space-x-3 text-sm text-muted-foreground">
                    <span>{route.duration}</span>
                    <span>•</span>
                    <span>{route.distance}</span>
                  </div>
                </div>

                <div className="text-lg font-semibold text-corporate-gold mb-4">
                  {route.price}
                </div>

                <div className="space-y-2">
                  {route.perks.map((perk, j) => (
                    <motion.div
                      key={perk}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + j * 0.1 }}
                      className="flex items-center space-x-2"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="w-4 h-4 text-corporate-gold"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-sm text-muted-foreground">
                        {perk}
                      </span>
                    </motion.div>
                  ))}
                </div>

                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-corporate-gold to-transparent opacity-0 group-hover:opacity-100 transition duration-300" />
              </motion.div>
            ))}
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            <span className="text-corporate-gold font-semibold">*</span> VAT
            and Parking Extra. Prices shown are starting fares and may vary by
            vehicle class and journey details.
          </p>
        </div>

        {/* Call to Action Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-corporate-gold/20 to-corporate-gold/5" />
          <div className="relative p-8 md:p-12">
            <div className="max-w-3xl mx-auto">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="text-center md:text-left">
                  <h3 className="text-2xl md:text-3xl font-heading text-neutral-900 dark:text-white mb-2">
                    Ready to Book Your Journey?
                  </h3>
                  <p className="text-lg text-neutral-900/80 dark:text-white/80">
                    Fixed rates, luxury vehicles, professional chauffeurs.
                  </p>
                </div>
                <Button
                  variant="glow"
                  className="h-12 px-8 bg-corporate-gold hover:bg-corporate-gold/90 text-black font-medium"
                >
                  <Link to="/booking"> Book Now</Link>
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
