// Testimonials.jsx
import React from "react";
import { motion, useAnimation } from "framer-motion";
import { HiChevronLeft, HiChevronRight, HiStar } from "react-icons/hi";
import { AiFillStar } from "react-icons/ai";

/* -------------------------------------------------------------------------- */
/* DATA                                                                        */
/* -------------------------------------------------------------------------- */
const DATA = [
  { quote: "Debt Protection helped me reduce my debt by 45%! I can finally see light at the end of the tunnel.", name: "Michael J.", place: "New York, NY" },
  { quote: "The process was so simple and the results were amazing. I'm debt-free in just 18 months!", name: "Sarah W.", place: "Los Angeles, CA" },
  { quote: "Professional service from start to finish. They really care about helping people get out of debt.", name: "David C.", place: "Chicago, IL" },
  { quote: "It increased my confidence. Because you were able to identify a problem, set a goal, make a plan and then achieve the goal.", name: "David N., Cat lover, tattoo aficionado" },
  { quote: "I'll tell my story to anyone that wants; I have no shame whatsoever. National Debt Relief saved me so I can live my best life now!", name: "Angelic B., Singer with the St. Louis Symphony" },
  { quote: "Our life started to get less complicated because the burden of debt is hard to carry.", name: "Jaime B., Private pilot, devoted husband" },
];

/* -------------------------------------------------------------------------- */
/* Visible count by breakpoint: sm=1, md=3, lg=4                               */
/* -------------------------------------------------------------------------- */
function useVisibleCount() {
  const get = () => {
    if (typeof window === "undefined") return 1;
    if (window.matchMedia("(min-width:1024px)").matches) return 4;
    if (window.matchMedia("(min-width:768px)").matches) return 3;
    return 1;
  };
  const [count, setCount] = React.useState(get);
  React.useEffect(() => {
    const mqLg = window.matchMedia("(min-width:1024px)");
    const mqMd = window.matchMedia("(min-width:768px)");
    const onChange = () => setCount(get());
    mqLg.addEventListener?.("change", onChange);
    mqMd.addEventListener?.("change", onChange);
    mqLg.addListener?.(onChange);
    mqMd.addListener?.(onChange);
    onChange();
    return () => {
      mqLg.removeEventListener?.("change", onChange);
      mqMd.removeEventListener?.("change", onChange);
      mqLg.removeListener?.(onChange);
      mqMd.removeListener?.(onChange);
    };
  }, []);
  return count;
}

