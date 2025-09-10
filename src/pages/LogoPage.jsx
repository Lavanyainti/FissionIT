// LogoPage.jsx
import React, { useEffect } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

export default function LogoPage() {
  // Motion value for floating
  const y = useMotionValue(0);

  // Map y to rotations for 3D tilt effect
  const rotateX = useTransform(y, [-1, 1], [5, -5]);
  const rotateY = useTransform(y, [-1, 1], [-5, 5]);

  // Smooth the motion with a spring
  const springY = useSpring(y, { stiffness: 20, damping: 3 });

  // Animate y continuously back and forth
  useEffect(() => {
    let direction = 1;
    const interval = setInterval(() => {
      y.set(direction);
      direction *= -1;
    }, 3000); // every 3 seconds
    return () => clearInterval(interval);
  }, [y]);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <motion.img
        src="./images/logos112.jpg"
        alt="Partner Logos"
        className="w-full max-w-[800px] rounded-xl shadow-2xl"
        style={{ y: springY, rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
      />
    </main>
  );
}
