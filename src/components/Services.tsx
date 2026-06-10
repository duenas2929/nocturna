import { Feather, Monitor, Shield, Diamond, Check, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { ServiceItem } from '../types';
import { SERVICES_ITEMS } from '../data';

interface ServicesProps {
  onOpenOrderModal: (serviceId?: string) => void;
}

export default function Services({ onOpenOrderModal }: ServicesProps) {
  // Helpers to render the corresponding icon
  const renderIcon = (iconName: string) => {
    const props = { className: "w-5 h-5 text-purple-400 group-hover:text-purple-300 transition-colors" };
    switch (iconName) {
      case 'feather':
        return <Feather {...props} />;
      case 'monitor':
        return <Monitor {...props} />;
      case 'shield':
        return <Shield {...props} />;
      case 'diamond':
        return <Diamond {...props} />;
      default:
        return <Sparkles {...props} />;
    }
  };

  return (
    <section id="servicios" className="py-20 bg-[#04020a] relative border-b border-purple-500/10">
      {/* Background radial effects */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-purple-900/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <span className="text-[9px] font-bold tracking-widest uppercase text-purple-400 font-sans">
            SERVICIOS PREMIUM
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-white uppercase">
            SOLUCIONES CREATIVAS
          </h2>
          <div className="w-10 h-0.5 bg-purple-500 mx-auto rounded-full" />
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES_ITEMS.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-xl bg-[#090616]/40 border border-white/[0.06] hover:border-[#a855f7]/30 transition-all duration-300 shadow-md text-left backdrop-blur-sm"
            >
              {/* Card top border accent glow on hover */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-t-xl" />

              <div className="space-y-5">
                {/* Icon wrapper */}
                <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-purple-950/20 border border-purple-500/10 group-hover:border-purple-500/40 transition-colors">
                  {renderIcon(service.iconName)}
                </div>

                {/* Service Meta info */}
                <div className="space-y-1.5">
                  <h3 className="font-display font-extrabold text-sm text-white uppercase tracking-wider group-hover:text-purple-300 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    {service.description}
                  </p>
                </div>

                {/* Bullets feature list */}
                <ul className="space-y-2 pt-2 border-t border-purple-950/20">
                  {service.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2 text-[11px] text-gray-300 hover:text-white transition-colors">
                      <Check className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action and pricing block */}
              <div className="pt-5 mt-5 border-t border-purple-950/20 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono font-bold tracking-widest text-[#a855f7]">
                    COSTO BASE
                  </span>
                  <span className="text-[10px] font-display font-bold text-purple-300 bg-purple-950/20 px-2.5 py-1 rounded border border-purple-500/15">
                    {service.priceLabel}
                  </span>
                </div>

                <button
                  onClick={() => onOpenOrderModal(service.id)}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#0d0a1b] hover:bg-purple-950/40 text-gray-200 hover:text-white border border-purple-500/15 hover:border-purple-500/35 text-[10px] font-display font-bold tracking-widest text-center transition-all duration-300 uppercase cursor-pointer"
                >
                  CONTRATAR SERVICIO
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
