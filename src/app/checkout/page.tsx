'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck, Check, MessageSquare, Truck } from 'lucide-react';
import Header from '@/components/Header';
import { useShop } from '@/context/ShopContext';
import { db } from '@/lib/db';
import confetti from 'canvas-confetti';

function CheckoutPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const querySuccess = searchParams.get('success');
  const queryOrderId = searchParams.get('orderId');

  const {
    cart,
    clearCart,
    coupon,
    applyCoupon,
    getCartSubtotal,
    getCartDiscount,
    getCartTotal
  } = useShop();

  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Casablanca');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');

  const [couponCode, setCouponCode] = useState('');
  const [couponError, setCouponError] = useState(false);
  const [couponSuccess, setCouponSuccess] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');

  useEffect(() => {
    // Redirect if cart is empty on mount (and order hasn't just succeeded)
    if (cart.length === 0 && !orderSuccess && querySuccess !== 'true') {
      router.push('/');
    }
  }, [cart, orderSuccess, router, querySuccess]);

  // Hook for successful payment redirection back to our portal
  useEffect(() => {
    if (querySuccess === 'true' && queryOrderId && !orderSuccess) {
      setTimeout(() => {
        setPlacedOrderId(queryOrderId);
        setOrderSuccess(true);
        clearCart();

        // Decrement product stocks
        const currentOrder = db.getOrders().find(o => o.id === queryOrderId);
        if (currentOrder) {
          currentOrder.items.forEach((item) => {
            const prod = db.getProductById(item.product.id);
            if (prod) {
              db.saveProduct({
                ...prod,
                stock: Math.max(0, prod.stock - item.quantity)
              });
            }
          });
        }

        // Celebrate transaction completion
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#D8C6A5', '#222222', '#F2ECE7', '#FAF9F7']
        });
      }, 0);
    }
  }, [querySuccess, queryOrderId, orderSuccess, clearCart]);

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

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    setIsSubmitting(true);

    const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    
    const newOrder = {
      id: orderId,
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      customerAddress: address,
      customerCity: city,
      paymentMethod: paymentMethod,
      items: [...cart],
      total: getCartTotal(),
      status: 'Pending' as const,
      date: new Date().toISOString(),
      couponCode: coupon?.code || undefined,
      discountAmount: getCartDiscount()
    };

    if (paymentMethod === 'cod') {
      // Cash on Delivery
      setTimeout(() => {
        db.saveOrder(newOrder);

        // Decrement product stocks
        cart.forEach((item) => {
          const prod = db.getProductById(item.product.id);
          if (prod) {
            db.saveProduct({
              ...prod,
              stock: Math.max(0, prod.stock - item.quantity)
            });
          }
        });

        setPlacedOrderId(orderId);
        setIsSubmitting(false);
        setOrderSuccess(true);
        clearCart();

        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#D8C6A5', '#222222', '#F2ECE7', '#FAF9F7']
        });
      }, 2000);
    } else {
      // Card payment - save draft order in local db first
      db.saveOrder(newOrder);

      // Call server route which redirects to YouCan Pay test/mock gateway
      fetch('/api/youcanpay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: orderId,
          amount: getCartTotal(),
          customerName: name,
          customerEmail: email,
          customerPhone: phone,
          customerAddress: address,
          customerCity: city
        })
      })
      .then(res => res.json())
      .then(data => {
        if (data.url) {
          window.location.href = data.url;
        } else {
          setIsSubmitting(false);
          alert('Erreur YouCan Pay. Veuillez réessayer.');
        }
      })
      .catch(err => {
        console.error(err);
        setIsSubmitting(false);
        alert('Erreur réseau. Impossible de contacter la passerelle.');
      });
    }
  };

  if (orderSuccess) {
    const waMessage = encodeURIComponent(
      `Bonjour FHT & BIJOU, je viens de passer la commande numéro *${placedOrderId}* pour un montant total de *${db.getOrders().find(o => o.id === placedOrderId)?.total || getCartTotal()} Dh*.\n\n` +
      `👤 *Nom* : ${name || 'Acheteur'}\n` +
      `📞 *Téléphone* : ${phone || 'N/A'}\n` +
      `📍 *Adresse* : ${address || 'N/A'}\n` +
      `🏙️ *Ville* : ${city}\n` +
      `💳 *Mode de paiement* : ${paymentMethod === 'cod' ? 'Paiement à la livraison' : 'Paiement en ligne par carte'}\n\n` +
      `Merci de confirmer ma commande !`
    );
    const whatsappUrl = `https://wa.me/212666372782?text=${waMessage}`;

    return (
      <div className="min-h-screen bg-[#FAF9F7] text-[#222222] font-sans flex flex-col justify-between">
        <Header />
        
        <div className="max-w-xl mx-auto px-6 py-32 text-center flex-grow flex flex-col justify-center items-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', duration: 0.6 }}
            className="w-20 h-20 rounded-full bg-[#D8C6A5] text-[#FAF9F7] flex items-center justify-center mb-8 shadow-md"
          >
            <Check size={36} strokeWidth={2.5} />
          </motion.div>

          <span className="font-inter text-[10px] tracking-[0.4em] uppercase text-[#D8C6A5] font-semibold block mb-3">Commande Confirmée</span>
          <h1 className="font-serif text-3xl font-light mb-4">Votre commande a bien été enregistrée.</h1>
          
          <p className="text-sm font-light text-[#9C9C9C] leading-relaxed mb-6 max-w-md">
            {"Merci pour votre confiance. Vos bijoux sont en cours d'emballage dans nos boîtes en lin FHT&BIJOU signature."}
          </p>

          <div className="w-full max-w-md bg-[#25D366]/10 border border-[#25D366]/20 p-5 rounded-[18px] mb-8 text-center space-y-3">
            <p className="font-inter text-xs font-semibold text-[#222222]">
              👉 Action requise : Confirmez votre commande en un clic sur WhatsApp
            </p>
            <p className="font-inter text-[11px] text-gray-500">
              Pour accélérer la livraison, cliquez ci-dessous pour nous envoyer votre confirmation automatique.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2.5 bg-[#25D366] text-white font-inter text-xs tracking-widest font-semibold uppercase py-3.5 px-6 rounded-[12px] hover:bg-[#20ba56] transition-colors shadow-md w-full justify-center"
            >
              <MessageSquare size={16} className="fill-white" />
              <span>Confirmer sur WhatsApp</span>
            </a>
          </div>

          <div className="bg-[#F2ECE7]/30 border border-[#F2ECE7] rounded-[18px] p-6 w-full max-w-sm mb-10 text-left font-inter text-xs text-[#222222]">
            <div className="flex justify-between border-b border-[#F2ECE7] pb-3 mb-3 font-semibold">
              <span>Référence Commande</span>
              <span className="font-mono text-[#D8C6A5]">{placedOrderId}</span>
            </div>
            <div className="flex justify-between">
              <span>Statut de paiement</span>
              <span className="font-semibold text-[#D8C6A5] uppercase tracking-wider text-[10px]">
                {paymentMethod === 'cod' ? 'À payer à la livraison' : 'Payé en ligne'}
              </span>
            </div>
          </div>

          <Link
            href="/"
            className="bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-4 px-8 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-colors"
          >
            Retourner à la boutique
          </Link>
        </div>

        <footer className="py-6 border-t border-[#F2ECE7] text-center text-[10px] tracking-wider text-[#9C9C9C] uppercase font-inter">
          © 2026 FHT & BIJOU Jewelry.
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#222222] font-sans selection:bg-[#D8C6A5] selection:text-[#222222] pb-24">
      <Header />
      
      {/* Checkout Content */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        
        {/* Left Column: Form details */}
        <div className="lg:col-span-7">
          <Link href="/cart" className="inline-flex items-center space-x-2 text-xs font-semibold text-[#9C9C9C] hover:text-[#222222] transition-colors mb-6">
            <ArrowLeft size={14} />
            <span>Retour au panier</span>
          </Link>

          <h1 className="font-serif text-3xl font-light text-[#222222] mb-8">Informations de Livraison</h1>

          <form onSubmit={handleSubmitOrder} className="space-y-8">
            
            {/* Contact details */}
            <div className="space-y-4">
              <h2 className="font-serif text-lg font-normal text-[#222222]">1. Contact & Suivi</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#9C9C9C]">Nom Complet *</label>
                  <input
                    type="text"
                    required
                    placeholder="Saisissez votre nom"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[12px] px-4 py-3.5 text-xs font-inter"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#9C9C9C]">Téléphone (WhatsApp de préférence) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="ex: 0661234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[12px] px-4 py-3.5 text-xs font-inter"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#9C9C9C]">Adresse E-mail *</label>
                <input
                  type="email"
                  required
                  placeholder="votre@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[12px] px-4 py-3.5 text-xs font-inter"
                />
              </div>
            </div>

            {/* Delivery address */}
            <div className="space-y-4">
              <h2 className="font-serif text-lg font-normal text-[#222222]">2. Adresse de Livraison</h2>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#9C9C9C]">Adresse de livraison au Maroc *</label>
                <input
                  type="text"
                  required
                  placeholder="Rue, Quartier, Numéro d'appartement/maison"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[12px] px-4 py-3.5 text-xs font-inter"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#9C9C9C]">Ville *</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[12px] px-4 py-3.5 text-xs font-inter cursor-pointer"
                >
                  <option value="Casablanca">Casablanca (Livraison 24h)</option>
                  <option value="Rabat">Rabat / Salé</option>
                  <option value="Marrakech">Marrakech</option>
                  <option value="Tanger">Tanger</option>
                  <option value="Fes">Fès</option>
                  <option value="Agadir">Agadir</option>
                  <option value="Kenitra">Kénitra</option>
                  <option value="Oujda">Oujda</option>
                  <option value="Autre">Autre Ville (Maroc)</option>
                </select>
              </div>
            </div>

            {/* Payment methods */}
            <div className="space-y-4">
              <h2 className="font-serif text-lg font-normal text-[#222222]">3. Mode de Paiement</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Cash on Delivery option */}
                <label className={`border-2 rounded-[18px] p-5 flex flex-col justify-between cursor-pointer transition-all ${
                  paymentMethod === 'cod' ? 'border-[#D8C6A5] bg-[#F2ECE7]/10' : 'border-[#F2ECE7] bg-transparent hover:border-[#D8C6A5]/50'
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="sr-only"
                  />
                  <div className="space-y-1">
                    <p className="font-serif text-sm font-semibold text-[#222222]">Paiement à la livraison</p>
                    <p className="font-inter text-[11px] text-[#9C9C9C] leading-normal">
                      Payez en espèces à domicile lors de la réception de votre colis.
                    </p>
                  </div>
                  <span className="font-inter text-[10px] font-bold text-[#D8C6A5] uppercase tracking-wider pt-3">
                    Espèces (COD)
                  </span>
                </label>

                {/* Credit card option */}
                <label className={`border-2 rounded-[18px] p-5 flex flex-col justify-between cursor-pointer transition-all ${
                  paymentMethod === 'card' ? 'border-[#D8C6A5] bg-[#F2ECE7]/10' : 'border-[#F2ECE7] bg-transparent hover:border-[#D8C6A5]/50'
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                    className="sr-only"
                  />
                  <div className="space-y-1">
                    <p className="font-serif text-sm font-semibold text-[#222222]">Carte Bancaire</p>
                    <p className="font-inter text-[11px] text-[#9C9C9C] leading-normal">
                      Payez instantanément par carte marocaine ou internationale via YouCan Pay.
                    </p>
                  </div>
                  <span className="font-inter text-[10px] font-bold text-orange-500 uppercase tracking-wider pt-3">
                    YouCan Pay
                  </span>
                </label>
              </div>
            </div>

            {/* Order execution */}
            <div className="pt-4 border-t border-[#F2ECE7] flex flex-col space-y-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-4 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-colors shadow-md flex items-center justify-center space-x-3 disabled:bg-[#9C9C9C] disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Traitement en cours...</span>
                  </>
                ) : (
                  <span>{paymentMethod === 'cod' ? 'Valider ma commande (Payer à la livraison)' : 'Procéder au Paiement par Carte'}</span>
                )}
              </button>
              
              <div className="flex items-center justify-center space-x-2 text-[10px] text-[#9C9C9C] font-semibold uppercase tracking-wider">
                <ShieldCheck size={14} className="text-green-600" />
                <span>Paiement sécurisé crypté SSL</span>
              </div>
            </div>

          </form>
        </div>

        {/* Right Column: Checkout cart details */}
        <div className="lg:col-span-5 bg-[#F2ECE7]/25 border border-[#F2ECE7] rounded-[24px] p-6 self-start space-y-6">
          <h2 className="font-serif text-xl font-normal text-[#222222]">Votre Sélection</h2>
          
          <div className="divide-y divide-[#F2ECE7]/70 max-h-[300px] overflow-y-auto pr-2 space-y-4">
            {cart.map((item, idx) => (
              <div key={item.product.id} className={`flex items-center gap-4 ${idx > 0 ? 'pt-4' : ''}`}>
                <div className="relative w-14 aspect-[3/4] rounded-lg overflow-hidden bg-[#F2ECE7] flex-shrink-0">
                  <Image
                    src={item.product.images[0]}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="56px"
                  />
                </div>
                <div className="flex-grow min-w-0">
                  <h4 className="font-serif text-xs font-semibold text-[#222222] truncate">{item.product.name}</h4>
                  <p className="font-inter text-[9px] text-[#9C9C9C] tracking-wide uppercase mt-0.5">{item.product.material.split(',')[0]}</p>
                  <p className="font-inter text-[10px] text-gray-500 mt-1">Qté: {item.quantity}</p>
                </div>
                <span className="font-inter text-xs font-semibold text-[#222222] flex-shrink-0">{item.product.price * item.quantity} Dh</span>
              </div>
            ))}
          </div>

          {/* Coupon Entry */}
          <form onSubmit={handleApplyCoupon} className="flex gap-2 pt-4 border-t border-[#F2ECE7]/70">
            <input
              type="text"
              placeholder="Code Promo"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              className="flex-grow bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-3.5 py-2 text-xs font-inter uppercase"
            />
            <button
              type="submit"
              className="bg-[#222222] text-[#FAF9F7] px-4 py-2 rounded-[10px] text-xs font-semibold tracking-wider uppercase hover:bg-[#D8C6A5] hover:text-[#222222] transition-colors"
            >
              Appliquer
            </button>
          </form>

          {couponError && (
            <p className="font-inter text-[10px] text-red-500 font-semibold">Code promotionnel invalide ou expiré.</p>
          )}
          {couponSuccess && (
            <p className="font-inter text-[10px] text-green-600">Code promo appliqué avec succès !</p>
          )}

          {/* Financials details summary */}
          <div className="space-y-2 border-t border-[#F2ECE7] pt-4 font-inter text-xs text-[#222222]/80">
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
            <div className="flex justify-between">
              <span>Frais de Livraison</span>
              <span className="text-green-600 font-medium">Gratuit</span>
            </div>
            <div className="flex justify-between border-t border-[#F2ECE7] pt-3 text-sm text-[#222222] font-semibold">
              <span className="font-serif">Total à Payer</span>
              <span className="text-base font-inter">{getCartTotal()} Dh</span>
            </div>
          </div>
          
          <div className="pt-2 border-t border-[#F2ECE7] flex items-center space-x-2 text-[10px] text-[#9C9C9C]">
            <Truck size={14} className="text-[#D8C6A5]" />
            <span>Livraison express partout au Maroc sous 24h à 48h.</span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center font-serif text-lg text-[#9C9C9C]">
        Chargement du paiement...
      </div>
    }>
      <CheckoutPageContent />
    </Suspense>
  );
}
