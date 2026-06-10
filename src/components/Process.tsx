import { ArrowRight, HelpCircle, Palette, Sparkles, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { WORKFLOW_LABELS } from '../data';

export default function Process() {
  return (
    <section id="proceso" className="py-20 bg-[#04020a] relative border-b border-purple-500/10">
      {/* Background spotlights */}
      <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-purple-900/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <span className="text-[9px] font-bold tracking-widest uppercase text-purple-400 font-sans">
            METODOLOGÍA DE TRABAJO
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-white uppercase">
            NUESTRO PROCESO
          </h2>
          <div className="w-10 h-0.5 bg-purple-500 mx-auto rounded-full" />
        </div>

        {/* Process Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {/* Connecting dashed line - Desktop only */}
          <div className="hidden lg:block absolute top-[44px] left-[15%] right-[15%] h-[1px] border-t border-dashed border-purple-500/15 z-0" />

          {WORKFLOW_LABELS.map((step, idx) => (
            <motion.div
              key={step.stepNumber}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group relative bg-[#090616]/40 border border-white/[0.06] hover:border-[#a855f7]/30 rounded-xl p-6 sm:p-7 text-left transition-all duration-300 z-10 shadow-md backdrop-blur-sm"
            >
              {/* Step number stamp */}
              <div className="flex items-center justify-between mb-5">
                <span className="font-mono text-2xl font-black text-transparent bg-clip-text bg-gradient-to-tr from-purple-400 to-purple-200 select-none tracking-tight">
                  {step.stepNumber}
                </span>

                {/* Duration indicator */}
                <span className="text-[8px] font-mono font-bold tracking-widest text-[#dfbfff] bg-purple-950/35 px-2 py-0.5 rounded border border-purple-500/10 uppercase">
                  {step.duration}
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-xs text-white group-hover:text-purple-300 transition-colors uppercase tracking-wider">
                  {step.title}
                </h3>
                <p className="text-[11px] text-gray-400 leading-relaxed font-sans">
                  {step.description}
                </p>
              </div>

              {/* Little corner decor arrow */}
              <div className="absolute bottom-4 right-4 text-purple-950 group-hover:text-purple-500/50 transition-colors duration-300">
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action guidelines tip boxes */}
        <div className="mt-12 p-4 rounded-lg bg-purple-950/5 border border-purple-500/10 max-w-2xl mx-auto flex items-start gap-3 text-left">
          <HelpCircle className="w-4.5 h-4.5 text-purple-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-[10px] font-display font-bold text-white tracking-widest uppercase">
              REVISIONES DE ESTRUCTURA SIN LIMITACIONES EN ETAPA DE BOCETO
            </h4>
            <p className="text-[10px] text-gray-400 font-sans mt-1 leading-relaxed">
              Trabajamos contigo de cerca. En la fase de Boceto Inicial, podemos realizar todos los ajustes de concepto y poses estructuradas de manera gratuita para asegurar la dirección correcta antes de la renderización final.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
