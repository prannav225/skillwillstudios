import { AnimatePresence, motion } from "framer-motion";
import { Instagram, Mail, MessageCircle, Send } from "lucide-react";
import { useState } from "react";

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

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section
      id="contact"
      className="relative py-64 bg-bg overflow-hidden border-t border-white/5"
    >
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div>
          <span className="studio-label mb-12">New Collaborations</span>
          <h2 className="studio-heading text-[clamp(44px,8vw,120px)] mb-16 leading-[0.85] tracking-tight">
            LET&apos;S <br /> CREATE <br />{" "}
            <span className="text-blue-primary italic">SOMETHING.</span>
          </h2>

          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[10px] tracking-widest text-blue-primary hover:text-white transition-all duration-500 group no-underline"
              >
                <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-blue-primary/20 group-hover:border-blue-primary/30 transition-all">
                  {social.icon}
                </div>
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="p-12 md:p-16 bg-neutral-900/40 border border-blue-primary/30 rounded-3xl text-center"
              >
                <span className="text-4xl mb-6 block">✓</span>
                <h3 className="studio-heading text-2xl mb-4 text-white">
                  MESSAGE SENT
                </h3>
                <p className="text-text-tertiary text-sm">
                  We will respond within 24 hours.
                </p>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-8 p-8 md:p-12 studio-card bg-neutral-900/20"
              >
                <div className="space-y-2">
                  <label className="studio-label text-[8px] opacity-40 ml-1">
                    FULL NAME
                  </label>
                  <input
                    type="text"
                    placeholder="Your name"
                    required
                    className="w-full bg-transparent border-b border-white/10 py-3 text-lg font-body text-white outline-none focus:border-blue-primary transition-all duration-500 rounded-none"
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="studio-label text-[8px] opacity-40 ml-1">
                    WORK EMAIL
                  </label>
                  <input
                    type="email"
                    placeholder="you@domain.com"
                    required
                    className="w-full bg-transparent border-b border-white/10 py-3 text-lg font-body text-white outline-none focus:border-blue-primary transition-all duration-500 rounded-none"
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="studio-label text-[8px] opacity-40 ml-1">
                    ABOUT PROJECT
                  </label>
                  <textarea
                    placeholder="Brief your project details..."
                    rows={4}
                    className="w-full bg-transparent border-b border-white/10 py-3 text-lg font-body text-white outline-none focus:border-blue-primary transition-all duration-500 resize-none rounded-none"
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                  />
                </div>

                <button
                  type="submit"
                  className="studio-button w-full justify-center group"
                >
                  Send Inquiry
                  <Send
                    size={14}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
