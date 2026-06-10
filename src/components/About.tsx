import { ShieldCheck, Flame, Palette, Sparkles, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const qualities = [
    {
      icon: <Palette className="w-4.5 h-4.5 text-purple-400" />,
      title: 'Identidad Distintiva',
      desc: 'Composiciones con una cuidada dirección de arte, balance de color óptimo y alta recordabilidad visual.',
    },
    {
      icon: <Flame className="w-4.5 h-4.5 text-purple-400" />,
      title: 'Branding para Creadores',
      desc: 'Personalización rigurosa de marca en coherencia estética con la personalidad y metas de cada Vtuber y Streamer.',
    },
    {
      icon: <ShieldCheck className="w-4.5 h-4.5 text-purple-400" />,
      title: 'Tiempos de Entrega Rigurosos',
      desc: 'Plazos de entrega optimizados y seriedad corporativa certificada en cada fase del proyecto.',
    },
  ];

  return (
    <section id="sobre-mi" className="py-20 bg-[#04020a] relative overflow-hidden border-b border-purple-500/10">
      {/* Light highlights */}
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-purple-900/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block - Artist Visual Box */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, x: -15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative w-full max-w-[360px] aspect-[5/6] bg-[#090616]/40 rounded-2xl border border-white/[0.07] p-6 overflow-hidden group hover:border-[#a855f7]/30 transition-all duration-300 shadow-xl backdrop-blur-md"
            >
              {/* Outer grid decor */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#11072a_1px,transparent_1px),linear-gradient(to_bottom,#11072a_1px,transparent_1px)] bg-[size:32px_32px] opacity-15" />
              
              {/* Card visual inside */}
              <div className="relative z-10 h-full flex flex-col justify-between text-left space-y-6">
                
                {/* Stamp */}
                <div className="flex justify-between items-center">
                  <span className="text-[8px] font-mono font-bold tracking-widest text-purple-300 bg-purple-950/20 border border-purple-500/10 px-2.5 py-1 rounded">
                    EST. 2023
                  </span>
                  <div className="flex gap-1.5 animate-pulse">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-300" />
                  </div>
                </div>

                {/* Main Avatar Illustration Concept */}
                <div className="flex-1 w-full flex items-center justify-center p-4 relative">
                  <div className="absolute w-32 h-32 rounded-full bg-purple-600/5 blur-xl pointer-events-none" />
                  <div className="w-24 h-24 rounded-full border border-purple-500/15 overflow-hidden flex items-center justify-center bg-purple-950/10 shadow-[0_0_20px_rgba(168,85,247,0.05)] relative">
                    {/* Centered stylized avatar text */}
                    <span className="font-display font-black text-2xl text-transparent bg-clip-text bg-gradient-to-tr from-purple-400 to-purple-200 transform group-hover:scale-105 transition-all duration-500 select-none">
                      NS
                    </span>
                  </div>
                </div>

                {/* Short statistics inside card */}
                <div className="pt-4 border-t border-purple-950/30 grid grid-cols-2 gap-4">
                  <div>
                    <div className="font-mono text-base font-bold text-white leading-none">3+ Años</div>
                    <div className="text-[8px] font-mono tracking-wider text-gray-500 uppercase mt-1">Experiencia digital</div>
                  </div>
                  <div>
                    <div className="font-mono text-base font-bold text-white leading-none">CSP / Suite</div>
                    <div className="text-[8px] font-mono tracking-wider text-gray-500 uppercase mt-1">Software Principal</div>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

          {/* Right Block - Description / Backstory */}
          <div className="lg:col-span-7 space-y-7 text-left">
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <span className="text-[9px] font-bold tracking-widest uppercase text-purple-400 font-sans block">
                  Cultura de Diseño & Precision
                </span>
                <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-white uppercase">
                  SOBRE NOCTURNA
                </h2>
                <div className="w-10 h-0.5 bg-purple-500 rounded-full" />
              </div>

              <div className="space-y-3.5 text-sm text-gray-400 font-sans leading-relaxed pt-1">
                <p>
                  Hola! Soy la directora creativa de <strong className="text-purple-300 font-semibold">Nocturna Studio</strong>. Me especializo en forjar identidades visuales memorables, elegantes y profesionales mediante diseño digital e ilustración de autor.
                </p>
                <p>
                  Cada diseño, isotipo y banner se elabora mediante un proceso metódico que respeta la coherencia de marca, logrando que el canal destaque en plataformas competitivas con un lenguaje estético sumamente profesional.
                </p>
              </div>
            </motion.div>

            {/* Quality list checkmarks */}
            <div className="space-y-3.5 max-w-lg">
              {qualities.map((q, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="flex gap-4 p-4 rounded-xl bg-purple-950/5 border border-purple-950/20 hover:border-purple-500/15 transition-all duration-300"
                >
                  <div className="p-2 rounded-lg bg-purple-950/10 border border-purple-500/10 shrink-0 self-start">
                    {q.icon}
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-xs text-white uppercase tracking-wider flex items-center gap-1.5">
                      {q.title}
                    </h3>
                    <p className="text-[11px] text-gray-500 mt-1 font-sans leading-relaxed">
                      {q.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="pt-1 flex items-center gap-1.5 text-[10px] text-gray-500">
              <Heart className="w-3.5 h-3.5 text-purple-500 fill-purple-500/30 animate-pulse" />
              <span>Garantía de autor firmada en cada pieza de diseño.</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
