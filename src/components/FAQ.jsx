// FAQ.jsx
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

/* -------------------------------------------------------------------------- */
/* DATA                                                                        */
/* -------------------------------------------------------------------------- */
const items = [
  {
    q: "Will this hurt my credit score?",
    a: (
      <>
        Not always. In fact, many people see their credit score <strong className="font-bold text-slate-600">improve over time</strong> after reducing their debt. At first, your score may dip slightly, but once your debts are lowered or resolved, your credit health has a better chance to recover. Remember: no more missed payments = better credit later.
      </>
    ),
  },
  {
    q: "Will my creditors stop calling me?",
    a: (
      <>
        Once the process starts, <strong className="font-bold text-slate-600">calls usually slow down</strong> or <strong className="font-bold text-slate-600">stop completely</strong>. Our
        partners work directly with creditors.
      </>
    ),
  },
  {
    q: "Is this the same as bankruptcy?",
    a: (
      <>
        Nope - this is <strong className="font-bold text-slate-600">not bankruptcy</strong>. You <strong className="font-bold text-slate-600">won't need to go to court</strong>, and you <strong className="font-bold text-slate-600">won't lose your assets</strong>. This is a completely different process that works by <strong className="font-bold text-slate-600">negotiating with your creditors</strong> to reduce what you owe. It's faster, simpler, and way less scary than bankruptcy.
      </>
    ),
  },
  {
    q: "How do I know if I’m eligible?",
    a: (
      <>
        If you have <strong className="font-bold text-slate-600">$7,500</strong> or <strong className="font-bold text-slate-600">more in unsecured debt</strong> (like credit cards, personal loans, or medical bills), you may qualify. Just take 60 seconds to fill out the free form - no commitment, no cost, just answers.
      </>
    ),
  },
  {
    q: "Is this really legal?",
    a: (
      <>
        Yes- <strong className="font-bold text-slate-600">100% legal</strong>. Debt relief programs are regulated and operate under strict laws. Companies like ours have helped thousands of people legally reduce their debt without shady tricks.
      </>
    ),
  },
  {
    q: "How much does this cost?",
    a: (
      <>
        You <strong className="font-bold text-slate-600">don't pay anything upfront</strong>. If you qualify and choose to move forward, fees are only charged when a debt is successfully reduced. If we don't help you, <strong className="font-bold text-slate-600">you don't pay</strong>.
      </>
    ),
  },
];

/* -------------------------------------------------------------------------- */
/* ICONS (inline, no extra deps)                                              */
/* -------------------------------------------------------------------------- */
function Chevron({ open }) {
  return (
    <motion.svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="flex-shrink-0"
      initial={false}
      animate={{ rotate: open ? 180 : 0 }}
      transition={{ duration: 0.22 }}
    >
      <path
        d="M6 9l6 6 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </motion.svg>
  );
}

function Spark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 2l1.9 4.5L18 8l-4.1 1.5L12 14l-1.9-4.5L6 8l4.1-1.5L12 2ZM5 16l.9 2.1L8 19l-2.1.9L5 22l-.9-2.1L2 19l2.1-.9L5 16Zm14 0l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z"
        fill="currentColor"
        className="text-brand-600"
      />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* ITEM (controlled)                                                           */
/* -------------------------------------------------------------------------- */
function Item({ q, a, open, onToggle, index }) {
  const id = React.useId();
  const contentId = `${id}-content`;
  const buttonId = `${id}-button`;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition">
      {/* left accent rail */}
      <motion.span
        aria-hidden="true"
        className="absolute left-0 top-0 w-1 bg-brand-500"
        initial={false}
        animate={{ height: open ? "100%" : "0%" }}
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
      />

      <button
        id={buttonId}
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={contentId}
        className="w-full text-left px-5 py-4 flex items-center gap-3 group focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
      >
        <span className="inline-flex items-center justify-center rounded-xl bg-[var(--primary-color-light)] text-brand-700 p-2 ring-1 ring-brand-200">
          <Spark />
        </span>

        <span className="flex-1">
          <h3 className="font-extrabold text-slate-900 text-[1.1rem] leading-snug">
            {q}
          </h3>
        </span>

        <span
          className={`inline-flex items-center justify-center rounded-full p-2 text-slate-500 transition group-hover:text-brand-600 ${
            open ? "text-brand-600" : ""
          }`}
        >
          <Chevron open={open} />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={contentId}
            role="region"
            aria-labelledby={buttonId}
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { height: "auto", opacity: 1 },
              collapsed: { height: 0, opacity: 0 },
            }}
            transition={{ duration: 0.24, ease: [0.22, 0.61, 0.36, 1] }}
            className="px-5"
          >
            <div className="pb-5 pt-1">
              <p className="text-slate-600 leading-relaxed">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* soft open-state glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl"
        initial={false}
        animate={{ opacity: open ? 1 : 0 }}
        style={{
          background:
            "radial-gradient(140px 70px at 96% 12%, hsla(var(--primary-hue),88%,60%,0.08), transparent)",
        }}
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* MAIN                                                                        */
/* -------------------------------------------------------------------------- */
export default function FAQ() {
  // Only one open at a time:
  const [openIndex, setOpenIndex] = React.useState(null);

  const toggle = (i) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-50">
      <div className="container-narrow">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 bg-[var(--primary-color-light)] border-brand-200 text-brand-700 font-bold text-xs tracking-wide uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
            Quick Help
          </div>

          <h2 className="mt-3 text-[clamp(1.6rem,4.8vw,2.4rem)] font-extrabold text-slate-900">
            Frequently Asked Questions
          </h2>

          <p className="mt-2 text-slate-600">
            Straight answers to the most common concerns about debt relief.
          </p>
        </div>

        {/* List */}
        <ul className="max-w-3xl mx-auto mt-10 space-y-3">
          {items.map((it, i) => (
            <li key={i}>
              <Item
                index={i}
                q={it.q}
                a={it.a}
                open={openIndex === i}
                onToggle={() => toggle(i)}
              />
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="mt-8 text-center">
          <a href="#quiz" className="btn btn-primary px-8 py-3">
            Check Eligibility
          </a>
        </div>
      </div>
    </section>
  );
}
