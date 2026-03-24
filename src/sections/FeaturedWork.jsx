import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PlaySquare, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "BIAS",
    category: "Official Short Film",
    id: "1tqFChK2k8I",
    url: "https://youtu.be/1tqFChK2k8I",
    num: "01",
  },
  {
    title: "HENNU",
    category: "Rap Music Video",
    id: "mchVMGvOULI",
    url: "https://youtu.be/mchVMGvOULI",
    num: "02",
  },
  {
    title: "Love Bite",
    category: "Promotional Rap Song",
    id: "5kQ_uUjpKh0",
    url: "https://youtu.be/5kQ_uUjpKh0",
    num: "03",
  },
  {
    title: "VVID",
    category: "Short Film Trailer",
    id: "UxKzxe0O5oc",
    url: "https://youtu.be/UxKzxe0O5oc",
    num: "04",
  },
  {
    title: "Robertt",
    category: "Trailer BGM Cover",
    id: "o92OBaHGUAo",
    url: "https://youtu.be/o92OBaHGUAo",
    num: "05",
  },
  {
    title: "Believer",
    category: "Cinematic Cover",
    id: "pmwAYcTDyKA",
    url: "https://youtu.be/pmwAYcTDyKA",
    num: "06",
  },
  {
    title: "VVID OST",
    category: "Original Sound Track",
    id: "Kgg2nolDeKs",
    url: "https://youtu.be/Kgg2nolDeKs",
    num: "07",
  },
  {
    title: "BIAS OST",
    category: "Original Sound Track",
    id: "aUFUeE-vZd8",
    url: "https://youtu.be/aUFUeE-vZd8",
    num: "08",
  },
];

export default function FeaturedWork() {
  const [activeProject, setActiveProject] = useState(null);
  const containerRef = useRef(null);
  
  return (
    <section ref={containerRef} id="work" className="relative py-32 bg-bg overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 mb-32">
        <span className="studio-label mb-8">Creation Log</span>
        <h2 className="studio-heading text-[clamp(44px,8vw,120px)] leading-[0.85]">
          THE <br /> PROJECT <br /> GALLERY
        </h2>
      </div>

      <div className="relative border-t border-white/5 mx-6">
        {projects.map((project, i) => (
          <a
            key={project.id}
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block border-b border-white/5 py-12 lg:py-16 transition-all duration-700 hover:bg-white/2 no-underline"
            onMouseEnter={() => setActiveProject(i)}
            onMouseLeave={() => setActiveProject(null)}
          >
            <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between pointer-events-none">
              <div className="flex items-center gap-6 md:gap-12 group-hover:gap-16 transition-all duration-1000">
                {/* Mobile Number Indicator */}
                <span className="text-[10px] font-bold font-heading text-blue-primary md:text-text-tertiary">
                   {project.num}
                </span>

                <div className="flex items-center gap-6 md:gap-12 transition-transform duration-700 group-hover:translate-x-4">
                   <span className="text-[clamp(32px,5vw,72px)] studio-heading uppercase">
                     {project.title}
                   </span>
                   
                   {/* Watch Indicator */}
                   <span className="flex items-center gap-2 text-[8px] tracking-[0.3em] font-semibold text-blue-light uppercase opacity-60 md:opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                     <PlaySquare size={10} /> WATCH CASE
                   </span>
                </div>
              </div>

              <div className="flex flex-col md:items-end mt-4 md:mt-0 gap-1 overflow-hidden opacity-50 group-hover:opacity-100 transition-opacity duration-500">
                <span className="text-sm font-body text-text-secondary uppercase tracking-widest leading-none">
                    {project.category}
                </span>
                <span className="text-[8px] text-text-tertiary tracking-[0.4em] uppercase font-bold mt-1 block md:hidden">
                    Official Studio Release
                </span>
              </div>
            </div>

            {/* Desktop-Only Project Reveal (the "PC" design the user liked) */}
            <AnimatePresence>
              {activeProject === i && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, scale: 0.8, rotate: 2 }}
                  transition={{ duration: 0.4, ease: [0.33, 1, 0.68, 1] }}
                  className="absolute left-[65%] top-1/2 -translate-y-1/2 w-[400px] aspect-video pointer-events-none z-10 overflow-hidden shadow-studio rounded-3xl hidden lg:block"
                >
                  <img
                    src={`https://img.youtube.com/vi/${project.id}/maxresdefault.jpg`}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale-50"
                    onError={(e) => {
                      e.target.src = `https://img.youtube.com/vi/${project.id}/0.jpg`;
                    }}
                  />
                  <div className="absolute inset-0 radial-vignette opacity-60" />
                </motion.div>
              )}
            </AnimatePresence>
          </a>
        ))}
      </div>
    </section>
  );
}
