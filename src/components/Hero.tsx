import React from 'react';
import { Sparkles, Calendar, Award, ThumbsUp, CheckCircle, Twitch, Instagram, Youtube, Mail } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenOrderModal: () => void;
  heroImage: string;
}

export default function Hero({ onOpenOrderModal, heroImage }: HeroProps) {
  // SVG for TikTok (since standard lucide version can vary)
  const TikTokIcon = () => (
    <svg
      className="w-5 h-5"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.11-1.47-.17-.12-.32-.26-.47-.39-.08 1.93-.04 3.86-.03 5.79 0 1.25-.2 2.53-.78 3.63-.52 1.05-1.39 1.95-2.46 2.47-1.12.55-2.39.77-3.64.67-1.57-.1-3.11-.8-4.14-2.01-1.07-1.22-1.54-2.89-1.42-4.5.15-1.74 1.09-3.37 2.61-4.22.95-.54 2.04-.84 3.14-.86v4.07c-.42.01-.84.1-1.22.3-.61.32-1.05.92-1.15 1.61-.13.88.3 1.79 1.07 2.21.6.34 1.33.39 1.97.12.72-.3 1.21-1 1.21-1.79V.02z" />
    </svg>
  );

  const handleScrollToPortafolio = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('portafolio');
    if (element) {
      try {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      } catch (err) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const offsetPosition = elementPosition - offset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <section id="inicio" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-[#04020a]">
      {/* Background ambient neon orbs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-purple-900/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-600/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero text Left */}
          <div className="lg:col-span-7 space-y-7 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-bold tracking-widest uppercase bg-purple-950/20 text-purple-300 border border-purple-500/10">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                Nocturna Creative Studio
              </span>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-[1.1]">
                Ilustración Digital &
                <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-purple-300 uppercase select-none">
                  Streamer Design
                </span>
              </h1>

              <p className="max-w-xl text-sm text-gray-400 font-sans leading-relaxed pt-1">
                Servicios profesionales de diseño e ilustración premium para streamers y creadores de contenido. Creamos identidades visuales memorables, detalladas y duradoras para dar vida a tu canal.
              </p>
            </motion.div>

            {/* Actions Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4"
            >
              <a
                href="#portafolio"
                onClick={handleScrollToPortafolio}
                className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-display font-bold text-xs tracking-widest px-6 py-3.5 rounded-lg transition-all duration-300 border border-purple-500/20 text-center cursor-pointer shadow-md"
              >
                <Sparkles className="w-3.5 h-3.5" />
                VER PORTAFOLIO
              </a>

              <button
                onClick={onOpenOrderModal}
                className="flex items-center justify-center gap-2 bg-[#0c0918] hover:bg-purple-950/40 text-gray-100 font-display font-bold text-xs tracking-widest px-6 py-3.5 rounded-lg transition-all duration-300 border border-purple-500/15 hover:border-purple-500/35 text-center cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5 text-purple-400" />
                SOLICITAR PROYECTO
              </button>
            </motion.div>

            {/* Social Medias */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-3 pt-3"
            >
              {[
                { icon: <Twitch className="w-4 h-4" />, href: 'https://twitch.tv', label: 'Twitch', color: 'hover:text-purple-400' },
                { icon: <Instagram className="w-4 h-4" />, href: 'https://instagram.com', label: 'Instagram', color: 'hover:text-purple-300' },
                { icon: <TikTokIcon />, href: 'https://tiktok.com', label: 'TikTok', color: 'hover:text-purple-400' },
                { icon: <Youtube className="w-4 h-4" />, href: 'https://youtube.com', label: 'YouTube', color: 'hover:text-red-400' },
                { icon: <Mail className="w-4 h-4" />, href: 'mailto:contacto@nocturnastudio.com', label: 'Email', color: 'hover:text-purple-300' },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className={`flex items-center justify-center w-9 h-9 rounded-lg bg-[#0c0918] border border-purple-950/30 text-gray-400 transition-all duration-300 ${item.color} hover:border-purple-500/20 hover:bg-purple-950/10 hover:-translate-y-0.5 shadow-sm`}
                >
                  {item.icon}
                </a>
              ))}
            </motion.div>
          </div>

          {/* Hero Illustration Right */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-[400px] aspect-[4/3] sm:aspect-square lg:aspect-[3/4]"
            >
              {/* Outer frame/ring decoration */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-purple-500/10 via-indigo-500/10 to-purple-500/5 opacity-40 blur-sm pointer-events-none" />
              
              {/* Floating inner image container */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                className="w-full h-full relative rounded-xl overflow-hidden border border-purple-500/10 bg-[#0d0720]"
              >
                {/* Visual vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#04020a] via-transparent to-transparent z-10 pointer-events-none" />
                <img
                  src={heroImage}
                  alt="Nocturna Studio Illustrative Artwork"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transform scale-102 hover:scale-104 transition-transform duration-700"
                />
              </motion.div>
            </motion.div>
          </div>

        </div>

        {/* Stats Counter Row */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5 }}
          id="metric-stats-bar"
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 px-4 py-6 rounded-xl bg-[#090518]/30 border border-purple-500/10 shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-md"
        >
          {[
            { value: '150+', label: 'PROYECTOS ENTREGADOS', icon: <Award className="w-4.5 h-4.5 text-purple-400" /> },
            { value: '24-48h', label: 'RESPUESTA ESTIMADA', icon: <Calendar className="w-4.5 h-4.5 text-purple-400" /> },
            { value: '98%', label: 'ÍNDICE DE CONVENIO', icon: <ThumbsUp className="w-4.5 h-4.5 text-purple-400" /> },
            { value: '100%', label: 'GARANTÍA DE AUTOR', icon: <CheckCircle className="w-4.5 h-4.5 text-purple-400" /> },
          ].map((stat, i) => (
            <div
              key={i}
              className={`flex items-center gap-3.5 px-4 py-2 ${
                i !== 3 ? 'md:border-r border-purple-950/30' : ''
              } text-left`}
            >
              <div className="p-2 rounded-lg bg-purple-950/10 border border-purple-500/10 shrink-0">
                {stat.icon}
              </div>
              <div>
                <div className="font-mono text-xl font-bold text-white tracking-tight leading-none">
                  {stat.value}
                </div>
                <div className="text-[9px] font-sans font-semibold text-gray-500 uppercase tracking-widest mt-1">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
