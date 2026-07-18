'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import CartDrawer from '@/components/CartDrawer';
import ProductCard from '@/components/ProductCard';
import { db, Product, Category } from '@/lib/db';

export default function CollectionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = React.use(params);
  const slug = resolvedParams?.slug || '';
  const targetCategorySlug = slug === 'boucles-d-oreilles' ? 'earrings' : slug;

  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<Category | null>(null);

  useEffect(() => {
    if (!targetCategorySlug) return;
    setTimeout(() => {
      const allProducts = db.getProducts();
      const filtered = allProducts.filter(p => p.category === targetCategorySlug);
      setProducts(filtered);

      const allCategories = db.getCategories();
      const currentCat = allCategories.find(c => c.slug === targetCategorySlug) || null;
      setCategory(currentCat);
    }, 0);
  }, [targetCategorySlug]);

  const categoryName = category 
    ? category.name 
    : (slug ? (slug.charAt(0).toUpperCase() + slug.slice(1)) : 'Collection');

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#222222] font-sans selection:bg-[#D8C6A5]">
      <Header />
      <CartDrawer />

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-24">
        {/* Header Title */}
        <div className="border-b border-[#F2ECE7] pb-8 mb-10">
          <span className="font-inter text-[10px] tracking-[0.4em] uppercase text-[#D8C6A5] font-semibold block mb-2">{"Collection FHT&BIJOU"}</span>
          <h1 className="font-serif text-3xl md:text-4xl font-light text-[#222222]">{categoryName}</h1>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((prod) => (
            <ProductCard key={prod.id} product={prod} />
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-20 bg-[#F2ECE7]/10 border border-[#F2ECE7] rounded-[18px] mt-8">
            <p className="font-serif text-base text-[#9C9C9C]">{"Aucun produit disponible dans cette collection pour le moment."}</p>
          </div>
        )}
      </div>
    </div>
  );
}
