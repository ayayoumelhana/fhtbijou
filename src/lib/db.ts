// Database abstraction layer running on localStorage with default mock data localized for Morocco.
// Safe for server-side rendering (SSR) and client hydration.

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  images: string[];
  stock: number;
  category: string;
  rating: number;
  material: string;
  sizeGuide: string;
  isLimited: boolean;
  isNew: boolean;
  isBestseller: boolean;
  reviews: Review[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
}

export interface OrderItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerAddress: string;
  customerCity: string;
  paymentMethod: 'cod' | 'card';
  items: OrderItem[];
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered';
  date: string;
  trackingNumber?: string;
  couponCode?: string;
  discountAmount?: number;
}

export interface Coupon {
  code: string;
  discountPercentage: number;
  active: boolean;
}

export interface HomepageSettings {
  bannerTitle: string;
  bannerSubtitle: string;
  bannerImage: string;
}

const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Broches',
    slug: 'broches',
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'cat-2',
    name: 'Bracelets',
    slug: 'bracelets',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'cat-3',
    name: 'Colliers',
    slug: 'colliers',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'cat-4',
    name: 'Boucles d\'oreilles',
    slug: 'earrings',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'cat-5',
    name: 'Bagues',
    slug: 'bagues',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'cat-6',
    name: 'Quartz',
    slug: 'quartz',
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=600&auto=format&fit=crop'
  }
];

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Boucles d\'oreilles Fleur de Cerisier',
    description: 'Délicatement fabriquées à la main avec des perles d\'eau douce suspendues à un clou en forme de fleur plaqué or. Parfaites pour ajouter une touche d\'élégance discrète.',
    price: 450,
    originalPrice: 590,
    images: [
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=600&auto=format&fit=crop'
    ],
    stock: 12,
    category: 'earrings',
    rating: 4.8,
    material: 'Laiton plaqué or champagne 18k, Perles d\'eau douce organiques',
    sizeGuide: 'Longueur : 2.5 cm. Poids : 3g par boucle d\'oreille.',
    isLimited: false,
    isNew: true,
    isBestseller: true,
    reviews: [
      { id: 'r-1', author: 'Salma El Fassi', rating: 5, comment: 'Magnifiques boucles d\'oreilles, la couleur dorée est sublime.', date: '2026-06-12' },
      { id: 'r-2', author: 'Yasmin Bennani', rating: 4, comment: 'Très fines et élégantes. Emballage soigné.', date: '2026-07-02' }
    ]
  },
  {
    id: 'prod-2',
    name: 'Bague Croissant de Lune en Jade',
    description: 'Une bague minimaliste moderne dotée d\'un cabochon de jade naturel translucide serti dans un cadre en argent mat en forme de croissant de lune.',
    price: 680,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?q=80&w=600&auto=format&fit=crop'
    ],
    stock: 8,
    category: 'bagues',
    rating: 4.6,
    material: 'Argent Sterling 925 satiné, Jade Grade A du Myanmar',
    sizeGuide: 'Tailles US disponibles: 5, 6, 7, 8. Largeur anneau : 2.0mm.',
    isLimited: false,
    isNew: false,
    isBestseller: true,
    reviews: [
      { id: 'r-3', author: 'Kawtar Tazi', rating: 5, comment: 'La pierre est magnifique. Un éclat doux incroyable.', date: '2026-07-10' }
    ]
  },
  {
    id: 'prod-3',
    name: 'Collier Amulette en Lapis Lazuli',
    description: 'Collier pendentif circulaire sculpté dans une pierre de lapis lazuli d\'un bleu profond avec des inclusions de pyrite dorées.',
    price: 520,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop'
    ],
    stock: 15,
    category: 'colliers',
    rating: 4.7,
    material: 'Argent Sterling 925 plaqué or 14k, Lapis Lazuli naturel',
    sizeGuide: 'Longueur chaîne : 40cm + rallonge de 5cm. Diamètre pendentif : 12mm.',
    isLimited: false,
    isNew: true,
    isBestseller: false,
    reviews: []
  },
  {
    id: 'prod-4',
    name: 'Bracelet Jonc Doré Martelé',
    description: 'Un jonc ouvert minimaliste à texture légèrement martelée qui reflète doucement la lumière. Peut se porter seul ou empilé.',
    price: 390,
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop'
    ],
    stock: 5,
    category: 'bracelets',
    rating: 4.5,
    material: 'Laiton plaqué or champagne 18k',
    sizeGuide: 'Diamètre intérieur : 60mm. Ajustable par simple pression douce.',
    isLimited: false,
    isNew: false,
    isBestseller: true,
    reviews: []
  },
  {
    id: 'prod-5',
    name: 'Boucles d\'oreilles Cascade de Perles',
    description: 'Trois délicates perles de culture baroques en cascade le long d\'une chaîne fine suspendue. Un style romantique et fluide.',
    price: 610,
    images: [
      'https://images.unsplash.com/photo-1630019852942-f89202989a59?q=80&w=600&auto=format&fit=crop'
    ],
    stock: 0,
    category: 'earrings',
    rating: 4.9,
    material: 'Or champagne 14k, Perles de culture baroques d\'eau douce',
    sizeGuide: 'Hauteur totale : 5.5 cm.',
    isLimited: false,
    isNew: false,
    isBestseller: false,
    reviews: [
      { id: 'r-4', author: 'Ghita Benjelloun', rating: 5, comment: 'Sublimes, légères et dansent avec le mouvement.', date: '2026-07-01' }
    ]
  },
  {
    id: 'prod-6',
    name: 'Pendentif Pointe de Quartz Rose',
    description: 'Un pendentif pointe en quartz rose naturel suspendu à une chaîne en argent sterling. Le quartz rose est le symbole universel de l\'amour inconditionnel.',
    price: 580,
    images: [
      'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=600&auto=format&fit=crop'
    ],
    stock: 6,
    category: 'quartz',
    rating: 4.8,
    material: 'Argent Sterling 925, Quartz Rose naturel poli',
    sizeGuide: 'Longueur chaîne: 45cm. Taille pierre: 20mm x 8mm.',
    isLimited: false,
    isNew: true,
    isBestseller: true,
    reviews: []
  },
  {
    id: 'prod-7',
    name: 'Bracelet Double en Quartz Vert',
    description: 'Bracelet de perles de quartz vert (Aventurine) double rang, fermé par un fermoir mousqueton doré. Apporte fortune et réconfort.',
    price: 650,
    images: [
      'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=600&auto=format&fit=crop'
    ],
    stock: 9,
    category: 'quartz',
    rating: 4.7,
    material: 'Laiton doré à l\'or fin, perles de Quartz Aventurine verte 6mm',
    sizeGuide: 'Longueur : 17cm + 3cm de chaîne d\'extension.',
    isLimited: false,
    isNew: false,
    isBestseller: false,
    reviews: []
  },
  {
    id: 'prod-8',
    name: 'Broche Vintage Fleur de Perles',
    description: 'Broche rétro en forme de bouquet floral ornée de petites perles d\'eau douce et sertie de micro-cristaux brillants.',
    price: 750,
    images: [
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=600&auto=format&fit=crop'
    ],
    stock: 4,
    category: 'broches',
    rating: 4.9,
    material: 'Alliage cuivreux patiné, perles de verre nacrées, cristaux autrichiens',
    sizeGuide: 'Diamètre de la broche : 4.5 cm.',
    isLimited: true,
    isNew: true,
    isBestseller: false,
    reviews: []
  },
  {
    id: 'prod-9',
    name: 'Broche Libellule Argent Ciselé',
    description: 'Une magnifique broche libellule aux ailes finement ciselées à la main, rehaussée de zircons d\'un vert émeraude.',
    price: 890,
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?q=80&w=600&auto=format&fit=crop'
    ],
    stock: 3,
    category: 'broches',
    rating: 5.0,
    material: 'Argent Sterling 925 oxydé, pierres de cubic zirconia',
    sizeGuide: 'Envergure : 6.0cm x 5.0cm.',
    isLimited: false,
    isNew: false,
    isBestseller: true,
    reviews: []
  },
  {
    id: 'prod-10',
    name: 'Bracelet Fil de Soie et Améthyste',
    description: 'Bracelet ajustable en fil de soie blush tressé orné d\'une perle centrale de quartz Améthyste violet.',
    price: 420,
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop'
    ],
    stock: 15,
    category: 'bracelets',
    rating: 4.6,
    material: 'Fil de soie renforcé, perle d\'améthyste violette naturelle 8mm',
    sizeGuide: 'Taille ajustable de 14cm à 22cm par cordon coulissant.',
    isLimited: false,
    isNew: true,
    isBestseller: false,
    reviews: []
  },
  {
    id: 'prod-11',
    name: 'Bague Céleste Quartz Fumé',
    description: 'Anneau fin orné d\'une pierre ovale de quartz fumé à facettes, sertie griffes sur une monture perlée.',
    price: 540,
    images: [
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=600&auto=format&fit=crop'
    ],
    stock: 7,
    category: 'quartz',
    rating: 4.8,
    material: 'Plaqué or jaune 18k sur Argent 925, Quartz Fumé naturel',
    sizeGuide: 'Tailles US : 6, 7, 8.',
    isLimited: false,
    isNew: true,
    isBestseller: false,
    reviews: []
  }
];

