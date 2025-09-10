import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import useCountdown from "./useCountdown.js";
import { HiOutlineClock } from "react-icons/hi";

/* ------------------------------------------------------------- */
/* CHIP: full-card 3D flip (number + unit)                       */
/* ------------------------------------------------------------- */
function ChipFlip({ value, unit, size = "default" }) {
  const display = String(value);             // single digit when < 10
  const minCh = unit === "D" ? 3 : 2;        // reserve width (prevents wrap)

  const isCompact = size === "compact";

  // Fixed sizing across md+ (no breakpoint growth)
  const padX = isCompact ? "px-2" : "px-3";
  const padY = isCompact ? "py-1" : "py-1.5";
  const text = isCompact ? "text-[12px]" : "text-[14px]";

  return (
    <div className="relative" style={{ perspective: "800px" }} aria-live="polite">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={`${unit}:${display}`}
          initial={{ rotateX: -180, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 180, opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 0.61, 0.36, 1] }}
          style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
          className={[
            "inline-flex items-center justify-center gap-1.5 rounded-xl border",
            "font-extrabold tabular-nums leading-none text-slate-900",
            "bg-gradient-to-b from-white to-[hsl(320,92%,96%)]",
            "border-[hsl(320,70%,84%)]",
            "shadow-[0_2px_10px_rgba(0,0,0,0.08)]",
            padX, padY, text,
            "whitespace-nowrap",
          ].join(" ")}
        >
          <span style={{ minWidth: `${minCh}ch` }} className="text-center">
            {display}
          </span>
          <span>{unit}</span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------- */
/* BADGE                                                         */
/* ------------------------------------------------------------- */
export default function CountdownBadge({ size = "default", className = "" }) {
  // Same initial time: 1d 11h 24m 11s
  const INITIAL_MS = (1 * 24 * 60 * 60 + 11 * 60 * 60 + 24 * 60 + 11) * 1000;
  const { d, h, m, s } = useCountdown(INITIAL_MS);

  const isCompact = size === "compact";
  const contentPadX = isCompact ? "px-3" : "px-4";
  const contentPadY = isCompact ? "py-1.5" : "py-2.5";
  const contentGap  = isCompact ? "gap-2" : "gap-3";
  const labelText   = isCompact ? "text-[12px]" : "text-[14px]";

  return (
    <div className={`w-full flex justify-center ${className}`}>
      {/* Gradient shell for a more noticeable border */}
      <div
        className={[
          "inline-flex",
          "rounded-2xl p-[1.5px]",
          "bg-[linear-gradient(90deg,hsl(320,82%,62%),hsl(18,88%,58%),hsl(280,75%,58%))]",
          "shadow-[0_6px_24px_rgba(0,0,0,0.08)]",
        ].join(" ")}
      >
        {/* Content card */}
        <div
          className={[
            "flex items-center flex-nowrap",
            "justify-between",
            contentGap, contentPadX, contentPadY,
            "rounded-[calc(theme(borderRadius.2xl)-2px)]",
            "bg-[linear-gradient(180deg,rgba(255,255,255,0.96),rgba(255,255,255,0.88))]",
            "backdrop-blur",
          ].join(" ")}
          title="Limited-time eligibility window"
          aria-live="polite"
        >
          {/* Label */}
          <span
            className={[
              "font-extrabold whitespace-nowrap text-slate-800",
              labelText,
              "max-[360px]:basis-full max-[360px]:text-center",
              "inline-flex items-center gap-1",
            ].join(" ")}
          >
            <HiOutlineClock className="opacity-80" />
            <span className="inline sm:hidden">Ends in</span>
            <span className="hidden sm:inline">Offer ends in</span>
          </span>

          {/* Timer row */}
          <div
            className={[
              "flex flex-nowrap items-center",
              "justify-end",
              contentGap,
              "max-[360px]:basis-full max-[360px]:justify-center max-[360px]:mt-1",
            ].join(" ")}
          >
            <ChipFlip value={d} unit="D" size={size} />
            <ChipFlip value={h} unit="H" size={size} />
            <ChipFlip value={m} unit="M" size={size} />
            <ChipFlip value={s} unit="S" size={size} />
          </div>
        </div>
      </div>
    </div>
  );
}
