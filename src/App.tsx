import { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Portfolio from './components/Portfolio';
import Services from './components/Services';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import OrderModal from './components/OrderModal';
import WhatsAppButton from './components/WhatsAppButton';

// Direct import of our beautiful main artwork
import heroImage from './assets/images/hero_anime_girl_1781107013956.png';

export default function App() {
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);

  const handleOpenOrderModal = (serviceId?: string) => {
    setSelectedServiceId(serviceId);
    setIsOrderModalOpen(true);
  };

  const handleCloseOrderModal = () => {
    setIsOrderModalOpen(false);
    setSelectedServiceId(undefined);
  };

  return (
    <div id="nocturna-studio-main" className="min-h-screen text-gray-100 bg-[#04020a] font-sans antialiased selection:bg-purple-600/30 selection:text-purple-200">
      
      {/* Background visual atmosphere glow */}
      <div className="absolute top-0 left-0 right-0 h-[1000px] pointer-events-none overflow-hidden z-0 bg-[radial-gradient(ellipse_at_top,#1e0a2d15,#04020a_70%)]" />

      {/* Global Navigation Hub */}
      <Navigation onOpenOrderModal={handleOpenOrderModal} />

      {/* Hero Welcome Presentation */}
      <Hero onOpenOrderModal={() => handleOpenOrderModal()} heroImage={heroImage} />

      {/* About Section - Backstory */}
      <About />

      {/* Interactive Gallery Portfolio */}
      <Portfolio onOpenOrderModal={handleOpenOrderModal} />

      {/* Services / What can I do section */}
      <Services onOpenOrderModal={handleOpenOrderModal} />

      {/* Production step-by-step process */}
      <Process />

      {/* Client reviews / Streamers & VTubers */}
      <Testimonials />

      {/* Contact Form Briefing Block */}
      <Contact />

      {/* Footer copyright and scroll guides */}
      <Footer />

      {/* Float WhatsApp interactive indicator */}
      <WhatsAppButton />

      {/* Booking Checkout Modal dialog wrapper */}
      <OrderModal
        isOpen={isOrderModalOpen}
        onClose={handleCloseOrderModal}
        selectedServiceId={selectedServiceId}
      />

    </div>
  );
}
