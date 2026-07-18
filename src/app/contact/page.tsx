'use client';

import React, { useState } from 'react';
import Header from '@/components/Header';
import CartDrawer from '@/components/CartDrawer';
import { Sparkles, MessageCircle, MapPin, Mail, Phone, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ContactPage() {
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formMessage, setFormMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formMessage.trim()) return;

    // Simulate contact message API submit
    setSuccess(true);
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormMessage('');
    setTimeout(() => setSuccess(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#222222] font-sans pb-24 relative overflow-hidden">
      <Header />
      <CartDrawer />

      {/* Decorative Moon Circular shape */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full border border-[#D8C6A5]/10 pointer-events-none -z-10" />

      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-12 text-center">
        <div className="inline-flex items-center space-x-2 text-[10px] tracking-[0.4em] uppercase font-semibold text-[#D8C6A5] mb-4">
          <Sparkles size={12} />
          <span>Nous Contacter</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-5xl font-light tracking-wide leading-tight">
          Boutique Casablanca & Service Client
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mt-8">
        
        {/* Left Side: Contact Form */}
        <div className="lg:col-span-6 bg-[#F2ECE7]/20 border border-[#F2ECE7] p-8 rounded-[18px]">
          <h2 className="font-serif text-xl font-light text-[#222222] mb-6">Écrivez-nous un message</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Nom Complet</label>
              <input
                type="text"
                required
                placeholder="e.g. Salma El Fassi"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                className="w-full bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-3 text-xs font-inter"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Adresse E-mail</label>
              <input
                type="email"
                required
                placeholder="e.g. salma@gmail.com"
                value={formEmail}
                onChange={(e) => setFormEmail(e.target.value)}
                className="w-full bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-3 text-xs font-inter"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Numéro de Téléphone (Optionnel)</label>
              <input
                type="tel"
                placeholder="e.g. +212 6 61 23 45 67"
                value={formPhone}
                onChange={(e) => setFormPhone(e.target.value)}
                className="w-full bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-3 text-xs font-inter"
              />
            </div>

            <div>
              <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Votre Message</label>
              <textarea
                required
                rows={5}
                placeholder="Comment pouvons-nous vous aider ? (Bijoux sur mesure, commande spéciale, etc.)"
                value={formMessage}
                onChange={(e) => setFormMessage(e.target.value)}
                className="w-full bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-3 text-xs font-inter leading-relaxed resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-4 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-all flex items-center justify-center space-x-2"
            >
              Envoyer le message
            </button>
          </form>

          <AnimatePresence>
            {success && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 flex items-center justify-center space-x-2 text-green-600 font-inter text-xs font-semibold"
              >
                <Check size={14} />
                <span>Merci ! Votre message a bien été envoyé.</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Side: Address & Map Info */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-4">
            <h2 className="font-serif text-xl font-light text-[#222222] border-b border-[#F2ECE7] pb-3">Informations Pratiques</h2>
            
            <div className="space-y-4 text-xs font-inter text-[#222222]/90">
              <div className="flex items-start space-x-3">
                <MapPin className="text-[#D8C6A5] mt-0.5 flex-shrink-0" size={16} />
                <div>
                  <p className="font-semibold text-sm">Boutique FHT&BIJOU</p>
                  <p className="font-light text-gray-500">12 Rue Al Kaissi, Quartier Maarif, Casablanca, Maroc</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className="text-[#D8C6A5] mt-0.5 flex-shrink-0" size={16} />
                <div>
                  <p className="font-semibold text-sm">Téléphone & WhatsApp</p>
                  <p className="font-light text-gray-500">+212 6 66 37 27 82</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="text-[#D8C6A5] mt-0.5 flex-shrink-0" size={16} />
                <div>
                  <p className="font-semibold text-sm">Service Conciergerie</p>
                  <p className="font-light text-gray-500">concierge@fht-bijou.jewelry</p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps iFrame */}
          <div className="border border-[#F2ECE7] rounded-[18px] overflow-hidden shadow-xs relative aspect-video w-full bg-[#F2ECE7]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3323.77123961129!2d-7.6358327!3d33.585232!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7d298f2441999%3A0xe543e498305c48b1!2sMaarif%2C%20Casablanca!5e0!3m2!1sfr!2sma!4v1745404100000!5m2!1sfr!2sma"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map Maarif Casablanca"
            />
          </div>

          {/* Quick WhatsApp Action Button */}
          <div className="bg-[#25D366]/10 border border-[#25D366]/20 p-5 rounded-[18px] flex items-center justify-between">
            <div className="space-y-1">
              <p className="font-inter text-xs font-semibold text-[#222222]">{"Besoin d'une réponse rapide ?"}</p>
              <p className="font-inter text-[11px] text-gray-500">{"Discutez en direct avec nous sur WhatsApp pour toute question ou commande rapide."}</p>
            </div>
            <a
              href="https://wa.me/212666372782?text=Bonjour%20FHT%26BIJOU%20%2C%20je%20souhaite%20avoir%20des%20informations%20sur%20vos%20bijoux."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white p-3 rounded-[12px] hover:bg-[#20ba56] transition-colors flex items-center justify-center flex-shrink-0"
              aria-label="WhatsApp chat"
            >
              <MessageCircle size={18} className="fill-white text-white" />
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}
