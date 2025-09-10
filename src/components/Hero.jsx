// Hero.jsx
import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import MultiStepForm from "./form/MultiStepForm.jsx";

export default function Hero() {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // keep subtle text parallax; background is static now
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 18]);

  return (
    <section
      ref={ref}
      className="
        relative overflow-hidden text-white
        bg-[linear-gradient(180deg,hsl(220,30%,12%),hsl(220,25%,16%),hsl(220,22%,14%))]
      "
    >
      {/* Vignette & micro texture (static) */}
      <div className="absolute inset-0 bg-[radial-gradient(100%_70%_at_50%_0%,rgba(0,0,0,.35),transparent_60%)]" />
      <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,.03)_1px,transparent_1px)] [background-size:18px_18px] mix-blend-overlay" />

      {/* SCRIM for readability on small screens */}
      <div className="absolute inset-y-0 left-0 right-0 md:right-1/2 bg-gradient-to-r from-black/45 via-black/25 to-transparent pointer-events-none" />

      {/* CONTENT */}
      <div className="relative container-narrow min-h-screen py-12 md:py-16 flex items-center">
        <div className="grid md:grid-cols-[1fr_minmax(450px,540px)] items-center gap-8 w-full">
          {/* LEFT: headline & copy */}
          <div>
            <motion.h1
              style={{ y: y1 }}
              className="leading-[1.05] tracking-tight font-extrabold text-[clamp(2.3rem,7.5vw,3.8rem)]"
            >
              <span className="relative inline-block text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
                <span className="relative z-10">
                  ERASE UP TO{" "}
                  <span
                    className="
                      text-transparent bg-clip-text
                      bg-[linear-gradient(90deg,hsl(18,88%,60%),hsl(18,75%,66%))]
                      drop-shadow-[0_1px_6px_rgba(180,40,140,0.35)]
                    "
                  >
                    HALF
                  </span>{" "}
                  YOUR DEBT
                </span>
                {/* subtle animated sheen across the whole line */}
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 z-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.28),transparent)]"
                  initial={{ x: "-120%" }}
                  animate={{ x: "120%" }}
                  transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2 }}
                  style={{ mixBlendMode: "screen", transform: "skewX(-18deg)" }}
                />
              </span>

              {/* underline bar (kept) */}
              <motion.span
                aria-hidden="true"
                initial={{ backgroundPositionX: "0%" }}
                animate={{ backgroundPositionX: "100%" }}
                transition={{ duration: 600, repeat: Infinity, ease: "linear" }}
                className="
                  mt-3 block h-[6px] w-[min(420px,70%)]
                  rounded-full
                  bg-[linear-gradient(90deg,hsl(18,82%,66%),hsl(40,74%,64%),hsl(200,70%,64%),hsl(300,82%,66%))]
                  bg-[length:200%_100%]
                "
              />

              <span className="block mt-4 font-semibold text-[clamp(1.1rem,3.8vw,1.75rem)]">
                <span className="md:hidden inline-block rounded-md bg-black/30 px-1.5 py-0.5">
                  WITHOUT BANKRUPTCY OR LOANS
                </span>
                <span className="hidden md:inline text-white">
                  WITHOUT BANKRUPTCY OR LOANS
                </span>
              </span>
            </motion.h1>

            <motion.div style={{ y: y2 }} className="mt-6">
              <ul className="flex flex-wrap gap-3 justify-center md:justify-start py-6">
                <li className="rounded-full border border-white/15 bg-white/10 backdrop-blur px-3 py-2 font-bold">
                  🔒 100% Confidential
                </li>
                <li className="rounded-full border border-white/15 bg-white/10 backdrop-blur px-3 py-2 font-bold">
                  ✔️ No Credit Impact
                </li>
              </ul>

              <p className="mt-2 text-white">
                <span className="md:bg-transparent md:p-0 rounded-md bg-black/30 px-2 py-1">
                  Take this <b>60-second quiz</b> to see if you’re eligible to
                  reduce your monthly payments and <b>eliminate your debt in 24-48 months.</b>
                </span>
              </p>
            </motion.div>
          </div>

          {/* RIGHT: form */}
          <div id="quiz" className="relative">
            <div className="absolute -inset-2 -z-10 rounded-[28px] opacity-60 blur-xl bg-[conic-gradient(from_180deg_at_60%_40%,hsla(300,82%,62%,0.28),hsla(285,72%,62%,0.28),hsla(265,70%,62%,0.28),hsla(300,82%,62%,0.28))]" />
            <MultiStepForm />
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-black/10" />
    </section>
  );
}
