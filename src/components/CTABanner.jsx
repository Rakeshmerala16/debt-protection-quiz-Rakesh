// CTABanner.jsx
import React from "react";
import { motion } from "framer-motion";
import { HiShieldCheck } from "react-icons/hi";
import { FaLock, FaMoneyBillWave } from "react-icons/fa";

export default function CTABanner() {
  return (
    <section
      className="
        relative overflow-hidden border-y
        bg-gradient-to-br
        from-[hsl(278,55%,18%)]
        via-[hsl(320,65%,40%)]
        to-[hsl(343,75%,50%)]
        text-white
      "
      aria-labelledby="cta-title"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(600px 200px at 20% -10%, rgba(255,255,255,0.12), transparent), radial-gradient(400px 180px at 85% 110%, rgba(255,255,255,0.10), transparent)",
        }}
      />

      {/* increased vertical padding */}
      <div className="container-narrow relative py-16 sm:py-20 md:py-24 text-center">
        <motion.h2
          id="cta-title"
          className="font-extrabold tracking-tight text-[clamp(1.5rem,5vw,2.35rem)]"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.35 }}
        >
          You’re Just A Click Away From Becoming Debt Free.
        </motion.h2>

        <motion.p
          className="mt-3 text-white/90 text-[clamp(.95rem,2.2vw,1.05rem)]"
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.35, delay: 0.05 }}
        >
          Don’t wait. Act before the opportunity closes.
        </motion.p>

        {/* CTA + trust row */}
        <div className="mt-10 sm:mt-12 md:mt-14 flex flex-col items-center gap-5 md:gap-6">
          <motion.a
            href="#quiz"
            className="
              btn btn-white
              min-w-[220px] md:min-w-[320px]
              px-10 py-3.5
              shadow-lg hover:shadow-xl
              ring-0 focus-visible:ring-4 focus-visible:ring-white/40
            "
            aria-label="Get started now – check your eligibility"
            initial={{ scale: 0.98, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.99 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.25 }}
          >
            <span className="inline-flex items-center gap-2">
              Get Started Now
            </span>
          </motion.a>

          {/* trust badges further from the button */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[12px] sm:text-xs text-white/90">
            <Badge icon={<HiShieldCheck />} text="No credit impact" />
            <Badge icon={<FaLock />} text="100% confidential" />
            <Badge icon={<FaMoneyBillWave />} text="No upfront fees" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Badge({ icon, text }) {
  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
      <span className="text-sm leading-none">{icon}</span>
      {text}
    </span>
  );
}
