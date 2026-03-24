import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion"; // Assuming motion is imported from framer-motion

export default function About() {
  return (
    <section id="about" className="relative py-64 bg-bg overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-32 items-end">
        <div>
          <span className="studio-label mb-12">
            Who We Are &bull; The Ethos
          </span>
          <h2 className="studio-heading text-[clamp(44px,8vw,120px)] mb-16 leading-[0.85] tracking-tight">
            A PREMIER <br /> COLLECTIVE <br /> FOR FILM <br />{" "}
            <span className="text-blue-light italic">POST-PRODUCTION.</span>
          </h2>

          <div className="max-w-[800px] mb-20">
            <p className="text-text-secondary text-[clamp(18px,2vw,24px)] font-body leading-relaxed mb-12">
              Founded in 2015 by Yeshu Vishu & Pranav, SkillWill Studios is a
              dedicated multidisciplinary post-production studio based in India,
              exposing local talent through filmmaking and original music.
            </p>
            <p className="text-text-tertiary text-lg font-body leading-relaxed max-w-[650px]">
              From narrative short films to high-energy rap music videos, we
              bridge the gap between creative vision and technical perfection,
              ensuring every frame resonates with purpose.
            </p>
          </div>

          <a href="#contact" className="studio-button">
            View Capabilities
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="relative group">
          {/* Visual element - Vertical text or image */}
          <div className="relative aspect-3/4 rounded-3xl overflow-hidden bg-neutral-900/50 border border-white/5 grayscale-50 group-hover:grayscale-0 transition-all duration-1000">
            <img
              src="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1000&q=80"
              alt="The Studio"
              className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-[4s]"
            />
            <div className="absolute inset-0 radial-vignette opacity-60" />
          </div>

          {/* Stats / Numbers floating */}
          <div className="absolute -bottom-12 -left-12 p-10 bg-black/80 backdrop-blur-3xl border border-white/10 rounded-3xl shadow-studio">
            <div className="flex flex-col gap-6">
              <div>
                <span className="text-4xl font-heading font-bold text-white block">
                  50+
                </span>
                <span className="studio-label opacity-40">
                  Projects Released
                </span>
              </div>
              <div>
                <span className="text-4xl font-heading font-bold text-white block">
                  2k+
                </span>
                <span className="studio-label opacity-40">
                  Creative Community
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Decorative Text - Sliding Marquee */}
      <div className="absolute -top-12 left-0 w-full overflow-hidden opacity-[0.03] select-none pointer-events-none">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap"
        >
          <span className="text-[280px] font-heading font-bold -tracking-widest mr-20">
            ABOUT THE STUDIO &bull; SINCE 2015 &bull; INDIA &bull;
          </span>
          <span className="text-[280px] font-heading font-bold -tracking-widest">
            ABOUT THE STUDIO &bull; SINCE 2015 &bull; INDIA &bull;
          </span>
        </motion.div>
      </div>
    </section>
  );
}
