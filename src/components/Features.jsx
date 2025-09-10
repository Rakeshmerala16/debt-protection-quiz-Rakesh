// Features.jsx
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const items = [
  { img: "./images/111.png", text: "Take our 60-second quiz" },
  { img: "./images/222.png", text: "Get matched with the best debt reduction programs" },
  { img: "./images/333.png", text: "Choose your plan — no hidden fees or obligation" },
];

export default function Features() {
  return (
    <section
      className="
        py-16
        bg-gradient-to-b
        from-[hsl(220,30%,12%)]
        via-[hsl(220,25%,22%)]
        to-[hsl(220,20%,30%)]
        text-white
      "
    >
      <div className="container-narrow">
        <h2 className="text-center text-white text-3xl md:text-4xl font-extrabold">
          How It Works
        </h2>

        <div className="mt-10">
          {/* Mobile list */}
          <ul className="grid grid-cols-1 gap-4 place-items-center md:hidden">
            {items.map((it, i) => (
              <Card key={i} it={it} index={i} />
            ))}
          </ul>

          {/* Desktop horizontal list */}
          <ul
            className="
              hidden md:flex md:flex-nowrap md:justify-center
              md:gap-3 lg:gap-6 xl:gap-8
              md:overflow-x-auto md:scroll-smooth md:snap-x md:snap-mandatory
              [-ms-overflow-style:none] [scrollbar-width:none]
              md:[&::-webkit-scrollbar]:hidden
            "
            style={{ scrollbarWidth: "none" }}
          >
            {items.map((it, i) => (
              <Card key={i} it={it} index={i} snap />
            ))}
          </ul>
        </div>

        <div className="mt-6 text-center">
          <a href="#quiz" className="btn btn-white mt-2 px-8 py-3">Get Started</a>
        </div>
      </div>
    </section>
  );
}

function Card({ it, index, snap = false }) {
  const prefersReducedMotion = useReducedMotion();

  // Zoom in/out pulse (no float)
  const zoomAnim = prefersReducedMotion
    ? {}
    : {
        scale: [1, 1.06, 1],
        transition: { duration: 2.2, repeat: Infinity, ease: "easeInOut" },
      };

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={[
        "rounded-2xl border border-white/30 bg-white/10 shadow",
        "hover:bg-white/15 hover:-translate-y-0.5 transition",
        "w-[200px] h-[280px] sm:w-[210px] sm:h-[290px]",
        "md:w-[220px] md:h-[300px] lg:w-[240px] lg:h-[320px]",
        "p-5",
        snap ? "snap-center" : "",
      ].join(" ")}
    >
      {/* Keep fixed card height; adjust internal spacing only */}
      <div className="flex flex-col items-center h-full gap-2 sm:gap-3">
        {/* Image area */}
        <div className="relative flex items-center justify-center flex-1">
          {!prefersReducedMotion && (
            <motion.span
              aria-hidden="true"
              className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full"
              style={{
                background:
                  "radial-gradient(closest-side, hsla(18,88%,62%,0.35), hsla(18,88%,62%,0) 70%)",
                filter: "blur(6px)",
              }}
              animate={{ scale: [1, 1.08, 1], opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            />
          )}

          <motion.img
            src={it.img}
            alt=""
            className="relative mx-auto block max-h-[92px] md:max-h-[96px] object-contain will-change-transform"
            animate={zoomAnim}
            whileHover={{
              scale: prefersReducedMotion ? 1 : 1.08,
            }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            draggable={false}
          />
        </div>

        {/* Title: nudged upward (smaller top margin, extra bottom margin) */}
        <h4 className="text-white text-[1.08rem] sm:text-[1.12rem] font-bold leading-snug text-center mt-1 mb-3 sm:mb-4 md:mb-5">
          {it.text}
        </h4>
      </div>
    </motion.li>
  );
}
