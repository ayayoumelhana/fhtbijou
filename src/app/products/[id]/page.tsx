'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Star, ChevronRight, ShoppingBag, Truck, Info, ArrowLeftRight } from 'lucide-react';
import Header from '@/components/Header';
import CartDrawer from '@/components/CartDrawer';
import ProductCard from '@/components/ProductCard';
import { db, Product } from '@/lib/db';
import { useShop } from '@/context/ShopContext';

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, wishlist, toggleWishlist } = useShop();

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'material' | 'size' | 'shipping'>('material');
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [isRotating360, setIsRotating360] = useState(false);
  const [rotationIndex, setRotationIndex] = useState(0);

  // Review fields
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    const id = params?.id as string;
    if (id) {
      const p = db.getProductById(id);
      if (p) {
        setTimeout(() => {
          setProduct(p);
        }, 0);
        db.addRecentlyViewed(id);
      } else {
        router.push('/');
      }
    }
  }, [params, router]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#FAF9F7] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#D8C6A5] border-t-transparent animate-spin" />
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);
  const relatedProducts = db.getProducts()
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;

    const newReview = {
      id: `r-${Date.now()}`,
      author: reviewName,
      rating: reviewRating,
      comment: reviewComment,
      date: new Date().toISOString().split('T')[0]
    };

    const updatedReviews = [newReview, ...product.reviews];
    const avgRating = updatedReviews.reduce((sum, r) => sum + r.rating, 0) / updatedReviews.length;

    const updatedProduct = {
      ...product,
      rating: parseFloat(avgRating.toFixed(1)),
      reviews: updatedReviews
    };

    db.saveProduct(updatedProduct);
    setProduct(updatedProduct);
    setReviewName('');
    setReviewComment('');
    setReviewSuccess(true);
    setTimeout(() => setReviewSuccess(false), 5000);
  };

  // Simulated 360 degree rotation frames (using alternate images)
  const rotationImages = [
    product.images[0],
    product.images[1] || product.images[0],
    product.images[0],
    product.images[1] || product.images[0],
  ];

  const handleRotationMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isRotating360) return;
    const bounds = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - bounds.left;
    const percent = x / bounds.width;
    const index = Math.floor(percent * rotationImages.length);
    setRotationIndex(Math.max(0, Math.min(index, rotationImages.length - 1)));
  };

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#222222] font-sans selection:bg-[#D8C6A5] selection:text-[#222222] pb-24">
      <Header />
      <CartDrawer />

      {/* Breadcrumbs */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-6 flex items-center space-x-2 text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C]">
        <Link href="/" className="hover:text-[#222222] transition-colors">Accueil</Link>
        <ChevronRight size={10} />
        <Link href="/" className="hover:text-[#222222] transition-colors">Boutique</Link>
        <ChevronRight size={10} />
        <span className="text-[#222222]">{product.name}</span>
      </div>

      {/* Main product detail section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          <div 
            className="relative aspect-[3/4] w-full bg-[#F2ECE7] rounded-[18px] overflow-hidden border border-[#F2ECE7] shadow-xs group cursor-crosshair"
            onMouseDown={() => setIsRotating360(true)}
            onMouseUp={() => setIsRotating360(false)}
            onMouseLeave={() => setIsRotating360(false)}
            onMouseMove={handleRotationMove}
          >
            <Image
              src={isRotating360 ? rotationImages[rotationIndex] : product.images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 hover:scale-110"
              sizes="(max-width: 1024px) 100vw, 700px"
              priority
            />
            {isRotating360 && (
              <div className="absolute inset-0 bg-[#222222]/5 backdrop-blur-xs flex items-center justify-center pointer-events-none">
                <span className="bg-[#FAF9F7]/95 px-4 py-2 rounded-full text-[10px] tracking-widest font-semibold uppercase shadow-md text-[#222222]">
                  Rotation 360°
                </span>
              </div>
            )}
            {!isRotating360 && product.images.length > 1 && (
              <div className="absolute bottom-4 right-4 bg-[#FAF9F7]/80 backdrop-blur-sm px-3 py-1.5 rounded-full text-[9px] tracking-wider uppercase font-semibold text-[#222222] pointer-events-none">
                Glisser pour tourner à 360°
              </div>
            )}
          </div>

          {/* Thumbnails */}
          <div className="flex space-x-3">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => { setSelectedImage(idx); setIsRotating360(false); }}
                className={`relative w-20 aspect-[3/4] bg-[#F2ECE7] rounded-[12px] overflow-hidden border transition-all ${
                  selectedImage === idx && !isRotating360 ? 'border-[#D8C6A5] scale-95 shadow-sm' : 'border-[#F2ECE7] hover:border-[#D8C6A5]/55'
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} miniature ${idx}`}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </button>
            ))}
            {product.images.length > 1 && (
              <button
                onClick={() => setIsRotating360(true)}
                className={`w-20 aspect-[3/4] rounded-[12px] bg-[#F2ECE7]/60 border flex flex-col items-center justify-center text-center p-2 transition-all ${
                  isRotating360 ? 'border-[#D8C6A5] scale-95' : 'border-[#F2ECE7]'
                }`}
              >
                <ArrowLeftRight size={16} className="text-[#222222] mb-1" />
                <span className="font-inter text-[8px] tracking-wider font-semibold uppercase leading-tight">Mode 360°</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Checkout Info */}
        <div className="lg:col-span-5 flex flex-col justify-start">
          <div className="border-b border-[#F2ECE7] pb-6 mb-6">
            <span className="font-inter text-[9px] tracking-[0.4em] uppercase text-[#D8C6A5] font-bold block mb-2 text-rose-400">
              {product.category === 'earrings' ? "Boucles d'oreilles" : product.category}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-light text-[#222222] leading-tight mb-3">
              {product.name}
            </h1>
            
            {/* Rating Summary */}
            <div className="flex items-center space-x-2">
              <div className="flex text-[#D8C6A5]">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    className={i < Math.round(product.rating) ? 'fill-[#D8C6A5]' : 'text-gray-300'}
                  />
                ))}
              </div>
              <span className="font-inter text-xs text-[#222222] font-semibold">({product.rating.toFixed(1)})</span>
              <span className="text-gray-300">|</span>
              <a href="#reviews" className="font-inter text-xs text-[#9C9C9C] hover:text-[#222222] underline">
                {product.reviews.length} avis client
              </a>
            </div>
          </div>

          {/* Price */}
          <div className="mb-6 flex items-baseline space-x-3">
            <span className="font-inter text-xl font-semibold text-[#222222]">{product.price} Dh</span>
            {product.originalPrice && (
              <span className="font-inter text-sm text-[#9C9C9C] line-through">{product.originalPrice} Dh</span>
            )}
          </div>

          {/* Description */}
          <p className="text-sm font-light text-[#222222]/90 leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Size / Actions */}
          <div className="space-y-6 border-t border-[#F2ECE7] pt-6 mb-8">
            {/* Stock Alert */}
            <div className="flex items-center space-x-2 text-xs">
              <span className={`w-2 h-2 rounded-full ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`} />
              <span className="font-semibold text-[#222222]/80">
                {product.stock > 0 ? `${product.stock} pièces disponibles en boutique` : 'Temporairement en rupture de stock'}
              </span>
            </div>

            {/* Quantity Selector */}
            {product.stock > 0 && (
              <div className="flex items-center space-x-4">
                <span className="font-inter text-xs tracking-wider uppercase text-[#9C9C9C]">Quantité :</span>
                <div className="flex items-center border border-[#F2ECE7] bg-[#F2ECE7]/30 rounded-full py-1.5 px-3">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="p-1 hover:text-[#D8C6A5] transition-colors"
                  >
                    -
                  </button>
                  <span className="font-inter text-xs font-semibold px-4 text-[#222222]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(prev => Math.min(product.stock, prev + 1))}
                    className="p-1 hover:text-[#D8C6A5] transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Add buttons */}
            <div className="flex space-x-4">
              <button
                onClick={() => addToCart(product, quantity)}
                disabled={product.stock <= 0}
                className="flex-grow bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-4 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-all flex items-center justify-center space-x-3 shadow-md disabled:opacity-50 disabled:hover:bg-[#222222] disabled:hover:text-[#FAF9F7]"
              >
                <ShoppingBag size={15} />
                <span>{product.stock > 0 ? 'Ajouter au Panier' : 'Rupture'}</span>
              </button>
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`p-4 border rounded-[12px] transition-all ${
                  isWishlisted ? 'border-[#D8C6A5] bg-[#FAF9F7]' : 'border-[#F2ECE7] hover:border-[#D8C6A5]'
                }`}
                aria-label="Ajouter aux favoris"
              >
                <Heart size={16} className={isWishlisted ? 'fill-[#D8C6A5] text-[#D8C6A5]' : 'text-[#222222]'} />
              </button>
            </div>
          </div>

          {/* Informational Tabs (Materials, Size Guide, Shipping) */}
          <div className="border border-[#F2ECE7] rounded-[18px] bg-[#F2ECE7]/10 overflow-hidden shadow-xs">
            <div className="flex border-b border-[#F2ECE7] bg-[#F2ECE7]/30 text-center">
              {[
                { id: 'material', label: 'Matières Nobles' },
                { id: 'size', label: 'Détails & Tailles' },
                { id: 'shipping', label: 'Livraison & Retours' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as 'material' | 'size' | 'shipping')}
                  className={`flex-1 py-3 text-[10px] tracking-wider uppercase font-semibold font-inter transition-all ${
                    activeTab === tab.id
                      ? 'bg-[#FAF9F7] text-[#222222] border-b-2 border-b-[#D8C6A5]'
                      : 'text-[#9C9C9C] hover:text-[#222222]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="p-5 text-xs text-[#222222]/80 leading-relaxed font-light font-inter">
              {activeTab === 'material' && (
                <p>{product.material}</p>
              )}
              {activeTab === 'size' && (
                <div className="space-y-1.5">
                  <p><span className="font-semibold">Dimensions :</span> {product.sizeGuide}</p>
                  <p><span className="font-semibold">Sur-mesure :</span> Une mise à taille gratuite est disponible sur simple demande. Contactez notre service client pour aligner les détails.</p>
                </div>
              )}
              {activeTab === 'shipping' && (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Truck size={14} className="text-[#D8C6A5]" />
                    <span>Livraison Express offerte partout au Maroc dès 250 Dh.</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Info size={14} className="text-[#D8C6A5]" />
                    <span>Livré dans nos écrins en lin signature avec inserts protecteurs en velours.</span>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Sticky Bottom Purchase Bar */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-0 left-0 right-0 z-30 bg-[#FAF9F7]/95 backdrop-blur-md border-t border-[#F2ECE7] py-4 shadow-lg md:hidden"
          >
            <div className="px-6 flex items-center justify-between">
              <div>
                <p className="font-serif text-xs font-semibold text-[#222222] max-w-[150px] truncate">{product.name}</p>
                <p className="font-inter text-xs text-[#9C9C9C]">{product.price} Dh</p>
              </div>
              <button
                onClick={() => addToCart(product, 1)}
                disabled={product.stock <= 0}
                className="bg-[#222222] text-[#FAF9F7] px-6 py-2.5 rounded-[10px] text-[10px] font-inter font-semibold tracking-wider uppercase hover:bg-[#D8C6A5] hover:text-[#222222] transition-colors"
              >
                Ajouter
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reviews Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 border-t border-[#F2ECE7]/80 mt-20" id="reviews">
        <h2 className="font-serif text-2xl md:text-3xl font-light mb-10 text-[#222222]">Avis Clients</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Review List */}
          <div className="lg:col-span-7 space-y-6">
            {product.reviews.length === 0 ? (
              <p className="font-serif text-sm text-[#9C9C9C] italic">Soyez la première à donner votre avis sur cette pièce de créateur.</p>
            ) : (
              product.reviews.map((rev) => (
                <div key={rev.id} className="border-b border-[#F2ECE7] pb-6 last:border-0">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-serif text-sm font-medium text-[#222222]">{rev.author}</span>
                    <span className="font-inter text-[10px] text-[#9C9C9C]">{rev.date}</span>
                  </div>
                  <div className="flex text-[#D8C6A5] mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={11} className={i < rev.rating ? 'fill-[#D8C6A5]' : 'text-gray-300'} />
                    ))}
                  </div>
                  <p className="text-xs font-inter text-[#222222]/80 leading-relaxed">{rev.comment}</p>
                </div>
              ))
            )}
          </div>

          {/* Add Review Form */}
          <div className="lg:col-span-5 bg-[#F2ECE7]/20 p-8 rounded-[18px] border border-[#F2ECE7] self-start">
            <h3 className="font-serif text-lg font-light text-[#222222] mb-6">Rédiger un avis</h3>
            
            <form onSubmit={handleAddReview} className="space-y-4">
              <div>
                <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Votre Nom</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Kenza Bennani"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  className="w-full bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter"
                />
              </div>

              <div>
                <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1.5 font-inter">Note</label>
                <div className="flex space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="text-[#D8C6A5]"
                    >
                      <Star size={16} className={star <= reviewRating ? 'fill-[#D8C6A5]' : 'text-gray-300'} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Commentaire</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Partagez votre avis sur la coupe, le design et les finitions..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter leading-relaxed resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-3 px-4 rounded-[10px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-colors"
              >
                {"Publier l'avis"}
              </button>
            </form>

            <AnimatePresence>
              {reviewSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 text-center text-green-600 font-inter text-[11px] font-semibold"
                >
                  Merci ! Votre avis a été soumis avec succès.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Related Products Grid */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 border-t border-[#F2ECE7]/80 mt-12">
          <h2 className="font-serif text-2xl font-light mb-8 text-[#222222]">Vous pourriez aussi aimer</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {relatedProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
