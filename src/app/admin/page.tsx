'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  LayoutDashboard, ShoppingCart, Tag, Settings, Boxes,
  TrendingUp, AlertCircle, ShoppingBag, PlusCircle, Trash,
  Edit3, ArrowLeft, RefreshCw, Key, MapPin
} from 'lucide-react';
import { db, Product, Category, Order, Coupon, HomepageSettings } from '@/lib/db';

type TabType = 'overview' | 'products' | 'orders' | 'coupons' | 'categories' | 'settings';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);

  const [activeTab, setActiveTab] = useState<TabType>('overview');
  
  // Data States
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [coupons, setCoupons] = useState<Coupon[]>([]);

  // Edit States
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [productForm, setProductForm] = useState<Partial<Product>>({
    name: '', description: '', price: 0, originalPrice: undefined,
    images: [''], stock: 0, category: 'colliers', rating: 5.0,
    material: '', sizeGuide: '', isLimited: false, isNew: true, isBestseller: false,
    reviews: []
  });

  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isAddingCategory, setIsAddingCategory] = useState(false);
  const [categoryForm, setCategoryForm] = useState<Partial<Category>>({
    name: '', slug: '', image: ''
  });

  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);
  const [isAddingCoupon, setIsAddingCoupon] = useState(false);
  const [couponForm, setCouponForm] = useState<Partial<Coupon>>({
    code: '', discountPercentage: 10, active: true
  });

  const [settingsForm, setSettingsForm] = useState<Partial<HomepageSettings>>({
    bannerTitle: '', bannerSubtitle: '', bannerImage: ''
  });

  const [trackingNumbers, setTrackingNumbers] = useState<{ [orderId: string]: string }>({});

  useEffect(() => {
    // Check if session has active admin auth
    if (typeof window !== 'undefined') {
      const auth = sessionStorage.getItem('fht_admin_auth');
      if (auth === 'true') {
        setTimeout(() => setIsAuthenticated(true), 0);
      }
    }
    setTimeout(() => loadData(), 0);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'fht2026') {
      setIsAuthenticated(true);
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('fht_admin_auth', 'true');
      }
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('fht_admin_auth');
    }
    setPassword('');
  };

  function loadData() {
    const prods = db.getProducts();
    const cats = db.getCategories();
    const ords = db.getOrders();
    const coups = db.getCoupons();
    const setts = db.getSettings();

    setProducts(prods);
    setCategories(cats);
    setOrders(ords);
    setCoupons(coups);

    if (setts) {
      setSettingsForm(setts);
    }
  }

  // Calculations for overview stats
  const totalSales = orders.reduce((sum, o) => o.status !== 'Pending' ? sum + o.total : sum, 0);
  const totalOrdersCount = orders.length;
  const lowStockProductsCount = products.filter(p => p.stock <= 5).length;
  const activeCouponsCount = coupons.filter(c => c.active).length;

  const handleReloadDatabase = () => {
    if (confirm('Voulez-vous restaurer les valeurs par défaut de FHT&BIJOU ? Cela écrasera vos modifications actuelles.')) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('fht_products');
        localStorage.removeItem('fht_categories');
        localStorage.removeItem('fht_coupons');
        localStorage.removeItem('fht_settings');
        localStorage.removeItem('fht_orders');
        localStorage.removeItem('fht_wishlist');
        loadData();
        alert('Base de données réinitialisée aux valeurs d\'usine de FHT&BIJOU.');
      }
    }
  };

  // Save/Update Banners
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (settingsForm.bannerTitle && settingsForm.bannerSubtitle && settingsForm.bannerImage) {
      db.saveSettings(settingsForm as HomepageSettings);
      loadData();
      alert('Bannières et paramètres de la page d\'accueil mis à jour !');
    }
  };

  // Product Manager Actions
  const handleAddProductImageField = () => {
    setProductForm(prev => ({
      ...prev,
      images: [...(prev.images || []), '']
    }));
  };

  const handleProductImageChange = (idx: number, val: string) => {
    const imgs = [...(productForm.images || [])];
    imgs[idx] = val;
    setProductForm(prev => ({ ...prev, images: imgs }));
  };

  const handleRemoveProductImageField = (idx: number) => {
    const imgs = (productForm.images || []).filter((_, i) => i !== idx);
    setProductForm(prev => ({ ...prev, images: imgs.length ? imgs : [''] }));
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const form = editingProduct || productForm;
    
    if (form.name && form.price && form.material) {
      const sanitizedImages = (form.images || []).filter(img => !!img);
      const newProd: Product = {
        id: editingProduct?.id || `prod-${Date.now()}`,
        name: form.name,
        description: form.description || '',
        price: Number(form.price),
        originalPrice: form.originalPrice ? Number(form.originalPrice) : undefined,
        images: sanitizedImages.length ? sanitizedImages : ['https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop'],
        stock: Number(form.stock || 0),
        category: form.category || 'colliers',
        rating: form.rating || 5.0,
        material: form.material,
        sizeGuide: form.sizeGuide || 'Taille Standard.',
        isLimited: !!form.isLimited,
        isNew: !!form.isNew,
        isBestseller: !!form.isBestseller,
        reviews: editingProduct?.reviews || []
      };

      db.saveProduct(newProd);
      loadData();
      setEditingProduct(null);
      setIsAddingProduct(false);
      // Reset form
      setProductForm({
        name: '', description: '', price: 0, originalPrice: undefined,
        images: [''], stock: 0, category: 'colliers', rating: 5.0,
        material: '', sizeGuide: '', isLimited: false, isNew: true, isBestseller: false,
        reviews: []
      });
    }
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Voulez-vous vraiment supprimer ce bijou ?')) {
      db.deleteProduct(id);
      loadData();
    }
  };

  // Order Manager Actions
  const handleUpdateOrderStatus = (orderId: string, status: 'Pending' | 'Shipped' | 'Delivered') => {
    const order = orders.find(o => o.id === orderId);
    if (order) {
      const tracking = trackingNumbers[orderId] || order.trackingNumber;
      db.saveOrder({
        ...order,
        status,
        trackingNumber: tracking
      });
      loadData();
    }
  };

  const handleTrackingNumberChange = (orderId: string, val: string) => {
    setTrackingNumbers(prev => ({ ...prev, [orderId]: val }));
  };

  // Coupons Manager Actions
  const handleSaveCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const form = editingCoupon || couponForm;
    if (form.code && form.discountPercentage !== undefined) {
      const newCoupon: Coupon = {
        code: form.code.toUpperCase().replace(/\s+/g, ''),
        discountPercentage: Number(form.discountPercentage),
        active: form.active !== undefined ? !!form.active : true
      };
      db.saveCoupon(newCoupon);
      loadData();
      setIsAddingCoupon(false);
      setEditingCoupon(null);
      setCouponForm({ code: '', discountPercentage: 10, active: true });
    }
  };

  const handleDeleteCoupon = (code: string) => {
    if (confirm(`Supprimer le code promo ${code} ?`)) {
      db.deleteCoupon(code);
      loadData();
    }
  };

  // Category Manager Actions
  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const form = editingCategory || categoryForm;
    if (form.name && form.slug && form.image) {
      const newCategory: Category = {
        id: editingCategory?.id || `cat-${Date.now()}`,
        name: form.name,
        slug: form.slug.toLowerCase().replace(/\s+/g, '-'),
        image: form.image
      };
      db.saveCategory(newCategory);
      loadData();
      setIsAddingCategory(false);
      setEditingCategory(null);
      setCategoryForm({ name: '', slug: '', image: '' });
    }
  };

  const handleDeleteCategory = (id: string) => {
    if (confirm('Supprimer cette catégorie ? Les produits liés verront leur catégorie réinitialisée.')) {
      db.deleteCategory(id);
      loadData();
    }
  };

  // Password Gate Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#FAF9F7] text-[#222222] font-sans flex items-center justify-center p-6">
        <div className="bg-[#FAF9F7] border border-[#F2ECE7] max-w-sm w-full p-8 rounded-[18px] shadow-lg space-y-6 text-center">
          <div className="flex flex-col items-center">
            <span className="font-serif text-2xl tracking-[0.2em] font-light text-[#222222] uppercase">FHT & BIJOU</span>
            <span className="font-inter text-[8px] tracking-[0.4em] font-medium text-[#D8C6A5] uppercase -mt-0.5 ml-1">ADMINISTRATION</span>
          </div>

          <div className="space-y-2">
            <h1 className="font-serif text-lg font-light">Connexion requise</h1>
            <p className="text-xs font-light text-[#9C9C9C]">{"Veuillez saisir le mot de passe pour accéder à la console d'administration."}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <Key className="absolute left-3 top-3.5 text-[#9C9C9C]" size={14} />
              <input
                type="password"
                required
                placeholder="Mot de passe admin"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#F2ECE7]/30 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] pl-9 pr-3 py-3 text-xs font-inter"
              />
            </div>

            {loginError && (
              <p className="text-red-500 font-inter text-[10px] font-semibold">Mot de passe incorrect (Indice: fht2026)</p>
            )}

            <button
              type="submit"
              className="w-full bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-3.5 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-colors"
            >
              Entrer
            </button>
          </form>

          <Link href="/" className="inline-flex items-center space-x-2 text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] hover:text-[#222222] transition-colors pt-2">
            <ArrowLeft size={10} />
            <span>Retour boutique</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F7] text-[#222222] font-sans selection:bg-[#D8C6A5]">
      {/* Mini top bar to return home */}
      <div className="bg-[#FAF9F7] border-b border-[#F2ECE7]/80 px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2 text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] hover:text-[#222222] transition-colors">
          <ArrowLeft size={12} />
          <span>Retourner à la Boutique</span>
        </Link>
        <div className="flex items-center space-x-4">
          <span className="font-serif text-sm tracking-[0.2em] uppercase font-light text-[#222222]">
            {"FHT & BIJOU Console d'administration"}
          </span>
          <button
            onClick={handleLogout}
            className="text-[9px] tracking-wider font-semibold uppercase px-3 py-1 border border-[#F2ECE7] hover:border-red-500 hover:text-red-500 rounded-full transition-colors font-inter"
          >
            Se Déconnecter
          </button>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side Navigation (Sidebar) */}
        <aside className="lg:col-span-3 space-y-2 bg-[#F2ECE7]/20 border border-[#F2ECE7] p-5 rounded-[18px] h-fit">
          {[
            { id: 'overview', label: 'Vue d\'ensemble', icon: LayoutDashboard },
            { id: 'orders', label: 'Commandes', icon: ShoppingCart },
            { id: 'products', label: 'Catalogue Bijoux', icon: Boxes },
            { id: 'categories', label: 'Catégories', icon: Boxes },
            { id: 'coupons', label: 'Codes Promo', icon: Tag },
            { id: 'settings', label: 'Configuration Accueil', icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as TabType);
                  setIsAddingProduct(false);
                  setEditingProduct(null);
                  setIsAddingCategory(false);
                  setEditingCategory(null);
                  setIsAddingCoupon(false);
                  setEditingCoupon(null);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-full text-xs font-semibold tracking-wider uppercase font-inter transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#222222] text-[#FAF9F7] shadow-sm'
                    : 'text-[#222222]/80 hover:bg-[#F2ECE7] hover:text-[#222222]'
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}

          <div className="pt-6 border-t border-[#F2ECE7] mt-6">
            <button
              onClick={handleReloadDatabase}
              className="w-full flex items-center justify-center space-x-2 border border-dashed border-[#9C9C9C] text-[#9C9C9C] hover:border-[#222222] hover:text-[#222222] transition-colors py-3 rounded-full text-[10px] font-semibold uppercase tracking-wider font-inter"
            >
              <RefreshCw size={12} />
              <span>Restaurer la BDD</span>
            </button>
          </div>
        </aside>

        {/* Right Side Work Area */}
        <main className="lg:col-span-9">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <h2 className="font-serif text-2xl font-light text-[#222222]">{"Vue d'ensemble"}</h2>
              
              {/* Stats Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { label: 'Chiffre d\'Affaires', value: `${totalSales} Dh`, icon: TrendingUp, color: 'text-green-600' },
                  { label: 'Commandes Reçues', value: totalOrdersCount, icon: ShoppingBag, color: 'text-[#222222]' },
                  { label: 'Stocks Critiques (<=5)', value: lowStockProductsCount, icon: AlertCircle, color: lowStockProductsCount > 0 ? 'text-red-500 font-bold' : 'text-[#9C9C9C]' },
                  { label: 'Coupons Actifs', value: activeCouponsCount, icon: Tag, color: 'text-[#D8C6A5]' }
                ].map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className="bg-[#F2ECE7]/20 border border-[#F2ECE7] p-5 rounded-[18px]">
                      <div className="flex justify-between items-center text-[#9C9C9C] mb-3">
                        <span className="font-inter text-[9px] tracking-wider uppercase font-semibold">{stat.label}</span>
                        <Icon size={14} />
                      </div>
                      <span className={`font-serif text-2xl font-light ${stat.color}`}>{stat.value}</span>
                    </div>
                  );
                })}
              </div>

              {/* Recent Orders */}
              <div className="border border-[#F2ECE7] rounded-[18px] overflow-hidden bg-[#F2ECE7]/10 p-6 space-y-4">
                <h3 className="font-serif text-base font-normal">Dernières Commandes</h3>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-inter text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-[#F2ECE7]/80 text-[#9C9C9C] uppercase text-[9px] tracking-wider font-semibold">
                        <th className="py-3 pr-4">Réf. Commande</th>
                        <th className="py-3 px-4">Client</th>
                        <th className="py-3 px-4">Montant</th>
                        <th className="py-3 px-4">Mode de Paiement</th>
                        <th className="py-3 px-4">Statut</th>
                        <th className="py-3 px-4">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2ECE7]/40">
                      {orders.map((o) => (
                        <tr key={o.id} className="hover:bg-[#F2ECE7]/20">
                          <td className="py-3.5 pr-4 font-mono font-semibold text-[#D8C6A5]">{o.id}</td>
                          <td className="py-3.5 px-4 font-medium">{o.customerName}</td>
                          <td className="py-3.5 px-4 font-semibold">{o.total} Dh</td>
                          <td className="py-3.5 px-4 font-semibold uppercase tracking-wider text-[9px] text-[#9C9C9C]">
                            {o.paymentMethod === 'cod' ? 'à payer à la livraison' : 'payé en ligne'}
                          </td>
                          <td className="py-3.5 px-4">
                            <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wider uppercase inline-block ${
                              o.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                              o.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                              'bg-amber-100 text-amber-700'
                            }`}>
                              {o.status === 'Delivered' ? 'Livré' : o.status === 'Shipped' ? 'Expédié' : 'En attente'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-[#9C9C9C]">{o.date.split('T')[0]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-light text-[#222222]">Suivi des Commandes</h2>
              
              <div className="space-y-6">
                {orders.map((o) => (
                  <div key={o.id} className="bg-[#FAF9F7] border border-[#F2ECE7] rounded-[18px] p-6 space-y-6 shadow-sm">
                    {/* Order summary row */}
                    <div className="flex flex-col md:flex-row justify-between md:items-center pb-4 border-b border-[#F2ECE7] gap-4">
                      <div>
                        <div className="flex items-center space-x-3">
                          <span className="font-mono text-sm font-bold text-[#D8C6A5]">{o.id}</span>
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wide uppercase inline-block ${
                            o.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                            o.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                            'bg-amber-100 text-amber-700'
                          }`}>
                            {o.status === 'Delivered' ? 'Livré' : o.status === 'Shipped' ? 'Expédié' : 'En attente'}
                          </span>
                        </div>
                        <p className="text-[10px] text-[#9C9C9C] font-inter mt-1">Reçu le : {o.date.replace('T', ' ').split('.')[0]}</p>
                      </div>

                      {/* Status controllers */}
                      <div className="flex items-center space-x-3 text-xs">
                        <span className="font-inter text-[#9C9C9C]">Mettre à jour :</span>
                        <div className="flex bg-[#F2ECE7] p-1 rounded-full">
                          {[
                            { id: 'Pending', label: 'En attente' },
                            { id: 'Shipped', label: 'Expédié' },
                            { id: 'Delivered', label: 'Livré' }
                          ].map((st) => (
                            <button
                              key={st.id}
                              onClick={() => handleUpdateOrderStatus(o.id, st.id as 'Pending' | 'Shipped' | 'Delivered')}
                              className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider font-inter transition-all ${
                                o.status === st.id ? 'bg-[#222222] text-[#FAF9F7]' : 'text-[#9C9C9C] hover:text-[#222222]'
                              }`}
                            >
                              {st.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Customer & Tracking details */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#222222] font-inter">
                      <div className="space-y-1.5">
                        <p className="text-[10px] uppercase font-bold tracking-wider text-[#9C9C9C]">Coordonnées Client</p>
                        <p><span className="font-semibold">Nom :</span> {o.customerName}</p>
                        <p><span className="font-semibold">Email :</span> {o.customerEmail}</p>
                        <p className="flex items-center gap-1">
                          <span className="font-semibold">Tél :</span> 
                          <a href={`tel:${o.customerPhone}`} className="hover:text-[#D8C6A5] underline">{o.customerPhone || 'N/A'}</a>
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <p className="text-[10px] uppercase font-bold tracking-wider text-[#9C9C9C]">Adresse de Livraison</p>
                        <p className="flex items-start gap-1"><MapPin size={11} className="mt-0.5 text-[#9C9C9C]" /> {o.customerAddress}</p>
                        <p><span className="font-semibold">Ville :</span> {o.customerCity || 'Casablanca'}</p>
                        <p><span className="font-semibold">Paiement :</span> <span className="font-bold uppercase text-[10px]">{o.paymentMethod === 'cod' ? 'à payer à la livraison' : 'payé en ligne'}</span></p>
                      </div>

                      <div className="space-y-3">
                        <p className="text-[10px] uppercase font-bold tracking-wider text-[#9C9C9C]">Logistique (Expédition)</p>
                        <div className="flex items-center space-x-2">
                          <input
                            type="text"
                            placeholder="N° de suivi (ex. Amana)"
                            value={trackingNumbers[o.id] !== undefined ? trackingNumbers[o.id] : (o.trackingNumber || '')}
                            onChange={(e) => handleTrackingNumberChange(o.id, e.target.value)}
                            className="bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[8px] px-3 py-1.5 text-xs font-inter flex-grow"
                          />
                          <button
                            onClick={() => handleUpdateOrderStatus(o.id, o.status)}
                            className="bg-[#222222] text-[#FAF9F7] px-3.5 py-2 rounded-[8px] text-[10px] font-semibold uppercase tracking-wider hover:bg-[#D8C6A5] hover:text-[#222222] transition-colors"
                          >
                            Sauver
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Items List */}
                    <div className="border-t border-[#F2ECE7]/60 pt-4 space-y-2.5">
                      <p className="text-[10px] uppercase font-bold tracking-wider text-[#9C9C9C]">Articles Commandés</p>
                      {o.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-xs">
                          <div className="flex items-center space-x-2">
                            <span className="font-semibold">{item.product.name}</span>
                            <span className="text-[#9C9C9C]">x {item.quantity}</span>
                          </div>
                          <span className="font-semibold">{item.product.price * item.quantity} Dh</span>
                        </div>
                      ))}
                      
                      {o.discountAmount ? (
                        <div className="flex justify-between items-center text-xs text-green-600 font-semibold border-t border-[#F2ECE7]/40 pt-2.5">
                          <span>Remise Code Promo ({o.couponCode})</span>
                          <span>-{o.discountAmount} Dh</span>
                        </div>
                      ) : null}
                      
                      <div className="flex justify-between items-center text-sm font-semibold border-t border-[#F2ECE7]/60 pt-3">
                        <span className="font-serif">Total Payé :</span>
                        <span className="font-inter text-[#D8C6A5]">{o.total} Dh</span>
                      </div>
                    </div>
                  </div>
                ))}

                {orders.length === 0 && (
                  <p className="text-center font-serif text-[#9C9C9C] py-12">Aucune commande reçue pour le moment.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: PRODUCTS */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="font-serif text-2xl font-light text-[#222222]">Catalogue Produits</h2>
                {!isAddingProduct && !editingProduct && (
                  <button
                    onClick={() => setIsAddingProduct(true)}
                    className="bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-3 px-5 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-all flex items-center space-x-2"
                  >
                    <PlusCircle size={14} />
                    <span>Créer un Bijou</span>
                  </button>
                )}
              </div>

              {/* Add / Edit Form */}
              {(isAddingProduct || editingProduct) && (
                <div className="bg-[#FAF9F7] border border-[#F2ECE7] rounded-[18px] p-6 shadow-sm space-y-6">
                  <h3 className="font-serif text-lg font-normal">
                    {editingProduct ? `Modifier le Bijou : ${editingProduct.name}` : 'Créer un Nouveau Bijou'}
                  </h3>

                  <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Nom du bijou</label>
                        <input
                          type="text"
                          required
                          value={editingProduct ? editingProduct.name : productForm.name}
                          onChange={(e) => {
                            if (editingProduct) setEditingProduct({ ...editingProduct, name: e.target.value });
                            else setProductForm({ ...productForm, name: e.target.value });
                          }}
                          className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Catégorie</label>
                        <select
                          value={editingProduct ? editingProduct.category : productForm.category}
                          onChange={(e) => {
                            if (editingProduct) setEditingProduct({ ...editingProduct, category: e.target.value });
                            else setProductForm({ ...productForm, category: e.target.value });
                          }}
                          className="w-full bg-[#FAF9F7] border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter"
                        >
                          {categories.map(c => (
                            <option key={c.slug} value={c.slug}>{c.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Description</label>
                      <textarea
                        required
                        rows={3}
                        value={editingProduct ? editingProduct.description : productForm.description}
                        onChange={(e) => {
                          if (editingProduct) setEditingProduct({ ...editingProduct, description: e.target.value });
                          else setProductForm({ ...productForm, description: e.target.value });
                        }}
                        className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter leading-relaxed resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Prix en Dh (MAD)</label>
                        <input
                          type="number"
                          required
                          value={editingProduct ? editingProduct.price : productForm.price}
                          onChange={(e) => {
                            if (editingProduct) setEditingProduct({ ...editingProduct, price: Number(e.target.value) });
                            else setProductForm({ ...productForm, price: Number(e.target.value) });
                          }}
                          className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Ancien Prix (Barré)</label>
                        <input
                          type="number"
                          value={(editingProduct ? editingProduct.originalPrice : productForm.originalPrice) || ''}
                          onChange={(e) => {
                            const val = e.target.value ? Number(e.target.value) : undefined;
                            if (editingProduct) setEditingProduct({ ...editingProduct, originalPrice: val });
                            else setProductForm({ ...productForm, originalPrice: val });
                          }}
                          className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Quantité en Stock</label>
                        <input
                          type="number"
                          required
                          value={editingProduct ? editingProduct.stock : productForm.stock}
                          onChange={(e) => {
                            if (editingProduct) setEditingProduct({ ...editingProduct, stock: Number(e.target.value) });
                            else setProductForm({ ...productForm, stock: Number(e.target.value) });
                          }}
                          className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Matières Nobles</label>
                        <input
                          type="text"
                          required
                          placeholder="ex. Argent 925, Perles"
                          value={editingProduct ? editingProduct.material : productForm.material}
                          onChange={(e) => {
                            if (editingProduct) setEditingProduct({ ...editingProduct, material: e.target.value });
                            else setProductForm({ ...productForm, material: e.target.value });
                          }}
                          className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Guide des Tailles / Dimensions</label>
                        <input
                          type="text"
                          value={(editingProduct ? editingProduct.sizeGuide : productForm.sizeGuide) || ''}
                          onChange={(e) => {
                            if (editingProduct) setEditingProduct({ ...editingProduct, sizeGuide: e.target.value });
                            else setProductForm({ ...productForm, sizeGuide: e.target.value });
                          }}
                          className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter"
                        />
                      </div>
                      
                      <div className="flex items-center space-x-6 pt-5">
                        <label className="flex items-center space-x-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={editingProduct ? editingProduct.isNew : productForm.isNew}
                            onChange={(e) => {
                              if (editingProduct) setEditingProduct({ ...editingProduct, isNew: e.target.checked });
                              else setProductForm({ ...productForm, isNew: e.target.checked });
                            }}
                            className="accent-[#D8C6A5]"
                          />
                          <span className="font-semibold text-xs text-[#222222]/80">Nouveauté</span>
                        </label>

                        <label className="flex items-center space-x-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={editingProduct ? editingProduct.isLimited : productForm.isLimited}
                            onChange={(e) => {
                              if (editingProduct) setEditingProduct({ ...editingProduct, isLimited: e.target.checked });
                              else setProductForm({ ...productForm, isLimited: e.target.checked });
                            }}
                            className="accent-[#D8C6A5]"
                          />
                          <span className="font-semibold text-xs text-[#222222]/80">Édition Limitée</span>
                        </label>

                        <label className="flex items-center space-x-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={editingProduct ? editingProduct.isBestseller : productForm.isBestseller}
                            onChange={(e) => {
                              if (editingProduct) setEditingProduct({ ...editingProduct, isBestseller: e.target.checked });
                              else setProductForm({ ...productForm, isBestseller: e.target.checked });
                            }}
                            className="accent-[#D8C6A5]"
                          />
                          <span className="font-semibold text-xs text-[#222222]/80">Best Seller</span>
                        </label>
                      </div>
                    </div>

                    {/* Image URLs Manager */}
                    <div className="space-y-2">
                      <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] font-inter">Images du Produit (URLs Unsplash)</label>
                      
                      {(editingProduct ? editingProduct.images : productForm.images || []).map((img, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <input
                            type="text"
                            required
                            placeholder="URL de l'image"
                            value={img}
                            onChange={(e) => {
                              if (editingProduct) {
                                const imgs = [...editingProduct.images];
                                imgs[idx] = e.target.value;
                                setEditingProduct({ ...editingProduct, images: imgs });
                              } else {
                                handleProductImageChange(idx, e.target.value);
                              }
                            }}
                            className="flex-grow bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2 text-xs font-inter"
                          />
                          {idx > 0 && (
                            <button
                              type="button"
                              onClick={() => {
                                if (editingProduct) {
                                  const imgs = editingProduct.images.filter((_, i) => i !== idx);
                                  setEditingProduct({ ...editingProduct, images: imgs });
                                } else {
                                  handleRemoveProductImageField(idx);
                                }
                              }}
                              className="text-red-500 hover:text-red-700 transition-colors p-2"
                            >
                              <Trash size={14} />
                            </button>
                          )}
                        </div>
                      ))}

                      <button
                        type="button"
                        onClick={() => {
                          if (editingProduct) {
                            setEditingProduct({ ...editingProduct, images: [...editingProduct.images, ''] });
                          } else {
                            handleAddProductImageField();
                          }
                        }}
                        className="text-[10px] tracking-wider font-semibold uppercase text-[#D8C6A5] hover:text-[#222222] transition-colors"
                      >
                        {"+ Ajouter un champ d'image"}
                      </button>
                    </div>

                    {/* Buttons */}
                    <div className="flex space-x-3 pt-4">
                      <button
                        type="submit"
                        className="bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-3 px-6 rounded-[10px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-colors"
                      >
                        Sauvegarder
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsAddingProduct(false);
                          setEditingProduct(null);
                        }}
                        className="bg-[#F2ECE7] text-[#222222] font-inter text-xs tracking-widest font-semibold uppercase py-3 px-6 rounded-[10px] hover:bg-[#FAF9F7] transition-colors border border-[#F2ECE7]"
                      >
                        Annuler
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Products Table */}
              <div className="border border-[#F2ECE7] rounded-[18px] overflow-hidden bg-[#F2ECE7]/10 p-6">
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-inter text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-[#F2ECE7]/80 text-[#9C9C9C] uppercase text-[9px] tracking-wider font-semibold">
                        <th className="py-3 pr-4">Image</th>
                        <th className="py-3 px-4">Bijou</th>
                        <th className="py-3 px-4">Catégorie</th>
                        <th className="py-3 px-4">Prix</th>
                        <th className="py-3 px-4">Stock</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2ECE7]/40">
                      {products.map((p) => (
                        <tr key={p.id} className="hover:bg-[#F2ECE7]/20">
                          <td className="py-3 pr-4">
                            <div className="relative w-10 aspect-[3/4] rounded-md overflow-hidden bg-[#F2ECE7]">
                              <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="40px" />
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <p className="font-serif text-sm font-semibold">{p.name}</p>
                            <p className="text-[9px] text-[#9C9C9C] max-w-[200px] truncate">{p.material}</p>
                          </td>
                          <td className="py-3 px-4 text-[#9C9C9C] font-semibold uppercase tracking-wider text-[9px]">
                            {p.category}
                          </td>
                          <td className="py-3 px-4 font-semibold">{p.price} Dh</td>
                          <td className="py-3 px-4">
                            <span className={`font-semibold ${p.stock <= 5 ? 'text-red-500 font-bold' : 'text-[#222222]'}`}>
                              {p.stock} pcs
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex justify-end space-x-2">
                              <button
                                onClick={() => {
                                  setEditingProduct(p);
                                  setIsAddingProduct(false);
                                }}
                                className="text-gray-600 hover:text-[#D8C6A5] p-1.5"
                                aria-label="Edit product"
                              >
                                <Edit3 size={14} />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(p.id)}
                                className="text-red-500 hover:text-red-700 p-1.5"
                                aria-label="Delete product"
                              >
                                <Trash size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: CATEGORIES */}
          {activeTab === 'categories' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="font-serif text-2xl font-light text-[#222222]">Catégories de Bijoux</h2>
                {!isAddingCategory && !editingCategory && (
                  <button
                    onClick={() => setIsAddingCategory(true)}
                    className="bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-3 px-5 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-all flex items-center space-x-2"
                  >
                    <PlusCircle size={14} />
                    <span>Créer une Catégorie</span>
                  </button>
                )}
              </div>

              {/* Add / Edit Category Form */}
              {(isAddingCategory || editingCategory) && (
                <div className="bg-[#FAF9F7] border border-[#F2ECE7] rounded-[18px] p-6 shadow-sm space-y-4">
                  <h3 className="font-serif text-lg font-normal">
                    {editingCategory ? `Modifier la Catégorie : ${editingCategory.name}` : 'Créer une Catégorie'}
                  </h3>

                  <form onSubmit={handleSaveCategory} className="space-y-4 text-xs">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1">Nom de la catégorie</label>
                        <input
                          type="text"
                          required
                          value={editingCategory ? editingCategory.name : categoryForm.name}
                          onChange={(e) => {
                            if (editingCategory) setEditingCategory({ ...editingCategory, name: e.target.value });
                            else setCategoryForm({ ...categoryForm, name: e.target.value });
                          }}
                          className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1">Slug URL</label>
                        <input
                          type="text"
                          required
                          value={editingCategory ? editingCategory.slug : categoryForm.slug}
                          onChange={(e) => {
                            if (editingCategory) setEditingCategory({ ...editingCategory, slug: e.target.value });
                            else setCategoryForm({ ...categoryForm, slug: e.target.value });
                          }}
                          className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-semibold">Image URL (Unsplash)</label>
                      <input
                        type="text"
                        required
                        value={editingCategory ? editingCategory.image : categoryForm.image}
                        onChange={(e) => {
                          if (editingCategory) setEditingCategory({ ...editingCategory, image: e.target.value });
                          else setCategoryForm({ ...categoryForm, image: e.target.value });
                        }}
                        className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter"
                      />
                    </div>

                    <div className="flex space-x-3 pt-2">
                      <button type="submit" className="bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-3 px-6 rounded-[10px] hover:bg-[#D8C6A5] transition-colors">Sauvegarder</button>
                      <button type="button" onClick={() => { setIsAddingCategory(false); setEditingCategory(null); }} className="bg-[#F2ECE7] text-[#222222] font-inter text-xs tracking-widest font-semibold uppercase py-3 px-6 rounded-[10px] hover:bg-[#FAF9F7] border border-[#F2ECE7] transition-colors">Annuler</button>
                    </div>
                  </form>
                </div>
              )}

              {/* Categories list table */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {categories.map((cat) => (
                  <div key={cat.id} className="bg-[#FAF9F7] border border-[#F2ECE7] p-4 rounded-[18px] flex items-center justify-between shadow-xs">
                    <div className="flex items-center space-x-3">
                      <div className="relative w-12 h-16 rounded-[10px] overflow-hidden bg-[#F2ECE7]">
                        <Image src={cat.image} alt={cat.name} fill className="object-cover" sizes="50px" />
                      </div>
                      <div>
                        <h4 className="font-serif text-sm font-semibold">{cat.name}</h4>
                        <p className="font-inter text-[10px] text-[#9C9C9C] font-mono">/{cat.slug}</p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-1">
                      <button onClick={() => { setEditingCategory(cat); setIsAddingCategory(false); }} className="text-gray-600 hover:text-[#D8C6A5] p-2" aria-label="Modifier"><Edit3 size={14} /></button>
                      <button onClick={() => handleDeleteCategory(cat.id)} className="text-red-500 hover:text-red-700 p-2" aria-label="Supprimer"><Trash size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: COUPONS */}
          {activeTab === 'coupons' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="font-serif text-2xl font-light text-[#222222]">Codes Promotionnels</h2>
                {!isAddingCoupon && !editingCoupon && (
                  <button
                    onClick={() => setIsAddingCoupon(true)}
                    className="bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-3 px-5 rounded-[12px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-all flex items-center space-x-2"
                  >
                    <PlusCircle size={14} />
                    <span>Créer un Code</span>
                  </button>
                )}
              </div>

              {/* Add / Edit Form */}
              {(isAddingCoupon || editingCoupon) && (
                <div className="bg-[#FAF9F7] border border-[#F2ECE7] rounded-[18px] p-6 shadow-sm space-y-4">
                  <h3 className="font-serif text-lg font-normal">
                    {editingCoupon ? `Modifier le Code Promo : ${editingCoupon.code}` : 'Créer un Nouveau Code Promo'}
                  </h3>

                  <form onSubmit={handleSaveCoupon} className="space-y-4 text-xs font-inter">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-semibold">Code Promo</label>
                        <input
                          type="text"
                          required
                          placeholder="ex. MAROC15"
                          value={editingCoupon ? editingCoupon.code : couponForm.code}
                          onChange={(e) => {
                            if (editingCoupon) setEditingCoupon({ ...editingCoupon, code: e.target.value });
                            else setCouponForm({ ...couponForm, code: e.target.value });
                          }}
                          className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter uppercase"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-semibold">Pourcentage de Remise (%)</label>
                        <input
                          type="number"
                          required
                          value={editingCoupon ? editingCoupon.discountPercentage : couponForm.discountPercentage}
                          onChange={(e) => {
                            if (editingCoupon) setEditingCoupon({ ...editingCoupon, discountPercentage: Number(e.target.value) });
                            else setCouponForm({ ...couponForm, discountPercentage: Number(e.target.value) });
                          }}
                          className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter"
                        />
                      </div>
                      <div className="flex items-center pt-5">
                        <label className="flex items-center space-x-2 cursor-pointer select-none">
                          <input
                            type="checkbox"
                            checked={editingCoupon ? editingCoupon.active : couponForm.active}
                            onChange={(e) => {
                              if (editingCoupon) setEditingCoupon({ ...editingCoupon, active: e.target.checked });
                              else setCouponForm({ ...couponForm, active: e.target.checked });
                            }}
                            className="accent-[#D8C6A5]"
                          />
                          <span className="font-semibold text-xs text-[#222222]/80">Code Actif</span>
                        </label>
                      </div>
                    </div>

                    <div className="flex space-x-3 pt-2">
                      <button type="submit" className="bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-3 px-6 rounded-[10px] hover:bg-[#D8C6A5] transition-colors">Sauvegarder</button>
                      <button type="button" onClick={() => { setIsAddingCoupon(false); setEditingCoupon(null); }} className="bg-[#F2ECE7] text-[#222222] font-inter text-xs tracking-widest font-semibold uppercase py-3 px-6 rounded-[10px] hover:bg-[#FAF9F7] border border-[#F2ECE7] transition-colors">Annuler</button>
                    </div>
                  </form>
                </div>
              )}

              {/* Coupons List */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {coupons.map((c) => (
                  <div key={c.code} className="bg-[#FAF9F7] border border-[#F2ECE7] p-5 rounded-[18px] flex justify-between items-center shadow-xs">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="font-mono text-sm font-bold text-[#D8C6A5] uppercase tracking-wider">{c.code}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[7px] font-bold uppercase tracking-wider ${
                          c.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {c.active ? 'Actif' : 'Inactif'}
                        </span>
                      </div>
                      <p className="font-inter text-xs text-[#222222] font-semibold">Remise : {c.discountPercentage}%</p>
                    </div>

                    <div className="flex space-x-1">
                      <button onClick={() => { setEditingCoupon(c); setIsAddingCoupon(false); }} className="text-gray-600 hover:text-[#D8C6A5] p-2" aria-label="Modifier"><Edit3 size={14} /></button>
                      <button onClick={() => handleDeleteCoupon(c.code)} className="text-red-500 hover:text-red-700 p-2" aria-label="Supprimer"><Trash size={14} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <h2 className="font-serif text-2xl font-light text-[#222222]">Configuration Accueil</h2>
              
              <div className="bg-[#FAF9F7] border border-[#F2ECE7] rounded-[18px] p-6 shadow-sm">
                <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">Titre Principal de la Bannière (Hero)</label>
                    <input
                      type="text"
                      required
                      value={settingsForm.bannerTitle || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, bannerTitle: e.target.value })}
                      className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter font-semibold">Sous-titre de la Bannière</label>
                    <textarea
                      required
                      rows={3}
                      value={settingsForm.bannerSubtitle || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, bannerSubtitle: e.target.value })}
                      className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter leading-relaxed resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] tracking-wider uppercase font-semibold text-[#9C9C9C] mb-1 font-inter">{"URL de l'image de couverture"}</label>
                    <input
                      type="text"
                      required
                      value={settingsForm.bannerImage || ''}
                      onChange={(e) => setSettingsForm({ ...settingsForm, bannerImage: e.target.value })}
                      className="w-full bg-[#F2ECE7]/10 border border-[#F2ECE7] focus:border-[#D8C6A5] focus:outline-none rounded-[10px] px-4 py-2.5 text-xs font-inter"
                    />
                  </div>

                  {settingsForm.bannerImage && (
                    <div className="relative aspect-video w-full max-w-sm rounded-[10px] overflow-hidden bg-[#F2ECE7] border border-[#F2ECE7]">
                      <Image src={settingsForm.bannerImage} alt="Prévisualisation" fill className="object-cover" sizes="384px" />
                    </div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="bg-[#222222] text-[#FAF9F7] font-inter text-xs tracking-widest font-semibold uppercase py-3 px-6 rounded-[10px] hover:bg-[#D8C6A5] hover:text-[#222222] transition-colors"
                    >
                      Enregistrer les Paramètres
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