const DEFAULT_COUPONS: Coupon[] = [
  { code: 'FHT10', discountPercentage: 10, active: true },
  { code: 'SEOUL20', discountPercentage: 20, active: true },
  { code: 'CASA15', discountPercentage: 15, active: true }
];

const DEFAULT_SETTINGS: HomepageSettings = {
  bannerTitle: 'Des bijoux qui murmurent leur élégance.',
  bannerSubtitle: 'Des pièces intemporelles inspirées de la simplicité, du raffinement et de la féminité moderne.',
  bannerImage: 'https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?q=80&w=1200&auto=format&fit=crop'
};

const DEFAULT_ORDERS: Order[] = [
  {
    id: 'ORD-5821',
    customerName: 'Meriem El Alami',
    customerEmail: 'meriem@gmail.com',
    customerPhone: '+212661234567',
    customerAddress: '15 Rue de Tunis, Maarif',
    customerCity: 'Casablanca',
    paymentMethod: 'cod',
    items: [
      { product: DEFAULT_PRODUCTS[0], quantity: 1 },
      { product: DEFAULT_PRODUCTS[1], quantity: 1 }
    ],
    total: 1017,
    status: 'Pending',
    date: '2026-07-18T10:45:00Z',
    couponCode: 'FHT10',
    discountAmount: 113
  },
  {
    id: 'ORD-4125',
    customerName: 'Kenza Bennani',
    customerEmail: 'kenza.b@yahoo.fr',
    customerPhone: '+212678901234',
    customerAddress: '88 Avenue Mohammed V',
    customerCity: 'Rabat',
    paymentMethod: 'card',
    items: [
      { product: DEFAULT_PRODUCTS[2], quantity: 2 }
    ],
    total: 1040,
    status: 'Shipped',
    date: '2026-07-15T09:12:00Z',
    couponCode: undefined,
    discountAmount: 0
  }
];

