import { motion } from 'framer-motion'
import { Scissors, Palette, Music2, Mic2, AudioLines, Music, PlaySquare } from 'lucide-react'

const services = [
  {
    num: "01",
    icon: <Scissors size={20} />,
    title: 'Video Editing',
    description: 'Rhythm-driven, narrative cuts for short films, music videos, and digital content.',
  },
  {
    num: "02",
    icon: <AudioLines size={20} />,
    title: 'Sound Design / SFX',
    description: 'Immersive auditory experiences with custom soundscapes and tactical SFX.',
  },
  {
    num: "03",
    icon: <Palette size={20} />,
    title: 'Colour Grading',
    description: 'Professional color treatment to define mood, emotion, and cinematic texture.',
  },
  {
    num: "04",
    icon: <Music size={20} />,
    title: 'Film Score',
    description: 'Original compositions designed to elevate the narrative and visual weight.',
  },
  {
    num: "05",
    icon: <PlaySquare size={20} />,
    title: 'Mixing & Mastering',
    description: 'Ensuring crystal clear audio balance and professional loudness standards.',
  },
  {
    num: "06",
    icon: <Mic2 size={20} />,
    title: 'Dubbing',
    description: 'High-quality vocal tracking and synchronization for narrative projects.',
  },
  {
    num: "07",
    icon: <Music2 size={20} />,
    title: 'Song Composition',
    description: 'From scratch melodies to full-scale production of original music.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-48 bg-bg overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-24 items-start">
           <div>
               <span className="studio-label mb-8">The Specialization</span>
               <h2 className="studio-heading text-[clamp(44px,6vw,84px)] mb-12">THE <br /> STUDIO <br /> FOCUS</h2>
               <p className="text-text-secondary text-[15px] font-body leading-relaxed max-w-[280px]">
                  Bespoke post-production services focused on short-form cinema and the independent music scene.
               </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20">
               {services.map((service, i) => (
                   <motion.div 
                       key={service.title}
                       initial={{ opacity: 0, y: 30 }}
                       whileInView={{ opacity: 1, y: 0 }}
                       viewport={{ once: true }}
                       transition={{ delay: i * 0.1, duration: 1, ease: [0.33, 1, 0.68, 1] }}
                       className="group"
                   >
                       <div className="flex items-center gap-6 mb-8 text-blue-primary group-hover:text-white transition-colors duration-500">
                           <span className="text-[10px] font-bold font-heading opacity-50">{service.num}</span>
                           <div className="p-4 rounded-full bg-white/5 border border-white/5 group-hover:bg-blue-primary/20 group-hover:border-blue-primary/30 transition-all duration-700">
                               {service.icon}
                           </div>
                       </div>
                       <h3 className="studio-heading text-2xl mb-4 group-hover:translate-x-2 transition-transform duration-700">{service.title}</h3>
                       <p className="text-text-tertiary text-sm leading-relaxed max-w-sm group-hover:text-text-secondary transition-colors duration-700">
                           {service.description}
                       </p>
                   </motion.div>
               ))}
           </div>
        </div>
      </div>
    </section>
  )
}
