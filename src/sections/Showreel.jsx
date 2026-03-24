export default function Showreel() {
  return (
    <section id="showreel" className="relative py-32 bg-bg overflow-hidden border-t border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="max-w-[700px]">
            <span className="studio-label mb-6">Recent Release</span>
            <h2 className="studio-heading text-[clamp(44px,7vw,96px)] mb-8 uppercase">
              VVID <br /> OFFICIAL <br /> TRAILER
            </h2>
          </div>
          <div className="max-w-[320px] pb-4">
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              Our latest exploration in visual rhythm and storytelling. Directly from our editing suite.
            </p>
          </div>
        </div>
      </div>

      <div className="relative w-full aspect-video bg-bg overflow-hidden border-y border-white/5 group">
        <iframe 
           className="w-full h-full object-cover opacity-80"
           src="https://www.youtube.com/embed/HgiBpSDMRdM?autoplay=0&controls=1&rel=0&modestbranding=1" 
           title="Featured Project" 
           frameBorder="0" 
           allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
           allowFullScreen
        />
        <div className="absolute inset-0 pointer-events-none radial-vignette opacity-40" />
      </div>
    </section>
  )
}
