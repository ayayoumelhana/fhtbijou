'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import CartDrawer from '@/components/CartDrawer';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#222222] font-sans pb-24 relative overflow-hidden">
      <Header />
      <CartDrawer />

      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] rounded-full bg-[#F2ECE7]/60 blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-[#D8C6A5]/10 blur-3xl pointer-events-none -z-10" />

      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-12 text-center">
        <div className="inline-flex items-center space-x-2 text-[10px] tracking-[0.4em] uppercase font-semibold text-[#D8C6A5] mb-4">
          <Sparkles size={12} />
          <span>FHT&BIJOU - Notre Histoire</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-light tracking-wide leading-tight max-w-3xl mx-auto">
          {"L'élégance qui murmure, inspirée par la simplicité et la féminité."}
        </h1>
      </div>

      {/* Image and Story Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center mt-8">
        
        {/* Left Side: Large Portrait Cover */}
        <div className="lg:col-span-5 relative aspect-[3/4] w-full max-w-[450px] mx-auto rounded-[18px] overflow-hidden shadow-xl border border-[#F2ECE7]">
          <Image
            src="https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop"
            alt="FHT&BIJOU Lookbook Story Image"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 450px"
          />
        </div>

        {/* Right Side: Editorial Philosophy */}
        <div className="lg:col-span-7 space-y-6 text-[#222222]/90 font-light text-sm md:text-base leading-relaxed">
          <h2 className="font-serif text-2xl md:text-3xl font-normal text-[#222222] mb-4">{"Notre Philosophie Créative"}</h2>
          <p>
            {"Fondée à Casablanca, au cœur du quartier Maarif, FHT&BIJOU est née d'un désir simple : créer des bijoux et des accessoires raffinés qui célèbrent la féminité moderne, tout en restant accessibles."}
          </p>
          <p>
            {"Chacune de nos pièces est pensée comme une poésie discrète. Nous puisons notre inspiration dans le minimalisme moderne, les courbes délicates de l'art floral et la noblesse des matières. Nous marions l'éclat de l'argent sterling 925, la douceur des perles d'eau douce organiques et la chaleur de l'or champagne 18 carats."}
          </p>
          <p>
            {"Que ce soit pour sublimer un look quotidien décontracté, habiller une tenue professionnelle ou briller le jour de votre mariage avec nos accessoires de mariée, nous concevons des pièces qui ne cherchent pas à s'imposer, mais à vous accompagner avec délicatesse."}
          </p>
          <p>
            {"Nous croyons en un luxe accessible et éthique, livré avec soin partout au Maroc et présenté chaleureusement dans notre boutique physique de Casablanca."}
          </p>

          {/* Core Values / Reassurance list */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#F2ECE7]">
            {[
              { title: "Matières Nobles", desc: "Argent 925, Or 18k, Perles naturelles de culture." },
              { title: "Design Unique", desc: "Pensé pour la femme moderne et inspirante." },
              { title: "Fait avec Amour", desc: "Chaque commande est emballée comme un cadeau." }
            ].map((v, i) => (
              <div key={i} className="space-y-2">
                <h3 className="font-serif text-sm font-semibold text-[#222222]">{v.title}</h3>
                <p className="font-inter text-[11px] text-[#9C9C9C] leading-snug">{v.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-6">
            <Link
              href="/#collection"
              className="inline-flex items-center space-x-2.5 bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-4 px-8 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-all shadow-md"
            >
              <span>Découvrir la Collection</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

      </div>

      {/* Interactive Lookbook details banner */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 mt-16 bg-[#F2ECE7]/30 border-y border-[#F2ECE7] rounded-[18px] text-center">
        <h2 className="font-serif text-2xl md:text-3xl font-light mb-4">{"Notre Boutique à Casablanca"}</h2>
        <p className="text-sm font-light text-[#9C9C9C] max-w-lg mx-auto mb-8 leading-relaxed">
          {"Venez essayer nos bagues, colliers et accessoires de mariage directement en magasin dans une ambiance chaleureuse et minimaliste au quartier Maarif."}
        </p>
        <Link
          href="/contact"
          className="font-inter text-xs tracking-widest font-semibold uppercase border-b border-[#222222] pb-1 hover:border-[#D8C6A5] hover:text-[#D8C6A5] transition-all"
        >
          {"Voir l'adresse et les horaires"}
        </Link>
      </section>

      {/* Footer copyright */}
      <div className="text-center pt-24 text-[10px] tracking-wider text-[#9C9C9C] font-inter uppercase">
        {"© 2026 FHT & BIJOU Jewelry. Tous droits réservés."}
      </div>
    </div>
  );
}
