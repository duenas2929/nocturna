import { useState } from 'react';
import { Eye, ArrowRight, X, Clock, HelpCircle, Monitor, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PortfolioItem } from '../types';
import { PORTFOLIO_ITEMS } from '../data';

interface PortfolioProps {
  onOpenOrderModal: (serviceId?: string) => void;
}

export default function Portfolio({ onOpenOrderModal }: PortfolioProps) {
  const [activeTab, setActiveTab] = useState<'todos' | 'ilustraciones' | 'manga' | 'banners' | 'logos'>('todos');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const tabs = [
    { id: 'todos', name: 'TODOS' },
    { id: 'ilustraciones', name: 'ILUSTRACIONES' },
    { id: 'manga', name: 'MANGA / B&W' },
    { id: 'banners', name: 'BANNERS / STREAMERS' },
    { id: 'logos', name: 'LOGOS / BRANDING' },
  ];

  const filteredItems = PORTFOLIO_ITEMS.filter((item) => {
    if (activeTab === 'todos') return true;
    return item.category === activeTab;
  });

  // Map category to estimated services to prepopulate Order Modal
  const getMappedServiceId = (category: string) => {
    if (category === 'ilustraciones' || category === 'manga') return 's1';
    if (category === 'banners') return 's2';
    if (category === 'logos') return 's3';
    return undefined;
  };

  return (
    <section id="portafolio" className="py-20 bg-[#04020a] relative border-b border-purple-500/10">
      {/* Background neon elements */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-purple-900/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Section Header */}
        <div id="portfolio-header" className="space-y-2 mb-10">
          <span className="text-[9px] font-bold tracking-widest uppercase text-purple-400 font-sans">
            GALERÍA DE TRABAJOS
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-white uppercase flex items-center justify-center gap-2">
            PORTAFOLIO SELECCIONADO
          </h2>
          <div className="w-10 h-0.5 bg-purple-500 mx-auto rounded-full" />
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12 px-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              id={`portfolio-tab-${tab.id}`}
              onClick={() => setActiveTab(tab.id as any)}
              className={`text-[9px] font-display font-bold tracking-widest px-4.5 py-2.5 rounded-lg border transition-all duration-300 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-purple-600 text-white border-purple-500/30'
                  : 'bg-[#0d0a1b] text-gray-400 border-purple-950/40 hover:text-white hover:border-[#a855f7]/30'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedItem(item)}
                className="group relative rounded-xl overflow-hidden bg-[#090616]/60 border border-white/[0.06] hover:border-[#a855f7]/30 transition-all duration-300 cursor-pointer shadow-md h-64 sm:h-72 flex flex-col"
              >
                {/* Image Section */}
                <div className="relative flex-1 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04020a] via-transparent to-transparent opacity-85 z-10" />
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transform group-hover:scale-104 transition-transform duration-500"
                  />
                  
                  {/* Category Stamp Badge */}
                  <span className="absolute bottom-3 left-3 z-20 text-[8px] font-mono font-bold tracking-widest text-[#dfbfff] bg-purple-950/60 px-2 py-0.5 rounded border border-purple-500/10 uppercase">
                    {item.badge}
                  </span>

                  {/* Hover visual overlay */}
                  <div className="absolute inset-0 bg-purple-950/25 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center z-15">
                    <div className="p-2.5 bg-purple-600 rounded-full text-white transform scale-90 group-hover:scale-100 transition-all duration-300 shadow-md">
                      <Eye className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Info Bar at bottom */}
                <div className="p-4 bg-[#090616]/90 border-t border-purple-950/20 relative z-10 flex items-center justify-between">
                  <div className="text-left">
                    <h3 className="font-display font-extrabold text-xs uppercase tracking-wide text-white group-hover:text-purple-300 transition-colors truncate w-40">
                      {item.title}
                    </h3>
                    <p className="font-mono text-[8px] text-gray-500 mt-0.5">
                      {item.specs.client}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-purple-500 transform group-hover:translate-x-0.5 transition-transform" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Footer Link / View All */}
        <div className="mt-12">
          <button
            onClick={() => onOpenOrderModal()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0d0a1b] hover:bg-purple-950/40 text-purple-300 hover:text-purple-200 font-display font-bold text-[9px] tracking-widest uppercase border border-purple-500/15 hover:border-purple-500/35 transition-all duration-300 cursor-pointer"
          >
            VER TODO EL PORTAFOLIO <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Lightbox / Details Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="absolute inset-0 bg-[#04010a]/90 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl bg-[#090518] rounded-2xl border border-purple-500/20 overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.15)] z-10 grid grid-cols-1 md:grid-cols-12"
            >
              <button
                id="close-lightbox"
                className="absolute top-4 right-4 z-40 p-2 rounded-lg bg-[#05020d]/80 text-gray-400 hover:text-white border border-purple-950/40 hover:border-purple-700/60 transition-all"
                onClick={() => setSelectedItem(null)}
                aria-label="Cerrar ventana"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Graphic Left */}
              <div className="md:col-span-7 bg-black min-h-[250px] md:h-full relative overflow-hidden flex items-center">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center max-h-[480px] md:max-h-none"
                />
              </div>

              {/* Specs & Description Right */}
              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6 text-left">
                <div className="space-y-4">
                  <span className="inline-block text-[8px] font-mono font-bold tracking-widest text-purple-400 uppercase bg-purple-950/30 border border-purple-500/25 px-2.5 py-1 rounded">
                    {selectedItem.categoryLabel}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-white tracking-tight">
                    {selectedItem.title}
                  </h3>

                  <p className="text-xs text-gray-300 font-sans leading-relaxed">
                    {selectedItem.description}
                  </p>

                  {/* Project Metadata metrics */}
                  <div className="pt-4 border-t border-purple-950/40 space-y-3">
                    <div className="flex items-center gap-2.5 text-xs">
                      <HelpCircle className="w-4 h-4 text-purple-400 shrink-0" />
                      <span className="text-gray-400">Cliente:</span>
                      <span className="text-gray-200 font-medium font-sans">{selectedItem.specs.client}</span>
                    </div>

                    <div className="flex items-center gap-2.5 text-xs">
                      <Monitor className="w-4 h-4 text-purple-400 shrink-0" />
                      <span className="text-gray-400">Software:</span>
                      <span className="text-gray-200 font-medium font-sans">{selectedItem.specs.software}</span>
                    </div>

                    <div className="flex items-center gap-2.5 text-xs">
                      <Clock className="w-4 h-4 text-purple-400 shrink-0" />
                      <span className="text-gray-400">Esfuerzo:</span>
                      <span className="text-gray-200 font-mono font-semibold text-[11px]">{selectedItem.specs.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Primary CTA button inside Lightbox */}
                <div className="pt-4 border-t border-purple-950/40 flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      setSelectedItem(null);
                      onOpenOrderModal(getMappedServiceId(selectedItem.category));
                    }}
                    className="w-full flex items-center justify-center gap-2.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-sans font-semibold text-xs py-3 rounded-lg border border-purple-400/20 shadow-lg tracking-wide transition-all duration-300"
                  >
                    <Sparkles className="w-4 h-4" />
                    Quiero un diseño similar
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
