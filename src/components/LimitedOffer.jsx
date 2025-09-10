// LimitedOffer.jsx
import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import useCountdown from "./countdown/useCountdown.js";
import { HiCheckCircle, HiOutlineClock } from "react-icons/hi";

/* utils */
const two = (n) => String(n).padStart(2, "0");

/* -------------------------------------------------------------------------- */
/* FlipTile: DISTINCT 3D tiles                                                */
/* -------------------------------------------------------------------------- */
function FlipTile({ value, label }) {
  const display = two(value);

  return (
    <div className="relative" style={{ perspective: "1000px" }} aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={display}
          initial={{ rotateX: -180, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 180, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
          className="
            relative overflow-hidden rounded-2xl border
            bg-[linear-gradient(180deg,white,hsla(320,75%,96%,1))]
            border-[hsl(320,70%,86%)]
            shadow-[0_8px_18px_rgba(2,6,23,0.10)]
            px-3 py-2 sm:px-4 sm:py-4
          "
        >
          {/* sheen */}
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-0 w-full h-1/2
                       bg-[linear-gradient(135deg,rgba(255,255,255,0.85),rgba(255,255,255,0))]"
            initial={{ opacity: 0.25 }}
            animate={{ opacity: 0.45 }}
            transition={{ duration: 0.5 }}
            style={{ backfaceVisibility: "hidden" }}
          />

          {/* number */}
          <div
            className="
              relative z-[1] font-extrabold tabular-nums leading-none tracking-tight
              text-[hsl(18,88%,46%)]
              text-[clamp(1.05rem,6.2vw,1.45rem)] sm:text-[clamp(1.4rem,5.5vw,2.1rem)]
              text-center
            "
            style={{ minWidth: "2ch" }}
          >
            {display}
          </div>

          {/* label */}
          <div
            className="
              relative z-[1] mt-0.5 sm:mt-1
              text-[clamp(0.55rem,2.6vw,0.72rem)] sm:text-[clamp(0.7rem,2.5vw,0.9rem)]
              font-semibold text-slate-700 text-center uppercase tracking-wide
            "
          >
            {label}
          </div>

          {/* rim */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-[hsla(18,88%,58%,0.20)]"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* LimitedOffer                                                                */
/* -------------------------------------------------------------------------- */
export default function LimitedOffer() {
  // Force a 1-day countdown
  const ONE_DAY_MS = 24 * 60 * 60 * 1000;
  const { d, h, m, s } = useCountdown(ONE_DAY_MS);

  return (
    <section
      className="
        relative overflow-hidden
        py-12 sm:py-14 border-y
        bg-[linear-gradient(180deg,white,hsla(18,65%,98%,1))]
      "
    >
      {/* subtle background shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-[-60px] w-[180px] h-[180px] rounded-full
                   bg-[radial-gradient(circle,hsla(320,82%,62%,0.18),transparent_60%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-60px] left-[-40px] w-[220px] h-[220px] rounded-full
                   bg-[radial-gradient(circle,hsla(18,88%,58%,0.16),transparent_60%)]"
      />

      <div
        className="
          container-narrow
          grid gap-8 lg:gap-10
          grid-cols-1 md:grid-cols-[1.2fr_1fr]
        "
      >
        {/* TIMER FIRST on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="order-1 md:order-2 card p-3 sm:p-5 text-center"
        >
          <div className="font-bold text-slate-900 mb-2 sm:mb-3 text-sm sm:text-base">
            Time left to claim:
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            <FlipTile value={d} label="Days" />
            <FlipTile value={h} label="Hours" />
            <FlipTile value={m} label="Minutes" />
            <FlipTile value={s} label="Seconds" />
          </div>

          {/* Increased spacing below the timer, all breakpoints */}
          <div className="text-xs sm:text-sm text-slate-500 mt-6 sm:mt-8 md:mt-12 lg:mt-16">
            Take just 60 seconds today to secure your eligibility and{" "}
            <strong className="font-bold text-slate-600">finally become debt-free</strong>.
            If you’ve been waiting for the “right time,” this might be it.
          </div>
        </motion.div>

        {/* COPY SECOND on mobile */}
        <div className="order-2 md:order-1">
          {/* chip with clock icon instead of dot */}
          <div
            className="
              inline-flex items-center gap-2 rounded-full border px-3 py-1.5
              bg-[hsla(320,75%,96%,0.85)] border-[hsl(320,70%,86%)]
              text-[hsl(18,88%,46%)] font-bold text-[11px] sm:text-xs tracking-wide uppercase
            "
          >
            <HiOutlineClock className="shrink-0" />
            Limited window
          </div>

          {/* headline updated */}
          <h2 className="mt-2 sm:mt-3 text-[clamp(1.35rem,5.2vw,2.3rem)] font-extrabold text-slate-900">
            ⏳ Limited-Time Access — Act Before the Window Closes
          </h2>

          <p className="text-slate-600 mt-2 sm:mt-3 text-[0.95rem] leading-relaxed">
            Debt relief programs aren’t open forever. These opportunities are offered for a
            limited time and <strong>may close to new applicants without warning</strong>.
            Once this window shuts, there’s no guarantee when — or if — it will reopen.
          </p>

          <ul className="mt-4 space-y-2">
            {[
              "Become debt free in 24 - 48 months.",
              "Lower monthly payments by 40%.",
              "No upfront fees. No obligation.",
            ].map((line, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <HiCheckCircle className="mt-0.5 shrink-0 text-[hsl(18,88%,46%)]" size={20} />
                <span className="text-slate-800">{line}</span>
              </li>
            ))}
          </ul>

          <a
            href="#quiz"
            className="
              mt-5 inline-flex w-full sm:w-auto items-center justify-center
              px-7 sm:px-8 py-3 rounded-full font-extrabold tracking-wide uppercase
              text-white text-[0.9rem]
              bg-[linear-gradient(90deg,hsl(320,82%,56%),hsl(18,88%,56%),hsl(280,75%,56%))]
              shadow-[0_8px_24px_rgba(180,40,140,0.28)]
              hover:shadow-[0_10px_28px_rgba(180,40,140,0.38)]
              transition
            "
          >
            Check Eligibility
          </a>
        </div>
      </div>
    </section>
  );
}