/* -------------------------------------------------------------------------- */
/* Card (portrait rectangle, fixed height; mobile width fits viewport)         */
/* -------------------------------------------------------------------------- */
function Card({ quote, name, place, measureRef }) {
  return (
    <div
      ref={measureRef}
      className="
        group relative overflow-hidden rounded-2xl
        border bg-white
        border-[hsl(320,70%,90%)]
        shadow-[0_6px_18px_rgba(2,6,23,0.08)]
        hover:shadow-[0_10px_24px_rgba(2,6,23,0.12)]
        transition
        p-5
        w-[clamp(220px,88vw,260px)] h-[360px]
        sm:w-[clamp(240px,88vw,280px)] sm:h-[380px]
        md:w-[240px] md:h-[340px]
        lg:w-[240px] lg:h-[360px]
        flex flex-col
      "
    >
      <p className="mt-1 text-slate-700 italic leading-relaxed">“{quote}”</p>

      <div className="mt-auto pt-4">
        <div className="flex items-center gap-1 text-amber-500">
          {Array.from({ length: 5 }).map((_, i) => (
            <AiFillStar key={i} className="w-4 h-4" />
          ))}
        </div>
        <div className="mt-2">
          <h4 className="font-extrabold text-slate-900">{name}</h4>
          {place && <span className="text-sm text-slate-500">{place}</span>}
        </div>
      </div>

      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -left-10 w-44 h-44 rounded-full
                   bg-[radial-gradient(closest-side,hsla(18,88%,56%,0.18),transparent)]"
      />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Slider: infinite right→left steps with seamless wrap and controls           */
/* -------------------------------------------------------------------------- */
export default function Testimonials() {
  const visibleCount = useVisibleCount(); // 1 | 3 | 4

  // Measure card width (include gap)
  const probeRef = React.useRef(null);
  const [cardW, setCardW] = React.useState(260);
  const GAP = 16; // gap-4

  React.useEffect(() => {
    const el = probeRef.current;
    if (!el) return;
    const update = () => setCardW(el.getBoundingClientRect().width);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [visibleCount]);

  const BASE = DATA.length;
  const EXT = [...DATA, ...DATA, ...DATA]; // head | body | tail
  const stepPx = cardW + GAP;
  const fullSetPx = BASE * stepPx;

  const controls = useAnimation();
  // Start in the middle dataset so reverse clicks never show empties
  const [offset, setOffset] = React.useState(fullSetPx);
  const DEFAULT_DIR = 1; // shift left (R→L)
  const [paused, setPaused] = React.useState(false);
  const pauseRef = React.useRef(null);

  // Keep offset centered if sizes change
  React.useEffect(() => {
    setOffset((o) => {
      let normalized = ((o % fullSetPx) + fullSetPx) % fullSetPx;
      return normalized + fullSetPx;
    });
    controls.set({ x: -offset });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fullSetPx]);

  // One-step anim + seamless wrap
  const animateStep = React.useCallback(
    async (direction) => {
      let next = offset + direction * stepPx;

      await controls.start({
        x: -next,
        transition: { duration: 0.48, ease: [0.22, 0.61, 0.36, 1] },
      });

      let committed = next;
      if (committed >= 2 * fullSetPx) {
        committed -= fullSetPx;
        await controls.set({ x: -committed });
      } else if (committed < 0) {
        committed += fullSetPx;
        await controls.set({ x: -committed });
      }
      setOffset(committed);
    },
    [controls, offset, stepPx, fullSetPx]
  );

  // Auto-advance every 1s to the left
  React.useEffect(() => {
    if (paused) return;
    const t = setInterval(() => animateStep(DEFAULT_DIR), 1000);
    return () => clearInterval(t);
  }, [animateStep, paused]);

  // Manual controls pause briefly, then resume default dir
  function stepOnce(direction) {
    setPaused(true);
    if (pauseRef.current) clearTimeout(pauseRef.current);
    animateStep(direction).finally(() => {
      pauseRef.current = setTimeout(() => setPaused(false), 1200);
    });
  }

  const wrapperWidth = visibleCount * stepPx - GAP;

  return (
    <section className="py-16 bg-gradient-to-b from-white to-slate-50">
      <div className="container-narrow">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          {/* Pill with icon (replaces the dot) */}
          <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 bg-[hsla(320,75%,96%,0.9)] border-[hsl(320,70%,86%)] text-[hsl(18,88%,46%)] font-bold text-xs tracking-wide uppercase">
            <HiStar className="text-[hsl(18,88%,56%)]" />
            Success Stories
          </div>

          {/* Headline with styled 50,000+ */}
          <h2 className="mt-3 font-extrabold text-slate-900 text-[clamp(1.6rem,4.8vw,2.4rem)] leading-tight">
            We&apos;ve Helped{" "} 50,000+ Americans Get Out Of Debt. 
            <span className="relative inline-block align-baseline">
              <span
                className="
                  text-transparent bg-clip-text
                  bg-[linear-gradient(90deg,hsl(20,82%,56%),hsl(18,88%,56%),hsl(280,75%,56%))]
                  drop-shadow-[0_2px_8px_rgba(180,40,140,0.25)]
                  text-[clamp(1.9rem,6vw,2.8rem)]
                "
              >
                 You Could Be Next!
              </span>
              {/* underline glow */}
              <span
                aria-hidden="true"
                className="
                  absolute left-0 right-0 -bottom-1.5 h-1.5 rounded-full
                  bg-[linear-gradient(90deg,hsl(320,82%,66%),hsl(18,88%,60%),hsl(280,75%,66%))]
                  opacity-90
                "
              />
            </span>{" "}
          </h2>

          <p className="mt-2 text-slate-600">
            Real people. Real results. See what our clients say after tackling debt with confidence.
          </p>
        </div>

        {/* Slider */}
        <div className="mt-8 relative">
          {/* Hidden probe for accurate width */}
          <div className="sr-only">
            <Card {...DATA[0]} measureRef={probeRef} />
          </div>

          {/* Viewport width fixed to 1/3/4 cards */}
          <div className="mx-auto overflow-hidden rounded-2xl" style={{ width: wrapperWidth }}>
            <motion.ul
              className="flex gap-4 will-change-transform"
              animate={controls}
              initial={{ x: -offset }}
            >
              {EXT.map((t, i) => (
                <li key={`${t.name}-${i}`} className="shrink-0">
                  <Card {...t} />
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Controls */}
          <div
            className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-full"
            style={{ width: wrapperWidth }}
          >
            <div className="flex items-center justify-between h-full">
              <button
                aria-label="Left"
                onClick={() => stepOnce(1)}
                className="
                  pointer-events-auto grid place-items-center
                  w-12 h-12 rounded-full
                  bg-white/90 border border-[hsl(320,70%,86%)]
                  shadow-[0_6px_16px_rgba(2,6,23,0.12)]
                  hover:scale-[1.08] active:scale-[0.98]
                  transition
                "
              >
                <HiChevronLeft className="w-8 h-8 text-slate-800" />
              </button>
              <button
                aria-label="Right"
                onClick={() => stepOnce(-1)}
                className="
                  pointer-events-auto grid place-items-center
                  w-12 h-12 rounded-full
                  bg-white/90 border border-[hsl(320,70%,86%)]
                  shadow-[0_6px_16px_rgba(2,6,23,0.12)]
                  hover:scale-[1.08] active:scale-[0.98]
                  transition
                "
              >
                <HiChevronRight className="w-8 h-8 text-slate-800" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
