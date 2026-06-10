import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show the speech bubble tooltip after 2.5 seconds to catch attention
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  const whatsappUrl = "https://wa.me/573043520732?text=Hola%20Nocturna%20Studio!%20Me%20interesa%20solicitar%20un%20dise%C3%B1o%20para%20mi%20canal.";

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
      
      {/* Balloon Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="pointer-events-auto bg-[#0d0725]/95 border border-purple-500/30 p-2.5 px-4.5 rounded-xl shadow-2xl flex flex-col items-end text-right max-w-[190px] relative"
          >
            {/* Tiny arrow pointing from bubble */}
            <div className="absolute right-6 -bottom-1.5 w-3 h-3 bg-[#0d0725] border-r border-b border-purple-500/30 rotate-45" />

            <button
               onClick={() => setShowTooltip(false)}
               className="absolute top-1 right-1.5 text-gray-400 hover:text-white text-[9px] font-mono leading-none"
               aria-label="Cerrar tooltip"
            >
              ×
            </button>

            <span className="text-[10px] sm:text-[11px] font-display font-bold text-white leading-normal pr-1.5 pt-0.5">
              ¿Tienes una idea?
            </span>
            <span className="text-[9px] text-[#ccabff] font-sans leading-tight pr-1.5 pb-0.5">
              ¡Hablemos por WhatsApp!
            </span>

            {/* Little playful vector curve arrow indicating button location */}
            <div className="text-purple-400 mt-1 self-center pr-2">
              <svg className="w-6 h-3 animate-pulse" fill="none" viewBox="0 0 24 12" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1C3.5 6 9 10 14 10.5C18.5 11 20 6.5 22 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="3 3"/>
                <path d="M19 5L22.5 3.5L22 7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main WhatsApp CTA Trigger */}
      <motion.a
        id="floating-whatsapp-trigger"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Nocturna Studio on WhatsApp"
        initial={{ scale: 0, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', damping: 15, stiffness: 300, delay: 0.5 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="pointer-events-auto relative flex items-center justify-center w-14 h-14 bg-[#25d366] rounded-full text-white shadow-[0_0_25px_rgba(37,211,102,0.45)] hover:shadow-[0_0_35px_rgba(37,211,102,0.7)] group overflow-hidden"
      >
        {/* Halo neon circle glowing pulsing backdrop */}
        <div className="absolute inset-0 bg-[#25d366]/40 blur-md rounded-full animate-ping pointer-events-none opacity-40" />

        {/* Floating gradient layer on hover */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#128c7e] to-[#25d366] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* WhatsApp Vector Icon Logo */}
        <svg
          className="w-7 h-7 relative z-10 filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.15)] group-hover:rotate-12 transition-transform duration-300"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.062 5.248 5.313 0 11.783 0c3.137.001 6.086 1.222 8.3 3.442 2.215 2.22 3.434 5.171 3.434 8.312-.005 6.536-5.257 11.783-11.73 11.783-2.002-.001-3.973-.513-5.712-1.488L0 24zm6.59-4.846c1.6.95 3.197 1.455 4.793 1.457 5.277 0 9.585-4.293 9.588-9.569.002-2.557-.992-4.959-2.798-6.766C16.421 2.453 14.027 1.46 11.482 1.46c-5.277 0-9.58 4.293-9.584 9.569-.001 1.678.441 3.29 1.278 4.713l-.974 3.565 3.65-.953zM15.486 12.83c-.266-.134-1.579-.78-1.821-.869-.243-.089-.419-.133-.595.133-.178.267-.687.87-.842 1.047-.154.178-.31.199-.576.066-.266-.134-1.127-.417-2.146-1.328-.793-.707-1.326-1.581-1.483-1.847-.156-.267-.017-.412.117-.544.12-.119.266-.31.399-.465.132-.156.177-.267.266-.445.089-.178.044-.334-.022-.468-.067-.133-.595-1.433-.815-1.966-.214-.518-.45-.447-.62-.456-.159-.008-.344-.01-.529-.01-.186 0-.488.07-.743.344-.256.267-.978.956-.978 2.333s1.002 2.709 1.14 2.893c.14.185 1.97 3.01 4.773 4.22.666.288 1.186.46 1.591.589.67.213 1.28.183 1.762.111.537-.08 1.579-.645 1.8-.1237.221-.607.221-1.127.155-1.22-.066-.093-.243-.133-.509-.267z"/>
        </svg>
      </motion.a>
    </div>
  );
}
