'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useShop } from '@/context/ShopContext';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Header() {
  const { cart } = useShop();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { name: 'Accueil', href: '/' },
    { name: 'Produits', href: '/products' },
    { name: 'Contact', href: '/contact' },
    { name: 'Catégorie', href: '/collections' }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 border-b ${
          isScrolled
            ? 'bg-[#FAF9F7]/85 backdrop-blur-md border-[#F2ECE7]/80 py-4 shadow-sm'
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-1 text-[#222222] hover:text-[#D8C6A5] transition-colors"
            aria-label="Open menu"
          >
            <Menu size={20} />
          </button>

          {/* Navigation Links - Desktop */}
          <nav className="hidden md:flex items-center space-x-10 text-xs font-medium tracking-[0.2em] uppercase text-[#222222]/80">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`relative py-1 hover:text-[#222222] transition-colors ${
                  pathname === link.href ? 'text-[#222222]' : ''
                }`}
              >
                {link.name}
                {pathname === link.href && (
                  <motion.span
                    layoutId="header-active-line"
                    className="absolute bottom-0 left-0 right-0 h-[1px] bg-[#D8C6A5]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Logo / Brand Name */}
          <Link href="/" className="flex items-center space-x-2.5">
            <div className="relative w-9 h-9 rounded-full overflow-hidden border border-[#F2ECE7] bg-[#FAF9F7] flex-shrink-0">
              <Image
                src="/logo.png"
                alt="FHT&BIJOU Logo"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base tracking-[0.15em] font-medium text-[#222222] uppercase leading-none">
                FHT & BIJOU
              </span>
              <span className="font-inter text-[7px] tracking-[0.3em] font-semibold text-[#D8C6A5] uppercase mt-0.5">
                jewelry
              </span>
            </div>
          </Link>

          {/* Utility Icons */}
          <div className="flex items-center space-x-4 md:space-x-6 text-[#222222]">

            {/* Shopping Cart Link */}
            <Link
              href="/cart"
              className="relative p-1 hover:text-[#D8C6A5] transition-colors"
              aria-label="Panier"
            >
              <ShoppingBag size={18} />
              {totalCartItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#222222] text-[#FAF9F7] text-[8px] font-inter font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalCartItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-[#222222]"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-[#FAF9F7] z-50 px-8 py-10 shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#F2ECE7] pb-6 mb-8">
                  <div className="flex items-center space-x-2">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden border border-[#F2ECE7] bg-[#FAF9F7] flex-shrink-0">
                      <Image
                        src="/logo.png"
                        alt="FHT&BIJOU Logo"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <span className="font-serif text-sm tracking-[0.1em] font-medium text-[#222222] uppercase">
                      FHT & BIJOU
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-1 hover:text-[#D8C6A5] transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <nav className="flex flex-col space-y-6 text-sm tracking-[0.25em] uppercase font-medium">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-[#222222]/85 hover:text-[#D8C6A5] transition-colors"
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="border-t border-[#F2ECE7] pt-6 flex items-center justify-between">
                <span className="text-[10px] tracking-[0.1em] font-inter text-[#9C9C9C]">
                  © 2026 FHT & BIJOU Jewelry.
                </span>
                <div className="flex space-x-4">
                  <Link href="/cart" onClick={() => setIsMobileMenuOpen(false)}>
                    <ShoppingBag size={18} className="text-[#222222]" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
