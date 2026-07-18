'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CreditCard, ShieldCheck, CheckCircle2, Loader2, ArrowLeft } from 'lucide-react';

function YouCanPayMockContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const orderId = searchParams.get('orderId') || 'ORD-9999';
  const amount = searchParams.get('amount') || '0';

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardName, setCardName] = useState('');
  
  const [status, setStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('processing');
    
    // Simulate transaction delay
    setTimeout(() => {
      setStatus('success');
      // Redirect back to our checkout page success hook after showing success checkmark
      setTimeout(() => {
        router.push(`/checkout?success=true&orderId=${orderId}`);
      }, 1500);
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#334155] font-sans flex flex-col items-center justify-center p-4">
      {/* Header logo simulator */}
      <div className="w-full max-w-md bg-white border border-[#E2E8F0] rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-6 text-white flex justify-between items-center">
          <div>
            <h1 className="font-bold text-lg tracking-wide">YouCan Pay</h1>
            <p className="text-[10px] text-orange-100 uppercase tracking-widest font-semibold">Portail de Paiement Sécurisé</p>
          </div>
          <div className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-xs">
            🇲🇦 MAD
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Order Details Banner */}
          <div className="bg-amber-500/5 border border-amber-500/10 rounded-xl p-4 flex justify-between items-center text-xs">
            <div>
              <p className="text-[#64748B] font-semibold">Référence Commande</p>
              <p className="font-mono text-sm font-bold text-[#1E293B] mt-0.5">{orderId}</p>
            </div>
            <div className="text-right">
              <p className="text-[#64748B] font-semibold">Montant à Payer</p>
              <p className="text-lg font-extrabold text-orange-600 font-mono">{amount} Dh</p>
            </div>
          </div>

          {status === 'idle' && (
            <form onSubmit={handlePay} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block">{"Nom sur la carte"}</label>
                <input
                  type="text"
                  required
                  placeholder="Kenza Bennani"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="w-full bg-[#F8FAFC] border border-[#E2E8F0] focus:border-orange-500 focus:outline-none rounded-lg px-3.5 py-2.5 text-sm font-medium"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block">{"Numéro de Carte"}</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    maxLength={19}
                    placeholder="4242 4242 4242 4242"
                    value={cardNumber}
                    onChange={(e) => {
                      // auto space formatting
                      const val = e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim();
                      setCardNumber(val);
                    }}
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] focus:border-orange-500 focus:outline-none rounded-lg pl-10 pr-3.5 py-2.5 text-sm font-medium font-mono"
                  />
                  <CreditCard size={16} className="absolute left-3.5 top-3.5 text-gray-400" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block">{"Date d'expiration"}</label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder="MM/YY"
                    value={expiry}
                    onChange={(e) => {
                      let val = e.target.value.replace(/\//g, '');
                      if (val.length > 2) {
                        val = val.substring(0, 2) + '/' + val.substring(2);
                      }
                      setExpiry(val);
                    }}
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] focus:border-orange-500 focus:outline-none rounded-lg px-3.5 py-2.5 text-sm font-medium font-mono text-center"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider block">CVC</label>
                  <input
                    type="password"
                    required
                    maxLength={3}
                    placeholder="123"
                    value={cvc}
                    onChange={(e) => setCvc(e.target.value)}
                    className="w-full bg-[#F8FAFC] border border-[#E2E8F0] focus:border-orange-500 focus:outline-none rounded-lg px-3.5 py-2.5 text-sm font-medium font-mono text-center"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 text-white font-semibold py-3.5 px-4 rounded-xl hover:bg-orange-600 transition-colors shadow-md text-sm tracking-wide mt-6 flex items-center justify-center space-x-2"
              >
                <span>{`Payer ${amount} Dh`}</span>
              </button>
            </form>
          )}

          {status === 'processing' && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4">
              <Loader2 size={40} className="animate-spin text-orange-500" />
              <div className="text-center space-y-1">
                <p className="font-semibold text-sm text-[#1E293B]">{"Traitement de la transaction..."}</p>
                <p className="text-[11px] text-gray-400">{"Veuillez ne pas fermer cette fenêtre."}</p>
              </div>
            </div>
          )}

          {status === 'success' && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4 text-center">
              <CheckCircle2 size={48} className="text-green-500 animate-bounce" />
              <div className="space-y-1">
                <p className="font-bold text-base text-green-600">{"Paiement Réussi !"}</p>
                <p className="text-xs text-gray-400">{"Redirection vers votre boutique..."}</p>
              </div>
            </div>
          )}

          {/* Security details badges */}
          <div className="border-t border-[#E2E8F0] pt-4 flex items-center justify-center space-x-4 text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
            <span className="flex items-center gap-1"><ShieldCheck size={12} className="text-green-600" /> PCI-DSS Compliant</span>
            <span>•</span>
            <span>Cryptage SSL 256 bits</span>
          </div>
        </div>
      </div>

      {/* Back button simulator */}
      <button
        onClick={() => router.back()}
        className="mt-6 inline-flex items-center space-x-2 text-xs font-semibold text-gray-400 hover:text-gray-600 transition-colors"
      >
        <ArrowLeft size={14} />
        <span>{"Retourner au site marchant"}</span>
      </button>
    </div>
  );
}

export default function YouCanPayMockPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center text-sm font-semibold text-[#64748B]">
        {"Lancement de la passerelle..."}
      </div>
    }>
      <YouCanPayMockContent />
    </Suspense>
  );
}
