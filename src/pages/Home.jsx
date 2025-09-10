import React from "react";
import Hero from "../components/Hero.jsx";
import Features from "../components/Features.jsx";
import Testimonials from "../components/Testimonials.jsx";
import LimitedOffer from "../components/LimitedOffer.jsx";
import CTABanner from "../components/CTABanner.jsx";
import FAQ from "../components/FAQ.jsx";
import {motion} from 'framer-motion'

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <section className="py-16 bg-white text-center">
          <div className="container-narrow">
            <motion.img src="./images/logos112.jpg" alt="Partner Logos" className="w-full max-w-[1237px] mx-auto rounded-xl shadow-lg"
              style={{ transformStyle: "preserve-3d" }} whileHover={{ scale: 1.05 }} animate={{rotateX: [0, 3, -3, 0],rotateY: [0, -3, 3, 0],y: [0, 10, -10, 0],}}
              transition={{repeat: Infinity, repeatType: "loop", duration: 6, ease: "easeInOut", }}
            />
          </div>
      </section>
      <Features />
      <Testimonials />
      <LimitedOffer />
      <section className="py-8" />
      <FAQ />
      <CTABanner />
    </main>
  );
}
