'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import CartDrawer from '@/components/CartDrawer';
import { db, Category } from '@/lib/db';

export default function CollectionsPage() {
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    setTimeout(() => {
      setCategories(db.getCategories());
    }, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#222222] font-sans selection:bg-[#D8C6A5]">
      <Header />
      <CartDrawer />

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-24">
        {/* Title */}
        <div className="border-b border-[#F2ECE7] pb-8 mb-12">
          <span className="font-inter text-[10px] tracking-[0.4em] uppercase text-[#D8C6A5] font-semibold block mb-2">{"Collections FHT&BIJOU"}</span>
          <h1 className="font-serif text-3xl md:text-4xl font-light text-[#222222]">{"Nos Catégories"}</h1>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/collections/${cat.slug}`}
              className="group cursor-pointer block text-center"
            >
              <div className="relative aspect-square rounded-[18px] overflow-hidden bg-[#F2ECE7] mb-4 shadow-sm group-hover:shadow-md transition-shadow">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-[0.16, 1, 0.3, 1] group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-[#222222]/15 group-hover:bg-[#222222]/25 transition-colors" />
                
                {/* Category title overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="bg-[#FAF9F7]/95 backdrop-blur-xs font-serif text-lg font-light tracking-wide px-8 py-3 rounded-full shadow-md text-[#222222] group-hover:bg-[#222222] group-hover:text-[#FAF9F7] transition-all">
                    {cat.name}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
