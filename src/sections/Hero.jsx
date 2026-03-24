import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SoftAurora from "@/components/SoftAurora";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  return (
    <section
      ref={ref}
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-bg"
    >
      {/* Cinematic abstract background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-60 select-none">
        <SoftAurora
          speed={0.4}
          scale={1.2}
          brightness={1.0}
          color1="#2b5584"
          color2="#4c7fb4"
          noiseFrequency={2.5}
          noiseAmplitude={1}
          bandHeight={0.5}
          bandSpread={1.5}
          octaveDecay={0.1}
          layerOffset={0}
          colorSpeed={1.0}
          enableMouseInteraction={false}
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 radial-vignette z-1"
      />

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-2 text-center px-12 max-w-[1200px] mx-auto w-full"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
          className="flex flex-col items-center"
        >
          {/* Label */}
          <span className="studio-label mb-12">
            SkillWill Studios &bull; Cinematic Excellence
          </span>

          {/* Headline - Split text animation */}
          <h1 className="studio-heading text-[clamp(64px,12vw,180px)] font-bold mb-12 flex flex-col items-center">
            <motion.span 
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 1, ease: [0.33, 1, 0.68, 1] }}
              className="block"
            >
              CRAFTING
            </motion.span>
            <motion.span 
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 1, ease: [0.33, 1, 0.68, 1] }}
              className="block text-blue-light italic"
            >
              STORIES
            </motion.span>
          </h1>

          {/* Descriptions */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-text-secondary text-[clamp(14px,1.5vw,18px)] font-body max-w-[450px] mx-auto mb-16 leading-relaxed tracking-tight"
          >
            A multidisciplinary post-production startup dedicated to 
            entertaining audiences regardless of language. <span className="text-blue-light block mt-4 studio-label">EST. 2015</span>
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
          >
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="studio-button"
            >
              Explore Log
              <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Decorative center line */}
      <motion.div 
        initial={{ height: 0 }}
        animate={{ height: 80 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 w-px bg-white/20"
      />
    </section>
  );
}
