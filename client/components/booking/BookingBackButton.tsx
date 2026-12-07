import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

/** Current step of the Logistifie widget ("2 of 4" / "STEP 2 OF 4"), or 1 when unknown. */
function widgetStep(): number {
  const w = document.querySelector("booking-widget");
  const m = w?.textContent?.match(/(\d)\s*of\s*4/i);
  return m ? Number(m[1]) : 1;
}

/**
 * Visible "Back" control for the booking pages. On step 2+ it steps the booking
 * back (using the widget's own "Go Back"); on the first step it leaves the
 * booking page — to the previous page on this site, or the home page.
 */
export default function BookingBackButton() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  // The widget changes steps internally, so poll its step indicator.
  useEffect(() => {
    const t = window.setInterval(() => setStep(widgetStep()), 500);
    return () => window.clearInterval(t);
  }, []);

  const goBack = () => {
    if (widgetStep() > 1) {
      const btn = [...document.querySelectorAll("booking-widget button")].find((b) =>
        /^go back$/i.test(b.textContent?.trim() ?? ""),
      ) as HTMLButtonElement | undefined;
      if (btn) {
        btn.click();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }
    // react-router records an index for in-app navigations; when the visitor arrived
    // by a full page load (e.g. the home-page widget redirect) go to the home page.
    if ((window.history.state?.idx ?? 0) > 0) navigate(-1);
    else navigate("/");
  };

  return (
    <button
      type="button"
      onClick={goBack}
      className="group inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/80 px-4 py-2 text-sm font-medium text-neutral-800 backdrop-blur-md transition-colors hover:border-corporate-gold/60 hover:text-corporate-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-corporate-gold/60 dark:border-white/15 dark:bg-white/[0.06] dark:text-white/85"
    >
      <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-0.5" />
      {step > 1 ? "Back to previous step" : "Back"}
    </button>
  );
}
