'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import CartDrawer from '@/components/CartDrawer';
import ProductCard from '@/components/ProductCard';
import { db, Product, Category } from '@/lib/db';
import { SlidersHorizontal } from 'lucide-react';

function ProductsListContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');

  useEffect(() => {
    setTimeout(() => {
      setProducts(db.getProducts());
      setCategories(db.getCategories());
    }, 0);
  }, []);

  useEffect(() => {
    if (initialCategory) {
      setTimeout(() => setSelectedCategory(initialCategory), 0);
    }
  }, [initialCategory]);

  // Filters
  let filtered = [...products];
  if (selectedCategory !== 'all') {
    filtered = filtered.filter(p => p.category === selectedCategory);
  }

  // Sorting
  if (sortBy === 'price-asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filtered.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-24">
      {/* Header Info */}
      <div className="border-b border-[#F2ECE7] pb-8 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="font-inter text-[10px] tracking-[0.4em] uppercase text-[#D8C6A5] font-semibold block mb-2">FHT & BIJOU</span>
          <h1 className="font-serif text-3xl md:text-4xl font-light text-[#222222]">{"Tous nos produits"}</h1>
        </div>

        {/* Filter controls row */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-inter">
          <div className="flex items-center space-x-2 bg-[#F2ECE7]/30 border border-[#F2ECE7] rounded-lg px-3 py-2">
            <SlidersHorizontal size={14} className="text-[#9C9C9C]" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-transparent focus:outline-none pr-2 font-medium cursor-pointer"
            >
              <option value="all">{"Toutes les catégories"}</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.slug}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="bg-[#F2ECE7]/30 border border-[#F2ECE7] rounded-lg px-3 py-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent focus:outline-none pr-2 font-medium cursor-pointer"
            >
              <option value="featured">{"Trier par : Vedettes"}</option>
              <option value="price-asc">{"Prix : Croissant"}</option>
              <option value="price-desc">{"Prix : Décroissant"}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filtered.map((prod) => (
          <ProductCard key={prod.id} product={prod} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 bg-[#F2ECE7]/10 border border-[#F2ECE7] rounded-[18px] mt-8">
          <p className="font-serif text-base text-[#9C9C9C]">{"Aucun produit trouvé dans cette collection."}</p>
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#222222] font-sans selection:bg-[#D8C6A5]">
      <Header />
      <CartDrawer />
      <Suspense fallback={
        <div className="min-h-screen flex items-center justify-center font-serif text-lg text-[#9C9C9C]">
          {"Chargement de la boutique..."}
        </div>
      }>
        <ProductsListContent />
      </Suspense>
    </div>
  );
}
