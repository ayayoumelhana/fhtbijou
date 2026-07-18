'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Minus, Plus, Trash, ArrowLeft, ShoppingBag } from 'lucide-react';
import Header from '@/components/Header';
import { useShop } from '@/context/ShopContext';

export default function CartPage() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    coupon,
    applyCoupon,
    removeCoupon,
    getCartSubtotal,
    getCartDiscount,
    getCartTotal
  } = useShop();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = getCartSubtotal();
  const discount = getCartDiscount();
  const total = getCartTotal();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const success = applyCoupon(couponInput.trim());
    if (success) {
      setCouponError(null);
    } else {
      setCouponError("Code promo invalide");
    }
    setCouponInput('');
  };

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#222222] font-sans selection:bg-[#D8C6A5]">
      <Header />

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-24">
        {/* Title */}
        <div className="border-b border-[#F2ECE7] pb-6 mb-10">
          <span className="font-inter text-[10px] tracking-[0.4em] uppercase text-[#D8C6A5] font-semibold block mb-2">{"FHT&BIJOU"}</span>
          <h1 className="font-serif text-3xl font-light">{"Votre Panier"}</h1>
        </div>

        {totalItems === 0 ? (
          <div className="text-center py-20 bg-[#F2ECE7]/10 border border-[#F2ECE7] rounded-[18px] max-w-md mx-auto space-y-6">
            <div className="w-16 h-16 bg-[#F2ECE7] rounded-full flex items-center justify-center mx-auto text-[#9C9C9C]">
              <ShoppingBag size={24} />
            </div>
            <div className="space-y-2">
              <h2 className="font-serif text-lg">{"Votre panier est vide"}</h2>
              <p className="text-xs text-[#9C9C9C] font-light">{"Découvrez nos magnifiques bijoux et accessoires pour commencer votre panier."}</p>
            </div>
            <Link
              href="/products"
              className="inline-block bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-3.5 px-8 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-colors"
            >
              {"Découvrir nos produits"}
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Cart Items List */}
            <div className="lg:col-span-8 space-y-6">
              <div className="border border-[#F2ECE7] rounded-[18px] bg-[#FAF9F7] overflow-hidden divide-y divide-[#F2ECE7]/60">
                {cart.map((item) => (
                  <div key={item.product.id} className="p-6 flex items-center gap-6">
                    {/* Thumbnail */}
                    <div className="relative w-20 aspect-[3/4] rounded-lg overflow-hidden bg-[#F2ECE7] flex-shrink-0">
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </div>

                    {/* Details */}
                    <div className="flex-grow min-w-0 space-y-1">
                      <Link href={`/products/${item.product.id}`} className="font-serif text-sm font-semibold text-[#222222] hover:text-[#D8C6A5] transition-colors block truncate">
                        {item.product.name}
                      </Link>
                      <p className="font-inter text-[10px] text-[#9C9C9C] uppercase tracking-wider">{item.product.material.split(',')[0]}</p>
                      <p className="font-inter text-xs font-semibold text-[#222222] pt-2">{item.product.price} Dh</p>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center border border-[#F2ECE7] bg-[#F2ECE7]/20 rounded-full px-2 py-1">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1 hover:text-[#D8C6A5] transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="font-inter text-xs font-semibold px-3 min-w-[24px] text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        disabled={item.quantity >= item.product.stock}
                        className="p-1 hover:text-[#D8C6A5] transition-colors disabled:opacity-30"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    {/* Subtotal & Delete */}
                    <div className="text-right space-y-2 flex-shrink-0 min-w-[80px]">
                      <p className="font-inter text-xs font-semibold">{item.product.price * item.quantity} Dh</p>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-red-500 hover:text-red-700 p-1 transition-colors inline-block"
                        aria-label="Remove item"
                      >
                        <Trash size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Back to shop */}
              <Link href="/products" className="inline-flex items-center space-x-2 text-xs font-semibold tracking-wider text-[#9C9C9C] hover:text-[#222222] transition-colors">
                <ArrowLeft size={14} />
                <span>{"Continuer mes achats"}</span>
              </Link>
            </div>

            {/* Cart Summary Card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="border border-[#F2ECE7] rounded-[18px] bg-[#F2ECE7]/10 p-6 space-y-6">
                <h3 className="font-serif text-lg font-normal">{"Récapitulatif de Commande"}</h3>

                {/* Subtotals list */}
                <div className="space-y-3.5 text-xs font-inter border-b border-[#F2ECE7] pb-4">
                  <div className="flex justify-between text-gray-500">
                    <span>{"Sous-total"}</span>
                    <span>{subtotal} Dh</span>
                  </div>

                  {coupon ? (
                    <div className="flex justify-between text-green-600 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <span>{`Code promo (${coupon.code})`}</span>
                        <button onClick={removeCoupon} className="text-red-500 hover:text-red-700 text-[10px] underline">{"[Retirer]"}</button>
                      </div>
                      <span>-{discount} Dh</span>
                    </div>
                  ) : null}

                  <div className="flex justify-between text-gray-500">
                    <span>{"Livraison (Maroc)"}</span>
                    <span className="text-green-600 uppercase font-semibold">{"Gratuit"}</span>
                  </div>
                </div>

                {/* Final Total */}
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="font-serif">{"Total"}</span>
                  <span className="font-inter text-[#D8C6A5] text-base">{total} Dh</span>
                </div>

                {/* Promo Code Form */}
                {!coupon && (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Code Promo (ex. FHT10)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-grow bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-3.5 py-2 text-xs font-inter uppercase"
                    />
                    <button
                      type="submit"
                      className="bg-[#222222] text-[#FAF9F7] px-4 py-2 rounded-[10px] text-xs font-semibold tracking-wider uppercase hover:bg-[#D8C6A5] hover:text-[#222222] transition-colors"
                    >
                      {"Appliquer"}
                    </button>
                  </form>
                )}
                {couponError && <p className="text-red-500 font-inter text-[10px] font-semibold mt-1">{couponError}</p>}

                {/* Checkout Link */}
                <Link
                  href="/checkout"
                  className="block w-full bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase text-center py-4 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-colors shadow-md"
                >
                  {"Passer la commande"}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
