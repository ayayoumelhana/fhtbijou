'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, Tag, ShoppingBag } from 'lucide-react';
import { useShop } from '@/context/ShopContext';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
    coupon,
    applyCoupon,
    removeCoupon,
    getCartSubtotal,
    getCartDiscount,
    getCartTotal
  } = useShop();

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState(false);
  const [couponSuccess, setCouponSuccess] = useState(false);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(false);
    setCouponSuccess(false);

    if (!couponCode.trim()) return;

    const success = applyCoupon(couponCode);
    if (success) {
      setCouponSuccess(true);
      setCouponCode('');
    } else {
      setCouponError(true);
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-[#222222]"
          />

          {/* Cart Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[#FAF9F7] shadow-2xl flex flex-col justify-between"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-6 border-b border-[#F2ECE7]">
              <div className="flex items-center space-x-2.5">
                <ShoppingBag size={18} className="text-[#222222]" />
                <span className="font-serif text-lg tracking-wider text-[#222222]">
                  Votre Panier ({totalItems})
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-1 hover:text-[#D8C6A5] transition-colors"
                aria-label="Fermer le panier"
              >
                <X size={20} />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto px-6 py-4 space-y-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <ShoppingBag size={48} className="text-[#9C9C9C]/40 mb-4 stroke-[1]" />
                  <p className="font-serif text-base text-[#222222] mb-1">Votre panier est vide</p>
                  <p className="font-inter text-xs text-[#9C9C9C] mb-6">
                    Ajoutez des bijoux raffinés pour raconter votre histoire.
                  </p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-3 px-6 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-all"
                  >
                    Découvrir la Collection
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex space-x-4 border-b border-[#F2ECE7]/60 pb-4"
                  >
                    {/* Item Image */}
                    <div className="relative w-20 aspect-[3/4] bg-[#F2ECE7] rounded-[10px] overflow-hidden flex-shrink-0">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <Link
                            href={`/products/${item.product.id}`}
                            onClick={() => setCartOpen(false)}
                            className="font-serif text-sm font-medium text-[#222222] hover:text-[#D8C6A5] transition-colors leading-tight pr-2"
                          >
                            {item.product.name}
                          </Link>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="text-[#9C9C9C] hover:text-red-500 transition-colors p-1"
                            aria-label="Supprimer le produit"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <p className="font-inter text-[10px] text-[#9C9C9C] mt-1">
                          {item.product.material.split(',')[0]}
                        </p>
                      </div>

                      <div className="flex justify-between items-center mt-2">
                        {/* Quantity controls */}
                        <div className="flex items-center border border-[#F2ECE7] bg-[#F2ECE7]/30 rounded-full py-0.5 px-2">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 hover:text-[#D8C6A5] transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="font-inter text-xs font-semibold px-2.5 text-[#222222]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            disabled={item.quantity >= item.product.stock}
                            className="p-1 hover:text-[#D8C6A5] transition-colors disabled:opacity-30"
                          >
                            <Plus size={12} />
                          </button>
                        </div>

                        {/* Price */}
                        <span className="font-inter text-xs font-semibold text-[#222222]">
                          {item.product.price * item.quantity} Dh
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary (if cart has items) */}
            {cart.length > 0 && (
              <div className="border-t border-[#F2ECE7] bg-[#FAF9F7] px-6 py-6 space-y-4">
                {/* Coupon Code Section */}
                <form onSubmit={handleApplyCoupon} className="flex space-x-2">
                  <div className="relative flex-grow">
                    <Tag className="absolute left-3 top-2.5 text-[#9C9C9C]" size={14} />
                    <input
                      type="text"
                      placeholder={coupon ? `Appliqué: ${coupon.code}` : "Code Promo"}
                      disabled={!!coupon}
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      className="w-full bg-[#F2ECE7]/30 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] pl-9 pr-3 py-2 text-xs font-inter uppercase tracking-wider"
                    />
                  </div>
                  {coupon ? (
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="bg-[#222222] text-[#FAF9F7] px-4 rounded-[10px] text-xs font-inter font-semibold tracking-wider hover:bg-red-500 transition-all uppercase"
                    >
                      Effacer
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="bg-[#F2ECE7] text-[#222222] border border-[#F2ECE7] hover:border-[#D8C6A5] px-4 rounded-[10px] text-xs font-inter font-semibold tracking-wider hover:bg-[#FAF9F7] transition-all uppercase"
                    >
                      Appliquer
                    </button>
                  )}
                </form>

                {couponError && (
                  <p className="font-inter text-[10px] text-red-500 pl-1">Code promo invalide ou expiré.</p>
                )}
                {couponSuccess && (
                  <p className="font-inter text-[10px] text-green-600 pl-1">Code promo appliqué avec succès !</p>
                )}

                {/* Subtotal, discount & total */}
                <div className="space-y-1.5 pt-2 font-inter text-xs text-[#222222]/80">
                  <div className="flex justify-between">
                    <span>Sous-total</span>
                    <span className="font-semibold">{getCartSubtotal()} Dh</span>
                  </div>
                  {coupon && (
                    <div className="flex justify-between text-green-600 font-medium">
                      <span>Remise ({coupon.discountPercentage}%)</span>
                      <span>-{getCartDiscount()} Dh</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[#F2ECE7] pt-3 text-sm text-[#222222] font-semibold">
                    <span className="font-serif">Total Estimé</span>
                    <span className="text-base font-inter">{getCartTotal()} Dh</span>
                  </div>
                </div>

                {/* Checkout Link */}
                <Link
                  href="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="block w-full bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-4 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-all text-center"
                >
                  Passer la commande
                </Link>
                <p className="font-inter text-[9px] text-[#9C9C9C] text-center">
                  Livraison offerte partout au Maroc dès 250 Dh.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
