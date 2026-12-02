import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Clock, Mail } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

/** Online bookings need at least this much notice (client request, 2026-12-02). */
export const MIN_LEAD_MINUTES = 90;
export const URGENT_BOOKING_EMAIL = "info@corporatewheels.co.uk";

const SUBMIT_LABEL = /^(search ride|go next)$/i;
const DATE_RE = /^(\d{2})\/(\d{2})\/(\d{4})$/;
const TIME_RE = /^(\d{1,2}):(\d{2})$/;

/** Current wall-clock time in London, expressed as a UTC timestamp of the same digits. */
function londonNowAsUtc() {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/London",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  );
  return Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
}

/**
 * Reads the outbound pickup date + time from a Logistifie <booking-widget>
 * (a "DD/MM/YYYY" field followed by an "HH:MM" field) and returns the minutes
 * until pickup in UK time, or null when the step has no date/time.
 */
function minutesUntilPickup(widget: Element): { minutes: number; key: string } | null {
  const inputs = [...widget.querySelectorAll("input")];
  const dateIdx = inputs.findIndex((i) => DATE_RE.test(i.value.trim()));
  if (dateIdx === -1) return null;
  const time = inputs.slice(dateIdx + 1).find((i) => TIME_RE.test(i.value.trim()));
  if (!time) return null;
  const [, d, m, y] = inputs[dateIdx].value.trim().match(DATE_RE)!;
  const [, hh, mm] = time.value.trim().match(TIME_RE)!;
  const pickup = Date.UTC(+y, +m - 1, +d, +hh, +mm);
  return { minutes: Math.round((pickup - londonNowAsUtc()) / 60000), key: `${inputs[dateIdx].value} ${time.value}` };
}

/**
 * Site-wide guard for every booking widget: when a customer chooses (or tries to
 * search with) a pickup less than 90 minutes away, explain that online bookings
 * need 90 minutes' notice and offer to email the team instead.
 */
export default function BookingLeadTimeGuard() {
  const [open, setOpen] = useState(false);
  const interacted = useRef(false);
  const lastKey = useRef<string | null>(null);
  const { pathname } = useLocation();

  // Each page starts fresh: its widget's default time must not trigger the pop-up.
  useEffect(() => {
    interacted.current = false;
    lastKey.current = null;
  }, [pathname]);

  const tooSoon = (widget: Element) => {
    const r = minutesUntilPickup(widget);
    return r && r.minutes < MIN_LEAD_MINUTES ? r : null;
  };

  // Block "Search ride" / "GO NEXT" when the pickup is too soon.
  const onClickCapture = useCallback((e: MouseEvent) => {
    const target = e.target as Element | null;
    const widget = target?.closest("booking-widget");
    if (!widget) return;
    interacted.current = true;
    const btn = target!.closest("button");
    if (!btn || !SUBMIT_LABEL.test(btn.textContent?.trim() ?? "")) return;
    if (tooSoon(widget)) {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("click", onClickCapture, true);
    const markInteraction = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("booking-widget")) interacted.current = true;
    };
    document.addEventListener("keydown", markInteraction, true);

    // The widget sets field values programmatically, so watch for the customer
    // changing the date/time and warn as soon as they pick a time that is too soon.
    const timer = window.setInterval(() => {
      for (const widget of document.querySelectorAll("booking-widget")) {
        const r = minutesUntilPickup(widget);
        if (!r) continue;
        if (lastKey.current === null) {
          lastKey.current = r.key; // initial default value: never warn on page load
          continue;
        }
        if (r.key !== lastKey.current) {
          lastKey.current = r.key;
          if (interacted.current && r.minutes < MIN_LEAD_MINUTES) setOpen(true);
        }
      }
    }, 600);

    return () => {
      document.removeEventListener("click", onClickCapture, true);
      document.removeEventListener("keydown", markInteraction, true);
      window.clearInterval(timer);
    };
  }, [onClickCapture]);

  const mailto = `mailto:${URGENT_BOOKING_EMAIL}?subject=${encodeURIComponent(
    "Urgent booking request (within 90 minutes)",
  )}&body=${encodeURIComponent(
    "Hello Corporate Wheels,\n\nI would like to book a chauffeur within the next 90 minutes.\n\nPickup address:\nDrop-off address:\nPickup date and time:\nNumber of passengers:\nContact number:\n\nThank you.",
  )}`;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md overflow-hidden rounded-3xl border border-corporate-gold/40 bg-white p-0 dark:bg-[#0b0b0b] sm:rounded-3xl">
        <div aria-hidden className="h-1 w-full bg-gradient-to-r from-[#E6A700] via-[#F4C430] to-[#B8860B]" />
        <div className="p-6 sm:p-8">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-corporate-gold/15 ring-1 ring-corporate-gold/40">
            <Clock aria-hidden className="size-7 text-corporate-gold" strokeWidth={1.6} />
          </span>
          <DialogTitle className="mt-5 text-center font-heading text-2xl text-neutral-900 dark:text-white">
            Need a chauffeur within 90 minutes?
          </DialogTitle>
          <DialogDescription className="mt-3 text-center text-base leading-relaxed text-muted-foreground">
            Online bookings must be made at least 90 minutes before pickup. For journeys within the next
            90 minutes, please email us and our team will arrange it for you.
          </DialogDescription>
          <a
            href={mailto}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E6A700] to-[#F4C430] px-6 py-3.5 font-semibold text-black shadow-[0_15px_35px_-15px_rgba(230,167,0,0.8)] transition-transform hover:-translate-y-0.5"
          >
            <Mail aria-hidden className="size-5" />
            Email {URGENT_BOOKING_EMAIL}
          </a>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-3 w-full rounded-full border border-black/10 px-6 py-3 text-sm font-medium text-neutral-700 transition-colors hover:border-corporate-gold/60 hover:text-corporate-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-corporate-gold/60 dark:border-white/15 dark:text-white/80"
          >
            Choose a later time
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Short reminder shown under every booking widget. */
export function BookingLeadNote({ className = "" }: { className?: string }) {
  return (
    <p className={`flex items-start justify-center gap-2 text-center text-sm text-muted-foreground ${className}`}>
      <Clock aria-hidden className="mt-0.5 size-4 shrink-0 text-corporate-gold" />
      <span>
        Online bookings need at least 90 minutes&apos; notice. Need a chauffeur sooner? Email{" "}
        <a
          href={`mailto:${URGENT_BOOKING_EMAIL}`}
          className="font-medium text-corporate-gold underline decoration-corporate-gold/40 underline-offset-4 hover:decoration-corporate-gold"
        >
          {URGENT_BOOKING_EMAIL}
        </a>
      </span>
    </p>
  );
}
