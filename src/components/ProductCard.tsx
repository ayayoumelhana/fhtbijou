'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, Star, ShoppingCart } from 'lucide-react';
import { Product } from '@/lib/db';
import { useShop } from '@/context/ShopContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { wishlist, toggleWishlist, addToCart } = useShop();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-[#FAF9F7] rounded-[18px] overflow-hidden border border-[#F2ECE7] hover:border-[#D8C6A5] transition-colors duration-500 shadow-sm hover:shadow-md flex flex-col h-full"
    >
      {/* Product Image Gallery Wrapper */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F2ECE7]">
        {/* Wishlist Heart */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-[#FAF9F7]/80 backdrop-blur-sm shadow-sm hover:bg-[#FAF9F7] transition-all hover:scale-105"
          aria-label="Toggle wishlist"
        >
          <Heart
            size={16}
            className={`transition-colors duration-300 ${
              isWishlisted ? 'fill-[#D8C6A5] text-[#D8C6A5]' : 'text-[#222222]'
            }`}
          />
        </button>

        {/* Labels: New / Limited / Out of Stock */}
        <div className="absolute top-4 left-4 z-20 flex flex-col space-y-1.5">
          {product.stock <= 0 && (
            <span className="bg-red-500 text-white font-inter text-[9px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-xs">
              Épuisé
            </span>
          )}
          {product.isNew && (
            <span className="bg-[#FAF9F7] text-[#222222] font-inter text-[9px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-xs border border-[#F2ECE7]">
              Nouveau
            </span>
          )}
          {product.isLimited && (
            <span className="bg-[#222222] text-[#FAF9F7] font-inter text-[9px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full shadow-xs">
              Édition Limitée
            </span>
          )}
        </div>

        {/* Product Image Link */}
        <Link href={`/products/${product.id}`} className="block w-full h-full">
          {/* Main Image */}
          <div className="relative w-full h-full transition-transform duration-700 ease-[0.16, 1, 0.3, 1] group-hover:scale-105">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-opacity duration-500"
              priority={false}
            />
            {product.images[1] && (
              <Image
                src={product.images[1]}
                alt={`${product.name} alternate`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                priority={false}
              />
            )}
          </div>
        </Link>

        {/* Quick Add Button Overlay */}
        <div className="absolute bottom-4 left-4 right-4 z-20 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            disabled={product.stock <= 0}
            className="w-full bg-[#FAF9F7]/95 backdrop-blur-xs text-[#222222] font-inter text-xs tracking-widest font-semibold uppercase py-3 px-4 rounded-[12px] shadow-md border border-[#F2ECE7] hover:bg-[#222222] hover:text-[#FAF9F7] hover:border-[#222222] transition-all flex items-center justify-center space-x-2"
          >
            <ShoppingCart size={14} />
            <span>{product.stock > 0 ? 'Ajout Rapide' : 'En Rupture'}</span>
          </button>
        </div>
      </div>

      {/* Info Details */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          {/* Rating */}
          <div className="flex items-center space-x-1 mb-1.5 text-xs text-[#D8C6A5]">
            <Star size={11} className="fill-[#D8C6A5]" />
            <span className="font-inter text-[10px] font-semibold text-[#222222]">
              {product.rating.toFixed(1)}
            </span>
          </div>

          {/* Title */}
          <Link href={`/products/${product.id}`}>
            <h3 className="font-serif text-[15px] font-normal text-[#222222] leading-snug tracking-wide group-hover:text-[#D8C6A5] transition-colors duration-300">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Price & Material */}
        <div className="mt-4 flex items-baseline justify-between border-t border-[#F2ECE7]/80 pt-3">
          <div className="flex items-center space-x-2">
            <span className="font-inter text-xs font-semibold text-[#222222]">
              {product.price} Dh
            </span>
            {product.originalPrice && (
              <span className="font-inter text-[11px] text-[#9C9C9C] line-through">
                {product.originalPrice} Dh
              </span>
            )}
          </div>
          <span className="font-inter text-[9px] tracking-wide text-[#9C9C9C] max-w-[120px] truncate">
            {product.material.split(',')[0]}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
