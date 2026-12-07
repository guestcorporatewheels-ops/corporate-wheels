import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export function useScrollToTop() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  // Handle scroll event to show/hide scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    // initialize
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return { showScrollTop };
}

export function ScrollToTop() {
  const { showScrollTop } = useScrollToTop();
  const location = useLocation();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Scroll to top when the route changes — or to the #section when the URL has one
  // (e.g. /services#hourly-chauffeur-hire from the old /hourly-hire link).
  useEffect(() => {
    const id = location.hash ? decodeURIComponent(location.hash.slice(1)) : "";
    let tries = 0;
    let t: ReturnType<typeof setTimeout>;
    const run = () => {
      if (id) {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        // The section may not have rendered yet (lazy page); retry briefly.
        if (tries++ < 20) {
          t = setTimeout(run, 100);
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    // small timeout so the page layout has a chance to settle
    t = setTimeout(run, 40);
    return () => clearTimeout(t);
  }, [location.pathname, location.hash]);

  return (
    <AnimatePresence>
      {showScrollTop && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          onClick={scrollToTop}
          className="fixed bottom-8 left-8 z-50 w-12 h-12 rounded-full bg-corporate-gold/90 hover:bg-corporate-gold transition-colors duration-300 flex items-center justify-center group shadow-lg backdrop-blur-sm"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg
            className="w-6 h-6 text-white transform transition-transform duration-300 group-hover:-translate-y-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M5 10l7-7m0 0l7 7m-7-7v18"
            />
          </svg>
          {/* Glowing effect */}
          <div className="absolute inset-0 rounded-full bg-corporate-gold blur-md opacity-40 -z-10"></div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}