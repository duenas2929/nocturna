import { useState, FormEvent } from 'react';
import { Send, CheckCircle, Mail, MapPin, Sparkles, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    platform: 'twitch',
    budget: '$50 - $100',
    brief: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [fallbackMailto, setFallbackMailto] = useState('');

  const budgets = [
    'Menos de $40 USD',
    '$40 - $100 USD',
    '$100 - $200 USD',
    'Más de $200 USD',
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.brief) return;

    setIsSubmitting(true);

    const subject = encodeURIComponent(`Nuevo Proyecto Nocturna Studio - ${formData.name}`);
    const body = encodeURIComponent(
      `Hola Nocturna Studio,\n\n` +
      `Me pongo en contacto para iniciar un nuevo proyecto de diseño.\n\n` +
      `----------------------------------------\n` +
      `DETALLES DE LA SOLICITUD\n` +
      `----------------------------------------\n` +
      `• Nombre/Nick: ${formData.name}\n` +
      `• Correo de contacto: ${formData.email}\n` +
      `• Plataforma principal: ${formData.platform}\n` +
      `• Presupuesto estimado: ${formData.budget}\n` +
      `• Idea / Briefing:\n${formData.brief}\n\n` +
      `----------------------------------------\n` +
      `Enviado desde el portafolio de Nocturna Studio.\n`
    );
    const mailtoUrl = `mailto:camidue21@gmail.com?subject=${subject}&body=${body}`;
    setFallbackMailto(mailtoUrl);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Attempt to open email client automatically
      window.location.href = mailtoUrl;

      setFormData({
        name: '',
        email: '',
        platform: 'twitch',
        budget: '$40 - $100 USD',
        brief: '',
      });
      // Clear success notification after 15s to give enough time to click manual link if needed
      setTimeout(() => {
        setIsSuccess(false);
        setFallbackMailto('');
      }, 15000);
    }, 1200);
  };

  return (
    <section id="contacto" className="py-20 bg-[#04020a] relative">
      {/* Background spotlights */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-purple-900/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12 text-center">
          <span className="text-[9px] font-bold tracking-widest uppercase text-purple-400 font-sans">
            COLABORACIÓN CREATIVA
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-white uppercase">
            HABLEMOS DE TU PROYECTO
          </h2>
          <div className="w-10 h-0.5 bg-purple-500 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">
          
          {/* Left Block - General information */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="space-y-3">
              <h3 className="font-display font-extrabold text-sm text-white tracking-widest uppercase mb-1">
                INICIAR CAMPAÑA
              </h3>
              <p className="text-xs text-gray-400 font-sans leading-relaxed">
                Completa el formulario preliminar indicando los detalles visuales de la idea que posees. Te responderé en un lapso inferior a las **24 horas** laborables para consolidar tu branding de streamer.
              </p>
            </div>

            {/* Icon Info lists */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-purple-950/20 border border-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[8px] font-mono tracking-widest text-purple-400 uppercase">Email Corporativo</div>
                  <div className="text-xs text-gray-300 mt-0.5 select-all font-sans">contacto@nocturnastudio.com</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-purple-950/20 border border-purple-500/10 flex items-center justify-center text-purple-400 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[8px] font-mono tracking-widest text-purple-400 uppercase">Ubicación</div>
                  <div className="text-xs text-gray-300 mt-0.5 font-sans">Remoto global (Servicio 24/7)</div>
                </div>
              </div>
            </div>

            {/* Note bubble */}
            <div className="p-4 rounded-xl bg-purple-900/5 border border-purple-500/10 text-left">
              <span className="text-[8px] font-mono font-bold tracking-widest bg-purple-950/30 border border-purple-500/10 px-2 py-0.5 rounded text-purple-300">
                COMUNICACIÓN RÁPIDA
              </span>
              <p className="text-[10px] text-gray-400 leading-relaxed mt-2 font-sans">
                Las respuestas del formulario se enviarán directamente a <span className="text-purple-300">camidue21@gmail.com</span>, facilitando un enganche rápido y presupuesto preliminar sin intermediarios.
              </p>
            </div>
          </div>

          {/* Right Block - Interactive contact form */}
          <div className="lg:col-span-7 bg-[#090616]/40 border border-white/[0.06] rounded-xl p-6 sm:p-8 hover:border-[#a855f7]/20 transition-all duration-300 shadow-md backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="space-y-5 text-left">
              
              {/* Form elements: Name */}
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-[9px] font-mono font-bold text-purple-300 tracking-wider uppercase">
                  Tu nombre o alias de canal
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="Ej. Sora VTuber"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#0d0a1b]/60 border border-white/[0.08] hover:border-[#a855f7]/30 focus:border-purple-500/80 rounded-lg px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none transition-all duration-200"
                />
              </div>

              {/* Form elements: Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-[9px] font-mono font-bold text-purple-300 tracking-wider uppercase">
                    Correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="correo@ejemplo.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#0d0a1b]/60 border border-white/[0.08] hover:border-[#a855f7]/30 focus:border-purple-500/80 rounded-lg px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none transition-all duration-200"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-platform" className="block text-[9px] font-mono font-bold text-purple-300 tracking-wider uppercase">
                    Plataforma Principal
                  </label>
                  <select
                    id="contact-platform"
                    value={formData.platform}
                    onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                    className="w-full bg-[#0d0a1b]/60 border border-white/[0.08] hover:border-[#a855f7]/30 focus:border-purple-500/80 rounded-lg px-4 py-3 text-xs text-white focus:outline-none transition-all duration-200 cursor-pointer"
                  >
                    <option value="twitch">Twitch Streamer</option>
                    <option value="youtube">YouTube Creator</option>
                    <option value="kick">Kick Streamer</option>
                    <option value="tiktok">TikTok / Shorts</option>
                    <option value="vtuber">VTuber Independiente</option>
                    <option value="other">Otro / Marca General</option>
                  </select>
                </div>
              </div>

              {/* Budget selector */}
              <div className="space-y-1.5">
                <span className="block text-[9px] font-mono font-bold text-purple-300 tracking-wider uppercase">
                  Presupuesto aproximado
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {budgets.map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => setFormData({ ...formData, budget: b })}
                      className={`text-[9.5px] font-display font-bold tracking-wide py-2 px-1 rounded-lg border transition-all duration-200 cursor-pointer ${
                        formData.budget === b
                          ? 'bg-purple-600 text-white border-purple-500/40'
                          : 'bg-[#0d0a1b]/60 text-gray-400 border-white/[0.08] hover:text-white hover:border-[#a855f7]/30'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Project Briefing message */}
              <div className="space-y-1.5">
                <label htmlFor="contact-brief" className="block text-[9px] font-mono font-bold text-purple-300 tracking-wider uppercase">
                  Descríbeme tu idea (Colores, estilo, referencias)
                </label>
                <textarea
                  id="contact-brief"
                  required
                  rows={4}
                  placeholder="Ej. Quiero una escena de inicio y un banner de estilo anime espacial..."
                  value={formData.brief}
                  onChange={(e) => setFormData({ ...formData, brief: e.target.value })}
                  className="w-full bg-[#0d0a1b]/60 border border-white/[0.08] hover:border-[#a855f7]/30 focus:border-purple-500/80 rounded-lg px-4 py-3 text-xs text-white placeholder-gray-600 focus:outline-none transition-all duration-200 resize-none font-sans leading-relaxed"
                />
              </div>

              {/* Form Actions */}
              <div className="pt-2">
                <button
                  id="submit-contact-form"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-500 text-white font-sans font-bold text-xs tracking-widest py-3.5 rounded-lg transition-all duration-300 border border-purple-400/20 select-none disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ENVIANDO...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      ENVIAR PROPUESTA CREATIVA
                    </>
                  )}
                </button>
              </div>

              {/* Success validation feedback */}
              <AnimatePresence>
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 rounded-lg bg-green-950/20 border border-green-500/30 flex flex-col gap-3 mt-4"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle className="w-4.5 h-4.5 text-green-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-[10px] font-display font-bold text-white tracking-widest uppercase">
                          ¡SOLICITUD FORMULADA CON ÉXITO!
                        </h4>
                        <p className="text-[10px] text-green-300 font-sans mt-0.5 leading-relaxed">
                          Se preparó tu correo automáticamente para <span className="text-purple-300">camidue21@gmail.com</span>.
                        </p>
                      </div>
                    </div>
                    {fallbackMailto && (
                      <div className="pt-1 select-none flex flex-col gap-2">
                        <p className="text-[9px] text-gray-400">
                          Si tu gestor de correo predeterminado no se abrió de forma dinámica, puedes enviarlo haciendo clic en el siguiente enlace:
                        </p>
                        <a
                          href={fallbackMailto}
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-[#170e3a] hover:bg-purple-900/40 border border-purple-500/30 rounded-md text-[10px] text-purple-300 hover:text-white transition-colors text-center w-full sm:w-auto font-mono"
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

        </div>

      </div>
    </section>
  );
}
