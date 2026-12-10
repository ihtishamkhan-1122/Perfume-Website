import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import CinematicIntro from './components/CinematicIntro';
import Navbar from './components/Navbar';
import WorldShowroom from './components/WorldShowroom';
import CollectionGrid from './components/CollectionGrid';
import ContactSection from './components/ContactSection';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import SearchOverlay from './components/SearchOverlay';
import CheckoutModal from './components/CheckoutModal';
import { WhatsAppIcon, EmailLogoIcon } from './components/BrandIcons';
import { OWNER, buildWhatsAppUrl, buildEmailUrl } from './data/perfumes';
import { useStore } from './context/StoreContext';

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [showTop, setShowTop] = useState(false);
  const { toast } = useStore();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-obsidian text-ivory">
      <CinematicIntro visible={introVisible} onEnter={() => setIntroVisible(false)} />
      <Navbar />
      <main>
        <WorldShowroom />
        <CollectionGrid />
        <section id="about" className="py-20 bg-charcoal/35 border-y border-white/5 text-center px-6">
          <div className="max-w-3xl mx-auto space-y-4">
            <p className="text-xs uppercase tracking-[0.34em] text-champagne">Our Story</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-ivory font-semibold">The Art of Perfumery</h2>
            <p className="text-ivory/75 font-light leading-relaxed">
              Curated by {OWNER.name}, {OWNER.brand} brings nine of the world&apos;s most iconic luxury perfumes—including Pakistan&apos;s heritage classic J. Janan—into one cinematic showroom with authentic PKR pricing and direct WhatsApp concierge ordering.
            </p>
          </div>
        </section>
        <ContactSection />
      </main>
      <footer className="bg-obsidian border-t border-champagne/15 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/50">
          <span className="font-serif text-xl tracking-[0.22em] text-ivory">IHTISHAM PERFUMES</span>
          <p>© 2026 {OWNER.brand} — {OWNER.name} ({OWNER.phone} • {OWNER.email})</p>
        </div>
      </footer>

      {/* Floating WhatsApp & Email Quick-Connect Logos */}
      <div className="fixed bottom-5 left-5 z-[70] flex flex-col gap-3">
        <a
          href={buildWhatsAppUrl(`Hello ${OWNER.name}, I am interested in a perfume from ${OWNER.brand}. Please share more details or help me place an order.`)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="w-12 h-12 rounded-full bg-[#25D366] text-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        >
          <WhatsAppIcon className="w-6 h-6" />
        </a>
        <a
          href={buildEmailUrl(`Perfume Inquiry - ${OWNER.brand}`, `Hello ${OWNER.name}, I am interested in a perfume from ${OWNER.brand}.`)}
          aria-label="Send Email"
          className="w-12 h-12 rounded-full bg-champagne text-obsidian shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
        >
          <EmailLogoIcon className="w-5 h-5" />
        </a>
      </div>

      {/* Scroll-aware Back-to-Top Button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-[70] w-11 h-11 rounded-full bg-charcoal/90 border border-champagne/45 text-champagne shadow-lg flex items-center justify-center hover:bg-champagne hover:text-obsidian transition-all"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      <ProductDetailModal />
      <CartDrawer />
      <WishlistDrawer />
      <SearchOverlay />
      <CheckoutModal />

      {toast && (
        <div role="status" aria-live="polite" className="fixed bottom-20 right-5 z-[95] px-5 py-3.5 rounded-2xl bg-charcoal/95 border border-champagne/40 text-ivory text-sm shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
