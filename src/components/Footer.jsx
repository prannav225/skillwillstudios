import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer bg-bg text-text-primary px-6 py-24 pb-12 overflow-hidden border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-24 mb-48 items-start">
          <div className="max-w-[320px]">
            <span className="studio-label mb-8">Navigation</span>
            <div className="flex flex-col gap-4">
              {["WORK", "SERVICES", "ABOUT", "CONTACT"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-sm font-semibold tracking-widest text-text-secondary hover:text-white transition-all duration-300 group inline-flex items-center gap-2 no-underline"
                >
                  {link}{" "}
                  <ArrowUp
                    size={10}
                    className="rotate-45 opacity-0 group-hover:opacity-100 transition-all"
                  />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
            <div>
              <span className="studio-label mb-8">Contact Channel</span>
              <a
                href="mailto:skillwillcreations@gmail.com"
                className="text-lg font-heading tracking-tight hover:opacity-50 transition-opacity whitespace-nowrap text-white no-underline"
              >
                skillwillcreations@gmail.com
              </a>
            </div>

            <div>
              <span className="studio-label mb-8">Personalized Inquiries</span>
              <div className="flex items-center gap-6">
                <a
                  href="https://www.instagram.com/skillwillcreations"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold tracking-widest text-blue-primary hover:text-white transition-all duration-300 no-underline"
                >
                  INSTAGRAM
                </a>
                <a
                  href="mailto:skillwillcreations@gmail.com"
                  className="text-sm font-semibold tracking-widest text-blue-primary hover:text-white transition-all duration-300 no-underline"
                >
                  GMAIL
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Brand Terminal - Sliding Marquee */}
        <div className="relative mt-8 pt-12 border-t border-white/5 flex flex-col items-center overflow-hidden">
          <motion.div
            animate={{ x: [0, -2000] }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="flex whitespace-nowrap opacity-[0.05] pointer-events-none select-none mb-4"
          >
            <h2 className="studio-heading text-[clamp(64px,18vw,300px)] -tracking-widest mr-32 uppercase">
              SKILLWILL STUDIOS &bull;
            </h2>
            <h2 className="studio-heading text-[clamp(64px,18vw,300px)] -tracking-widest mr-32 uppercase">
              SKILLWILL STUDIOS &bull;
            </h2>
            <h2 className="studio-heading text-[clamp(64px,18vw,300px)] -tracking-widest mr-32 uppercase">
              SKILLWILL STUDIOS &bull;
            </h2>
          </motion.div>

          <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-8 text-[10px] tracking-[0.3em] font-semibold text-text-tertiary">
            <span className="shrink-0 uppercase">
              &copy; {currentYear} SkillWill Studios &bull; India
            </span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 hover:text-white transition-all group bg-transparent border-none cursor-pointer p-0 uppercase"
            >
              BACK TO TOP{" "}
              <ArrowUp
                size={12}
                className="group-hover:-translate-y-1 transition-transform"
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
