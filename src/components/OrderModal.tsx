import { useState, useEffect, FormEvent } from 'react';
import { X, Sparkles, Check, Info, HelpCircle, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES_ITEMS } from '../data';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedServiceId?: string;
}

export default function OrderModal({ isOpen, onClose, selectedServiceId }: OrderModalProps) {
  const [serviceId, setServiceId] = useState(selectedServiceId || 's1');
  const [addons, setAddons] = useState<string[]>([]);
  const [clientNick, setClientNick] = useState('');
  const [email, setEmail] = useState('');
  const [requirements, setRequirements] = useState('');
  const [urgency, setUrgency] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [fallbackMailto, setFallbackMailto] = useState('');

  // Sync state with prop updates
  useEffect(() => {
    if (selectedServiceId) {
      setServiceId(selectedServiceId);
    }
  }, [selectedServiceId]);

  const selectedService = SERVICES_ITEMS.find((s) => s.id === serviceId) || SERVICES_ITEMS[0];

  const toggleAddon = (id: string) => {
    if (addons.includes(id)) {
      setAddons(addons.filter((a) => a !== id));
    } else {
      setAddons([...addons, id]);
    }
  };

  const getAddonPrice = (id: string) => {
    switch (id) {
      case 'express': return 15;
      case 'commercial': return 25;
      case 'source': return 20;
      default: return 0;
    }
  };

  // Compute calculated values
  const basePrice = selectedService.priceMin;
  const addonsTotal = addons.reduce((sum, addon) => sum + getAddonPrice(addon), 0);
  const urgencyFee = urgency ? 20 : 0;
  const totalPrice = basePrice + addonsTotal + urgencyFee;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!clientNick || !email) return;

    setIsSubmitting(true);

    const addonsLabels = addons.map((id) => {
      if (id === 'express') return 'Entrega Express 24h (+$15)';
      if (id === 'commercial') return 'Licencia Comercial Completa (+$25)';
      if (id === 'source') return 'Archivos Fuente (+$20)';
      return id;
    }).join(', ') || 'Ninguno';

    const subject = encodeURIComponent(`Nuevo Pedido Nocturna Studio - ${selectedService.title}`);
    const body = encodeURIComponent(
      `Hola Nocturna Studio,\n\n` +
      `Me pongo en contacto para enviar una nueva orden de servicio de diseño anime.\n\n` +
      `----------------------------------------\n` +
      `DETALLES DE LA COTIZACIÓN\n` +
      `----------------------------------------\n` +
      `• Servicio Principal: ${selectedService.title}\n` +
      `• Costo Base: $${selectedService.priceMin} USD\n` +
      `• Extras Seleccionados: ${addonsLabels}\n` +
      `• Prioridad de Entrega Exclusiva: ${urgency ? 'Sí (+$20 USD)' : 'No'}\n` +
      `• TOTAL ESTIMADO: $${selectedService.id === 's4' && addons.length === 0 ? '120+' : totalPrice} USD\n\n` +
      `----------------------------------------\n` +
      `DATOS DE SENDER\n` +
      `----------------------------------------\n` +
      `• Streamer / Nickname: ${clientNick}\n` +
      `• Correo de contacto: ${email}\n` +
      `• Requerimientos especiales:\n${requirements || 'Sin comentarios adicionales.'}\n\n` +
      `----------------------------------------\n` +
      `Enviado desde el portafolio de Nocturna Studio.\n`
    );
    const mailtoUrl = `mailto:camidue21@gmail.com?subject=${subject}&body=${body}`;
    setFallbackMailto(mailtoUrl);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Attempt to open native email client
      window.location.href = mailtoUrl;

      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        // Reset states
        setClientNick('');
        setEmail('');
        setRequirements('');
        setAddons([]);
        setUrgency(false);
        setFallbackMailto('');
      }, 10000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop screen */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#04010a]/90 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-3xl bg-[#090518] rounded-2xl border border-white/[0.08] overflow-hidden shadow-2xl z-10 grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
          >
            {/* Close Top Trigger */}
            <button
              id="close-order-modal"
              className="absolute top-4 right-4 z-40 p-1.5 rounded-lg bg-[#05020d]/80 text-gray-400 hover:text-white border border-purple-950/40 hover:border-purple-700/60 transition-all focus:outline-none cursor-pointer"
              onClick={onClose}
              aria-label="Cerrar modal de pedido"
            >
              <X className="w-4.5 h-4.5" />
            </button>

            {/* Left Column: Cost configuration and summaries */}
            <div className="md:col-span-5 bg-[#05020d]/95 p-6 sm:p-7 flex flex-col justify-between border-r border-[#a855f7]/10 overflow-y-auto">
              <div className="space-y-6 text-left">
                <div className="space-y-1">
                  <span className="text-[8px] font-mono font-bold tracking-widest text-[#cca9ff] uppercase">
                    CONFIGURACIÓN
                  </span>
                  <h3 className="text-sm font-display font-black text-white uppercase tracking-wider">
                    RESUMEN DE COTIZACIÓN
                  </h3>
                </div>

                {/* Service Selector Selector */}
                <div className="space-y-1.5">
                  <label htmlFor="modal-service-select" className="text-[8px] font-mono text-gray-400 uppercase tracking-widest block font-bold">
                    SERVICIO PRINCIPAL
                  </label>
                  <select
                    id="modal-service-select"
                    value={serviceId}
                    onChange={(e) => {
                      setServiceId(e.target.value);
                      // Clear addons on change
                      setAddons([]);
                    }}
                    className="w-full bg-[#0d0a1b]/60 border border-white/[0.08] hover:border-purple-500/30 rounded-lg px-3.5 py-2.5 text-xs text-white focus:outline-none font-sans cursor-pointer"
                  >
                    {SERVICES_ITEMS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Invoiced Features List */}
                <div className="bg-[#090616]/40 p-4 rounded-xl border border-white/[0.06] space-y-2.5">
                  <span className="text-[8px] font-mono tracking-wider font-bold text-gray-500 uppercase">
                    INCLUYE DE FÁBRICA:
                  </span>
                  <ul className="space-y-1.5">
                    {selectedService.features.slice(0, 4).map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-[10px] text-gray-300">
                        <Check className="w-3 h-3 text-purple-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Options / addon checkmarks */}
                <div className="space-y-2.5">
                  <span className="text-[8px] font-mono text-gray-400 uppercase tracking-widest block font-bold">
                    EXTRAS ADICIONALES (OPCIONALES)
                  </span>

                  {[
                    { id: 'express', label: 'Entrega Express 24h', desc: 'Prioridad de cola de producción', price: '+$15' },
                    { id: 'commercial', label: 'Licencia Comercial Completa', desc: 'Para productos monetizables', price: '+$25' },
                    { id: 'source', label: 'Archivos Fuente (.AI / .PSD)', desc: 'Para edición posterior', price: '+$20' },
                  ].map((adv) => {
                    const isChecked = addons.includes(adv.id);
                    return (
                      <div
                        key={adv.id}
                        id={`addon-toggle-${adv.id}`}
                        onClick={() => toggleAddon(adv.id)}
                        className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-200 cursor-pointer ${
                          isChecked
                            ? 'bg-purple-950/20 border-[#a855f7]/30 text-white'
                            : 'bg-[#0d0a1b]/40 border-white/[0.06] text-gray-400 hover:text-gray-200'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-display font-extrabold uppercase tracking-wide transition-colors">
                            {adv.label}
                          </div>
                          <div className="text-[9px] text-gray-500 mt-0.5">{adv.desc}</div>
                        </div>
                        <span className="text-xs font-mono font-bold text-[#cca9ff]">{adv.price}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Invoiced Estimated price bottom block */}
              <div className="pt-5 mt-5 border-t border-white/[0.06] space-y-1.5 text-left">
                <div className="flex justify-between items-baseline">
                  <span className="text-[9px] font-mono tracking-widest uppercase text-gray-400">TOTAL ESTIMADO</span>
                  <div className="text-xl font-mono font-extrabold text-white">
                    ${selectedService.id === 's4' && addons.length === 0 ? '120+' : totalPrice} <span className="text-xs text-purple-400 font-semibold font-sans">USD</span>
                  </div>
                </div>
                <div className="text-[8px] font-sans text-gray-500 leading-normal">
                  *Los valores reflejan cobros netos sugeridos en base a revisiones estándar. Recibirás tu cotización formal firmada vía correo.
                </div>
              </div>
            </div>

            {/* Right Column: User identity info & Briefing */}
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto bg-[#090518]/90">
              <form onSubmit={handleSubmit} className="space-y-4 text-left h-full flex flex-col justify-between">
                
                {/* Form header message */}
                <div className="space-y-4">
                  <div className="flex items-center gap-1.5 text-purple-400">
                    <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                    <span className="text-[9px] font-display font-bold tracking-widest uppercase">
                      COMPLEMENTA TU PEDIDO
                    </span>
                  </div>

                  {/* Nickname and email */}
                  <div className="space-y-3">
                    <div className="space-y-1">
                      <label htmlFor="modal-client-nick" className="block text-[9px] font-mono font-bold text-purple-300 uppercase tracking-wider">
                        Tu Nombre / ID Streamer
                      </label>
                      <input
                        id="modal-client-nick"
                        type="text"
                        required
                        placeholder="Ej. SoraVT"
                        value={clientNick}
                        onChange={(e) => setClientNick(e.target.value)}
                        className="w-full bg-[#0d0a1b]/60 border border-white/[0.08] hover:border-[#a855f7]/30 focus:border-purple-500/80 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="modal-client-email" className="block text-[9px] font-mono font-bold text-purple-300 uppercase tracking-wider">
                        Email de contacto
                      </label>
                      <input
                        id="modal-client-email"
                        type="email"
                        required
                        placeholder="ejemplo@correo.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-[#0d0a1b]/60 border border-white/[0.08] hover:border-[#a855f7]/30 focus:border-purple-500/80 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none transition-all"
                      />
                    </div>

                    {/* Requirements briefing textarea */}
                    <div className="space-y-1">
                      <label htmlFor="modal-requirements" className="block text-[9px] font-mono font-bold text-purple-300 uppercase tracking-wider">
                        Requerimientos especiales
                      </label>
                      <textarea
                        id="modal-requirements"
                        rows={3}
                        placeholder="Menciona referencias estéticas, colores preferidos, etc..."
                        value={requirements}
                        onChange={(e) => setRequirements(e.target.value)}
                        className="w-full bg-[#0d0a1b]/60 border border-white/[0.08] hover:border-[#a855f7]/30 focus:border-purple-500/80 rounded-lg px-4 py-2.5 text-xs text-white focus:outline-none transition-all resize-none font-sans leading-relaxed"
                      />
                    </div>
                  </div>

                  {/* Checkbox item for priority */}
                  <div
                    id="urgency-priority-toggle"
                    onClick={() => setUrgency(!urgency)}
                    className="p-3 rounded-lg bg-purple-950/5 border border-purple-500/10 hover:border-purple-500/35 cursor-pointer flex gap-3 transition-colors text-left"
                  >
                    <div className="w-4 h-4 rounded border border-purple-500/20 flex items-center justify-center bg-[#0d0a1b] mt-0.5 shrink-0 self-start">
                      {urgency && <Check className="w-3 h-3 text-purple-400" />}
                    </div>
                    <div>
                      <h4 className="text-[10px] font-display font-extrabold text-white tracking-widest uppercase flex items-center gap-1.5">
                        MARCAR COMO PRIORITARIO (ENTREGA RÁPIDA)
                      </h4>
                      <p className="text-[9px] text-gray-400 mt-0.5 leading-relaxed">
                        Añade un cargo de +$20 USD para agilizar el inicio inmediato de tu boceto en un lapso breve.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Trigger final and state handlers */}
                <div className="pt-4 border-t border-white/[0.06] space-y-3">
                  <button
                    id="confirm-booking-order"
                    type="submit"
                    disabled={isSubmitting || !clientNick || !email}
                    className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-sans font-bold text-xs tracking-widest py-3 rounded-lg border border-purple-400/20 transition-all uppercase disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        PROCESANDO TU ORDEN...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-purple-300" />
                        ENVIAR SOLICITUD DE DISEÑO
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1.5 text-[9px] text-gray-500 justify-center">
                    <Info className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span>No te cobraremos nada todavía. Confirmaremos viabilidad por email primero.</span>
                  </div>
                </div>

                {/* Booking status alerts overlays */}
                <AnimatePresence>
                  {isSuccess && (
                     <motion.div
                       initial={{ opacity: 0, scale: 0.98 }}
                       animate={{ opacity: 1, scale: 1 }}
                       exit={{ opacity: 0, scale: 0.98 }}
                       className="absolute inset-0 bg-[#090518] z-50 p-6 flex flex-col justify-center items-center text-center space-y-4"
                     >
                       <div className="w-12 h-12 rounded-full bg-green-950/30 border border-green-500/35 flex items-center justify-center text-green-400 shadow-md">
                         <CheckCircle className="w-6 h-6" />
                       </div>
                       <div className="space-y-1.5">
                          <h4 className="text-base font-display font-black text-white uppercase">
                            ¡ORDEN DE DISEÑO LISTA!
                          </h4>
                          <p className="text-xs text-gray-300 max-w-sm mx-auto leading-relaxed font-sans">
                            Muchas gracias <span className="font-semibold text-purple-300">{clientNick}</span>. Hemos generado tu cotización creativa.
                          </p>
                          <p className="text-[10px] text-gray-400 max-w-xs mx-auto leading-normal font-sans">
                            Se preparó tu correo automáticamente para <span className="text-purple-300">camidue21@gmail.com</span>.
                          </p>
                       </div>
                       {fallbackMailto && (
                         <div className="pt-2 select-none flex flex-col gap-1">
                           <a
                             href={fallbackMailto}
                             className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-purple-900/40 border border-purple-500/20 rounded-lg text-[10px] text-purple-200 hover:bg-purple-800/40 transition-colors font-mono"
                           >
                             ✉️ Enviar correo directo ahora
                           </a>
                         </div>
                       )}
                     </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
