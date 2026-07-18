'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhatsAppButton() {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed bottom-6 right-6 z-40"
    >
      <a
        href="https://wa.me/212666372782?text=Bonjour%20FHT%26BIJOU%20%2C%20je%20souhaite%20avoir%20des%20informations%20sur%20vos%20bijoux."
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] text-[#FAF9F7] rounded-full shadow-lg flex items-center justify-center hover:bg-[#20ba56] hover:scale-105 active:scale-95 transition-all relative group"
        aria-label="Contacter sur WhatsApp"
      >
        <MessageCircle size={26} className="fill-[#FAF9F7] text-[#FAF9F7]" />
        
        {/* Tooltip on hover */}
        <span className="absolute right-16 bg-[#222222] text-[#FAF9F7] font-inter text-[10px] tracking-wider uppercase font-semibold px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap shadow-md">
          Discuter sur WhatsApp
        </span>
      </a>
    </motion.div>
  );
}