function getItem<T>(key: string, defaultValue: T): T {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error('Error reading localStorage', error);
    return defaultValue;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error writing localStorage', error);
  }
}

export function initDB(): void {
  if (typeof window === 'undefined') return;
  
  localStorage.removeItem('aura_products');
  localStorage.removeItem('aura_categories');
  localStorage.removeItem('aura_coupons');
  localStorage.removeItem('aura_settings');
  localStorage.removeItem('aura_orders');
  localStorage.removeItem('aura_wishlist');
  localStorage.removeItem('aura_cart');
  localStorage.removeItem('aura_recently_viewed');

  try {
    const cats = localStorage.getItem('fht_categories');
    // If not present or not exactly 6 categories, reset categories and products to align
    if (!cats || cats === '[]' || JSON.parse(cats).length !== 6) {
      setItem('fht_categories', DEFAULT_CATEGORIES);
      setItem('fht_products', DEFAULT_PRODUCTS);
    }
  } catch {
    setItem('fht_categories', DEFAULT_CATEGORIES);
    setItem('fht_products', DEFAULT_PRODUCTS);
  }

  try {
    const prods = localStorage.getItem('fht_products');
    if (!prods || prods === '[]' || JSON.parse(prods).length === 0) {
      setItem('fht_products', DEFAULT_PRODUCTS);
    }
  } catch {
    setItem('fht_products', DEFAULT_PRODUCTS);
  }

  try {
    const coups = localStorage.getItem('fht_coupons');
    if (!coups || coups === '[]' || JSON.parse(coups).length === 0) {
      setItem('fht_coupons', DEFAULT_COUPONS);
    }
  } catch {
    setItem('fht_coupons', DEFAULT_COUPONS);
  }

  const setts = localStorage.getItem('fht_settings');
  if (!setts || !JSON.parse(setts).bannerImage.includes('photo-1522748906645-95d8adfd52c7')) {
    setItem('fht_settings', DEFAULT_SETTINGS);
  }

  try {
    const ords = localStorage.getItem('fht_orders');
    if (!ords || ords === '[]' || JSON.parse(ords).length === 0) {
      setItem('fht_orders', DEFAULT_ORDERS);
    }
  } catch {
    setItem('fht_orders', DEFAULT_ORDERS);
  }

  if (!localStorage.getItem('fht_wishlist')) {
    setItem('fht_wishlist', []);
  }
}

