import { useState, useEffect } from "react";
import { Instagram, Mail, MessageCircle, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Work", href: "#work", sub: "Creation Log" },
  { label: "Services", href: "#services", sub: "Specializations" },
  { label: "About", href: "#about", sub: "The Studio Story" },
  { label: "Contact", href: "#contact", sub: "Start Collaboration" },
];

const socials = [
  {
    icon: <Instagram size={14} />,
    label: "INSTAGRAM",
    href: "https://www.instagram.com/skillwillcreations",
  },
  {
    icon: <Mail size={14} />,
    label: "GMAIL",
    href: "mailto:skillwillcreations@gmail.com",
  },
  {
    icon: <MessageCircle size={14} />,
    label: "WHATSAPP",
    href: "https://wa.me/919945859958",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
        className="fixed top-8 left-1/2 -translate-x-1/2 z-100 flex items-center justify-center pointer-events-none"
      >
        <div
          className={`flex items-center gap-2 studio-pill p-1.5 px-6 pointer-events-auto transition-all duration-700 ease-[0.33,1,0.68,1] shadow-studio ${
            scrolled ? "bg-black/90 scale-95" : "bg-black/40 backdrop-blur-3xl"
          }`}
        >
          {/* Brand */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="font-heading text-sm font-bold text-white no-underline tracking-normal pr-4 border-r border-white/10"
          >
            SkillWill
          </a>

          {/* Links - Desktop */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-text-secondary no-underline text-[12px] font-medium px-4 py-1.5 rounded-full transition-all duration-500 hover:text-white hover:bg-white/5 uppercase tracking-widest"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile hamburger toggle */}
          <button
            className="md:hidden ml-2 flex items-center text-white cursor-pointer border-none bg-transparent p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <div className="relative w-5 h-5 flex items-center justify-center">
              <motion.div
                className="absolute w-5 h-0.5 bg-white"
                animate={{
                  y: mobileOpen ? 0 : -3,
                  rotate: mobileOpen ? 45 : 0,
                }}
              />
              <motion.div
                className="absolute w-5 h-0.5 bg-white"
                animate={{
                  y: mobileOpen ? 0 : 3,
                  rotate: mobileOpen ? -45 : 0,
                }}
              />
            </div>
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu - Complete Redesign */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
            className="fixed inset-0 z-90 bg-bg flex flex-col pt-40 px-8 pb-12"
          >
            {/* Background Decorative */}
            <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-[0.02] select-none pointer-events-none w-full text-center">
              <span className="text-[200px] font-heading font-black block whitespace-nowrap">
                SKILLWILL
              </span>
              <span className="text-[200px] font-heading font-black block whitespace-nowrap -mt-20">
                STUDIOS
              </span>
            </div>

            <div className="relative flex flex-col gap-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.label}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.8 }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="group flex flex-col gap-1 no-underline"
                  >
                    <span className="text-[8px] studio-label text-blue-primary block mb-1">
                      ({link.sub})
                    </span>
                    <span className="text-6xl font-heading font-bold text-white tracking-tighter group-active:text-blue-light transition-colors uppercase">
                      {link.label}
                    </span>
                  </a>
                </motion.div>
              ))}
            </div>

            {/* Bottom Footer Area */}
            <div className="mt-auto relative z-2">
              <div className="flex flex-wrap gap-x-8 gap-y-4 pt-12 border-t border-white/5 mb-12">
                {socials.map((social, i) => (
                  <motion.a
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                      className="flex items-center gap-2 text-[10px] tracking-widest text-white hover:text-blue-light no-underline"
                  >
                    {social.label}{" "}
                    <ArrowUpRight size={10} className="rotate-45" />
                  </motion.a>
                ))}
              </div>

              <div className="flex items-center justify-between text-[8px] tracking-[0.3em] font-semibold text-text-tertiary uppercase">
                <span>Based in India</span>
                <span className="text-blue-primary">SkillWill &bull; 2015</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
