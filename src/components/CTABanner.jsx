    // CTABanner.jsx
    import React from "react";
    import { motion } from "framer-motion";
    import { HiShieldCheck } from "react-icons/hi";
    import { FaLock, FaMoneyBillWave } from "react-icons/fa";

    export default function CTABanner() {
      return (
        <section
                className=" relative overflow-hidden border-y bg-gradient-to-br from-[hsl(278,55%,18%)]  via-[hsl(320,65%,40%)] to-[hsl(343,75%,50%)] text-white " aria-labelledby="cta-title" >
                {/* Decorative background */}
                <div
                  aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-60"
                  style={{
                    background:"radial-gradient(600px 200px at 20% -10%, rgba(255,255,255,0.12), transparent), radial-gradient(400px 180px at 85% 110%, rgba(255,255,255,0.10), transparent)",
                  }}
                />

                <div className="container-narrow relative py-20 sm:py-24 md:py-28 text-center">
                  {/* Title */}
                  <motion.h2 id="cta-title" className="font-extrabold tracking-tight text-[clamp(1.7rem,5vw,2.5rem)] leading-tight"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.6 }}
                    transition={{ duration: 0.8 }}
                  >
                    You’re Just A Click Away From Becoming Debt Free
                  </motion.h2>

                  {/* Subtitle */}
                  <motion.p className="mt-4 text-white/90 text-[clamp(1rem,2vw,1.15rem)] max-w-xl mx-auto"
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.6 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    Don’t wait. Act before the opportunity closes.
                  </motion.p>

                  {/* CTA + trust row */}
                  <div className="mt-12 flex flex-col items-center gap-6">
                    {/* CTA Button */}
                    <motion.a href="#quiz" className="relative inline-block px-12 py-3.5 rounded-full font-semibold text-lg bg-gradient-to-r from-pink-400 via-red-400 to-orange-400 shadow-lg hover:shadow-xl transition-transform duration-300 ease-out hover:scale-105 focus:outline-none focus:ring-4 focus:ring-white/40 "    
                        aria-label="Get started now – check your eligibility" initial={{ scale: 0.95, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} viewport={{ once: false, amount: 0.6 }} transition={{ duration: 0.3 }}>
                        <span className="relative z-10 inline-block transform transition-transform duration-300 hover:scale-105">
                          Get Started Now
                        </span>
                    </motion.a>

                    {/* Trust badges */}
                    <motion.div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-[13px] sm:text-sm text-white/90" initial="hidden" whileInView="show" viewport={{ once: false, amount: 0.5 }} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15,},},}}>
                      <Badge icon={<HiShieldCheck />} text="No credit impact" />
                      <Badge icon={<FaLock />} text="100% confidential" />
                      <Badge icon={<FaMoneyBillWave />} text="No upfront fees" />
                    </motion.div>
                  </div>
                </div>
          </section>
          );
        }

        function Badge({ icon, text }) {
          return (
            <motion.span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm hover:bg-white/15 transition-colors"
              variants={{
                hidden: { opacity: 0, y: 10 },
                show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
              }}
            >
              <span className="text-base leading-none">{icon}</span>
              {text}
            </motion.span>
          );
        }