export const db = {
  getProducts: (): Product[] => {
    initDB();
    return getItem('fht_products', DEFAULT_PRODUCTS);
  },
  getProductById: (id: string): Product | undefined => {
    return db.getProducts().find(p => p.id === id);
  },
  saveProduct: (product: Product): void => {
    const products = db.getProducts();
    const index = products.findIndex(p => p.id === product.id);
    if (index >= 0) {
      products[index] = product;
    } else {
      products.push(product);
    }
    setItem('fht_products', products);
  },
  deleteProduct: (id: string): void => {
    const products = db.getProducts().filter(p => p.id !== id);
    setItem('fht_products', products);
  },

  getCategories: (): Category[] => {
    initDB();
    return getItem('fht_categories', DEFAULT_CATEGORIES);
  },
  saveCategory: (category: Category): void => {
    const categories = db.getCategories();
    const index = categories.findIndex(c => c.id === category.id);
    if (index >= 0) {
      categories[index] = category;
    } else {
      categories.push(category);
    }
    setItem('fht_categories', categories);
  },
  deleteCategory: (id: string): void => {
    const categories = db.getCategories().filter(c => c.id !== id);
    setItem('fht_categories', categories);
  },

  getCoupons: (): Coupon[] => {
    initDB();
    return getItem('fht_coupons', DEFAULT_COUPONS);
  },
  saveCoupon: (coupon: Coupon): void => {
    const coupons = db.getCoupons();
    const index = coupons.findIndex(c => c.code.toUpperCase() === coupon.code.toUpperCase());
    if (index >= 0) {
      coupons[index] = coupon;
    } else {
      coupons.push(coupon);
    }
    setItem('fht_coupons', coupons);
  },
  deleteCoupon: (code: string): void => {
    const coupons = db.getCoupons().filter(c => c.code.toUpperCase() !== code.toUpperCase());
    setItem('fht_coupons', coupons);
  },

  getOrders: (): Order[] => {
    initDB();
    return getItem('fht_orders', DEFAULT_ORDERS);
  },
  saveOrder: (order: Order): void => {
    const orders = db.getOrders();
    const index = orders.findIndex(o => o.id === order.id);
    if (index >= 0) {
      orders[index] = order;
    } else {
      orders.push(order);
    }
    setItem('fht_orders', orders);
  },
  deleteOrder: (id: string): void => {
    const orders = db.getOrders().filter(o => o.id !== id);
    setItem('fht_orders', orders);
  },

  getSettings: (): HomepageSettings => {
    initDB();
    return getItem('fht_settings', DEFAULT_SETTINGS);
  },
  saveSettings: (settings: HomepageSettings): void => {
    setItem('fht_settings', settings);
  },

  getWishlist: (): string[] => {
    initDB();
    return getItem('fht_wishlist', []);
  },
  toggleWishlist: (productId: string): void => {
    const wishlist = db.getWishlist();
    const index = wishlist.indexOf(productId);
    if (index >= 0) {
      wishlist.splice(index, 1);
    } else {
      wishlist.push(productId);
    }
    setItem('fht_wishlist', wishlist);
  },

  getRecentlyViewed: (): Product[] => {
    if (typeof window === 'undefined') return [];
    const ids: string[] = getItem('fht_recently_viewed', []);
    const products = db.getProducts();
    return ids.map(id => products.find(p => p.id === id)).filter((p): p is Product => !!p);
  },
  addRecentlyViewed: (productId: string): void => {
    if (typeof window === 'undefined') return;
    let ids: string[] = getItem('fht_recently_viewed', []);
    ids = ids.filter(id => id !== productId);
    ids.unshift(productId);
    if (ids.length > 4) ids.pop();
    setItem('fht_recently_viewed', ids);
  }
};
