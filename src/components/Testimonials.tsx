import { Star, MessageSquareCode, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { STREAMER_TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-20 bg-[#04020a] relative border-b border-purple-500/10">
      {/* Background neon elements */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-purple-900/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Header */}
        <div id="testimonials-header" className="space-y-2 mb-12">
          <span className="text-[9px] font-bold tracking-widest uppercase text-purple-400 font-sans">
            RESEÑAS DE LA COMUNIDAD
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-white uppercase col-span-3">
            CLIENTES FELICES
          </h2>
          <div className="w-10 h-0.5 bg-purple-500 mx-auto rounded-full" />
        </div>

        {/* Testimonials cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {STREAMER_TESTIMONIALS.map((test, index) => (
            <motion.div
              key={test.id}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-xl bg-[#090616]/40 border border-white/[0.06] hover:border-[#a855f7]/30 transition-all duration-300 shadow-md text-left backdrop-blur-sm"
            >
              {/* Background decorative quote icon */}
              <div className="absolute top-6 right-6 text-purple-950/20 group-hover:text-purple-500/10 transition-colors pointer-events-none">
                <Quote className="w-11 h-11" />
              </div>

              <div className="space-y-4">
                {/* Stars indicators */}
                <div className="flex gap-1">
                  {Array.from({ length: test.rating }).map((_, rIdx) => (
                    <Star key={rIdx} className="w-3.5 h-3.5 text-purple-400 fill-purple-400" />
                  ))}
                </div>

                {/* Actual feedback comment */}
                <p className="text-xs text-gray-300 font-sans leading-relaxed italic">
                  "{test.comment}"
                </p>
              </div>

              {/* Client info profile */}
              <div className="pt-5 mt-5 border-t border-purple-950/25 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg overflow-hidden border border-purple-500/20 shrink-0">
                    <img
                      src={test.avatarUrl}
                      alt={test.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-xs text-white uppercase tracking-wider">
                      {test.name}
                    </h3>
                    <p className="font-mono text-[9px] text-purple-300 transition-colors hover:text-white">
                      <a href={`https://${test.handle}`} target="_blank" rel="noopener noreferrer">
                        {test.handle}
                      </a>
                    </p>
                  </div>
                </div>

                {/* Tags lists */}
                <div className="hidden sm:flex flex-col gap-1 items-end">
                  {test.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[8px] font-mono font-medium tracking-tight bg-purple-950/30 text-[#ccabff] border border-purple-900/40 px-2 py-0.5 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick streaming client note */}
        <div className="mt-12 flex items-center justify-center gap-2 text-[10px] text-gray-500 font-mono text-center">
          <MessageSquareCode className="w-3.5 h-3.5 text-purple-400" />
          <span>Diseño de autor para creadores de Twitch, YouTube, Kick y VTubers globales.</span>
        </div>

      </div>
    </section>
  );
}
