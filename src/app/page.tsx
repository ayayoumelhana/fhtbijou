'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Sparkles,
  Truck,
  ShieldCheck,
  MessageSquare
} from 'lucide-react';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import CartDrawer from '@/components/CartDrawer';
import PetalEffect from '@/components/PetalEffect';
import { db, Product, Category, HomepageSettings } from '@/lib/db';

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<HomepageSettings | null>(null);

  useEffect(() => {
    // Load local database
    setTimeout(() => {
      setProducts(db.getProducts());
      setCategories(db.getCategories());
      setSettings(db.getSettings());
    }, 0);
  }, []);

  // Best Sellers list (filtered from products list)
  const bestSellers = products.filter(p => p.isBestseller);

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#222222] font-sans pb-24 relative overflow-hidden">
      <Header />
      <CartDrawer />
      <PetalEffect />

      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#F2ECE7]/50 blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-[800px] left-0 w-[500px] h-[500px] rounded-full bg-[#D8C6A5]/8 blur-3xl pointer-events-none -z-10" />

      {/* Hero section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Headline Text */}
          <div className="lg:col-span-6 flex flex-col items-start text-left order-2 lg:order-1">
            <span className="font-pinyon text-4xl text-[#D8C6A5] capitalize tracking-wide mb-2 block">
              Féminité & Harmonie
            </span>

            <div className="flex items-center space-x-2 text-[10px] tracking-[0.3em] uppercase font-semibold text-[#D8C6A5] mb-4">
              <Sparkles size={12} />
              <span>{"FHT & BIJOU - Poésie Florale"}</span>
            </div>
            
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#222222] tracking-wide leading-[1.15] mb-6">
              {settings?.bannerTitle || "Des bijoux inspirés de la poésie des fleurs."}
            </h1>

            <p className="text-sm md:text-base font-light text-[#9C9C9C] leading-relaxed max-w-lg mb-10">
              {settings?.bannerSubtitle || "Une collection intemporelle célébrant la pureté du quartz, du jade et la délicatesse infinie de la nature."}
            </p>

            <div>
              <Link
                href="/products"
                className="bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-4 px-8 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-all shadow-md flex items-center space-x-2.5"
              >
                <span>{"Nos produits"}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          {/* Hero Image Poster */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end order-1 lg:order-2">
            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-[18px] overflow-hidden shadow-2xl border-4 border-[#FAF9F7]">
              <Image
                src={settings?.bannerImage || 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop'}
                alt="FHT&BIJOU Luxury Banner"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 420px"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Moroccan Reassurance Badges */}
      <section className="py-12 border-y border-[#F2ECE7]/80 bg-[#FAF9F7]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="flex items-center space-x-4">
            <div className="p-3 bg-[#F2ECE7]/60 rounded-full text-[#D8C6A5]">
              <Truck size={24} />
            </div>
            <div>
              <h3 className="font-serif text-sm font-semibold text-[#222222]">{"Livraison Partout au Maroc"}</h3>
              <p className="font-inter text-xs text-[#9C9C9C] mt-0.5">{"Expédition rapide à domicile, offerte dès 250 Dh."}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="p-3 bg-[#F2ECE7]/60 rounded-full text-[#D8C6A5]">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h3 className="font-serif text-sm font-semibold text-[#222222]">{"Paiement à la Livraison (COD)"}</h3>
              <p className="font-inter text-xs text-[#9C9C9C] mt-0.5">{"Commandez sereinement et payez en espèces à la réception."}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="p-3 bg-[#F2ECE7]/60 rounded-full text-[#D8C6A5]">
              <MessageSquare size={24} />
            </div>
            <div>
              <h3 className="font-serif text-sm font-semibold text-[#222222]">{"Support Client WhatsApp"}</h3>
              <p className="font-inter text-xs text-[#9C9C9C] mt-0.5">{"Contactez nos conseillers en direct au +212 6 66 37 27 82."}</p>
            </div>
          </div>

        </div>
      </section>

      {/* Section Collections - 6 grids categories */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12" id="collections">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-pinyon text-4xl text-[#D8C6A5] block mb-1">Poésie de la Nature</span>
          <span className="font-inter text-[9px] tracking-[0.4em] uppercase text-gray-400 font-semibold block mb-2">{"Parcourir nos univers"}</span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-[#222222]">{"Collections Florales & Quartz"}</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/collections/${cat.slug}`}
              className="group cursor-pointer text-center relative"
            >
              <div className="relative aspect-square rounded-[18px] overflow-hidden bg-[#F2ECE7] mb-3 shadow-xs group-hover:shadow-md transition-shadow">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-[0.16, 1, 0.3, 1] group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                />
                <div className="absolute inset-0 bg-[#222222]/10 group-hover:bg-[#222222]/25 transition-colors" />
              </div>
              <h3 className="font-serif text-sm font-medium text-[#222222] group-hover:text-[#D8C6A5] transition-colors">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* Section Best Sellers */}
      <section className="py-20 bg-[#F2ECE7]/30 border-y border-[#F2ECE7]/55" id="bestsellers">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center">
          <div className="text-left mb-16">
            <span className="font-pinyon text-3xl text-[#D8C6A5] block mb-1">Coup de cœur</span>
            <span className="font-inter text-[9px] tracking-[0.4em] uppercase text-gray-400 font-semibold block mb-2">{"Les Préférés de nos clientes"}</span>
            <h2 className="font-serif text-3xl md:text-4xl font-light text-[#222222]">{"Sélections Impériales"}</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {bestSellers.slice(0, 4).map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <Link
              href="/products"
              className="bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-3.5 px-10 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-colors shadow-sm"
            >
              {"Tout afficher"}
            </Link>
          </div>
        </div>
      </section>

      {/* Section réseaux sociaux et Newsletter Fusionnée - Style Chine Impériale */}
      <section className="py-24 bg-[#FCFAF8] border-t border-[#F8F1ED] relative overflow-hidden">
        {/* Background decorative blossom pattern or circles */}
        <div className="absolute top-1/2 left-10 w-40 h-40 rounded-full border border-[#D8C6A5]/10 pointer-events-none -translate-y-1/2" />
        <div className="absolute top-1/2 right-10 w-40 h-40 rounded-full border border-[#D8C6A5]/10 pointer-events-none -translate-y-1/2" />
        
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          {/* Ornamental Chinese-style frame */}
          <div className="border border-[#D8C6A5]/40 rounded-[24px] p-10 md:p-14 bg-[#FFF2F0]/40 backdrop-blur-xs shadow-sm relative">
            {/* Corner decorations */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#D8C6A5]" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#D8C6A5]" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#D8C6A5]" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#D8C6A5]" />
            
            <span className="font-pinyon text-4xl text-[#D8C6A5] block mb-2">{"Harmonie & Élégance"}</span>
            <span className="font-inter text-[9px] tracking-[0.4em] uppercase text-[#2E5C3B] font-bold block mb-4">{"Suivez notre univers poétique"}</span>
            <h2 className="font-serif text-3xl md:text-4xl font-light text-[#2C2523] mb-6">{"Rejoignez-nous sur Instagram & TikTok"}</h2>
            
            <p className="text-xs md:text-sm font-light text-[#A29A96] leading-relaxed max-w-lg mx-auto mb-10">
              {"Découvrez nos coulisses, nos lancements de nouvelles collections de broches, quartz et bijoux fins, ainsi que nos inspirations de la beauté des fleurs et de la nature."}
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <a
                href="https://instagram.com/fhtbijou"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-w-[180px] bg-[#2C2523] text-[#FCFAF8] font-inter text-xs tracking-widest font-semibold uppercase py-4 px-6 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#2C2523] transition-all shadow-sm flex items-center justify-center space-x-2"
              >
                <span>Instagram @fhtbijou</span>
              </a>
              <a
                href="https://tiktok.com/@fhtbijou"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-w-[180px] bg-[#2C2523] text-[#FCFAF8] font-inter text-xs tracking-widest font-semibold uppercase py-4 px-6 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#2C2523] transition-all shadow-sm flex items-center justify-center space-x-2"
              >
                <span>TikTok @fhtbijou</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Simplified Footer */}
      <footer className="bg-[#FAF9F7] border-t border-[#F2ECE7] py-16 text-[#222222]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-3">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-[#F2ECE7] bg-[#FAF9F7] flex-shrink-0">
                <Image
                  src="/logo.png"
                  alt="FHT&BIJOU Logo"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-serif text-xl tracking-[0.15em] font-medium text-[#222222] uppercase">FHT & BIJOU</span>
            </div>
            <p className="font-inter text-xs text-[#9C9C9C] leading-relaxed pr-6">
              {"Boutique en ligne indépendante de bijoux de créateurs et d'accessoires raffinés au Maroc."}
            </p>
          </div>

          <div>
            <h4 className="font-serif text-sm font-medium tracking-wide mb-6">{"Collections"}</h4>
            <ul className="space-y-3 font-inter text-xs text-[#222222]/80">
              <li><Link href="/collections/colliers" className="hover:text-[#D8C6A5] transition-colors">{"Colliers"}</Link></li>
              <li><Link href="/collections/bagues" className="hover:text-[#D8C6A5] transition-colors">{"Bagues"}</Link></li>
              <li><Link href="/collections/earrings" className="hover:text-[#D8C6A5] transition-colors">{"Boucles d'oreilles"}</Link></li>
              <li><Link href="/collections/bracelets" className="hover:text-[#D8C6A5] transition-colors">{"Bracelets"}</Link></li>
              <li><Link href="/collections/broches" className="hover:text-[#D8C6A5] transition-colors">{"Broches"}</Link></li>
              <li><Link href="/collections/quartz" className="hover:text-[#D8C6A5] transition-colors">{"Quartz"}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-medium tracking-wide mb-6">{"Menu"}</h4>
            <ul className="space-y-3 font-inter text-xs text-[#222222]/80">
              <li><Link href="/" className="hover:text-[#D8C6A5] transition-colors">{"Accueil"}</Link></li>
              <li><Link href="/products" className="hover:text-[#D8C6A5] transition-colors">{"Produits"}</Link></li>
              <li><Link href="/contact" className="hover:text-[#D8C6A5] transition-colors">{"Contact"}</Link></li>
              <li><Link href="/collections" className="hover:text-[#D8C6A5] transition-colors">{"Collections"}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-sm font-medium tracking-wide mb-6">{"Boutique & Livraison"}</h4>
            <ul className="space-y-3 font-inter text-xs text-[#222222]/80">
              <li><span className="text-[#9C9C9C]">{"Showroom :"}</span> {"Maarif, Casablanca, Maroc"}</li>
              <li><span className="text-[#9C9C9C]">{"WhatsApp :"}</span> {"+212 6 66 37 27 82"}</li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 border-t border-[#F2ECE7] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] tracking-wider text-[#9C9C9C] font-inter uppercase">
          <span>{"© 2026 FHT & BIJOU. Tous droits réservés."}</span>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-[#222222] transition-colors">{"Mentions Légales"}</a>
            <a href="#" className="hover:text-[#222222] transition-colors">{"Conditions Générales"}</a>
            <a href="#" className="hover:text-[#222222] transition-colors">{"Paiement Sécurisé & COD"}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
