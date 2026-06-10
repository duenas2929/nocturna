import { ArrowUp, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#04020a] border-t border-white/[0.06] py-12 relative overflow-hidden">
      
      {/* Background ambient light */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-80 h-44 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        
        {/* Left trademark branding */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 justify-center md:justify-start">
            <span className="font-display font-black text-sm tracking-widest text-white">
              NOCTURNA <span className="text-purple-400">STUDIO</span>
            </span>
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
          </div>
          <p className="text-[10px] text-gray-500 font-sans">
            © {new Date().getFullYear()} Nocturna Studio. Todos los derechos reservados.
          </p>
        </div>

        {/* Center credits info */}
        <div className="text-[10px] text-gray-400 font-sans max-w-sm leading-relaxed">
          Diseñado y codificado con esmero profesional. Todas las ilustraciones son propiedad registrada de sus respectivos creadores.
        </div>

        {/* Right Scroll to Top handler */}
        <motion.button
          id="scroll-to-top-footer"
          onClick={scrollToTop}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 rounded-xl bg-purple-950/45 border border-purple-500/25 text-purple-400 hover:text-purple-300 transition-colors cursor-pointer shadow-md flex items-center justify-center"
          aria-label="Volver arriba"
        >
          <ArrowUp className="w-4 h-4" />
        </motion.button>

      </div>
    </footer>
  );
}
