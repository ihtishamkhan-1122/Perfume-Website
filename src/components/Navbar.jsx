import React, { useState } from 'react';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OWNER, buildWhatsAppUrl } from '../data/perfumes';
import { WhatsAppIcon } from './BrandIcons';

export default function Navbar() {
  const { cartCount, wishlist, setIsCartOpen, setIsWishlistOpen, setIsSearchOpen, setActiveCategory } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navCat = (cat) => {
    setActiveCategory(cat);
    setMobileOpen(false);
  };

  const defaultWa = buildWhatsAppUrl(
    `Hello ${OWNER.name}, I am interested in a perfume from ${OWNER.brand}. Please share more details or help me place an order.`
  );

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-obsidian/70 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
        <a href="#worlds" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-8 h-8 rounded-full border border-champagne/60 flex items-center justify-center font-serif text-champagne text-base font-semibold group-hover:bg-champagne group-hover:text-obsidian transition-colors">
            IP
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-serif text-lg sm:text-xl tracking-[0.2em] text-ivory font-semibold">IHTISHAM PERFUMES</span>
            <span className="text-[8px] uppercase tracking-[0.34em] text-champagne/80 mt-0.5 hidden sm:block">Luxury Fragrance Showroom</span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7 text-[11px] uppercase tracking-[0.22em] text-ivory/80">
          <a href="#worlds" className="hover:text-champagne transition-colors">Worlds</a>
          <a href="#collections" onClick={() => navCat('All')} className="hover:text-champagne transition-colors">Collection</a>
          <a href="#collections" onClick={() => navCat('Men')} className="hover:text-champagne transition-colors">Men</a>
          <a href="#collections" onClick={() => navCat('Women')} className="hover:text-champagne transition-colors">Women</a>
          <a href="#collections" onClick={() => navCat('Unisex')} className="hover:text-champagne transition-colors">Unisex</a>
          <a href="#about" className="hover:text-champagne transition-colors">Our Story</a>
          <a href="#contact" className="hover:text-champagne transition-colors">Contact</a>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <a
            href={defaultWa}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#25D366]/15 border border-[#25D366]/50 text-[#25D366] hover:bg-[#25D366] hover:text-obsidian text-[10px] uppercase tracking-[0.18em] font-semibold transition-all"
          >
            <WhatsAppIcon className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
          <button type="button" onClick={() => setIsSearchOpen(true)} aria-label="Search fragrances" className="p-2 rounded-full text-ivory/80 hover:text-champagne">
            <Search className="w-5 h-5" />
          </button>
          <button type="button" onClick={() => setIsWishlistOpen(true)} aria-label="Open wishlist" className="relative p-2 rounded-full text-ivory/80 hover:text-champagne">
            <Heart className="w-5 h-5" />
            {wishlist.length > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-champagne text-obsidian text-[10px] font-semibold flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </button>
          <button type="button" onClick={() => setIsCartOpen(true)} aria-label="Open shopping bag" className="relative p-2 rounded-full text-ivory/80 hover:text-champagne">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-champagne text-obsidian text-[10px] font-semibold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 text-ivory/80 hover:text-champagne"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav aria-label="Mobile" className="lg:hidden bg-obsidian/95 backdrop-blur-2xl border-b border-champagne/20 px-6 py-5 flex flex-col gap-3.5 text-xs uppercase tracking-[0.22em]">
          <a href="#worlds" onClick={() => setMobileOpen(false)} className="py-1.5 border-b border-white/5">9 Cinematic Worlds</a>
          <a href="#collections" onClick={() => navCat('All')} className="py-1.5 border-b border-white/5">Full Collection</a>
          <a href="#collections" onClick={() => navCat('Men')} className="py-1.5 border-b border-white/5">Men</a>
          <a href="#collections" onClick={() => navCat('Women')} className="py-1.5 border-b border-white/5">Women</a>
          <a href="#collections" onClick={() => navCat('Unisex')} className="py-1.5 border-b border-white/5">Unisex</a>
          <a href="#about" onClick={() => setMobileOpen(false)} className="py-1.5 border-b border-white/5">Our Story</a>
          <a href="#contact" onClick={() => setMobileOpen(false)} className="py-1.5 border-b border-white/5">Contact {OWNER.name}</a>
          <a
            href={defaultWa}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#25D366] text-obsidian font-semibold"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </nav>
      )}
    </header>
  );
}
