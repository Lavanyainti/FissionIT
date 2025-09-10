// Header.jsx
import React from "react";
import { Link, NavLink } from "react-router-dom";
import CountdownBadge from "./countdown/CountdownBadge.jsx";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import RotatingSphere from "./RotatingSphere.jsx";

export default function Header() {
  const [open, setOpen] = React.useState(false);

  // Close menu on route/nav click (mobile)
  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 header-blur">
      <div className="container-narrow">
        <div className="flex items-center justify-between gap-2 min-h-[70px]">
          {/* Brand (md+ hover: gentle lift + glow) */}
          <Link
            to="/"
            className="block group relative"
            title="debtprotection.org"
            aria-label="Debt Protection Home"
          >
           <div className="flex gap-2 items-center hover:cursor-pointer">
                  <motion.img src="./images/favicon2.ico" alt="Debt Protection" className="w-8 h-8 relative z-10 rounded-full" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 6, ease: "linear" }}/>
                  <motion.span className="font-semibold text-slate-800" whileHover={{ scale: 1.05, y: -1, color: "#E91E63" }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                    Debt Protection     
                  </motion.span>
            </div>

            {/* soft glow underline on hover (md+) */}
            <span className="hidden md:block pointer-events-none absolute left-0 right-0 bottom-0 translate-y-2 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="block mx-auto w-3/5 h-full rounded-full blur-md bg-[linear-gradient(90deg,hsl(320,82%,82%),hsl(18,88%,78%),hsl(280,75%,78%))]" />
            </span>
          </Link>

          {/* Desktop countdown */}
          <div className="hidden md:block">
            <CountdownBadge />
          </div>

          {/* Mobile menu toggle (animated icon) */}
          <motion.button className="md:hidden p-2 rounded-lg border border-slate-300/70 bg-white active:scale-[0.98]" onClick={() => setOpen((v) => !v)} aria-label="Toggle navigation"
            whileTap={{ scale: 0.98 }} animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.28, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <AnimatePresence initial={false} mode="wait">
              {open ? (
                <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }} className="block">
                  <HiOutlineX className="w-6 h-6 text-slate-800" />
                </motion.span>
              ) : (
                <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }} className="block">
                  <HiOutlineMenu className="w-6 h-6 text-slate-800" />
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          {/* Desktop nav with animated items */}
          <nav className="hidden md:block">
            <ul className="flex gap-1.5 lg:gap-2">
              <li>
                <AnimatedNavLink to="/privacyPolicy">Privacy Policy</AnimatedNavLink>
              </li>
              <li>
                <AnimatedNavLink to="/termsOfUse">Terms Of Use</AnimatedNavLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* Mobile floating countdown — stays under the mobile menu panel */}
      <div className="md:hidden">
        <div className=" fixed left-1/2 -translate-x-1/2 top-[72px] z-[60] pointer-events-auto">
          <CountdownBadge size="compact" />
        </div>
      </div>

      {/* MOBILE MENU (overlays everything incl. countdown) */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop — STARTS BELOW HEADER to avoid logo/close blur */}
            <motion.div className="fixed left-0 right-0 top-[70px] bottom-0 bg-black/30 backdrop-blur-[2px] z-[75]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={closeMenu}/>

            {/* Panel */}
            <motion.nav className="fixed left-0 right-0 top-[70px] z-[80] bg-white border-b shadow-lg rounded-b-2xl overflow-hidden" initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }} exit={{ y: -12, opacity: 0 }} transition={{ duration: 0.24, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <ul className="p-3 space-y-2">
                <li>
                  <MobileItem to="/privacyPolicy" onClick={closeMenu}>
                    Privacy Policy
                  </MobileItem>
                </li>
                <li>
                  <MobileItem to="/termsOfUse" onClick={closeMenu}>
                    Terms Of Use
                  </MobileItem>
                </li>
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------------------------- helpers/components --------------------------- */

// Desktop nav link with gradient hover
function AnimatedNavLink({ to, children }) {
  return (
    <NavLink
      to={to}
      className="
        relative px-3 py-2 font-medium text-slate-700
        transition-colors duration-300
        hover:text-transparent hover:bg-clip-text
        hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500
      "
    >
      {children}
    </NavLink>
  );
}

// Mobile menu item with gentle tap/hover
function MobileItem({ to, onClick, children }) {
  return (
    <motion.div
  whileTap={{ scale: 0.985 }}
  whileHover={{ scale: 1.05 }}
  transition={{ type: "spring", stiffness: 300, damping: 20 }}
>
  <motion.NavLink
    to={to}
    onClick={onClick}
    className="
      block rounded-xl border border-slate-200
      bg-white px-4 py-3
      shadow-sm cursor-pointer
      transition-colors duration-300
      hover:border-slate-400
      active:bg-slate-50
    "
   >
    <span className="font-semibold text-slate-800">{children}</span>
  </motion.NavLink>
</motion.div>

  );
}
