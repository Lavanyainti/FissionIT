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

  // subtle text parallax
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 18]);

  // gradient bottom-to-top reveal
  const bgY = useTransform(scrollYProgress, [0, 1], [50, 0]);

  return (
    <motion.section ref={ref} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: "easeOut" }} className="relative overflow-hidden text-white min-h-screen">
      {/* Dynamic Gradient Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 bg-[linear-gradient(180deg,hsl(220,30%,12%),hsl(220,25%,16%),hsl(220,22%,14%))]"/>

      {/* Spark/Particle Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <motion.div key={i} className="absolute w-1 h-1 rounded-full bg-white/30" style={{top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`,}} animate={{ opacity: [0, 1, 0], y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 + Math.random() * 3, delay: Math.random() * 2,}}/>
        ))}
      </div>

      {/* SCRIM for readability */}

      {/* CONTENT */}
      <div className="relative container-narrow min-h-screen py-12 md:py-16 flex items-center">
        <div className="grid md:grid-cols-[1fr_minmax(450px,540px)] items-center gap-8 w-full">
          {/* LEFT: headline & copy */}
          <div>
            <motion.h1 style={{ y: y1 }} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="leading-[1.05] tracking-tight font-extrabold text-[clamp(2.3rem,7.5vw,3.8rem)] text-center md:text-left">
              <span className="relative inline-block text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
                <span className="relative z-10">
                  ERASE UP TO{" "}
                  <span className="text-transparent bg-clip-text bg-[linear-gradient(90deg,hsl(18,88%,60%),hsl(18,75%,66%))] drop-shadow-[0_1px_6px_rgba(180,40,140,0.35)]">
                    HALF
                  </span>{" "}
                  YOUR DEBT
                </span>

                {/* shimmer effect */}
                <motion.span aria-hidden="true" className="absolute inset-0 z-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,.28),transparent)]" initial={{ x: "-120%" }}
                  animate={{ x: "120%" }} transition={{ duration: 2.6, repeat: Infinity, repeatDelay: 2 }} style={{ mixBlendMode: "screen", transform: "skewX(-18deg)" }}
                />

                {/* underline */}
                <motion.span aria-hidden="true" className="absolute left-0 -bottom-1 h-[6px] w-full rounded-full bg-[linear-gradient(90deg,hsl(18,82%,66%),hsl(40,74%,64%),hsl(200,70%,64%),hsl(300,82%,66%))] bg-[length:200%_100%]"
                  initial={{ backgroundPositionX: "0%" }} animate={{ backgroundPositionX: "100%" }} transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                />
              </span>

              {/* Subtitle */}
              <span className="block mt-4 font-semibold text-[clamp(1.1rem,3.8vw,1.75rem)]">
                <span className="md:hidden inline-block rounded-md bg-black/30 px-1.5 py-0.5">
                  WITHOUT BANKRUPTCY OR LOANS
                </span>
                <span className="hidden md:inline text-white">
                  WITHOUT BANKRUPTCY OR LOANS
                </span>
              </span>
            </motion.h1>

            {/* Badges + paragraph */}
            <motion.div style={{ y: y2 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8, duration: 0.8 }} className="mt-6">
              <ul className="flex flex-wrap gap-3 justify-center md:justify-start py-6">
                <motion.li initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 20, delay: 1 }} className="rounded-full border border-white/15 bg-white/10 backdrop-blur px-3 py-2 font-bold">
                  🔒 100% Confidential
                </motion.li>
                <motion.li initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 20, delay: 1.2 }} className="rounded-full border border-white/15 bg-white/10 backdrop-blur px-3 py-2 font-bold">
                  ✔️ No Credit Impact
                </motion.li>
              </ul>
              <p className="mt-2 text-white">
                <span className="md:bg-transparent md:p-0 rounded-md  px-2 py-1">
                  Take this <b>60-second quiz</b> to see if you’re eligible to
                  reduce your monthly payments and <b>eliminate your debt in 24-48 months.</b>
                </span>
              </p>
            </motion.div>
          </div>

          {/* RIGHT: form with floating animation */}
          <motion.div id="quiz" className="relative" animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            <div className="absolute -inset-2 -z-10 rounded-[28px] opacity-60 blur-xl bg-[conic-gradient(from_180deg_at_60%_40%,hsla(300,82%,62%,0.28),hsla(285,72%,62%,0.28),hsla(265,70%,62%,0.28),hsla(300,82%,62%,0.28))]" />
            <MultiStepForm />
          </motion.div>
        </div>
      </div>

      {/* bottom scrim */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-black/10" />
    </motion.section>
  );
}
