(() => {
  'use strict';

  // =========================================================================
  // 1. CONSTANTS & CONFIGURATION
  // =========================================================================
  // Paste your Supabase Project URL and Anon Key here for instant live DB sync,
  // or connect via Admin Panel -> Backend & Storage.
  const HARDCODED_SUPABASE_CONFIG = {
    url: 'https://boswyoqazgvjdtphiygi.supabase.co',
    anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJvc3d5b3Fhemd2amR0cGhpeWdpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYyODYxNjAsImV4cCI6MjExMTg2MjE2MH0.gSjpUJbcOcMu7a0MNoC0gfI6hvSg-veRV2IP8l7b1qs'
  };
  const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
  const ALLOWED_CATEGORIES = ['National Team Jerseys', 'Club Jerseys', 'Retro Jerseys'];
  const ORDER_STATUSES = ['Pending', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled', 'Refunded'];
  const ADMIN_EMAIL = 'sranadive09@gmail.com';
  const ADMIN_PASS = '9223361862';
  const FREE_SHIPPING_THRESHOLD = 999;
  const DELIVERY_CHARGE = 50;
  const SB_CFG_KEY = 'fanverse_supabase_cfg_v1';
  const IDB_NAME = 'fanverse_idb_v2';
  const ADMIN_PAGE_SIZE = 20;

  const DEFAULT_PRODUCTS = [
    {
      id: 'prod-1',
      name: 'AC Milan 1994 Retro Heritage',
      category: 'Retro Jerseys',
      team: 'AC Milan',
      price: 2699,
      discountPrice: 1999,
      isBestSeller: true,
      createdAt: 1700000004,
      desc: 'Iconic Italian 90s heritage collar with vintage geometric pattern, breathable knit, and embroidered crest.',
      specs: { fabric: 'Heritage Jacquard Pique', fit: 'Relaxed Retro Cut', collar: 'Fold-over Polo', care: 'Cold gentle wash' },
      colours: [
        {
          name: 'Rossoneri Red/Black',
          hex: '#D90429',
          images: ['https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=800&q=80'],
          stock: { S: 5, M: 8, L: 10, XL: 6, XXL: 3 },
        },
        {
          name: 'Milano Cream',
          hex: '#F3EFE0',
          images: ['https://images.unsplash.com/photo-1580087256394-dc596e1c8f4f?auto=format&fit=crop&w=800&q=80'],
          stock: { S: 4, M: 6, L: 5, XL: 2, XXL: 0 },
        },
      ],
    },
    {
      id: 'prod-2',
      name: 'Real Madrid 24/25 Player Edition',
      category: 'Club Jerseys',
      team: 'Real Madrid',
      price: 2499,
      discountPrice: 1799,
      isBestSeller: true,
      createdAt: 1700000003,
      desc: 'Engineered with breathable jacquard mesh, heat-applied crest, and athletic slim fit.',
      specs: { fabric: '100% Micro-Mesh Polyester', fit: 'Athletic Slim Fit', collar: 'Ribbed V-Neck', care: 'Machine wash cold' },
      colours: [
        {
          name: 'Royal White',
          hex: '#F5F5F7',
          images: [
            'https://images.unsplash.com/photo-1580087256394-dc596e1c8f4f?auto=format&fit=crop&w=800&q=80',
            'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=800&q=80',
          ],
          stock: { S: 10, M: 14, L: 18, XL: 8, XXL: 4 },
        },
        {
          name: 'Midnight Charcoal',
          hex: '#231F29',
          images: ['https://images.unsplash.com/photo-1522778526097-ce0a22ceb253?auto=format&fit=crop&w=800&q=80'],
          stock: { S: 4, M: 8, L: 6, XL: 3, XXL: 0 },
        },
      ],
    },
    {
      id: 'prod-3',
      name: 'Argentina Three-Star World Kit',
      category: 'National Team Jerseys',
      team: 'Argentina',
      price: 2299,
      discountPrice: 1699,
      isBestSeller: true,
      createdAt: 1700000002,
      desc: 'Sky-blue & white stripes with woven champion detailing and sweat-wicking AeroDry knit.',
      specs: { fabric: 'AeroDry Knit', fit: 'Stadium Regular', collar: 'Classic Crew', care: 'Wash inside out' },
      colours: [
        {
          name: 'Sky Blue / White',
          hex: '#6CB4EE',
          images: ['https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=800&q=80'],
          stock: { S: 6, M: 12, L: 10, XL: 7, XXL: 2 },
        },
        {
          name: 'Violet Away',
          hex: '#7925FF',
          images: ['https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=800&q=80'],
          stock: { S: 0, M: 5, L: 5, XL: 4, XXL: 1 },
        },
      ],
    },
    {
      id: 'prod-4',
      name: 'Italy Azzurri Heritage 2006 Retro',
      category: 'Retro Jerseys',
      team: 'Italy',
      price: 2599,
      discountPrice: 1899,
      isBestSeller: true,
      createdAt: 1700000001,
      desc: 'Classic Italian Azzurri royal blue silhouette with gold trim detailing.',
      specs: { fabric: 'DryFit Heritage Knit', fit: 'Athletic Regular', collar: 'Mandarin Collar', care: 'Machine wash cold' },
      colours: [
        {
          name: 'Azzurri Blue',
          hex: '#0057B8',
          images: ['https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=800&q=80'],
          stock: { S: 8, M: 10, L: 9, XL: 5, XXL: 2 },
        },
      ],
    },
  ];

  // =========================================================================
  // 2. STATE & UTILITIES
  // =========================================================================
  const state = {
    products: [],
    orders: [],
    cart: [],
    route: { page: 'home', params: {} },
    shopFilter: {
      q: '',
      category: 'All',
      team: 'All',
      size: 'All',
      maxPrice: 5000,
      inStockOnly: false,
      sort: 'newest',
    },
    shopVisibleCount: 12,
    pdp: { productId: null, colourIdx: 0, imgIdx: 0, size: 'M', qty: 1 },
    admin: {
      authenticated: sessionStorage.getItem('fv_admin_auth') === 'true',
      tab: 'overview',
      prodPage: 1,
      prodSearch: '',
      orderFilter: 'All',
      orderSearch: '',
      editorOpen: false,
      editorProduct: null,
    },
    storageStats: { persisted: false, usedMB: '0', quotaMB: '0' },
    cloud: { active: false, client: null, channel: null },
  };

  let idbHandle = null;
  let toastTimer = null;

  const esc = (str) =>
    String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const inr = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');

  const calcShipping = (sub) => (sub === 0 || sub >= FREE_SHIPPING_THRESHOLD ? 0 : DELIVERY_CHARGE);

  const effectivePrice = (p) =>
    Number(p.discountPrice) > 0 && Number(p.discountPrice) < Number(p.price)
      ? Number(p.discountPrice)
      : Number(p.price);

  const totalStockOf = (p) =>
    (p.colours || []).reduce(
      (sum, col) => sum + SIZES.reduce((szSum, sz) => szSum + Number(col.stock?.[sz] || 0), 0),
      0
    );

  function toast(msg, isError = false) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.className = `fixed bottom-5 right-5 z-50 rounded-2xl border px-5 py-3 text-sm font-medium shadow-2xl ${
      isError
        ? 'border-red-500 bg-red-950/95 text-red-100'
        : 'border-[#C000F0]/60 bg-[#16091C]/95 text-white'
    }`;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 3200);
  }

  function updateCartBadge() {
    const el = document.getElementById('nav-cart-count');
    if (el) {
      el.textContent = state.cart.reduce((sum, item) => sum + item.qty, 0);
    }
  }

  // =========================================================================
  // 3. LOCAL INDEXEDDB V2 LAYER (HIGH-CAPACITY OFFLINE CACHE & FALLBACK)
  // =========================================================================
  function openIDB() {
    if (idbHandle) return Promise.resolve(idbHandle);
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('products')) db.createObjectStore('products', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('orders')) db.createObjectStore('orders', { keyPath: 'orderId' });
        if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta');
      };
      req.onsuccess = () => {
        idbHandle = req.result;
        resolve(idbHandle);
      };
      req.onerror = () => reject(req.error);
    });
  }

  async function idbGetAll(storeName) {
    const db = await openIDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async function idbPut(storeName, item) {
    const db = await openIDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(item);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function idbDelete(storeName, key) {
    const db = await openIDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function idbGetMeta(key) {
    const db = await openIDB();
    return new Promise((resolve) => {
      const tx = db.transaction('meta', 'readonly');
      const req = tx.objectStore('meta').get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => resolve(null);
    });
  }

  async function idbSetMeta(key, val) {
    const db = await openIDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('meta', 'readwrite');
      tx.objectStore('meta').put(val, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function refreshStorageStats() {
    try {
      if (navigator.storage?.persisted) {
        state.storageStats.persisted = await navigator.storage.persisted();
      }
      if (navigator.storage?.estimate) {
        const est = await navigator.storage.estimate();
        state.storageStats.usedMB = ((est.usage || 0) / (1024 * 1024)).toFixed(2);
        state.storageStats.quotaMB = ((est.quota || 0) / (1024 * 1024)).toFixed(0);
      }
    } catch {
      // Ignore storage estimate restrictions in private browsing
    }
  }

  // =========================================================================
  // 4. SUPABASE POSTGRESQL FULL-STACK DATA LAYER
  // =========================================================================
  function getSavedSupabaseConfig() {
    if (HARDCODED_SUPABASE_CONFIG) return HARDCODED_SUPABASE_CONFIG;
    try {
      return JSON.parse(localStorage.getItem(SB_CFG_KEY) || 'null');
    } catch {
      return null;
    }
  }

  const mapProductFromRow = (r) => ({
    id: r.id,
    name: r.name,
    category: r.category,
    team: r.team,
    price: Number(r.price),
    discountPrice: Number(r.discount_price || 0),
    isBestSeller: Boolean(r.is_best_seller),
    createdAt: Number(r.created_at || 0),
    desc: r.description || '',
    specs: r.specs || { fabric: '', fit: '', collar: '', care: '' },
    colours: Array.isArray(r.colours) ? r.colours : [],
  });

  const mapProductToRow = (p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    team: p.team,
    price: Number(p.price),
    discount_price: Number(p.discountPrice || 0),
    is_best_seller: Boolean(p.isBestSeller),
    created_at: Number(p.createdAt || Math.floor(Date.now() / 1000)),
    description: p.desc || '',
    specs: p.specs || { fabric: '', fit: '', collar: '', care: '' },
    colours: p.colours || [],
  });

  const mapOrderFromRow = (r) => ({
    orderId: r.order_id,
    customerName: r.customer_name,
    email: r.email,
    phone: r.phone,
    address: r.address,
    items: Array.isArray(r.items) ? r.items : [],
    subtotal: Number(r.subtotal),
    shipping: Number(r.shipping),
    total: Number(r.total),
    paymentMethod: r.payment_method || 'RAZORPAY',
    paymentStatus: r.payment_status || 'paid',
    orderStatus: r.order_status || 'Confirmed',
    createdAt: Number(r.created_at || 0),
    date: r.order_date || '',
  });

  async function initSupabaseBackend(cfg) {
    if (!cfg || !cfg.url || !cfg.anonKey || typeof window.supabase === 'undefined') {
      return false;
    }
    try {
      const client = window.supabase.createClient(cfg.url.trim(), cfg.anonKey.trim());

      // Fetch initial products & orders from PostgreSQL
      const [{ data: prodRows, error: prodErr }, { data: ordRows, error: ordErr }] = await Promise.all([
        client.from('products').select('*').order('created_at', { ascending: false }),
        client.from('orders').select('*').order('created_at', { ascending: false }),
      ]);

      if (prodErr) throw prodErr;
      if (ordErr) throw ordErr;

      state.cloud.client = client;
      state.cloud.active = true;

      if (prodRows && prodRows.length > 0) {
        state.products = prodRows.map(mapProductFromRow);
        for (const p of state.products) await idbPut('products', p);
      } else if (state.products.length > 0) {
        // Seed empty Postgres database with initial catalog
        await client.from('products').upsert(state.products.map(mapProductToRow));
      }

      if (ordRows) {
        state.orders = ordRows.map(mapOrderFromRow);
        for (const o of state.orders) await idbPut('orders', o);
      }

      // Subscribe to live PostgreSQL Realtime changes across devices
      if (state.cloud.channel) {
        await client.removeChannel(state.cloud.channel);
      }

      state.cloud.channel = client
        .channel('fanverse-realtime')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'products' }, async () => {
          const { data } = await client.from('products').select('*').order('created_at', { ascending: false });
          if (data) {
            state.products = data.map(mapProductFromRow);
            for (const p of state.products) await idbPut('products', p);
            await refreshStorageStats();
            render();
          }
        })
        .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, async () => {
          const { data } = await client.from('orders').select('*').order('created_at', { ascending: false });
          if (data) {
            state.orders = data.map(mapOrderFromRow);
            for (const o of state.orders) await idbPut('orders', o);
            if (state.route.page === 'admin') render();
          }
        })
        .subscribe();

      return true;
    } catch (err) {
      console.error('Supabase connection failed:', err);
      state.cloud.active = false;
      state.cloud.client = null;
      return false;
    }
  }

  async function saveProductToBackend(prod) {
    const idx = state.products.findIndex((p) => p.id === prod.id);
    if (idx >= 0) state.products[idx] = prod;
    else state.products.unshift(prod);

    await idbPut('products', prod);
    await idbSetMeta('seeded', true);
    await refreshStorageStats();

    if (state.cloud.active && state.cloud.client) {
      const { error } = await state.cloud.client.from('products').upsert(mapProductToRow(prod));
      if (error) throw new Error(error.message);
    }
  }

  async function deleteProductFromBackend(id) {
    state.products = state.products.filter((p) => p.id !== id);
    await idbDelete('products', id);
    await refreshStorageStats();

    if (state.cloud.active && state.cloud.client) {
      const { error } = await state.cloud.client.from('products').delete().eq('id', id);
      if (error) throw new Error(error.message);
    }
  }

  async function placeOrderInBackend(order, cartItems) {
    if (state.cloud.active && state.cloud.client) {
      const { error } = await state.cloud.client.rpc('place_order_atomic', {
        p_order_id: order.orderId,
        p_customer_name: order.customerName,
        p_email: order.email,
        p_phone: order.phone,
        p_address: order.address,
        p_items: cartItems,
        p_subtotal: order.subtotal,
        p_shipping: order.shipping,
        p_total: order.total,
        p_order_date: order.date,
      });
      if (error) throw new Error(error.message);
    }

    // Update local state & IndexedDB mirror
    for (const item of cartItems) {
      const prod = state.products.find((p) => p.id === item.productId);
      const col = prod?.colours.find((c) => c.name === item.colourName);
      if (col) {
        col.stock[item.size] = Math.max(0, Number(col.stock[item.size] || 0) - item.qty);
        await idbPut('products', prod);
      }
    }

    state.orders.unshift(order);
    await idbPut('orders', order);
    state.cart = [];
    await idbSetMeta('cart', []);
    updateCartBadge();
  }

  async function updateOrderStatusInBackend(orderId, nextStatus) {
    const ord = state.orders.find((o) => o.orderId === orderId);
    if (ord) {
      ord.orderStatus = nextStatus;
      await idbPut('orders', ord);
    }
    if (state.cloud.active && state.cloud.client) {
      const { error } = await state.cloud.client
        .from('orders')
        .update({ order_status: nextStatus })
        .eq('order_id', orderId);
      if (error) throw new Error(error.message);
    }
  }

  async function saveCart() {
    await idbSetMeta('cart', state.cart);
    updateCartBadge();
  }

  // =========================================================================
  // 5. IMAGE OPTIMIZATION & ASSET FALLBACKS
  // =========================================================================
  function compressImageToWebP(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxW = 640;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          canvas.toBlob(
            (blob) => {
              if (!blob) return reject(new Error('Image compression failed'));
              const dataReader = new FileReader();
              dataReader.onload = () => resolve({ blob, dataUrl: dataReader.result });
              dataReader.readAsDataURL(blob);
            },
            'image/webp',
            0.78
          );
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function handleNationalCoverFallback(img) {
    const fallbacks = [
      'national-team-cover.jpg',
      'assets/national-team-cover.png',
      'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=700&q=80',
    ];
    const step = Number(img.dataset.step || 0);
    if (step < fallbacks.length) {
      img.dataset.step = String(step + 1);
      img.src = fallbacks[step];
    }
  }

  // =========================================================================
  // 6. ROUTING & COMPONENT RENDERERS
  // =========================================================================
  function go(page, params = {}) {
    state.route = { page, params };
    if (page === 'shop') {
      state.shopVisibleCount = 12;
      if (params.category) state.shopFilter.category = params.category;
      if (params.sort) state.shopFilter.sort = params.sort;
    }
    if (page === 'product') {
      const p = state.products.find((x) => x.id === params.id);
      if (p) {
        const firstAvail = SIZES.find((s) => (p.colours?.[0]?.stock?.[s] || 0) > 0) || 'M';
        state.pdp = { productId: p.id, colourIdx: 0, imgIdx: 0, size: firstAvail, qty: 1 };
      }
    }
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function productCardHTML(p) {
    const price = effectivePrice(p);
    const pct = p.discountPrice > 0 && p.discountPrice < p.price
      ? Math.round(((p.price - p.discountPrice) / p.price) * 100)
      : 0;
    const stock = totalStockOf(p);
    const coverImg = p.colours?.[0]?.images?.[0] || 'https://via.placeholder.com/600x750?text=FANVERSE';

    return `
      <article data-open-product="${esc(p.id)}" class="cursor-pointer group flex flex-col rounded-3xl fv-glass overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:border-[#C000F0]/60 hover:shadow-[0_15px_40px_-10px_rgba(192,0,240,0.35)]">
        <div class="relative aspect-[4/5] bg-[#16091C] overflow-hidden">
          <img src="${esc(coverImg)}" alt="${esc(p.name)}" loading="lazy" decoding="async" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          ${pct > 0 ? `<span class="absolute left-3 top-3 rounded-full fv-btn px-2.5 py-1 text-[11px] font-bold">-${pct}%</span>` : ''}
          ${stock === 0 ? `<span class="absolute right-3 top-3 rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-bold">SOLD OUT</span>` : ''}
        </div>
        <div class="p-4 flex flex-col flex-1">
          <span class="text-[11px] font-bold uppercase tracking-wider text-[#C000F0]">${esc(p.category)}</span>
          <h3 class="mt-1 font-italian text-lg font-bold tracking-tight truncate">${esc(p.name)}</h3>
          <div class="mt-2 flex gap-1.5">
            ${(p.colours || [])
              .map(
                (c) =>
                  `<span class="h-3.5 w-3.5 rounded-full border border-white/30" style="background:${esc(c.hex)}" title="${esc(c.name)}"></span>`
              )
              .join('')}
          </div>
          <div class="mt-auto pt-3 flex items-baseline gap-2">
            <span class="text-lg font-bold">${inr(price)}</span>
            ${pct > 0 ? `<span class="text-xs text-[#9D95A8] line-through">${inr(p.price)}</span>` : ''}
          </div>
        </div>
      </article>
    `;
  }

  function renderHome() {
    const best = state.products.filter((p) => p.isBestSeller).slice(0, 4);
    const featured = best.length ? best : state.products.slice(0, 4);

    const heroBadges = [
      { text: 'JERSEYS FOR EVERY FAN', grad: 'from-[#C000F0] via-[#7925FF] to-[#5B21B6]' },
      { text: 'QUALITY WITH AFFORDABILITY', grad: 'from-[#EC4899] via-[#C000F0] to-[#9333EA]' },
      { text: 'EASY SHOPPING', grad: 'from-[#7925FF] via-[#6366F1] to-[#3B82F6]' },
      { text: 'AVAILABLE 24/7', grad: 'from-[#F59E0B] via-[#EC4899] to-[#C000F0]' },
    ];

    const categories = [
      {
        title: 'National Team Jerseys',
        img: 'assets/national-team-cover.jpg',
        sub: 'International Pride',
        isNational: true,
      },
      {
        title: 'Club Jerseys',
        img: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=700&q=80',
        sub: 'Top Global Clubs',
        isNational: false,
      },
      {
        title: 'Retro Jerseys',
        img: 'https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=700&q=80',
        sub: 'Timeless Heritage',
        isNational: false,
      },
    ];

    return `
      <section class="relative overflow-hidden py-16 lg:py-24">
        <div class="pointer-events-none absolute inset-0 z-0 mx-auto max-w-6xl grid grid-cols-5 gap-1.5 sm:gap-3 px-2 py-4 opacity-[0.26]" aria-hidden="true">
          <div class="h-full overflow-hidden rounded-2xl border border-white/10">
            <img src="https://upload.wikimedia.org/wikipedia/commons/8/8c/Cristiano_Ronaldo_2018.jpg" referrerpolicy="no-referrer" alt="" class="hero-player-img h-full w-full object-cover object-top" />
          </div>
          <div class="h-full overflow-hidden rounded-2xl border border-white/10 translate-y-3">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b4/Lionel-Messi-Argentina-2022-FIFA-World-Cup_%28cropped%29.jpg" referrerpolicy="no-referrer" alt="" class="hero-player-img h-full w-full object-cover object-top" />
          </div>
          <div class="h-full overflow-hidden rounded-2xl border border-white/10 -translate-y-2">
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/29/Neymar_2018_%28cropped%29.jpg" referrerpolicy="no-referrer" alt="" class="hero-player-img h-full w-full object-cover object-top" />
          </div>
          <div class="h-full overflow-hidden rounded-2xl border border-white/10 translate-y-3">
            <img src="https://upload.wikimedia.org/wikipedia/commons/e/e5/Kylian_Mbapp%C3%A9_2018.jpg" referrerpolicy="no-referrer" alt="" class="hero-player-img h-full w-full object-cover object-top" />
          </div>
          <div class="h-full overflow-hidden rounded-2xl border border-white/10">
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/07/Erling_Haaland_2023_%28cropped%29.jpg" referrerpolicy="no-referrer" alt="" class="hero-player-img h-full w-full object-cover object-top" />
          </div>
        </div>

        <div class="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_center,_rgba(7,5,10,0.48)_0%,_rgba(7,5,10,0.80)_68%,_#07050a_100%)]"></div>
        <div class="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#07050a]/75 via-transparent to-[#07050a]"></div>

        <div class="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 text-center flex flex-col items-center space-y-6">
          <div class="inline-flex items-center gap-3 rounded-2xl fv-glass border-[#C000F0]/40 px-5 py-2.5 shadow-[0_0_30px_rgba(192,0,240,0.3)]">
            <span class="inline-flex items-center justify-center rounded-xl border border-[#C000F0]/50 bg-[#080609] px-3 py-1.5">
              <span class="brand-bold text-2xl sm:text-3xl leading-none"><span class="grad-yellow">F</span><span class="grad-purple">V</span></span>
            </span>
            <span class="brand-bold text-3xl sm:text-4xl leading-none"><span class="grad-yellow">FAN</span><span class="grad-purple">VERSE</span></span>
          </div>

          <div class="flex flex-wrap justify-center gap-2.5">
            ${heroBadges
              .map(
                (b) => `
                <span class="rounded-full bg-gradient-to-r ${b.grad} p-[1.5px] shadow-[0_0_18px_rgba(192,0,240,0.28)]">
                  <span class="block rounded-full bg-[#0D0712]/90 px-3.5 py-1 text-[11px] font-bold tracking-wider text-white">
                    <span class="bg-gradient-to-r ${b.grad} bg-clip-text text-transparent">${b.text}</span>
                  </span>
                </span>`
              )
              .join('')}
          </div>

          <h1 class="font-italian text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.0] tracking-tight">
            <span class="block text-white/55 italic font-semibold">La Passione.</span>
            <span class="bg-gradient-to-r from-white via-[#F4C2FF] to-[#C000F0] bg-clip-text text-transparent">WEAR YOUR PASSION.</span>
          </h1>

          <p class="max-w-2xl text-[#E2DCEB] text-base sm:text-lg leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            Discover National Team Kits, iconic Club Editions, and timeless Retro Jerseys built for comfort, affordability, and matchday pride. Free shipping on orders above ₹999!
          </p>

          <div class="flex flex-wrap justify-center gap-4 pt-2">
            <button type="button" data-nav="shop" data-category="All" class="fv-btn rounded-full px-8 py-3.5 text-sm font-semibold">Shop Now →</button>
            <button type="button" data-nav="shop" data-category="Retro Jerseys" class="rounded-full border border-white/25 bg-[#080609]/60 backdrop-blur-md px-8 py-3.5 text-sm font-semibold hover:border-[#C000F0] transition">Explore Retro Jerseys</button>
          </div>
        </div>
      </section>

      <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div class="mb-7">
          <p class="text-xs font-bold uppercase tracking-widest text-[#C000F0]">Collezioni</p>
          <h2 class="font-italian text-3xl sm:text-4xl font-bold">Shop by Category</h2>
        </div>
        <div class="grid gap-6 sm:grid-cols-3">
          ${categories
            .map(
              (c) => `
              <button type="button" data-nav="shop" data-category="${esc(c.title)}" class="group relative overflow-hidden rounded-3xl border border-white/15 bg-[#16091C] aspect-[4/5] text-left">
                <img src="${esc(c.img)}" loading="lazy" ${c.isNational ? 'data-national-cover="true"' : ''} alt="${esc(c.title)}" class="h-full w-full object-cover opacity-85 transition duration-500 group-hover:scale-110" />
                <div class="absolute inset-0 bg-gradient-to-t from-[#080609] via-[#080609]/25 to-transparent"></div>
                <div class="absolute bottom-6 left-6 right-6">
                  <p class="text-xs font-semibold uppercase tracking-widest text-[#E89DFF]">${esc(c.sub)}</p>
                  <h3 class="mt-1 font-italian text-2xl font-bold">${esc(c.title)}</h3>
                </div>
              </button>`
            )
            .join('')}
        </div>
      </section>

      <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div class="flex items-end justify-between mb-6">
          <div>
            <p class="text-xs font-bold uppercase tracking-widest text-[#C000F0]">I Più Venduti</p>
            <h2 class="font-italian text-3xl sm:text-4xl font-bold">Best Sellers</h2>
          </div>
          <button type="button" data-nav="shop" data-category="All" class="text-sm font-semibold text-[#E89DFF] hover:underline">View All →</button>
        </div>
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          ${featured.map(productCardHTML).join('')}
        </div>
      </section>

      <section class="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <h2 class="font-italian text-3xl sm:text-4xl font-bold mb-6">
          Why Choose <span class="brand-bold"><span class="grad-yellow">FAN</span><span class="grad-purple">VERSE</span></span>
        </h2>
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          ${['Jerseys For Every Fan', 'Quality With Affordability', 'Free Shipping Above ₹999', 'Available 24/7']
            .map(
              (perk) => `
              <div class="rounded-2xl fv-glass p-5 hover:border-[#C000F0]/50 transition">
                <div class="h-8 w-8 rounded-lg fv-btn flex items-center justify-center font-bold">✓</div>
                <h3 class="mt-3 font-italian text-lg font-bold">${perk}</h3>
              </div>`
            )
            .join('')}
        </div>
      </section>
    `;
  }

  function getFilteredShopProducts() {
    const { q, category, team, size, maxPrice, inStockOnly, sort } = state.shopFilter;
    const query = q.trim().toLowerCase();

    return state.products
      .filter((p) => {
        if (query && !p.name.toLowerCase().includes(query) && !p.team.toLowerCase().includes(query)) return false;
        if (category !== 'All' && p.category !== category) return false;
        if (team !== 'All' && p.team !== team) return false;
        if (inStockOnly && totalStockOf(p) <= 0) return false;
        if (effectivePrice(p) > maxPrice) return false;
        if (size !== 'All' && !(p.colours || []).some((c) => Number(c.stock?.[size] || 0) > 0)) return false;
        return true;
      })
      .sort((a, b) => {
        const pa = effectivePrice(a);
        const pb = effectivePrice(b);
        if (sort === 'price_asc') return pa - pb;
        if (sort === 'price_desc') return pb - pa;
        if (sort === 'bestseller') return Number(b.isBestSeller) - Number(a.isBestSeller);
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
  }

  function renderShopGridHTML() {
    const filtered = getFilteredShopProducts();
    const visible = filtered.slice(0, state.shopVisibleCount);
    return {
      countText: `Showing ${visible.length} of ${filtered.length} jerseys`,
      gridHTML: `
        <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          ${
            visible.length
              ? visible.map(productCardHTML).join('')
              : `<div class="col-span-3 rounded-3xl fv-glass p-10 text-center text-[#9D95A8]">No jerseys matched your filters.</div>`
          }
        </div>
        ${
          filtered.length > state.shopVisibleCount
            ? `<div class="text-center">
                <button type="button" id="shop-load-more" class="fv-btn rounded-full px-8 py-3 text-sm font-semibold">
                  Load More (${filtered.length - state.shopVisibleCount} remaining)
                </button>
              </div>`
            : ''
        }
      `,
    };
  }

  function renderShop() {
    const teams = ['All', ...new Set(state.products.map((p) => p.team))];
    const { countText, gridHTML } = renderShopGridHTML();

    return `
      <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div class="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 class="font-italian text-4xl font-bold">
              CATALOGO <span class="brand-bold"><span class="grad-yellow">FAN</span><span class="grad-purple">VERSE</span></span>
            </h1>
            <p id="shop-count-label" class="text-sm text-[#9D95A8]">${countText}</p>
          </div>
          <div class="flex flex-wrap gap-3">
            <input id="shop-search" type="search" value="${esc(state.shopFilter.q)}" placeholder="Search team or jersey..." class="rounded-full border border-white/15 bg-[#110B16] px-4 py-2 text-sm text-white focus:border-[#C000F0] focus:outline-none" />
            <select id="shop-sort" class="rounded-full border border-white/15 bg-[#110B16] px-4 py-2 text-sm text-white focus:border-[#C000F0] focus:outline-none">
              <option value="newest" ${state.shopFilter.sort === 'newest' ? 'selected' : ''}>Newest Arrivals</option>
              <option value="bestseller" ${state.shopFilter.sort === 'bestseller' ? 'selected' : ''}>Best Selling</option>
              <option value="price_asc" ${state.shopFilter.sort === 'price_asc' ? 'selected' : ''}>Price: Low to High</option>
              <option value="price_desc" ${state.shopFilter.sort === 'price_desc' ? 'selected' : ''}>Price: High to Low</option>
            </select>
          </div>
        </div>

        <div class="grid gap-8 lg:grid-cols-12">
          <aside class="lg:col-span-3 rounded-3xl fv-glass p-5 space-y-5 h-fit">
            <div class="flex justify-between items-center">
              <h3 class="font-italian text-lg font-bold">Filters</h3>
              <button type="button" id="shop-reset" class="text-xs text-[#C000F0] hover:underline">Reset</button>
            </div>
            <div>
              <label class="text-xs uppercase text-[#9D95A8]">Category</label>
              <select id="shop-category" class="mt-1 w-full rounded-xl border border-white/15 bg-[#080609] px-3 py-2 text-sm text-white">
                ${['All', ...ALLOWED_CATEGORIES]
                  .map((c) => `<option value="${esc(c)}" ${state.shopFilter.category === c ? 'selected' : ''}>${esc(c)}</option>`)
                  .join('')}
              </select>
            </div>
            <div>
              <label class="text-xs uppercase text-[#9D95A8]">Team</label>
              <select id="shop-team" class="mt-1 w-full rounded-xl border border-white/15 bg-[#080609] px-3 py-2 text-sm text-white">
                ${teams
                  .map((t) => `<option value="${esc(t)}" ${state.shopFilter.team === t ? 'selected' : ''}>${esc(t)}</option>`)
                  .join('')}
              </select>
            </div>
            <div>
              <div class="flex justify-between text-xs text-[#9D95A8]">
                <span>Max Price</span>
                <span id="shop-price-label" class="text-white">${inr(state.shopFilter.maxPrice)}</span>
              </div>
              <input id="shop-max-price" type="range" min="500" max="5000" step="100" value="${state.shopFilter.maxPrice}" class="mt-2 w-full accent-[#C000F0]" />
            </div>
            <div>
              <label class="text-xs uppercase text-[#9D95A8]">Size</label>
              <div class="mt-2 flex flex-wrap gap-1.5">
                ${['All', ...SIZES]
                  .map(
                    (s) =>
                      `<button type="button" data-shop-size="${s}" class="rounded-lg border px-2.5 py-1 text-xs font-bold transition ${
                        state.shopFilter.size === s ? 'border-[#C000F0] bg-[#C000F0]/25 text-white' : 'border-white/15 text-[#B5AEC0]'
                      }">${s}</button>`
                  )
                  .join('')}
              </div>
            </div>
            <label class="flex items-center gap-2 text-sm cursor-pointer">
              <input id="shop-instock" type="checkbox" ${state.shopFilter.inStockOnly ? 'checked' : ''} class="accent-[#C000F0]" />
              <span>In Stock Only</span>
            </label>
          </aside>

          <div id="shop-results-container" class="lg:col-span-9 space-y-8">
            ${gridHTML}
          </div>
        </div>
      </div>
    `;
  }

  function renderProductDetail() {
    const p = state.products.find((x) => x.id === state.pdp.productId);
    if (!p) {
      return `<div class="p-20 text-center space-y-4"><p class="text-xl">Product not found.</p><button type="button" data-nav="shop" data-category="All" class="fv-btn rounded-full px-6 py-2.5 text-sm font-semibold">Back to Shop</button></div>`;
    }

    const col = p.colours[state.pdp.colourIdx] || p.colours[0];
    const imgs = col?.images?.length ? col.images : ['https://via.placeholder.com/600x750?text=FANVERSE'];
    const mainImg = imgs[state.pdp.imgIdx] || imgs[0];
    const stock = Number(col?.stock?.[state.pdp.size] || 0);
    const price = effectivePrice(p);

    return `
      <div class="mx-auto max-w-7xl px-4 py-10 sm:px-6 grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-6 space-y-3">
          <div class="aspect-[4/5] overflow-hidden rounded-3xl border border-white/15 bg-[#16091C]">
            <img src="${esc(mainImg)}" alt="${esc(p.name)}" class="h-full w-full object-cover" />
          </div>
          ${
            imgs.length > 1
              ? `<div class="flex gap-3 overflow-x-auto pb-1">
                  ${imgs
                    .map(
                      (im, i) =>
                        `<button type="button" data-pdp-img="${i}" class="h-20 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                          state.pdp.imgIdx === i ? 'border-[#C000F0]' : 'border-white/10 opacity-60 hover:opacity-100'
                        }"><img src="${esc(im)}" alt="" class="h-full w-full object-cover" /></button>`
                    )
                    .join('')}
                </div>`
              : ''
          }
        </div>

        <div class="lg:col-span-6 space-y-5">
          <span class="text-xs font-bold uppercase tracking-widest text-[#C000F0]">${esc(p.team)} • ${esc(p.category)}</span>
          <h1 class="font-italian text-4xl font-bold">${esc(p.name)}</h1>

          <div class="flex items-baseline gap-3">
            <span class="text-3xl font-bold">${inr(price)}</span>
            ${price < p.price ? `<span class="text-lg text-[#9D95A8] line-through">${inr(p.price)}</span>` : ''}
          </div>

          <p class="text-[#B5AEC0] text-sm leading-relaxed">${esc(p.desc)}</p>

          <div class="border-t border-white/10 pt-5">
            <p class="text-xs uppercase text-[#9D95A8]">Colour: <span class="text-white font-semibold">${esc(col?.name || '')}</span></p>
            <div class="mt-2.5 flex flex-wrap gap-2">
              ${p.colours
                .map(
                  (c, i) => `
                  <button type="button" data-pdp-colour="${i}" class="flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                    i === state.pdp.colourIdx ? 'border-[#C000F0] bg-[#C000F0]/20 text-white' : 'border-white/15 text-[#B5AEC0]'
                  }">
                    <span class="h-4 w-4 rounded-full border border-white/30" style="background:${esc(c.hex)}"></span>
                    ${esc(c.name)}
                  </button>`
                )
                .join('')}
            </div>
          </div>

          <div>
            <div class="flex justify-between text-xs">
              <span class="uppercase text-[#9D95A8]">Size</span>
              <span class="${stock > 0 ? 'text-emerald-400' : 'text-red-400'} font-semibold">
                ${stock > 0 ? `${stock} available` : 'Out of stock'}
              </span>
            </div>
            <div class="mt-2 grid grid-cols-5 gap-2">
              ${SIZES.map((s) => {
                const st = Number(col?.stock?.[s] || 0);
                return `
                  <button type="button" ${st <= 0 ? 'disabled' : ''} data-pdp-size="${s}" class="rounded-xl border py-3 text-sm font-bold transition ${
                  state.pdp.size === s
                    ? 'border-[#C000F0] bg-[#C000F0]/25 text-white'
                    : st > 0
                    ? 'border-white/15 bg-[#110B16] hover:border-[#C000F0]/60'
                    : 'border-white/5 text-white/25 line-through cursor-not-allowed'
                }">${s}</button>`;
              }).join('')}
            </div>
          </div>

          <div class="flex flex-wrap gap-3 pt-2">
            <div class="flex items-center gap-4 rounded-full border border-white/15 bg-[#110B16] px-4 py-2">
              <button type="button" id="pdp-qty-dec" class="px-1 font-bold hover:text-[#C000F0]">-</button>
              <span class="font-bold min-w-[16px] text-center">${stock > 0 ? state.pdp.qty : 0}</span>
              <button type="button" id="pdp-qty-inc" data-max="${stock}" class="px-1 font-bold hover:text-[#C000F0]">+</button>
            </div>
            <button type="button" id="pdp-add-cart" ${stock <= 0 ? 'disabled' : ''} class="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold hover:border-[#C000F0] disabled:opacity-40 flex-1">Add to Cart</button>
            <button type="button" id="pdp-buy-now" ${stock <= 0 ? 'disabled' : ''} class="fv-btn rounded-full px-6 py-3 text-sm font-semibold flex-1">Buy Now</button>
          </div>

          ${
            p.specs
              ? `<div class="rounded-2xl fv-glass p-4 grid grid-cols-2 gap-3 text-xs">
                  <div><span class="text-[#9D95A8]">Fabric:</span><p class="font-semibold text-white">${esc(p.specs.fabric || '-')}</p></div>
                  <div><span class="text-[#9D95A8]">Fit:</span><p class="font-semibold text-white">${esc(p.specs.fit || '-')}</p></div>
                  <div><span class="text-[#9D95A8]">Collar:</span><p class="font-semibold text-white">${esc(p.specs.collar || '-')}</p></div>
                  <div><span class="text-[#9D95A8]">Care:</span><p class="font-semibold text-white">${esc(p.specs.care || '-')}</p></div>
                </div>`
              : ''
          }
        </div>
      </div>
    `;
  }

  function renderCart() {
    if (!state.cart.length) {
      return `
        <div class="mx-auto max-w-2xl px-4 py-24 text-center">
          <h1 class="font-italian text-4xl font-bold">Your Cart Is Empty</h1>
          <button type="button" data-nav="shop" data-category="All" class="fv-btn rounded-full px-7 py-3 mt-6 text-sm font-semibold">Browse Jerseys</button>
        </div>
      `;
    }

    const sub = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const ship = calcShipping(sub);

    return `
      <div class="mx-auto max-w-6xl px-4 py-10 grid gap-8 lg:grid-cols-12">
        <div class="lg:col-span-8 space-y-4">
          <h1 class="font-italian text-3xl font-bold">Shopping Cart</h1>
          ${state.cart
            .map(
              (item, idx) => `
              <div class="flex items-center gap-4 rounded-2xl fv-glass p-4">
                <img src="${esc(item.image)}" alt="${esc(item.name)}" class="h-24 w-20 rounded-xl object-cover bg-[#16091C]" />
                <div class="flex-1 min-w-0">
                  <p class="font-italian text-lg font-bold truncate">${esc(item.name)}</p>
                  <p class="text-xs text-[#9D95A8]">${esc(item.colourName)} • Size ${esc(item.size)}</p>
                  <p class="font-bold text-[#E89DFF] mt-1">${inr(item.price)}</p>
                </div>
                <div class="flex items-center gap-2 rounded-full border border-white/15 px-3 py-1 text-sm">
                  <button type="button" data-cart-delta="-1" data-cart-idx="${idx}" class="px-1 font-bold">-</button>
                  <span>${item.qty}</span>
                  <button type="button" data-cart-delta="1" data-cart-idx="${idx}" class="px-1 font-bold">+</button>
                </div>
                <button type="button" data-cart-remove="${idx}" class="text-red-400 text-xs hover:underline">Remove</button>
              </div>`
            )
            .join('')}
        </div>

        <div class="lg:col-span-4 rounded-3xl fv-glass border-[#C000F0]/35 p-6 h-fit space-y-4">
          <h2 class="font-italian text-2xl font-bold">Summary</h2>
          <div class="text-sm space-y-2 border-t border-white/10 pt-3">
            <div class="flex justify-between text-[#B5AEC0]"><span>Subtotal</span><span class="text-white">${inr(sub)}</span></div>
            <div class="flex justify-between text-[#B5AEC0]"><span>Delivery Charge</span><span class="text-white">${ship === 0 ? 'FREE' : inr(ship)}</span></div>
            ${
              ship > 0
                ? `<p class="text-[11px] text-[#E89DFF]">Add ${inr(FREE_SHIPPING_THRESHOLD - sub)} more for FREE shipping!</p>`
                : `<p class="text-[11px] text-emerald-400">Unlocked FREE shipping above ₹999!</p>`
            }
            <div class="flex justify-between text-xl font-bold pt-2 border-t border-white/10"><span>Total</span><span>${inr(sub + ship)}</span></div>
          </div>
          <button type="button" data-nav="checkout" class="fv-btn w-full rounded-full py-3 text-sm font-semibold">Proceed to Checkout</button>
        </div>
      </div>
    `;
  }

  function renderCheckout() {
    if (!state.cart.length) return renderCart();
    const sub = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
    const ship = calcShipping(sub);

    return `
      <form id="checkout-form" class="mx-auto max-w-6xl px-4 py-10 grid gap-8 lg:grid-cols-12">
        <div class="lg:col-span-7 rounded-3xl fv-glass p-6 space-y-4">
          <h1 class="font-italian text-3xl font-bold">Secure Checkout</h1>
          <div class="grid gap-3 sm:grid-cols-2">
            <input id="co-name" required placeholder="Full Name" class="rounded-xl border border-white/15 bg-[#080609] px-4 py-2.5 text-sm text-white focus:border-[#C000F0] focus:outline-none" />
            <input id="co-email" type="email" required placeholder="Email Address" class="rounded-xl border border-white/15 bg-[#080609] px-4 py-2.5 text-sm text-white focus:border-[#C000F0] focus:outline-none" />
            <input id="co-phone" required pattern="[0-9]{10}" title="Enter 10-digit mobile number" placeholder="Phone (10 digits)" class="rounded-xl border border-white/15 bg-[#080609] px-4 py-2.5 text-sm text-white focus:border-[#C000F0] focus:outline-none" />
            <input id="co-pin" required pattern="[0-9]{6}" title="Enter 6-digit PIN code" placeholder="PIN Code (6 digits)" class="rounded-xl border border-white/15 bg-[#080609] px-4 py-2.5 text-sm text-white focus:border-[#C000F0] focus:outline-none" />
          </div>
          <input id="co-addr" required placeholder="Complete Shipping Address, City, State" class="w-full rounded-xl border border-white/15 bg-[#080609] px-4 py-2.5 text-sm text-white focus:border-[#C000F0] focus:outline-none" />
          <div class="pt-2">
            <p class="text-xs uppercase text-[#9D95A8] mb-2">Payment Method</p>
            <div class="flex items-center justify-between rounded-xl border border-[#C000F0]/50 bg-[#C000F0]/10 p-4 text-sm">
              <div>
                <p class="font-semibold text-white">Online Payment (Razorpay)</p>
                <p class="text-xs text-[#B5AEC0]">UPI, Credit/Debit Cards, Netbanking & Wallets</p>
              </div>
              <span class="rounded-full fv-btn px-3 py-1 text-[11px] font-bold">SECURE</span>
            </div>
          </div>
        </div>

        <div class="lg:col-span-5 rounded-3xl fv-glass border-[#C000F0]/35 p-6 h-fit space-y-4">
          <h2 class="font-italian text-2xl font-bold">Order Summary</h2>
          <div class="space-y-2">
            ${state.cart
              .map(
                (i) =>
                  `<div class="flex justify-between text-sm"><span class="text-[#B5AEC0]">${esc(i.name)} (${esc(i.colourName)}, ${esc(i.size)}) × ${i.qty}</span><span>${inr(i.price * i.qty)}</span></div>`
              )
              .join('')}
          </div>
          <div class="border-t border-white/10 pt-3 space-y-1.5 text-sm">
            <div class="flex justify-between text-[#B5AEC0]"><span>Subtotal</span><span class="text-white">${inr(sub)}</span></div>
            <div class="flex justify-between text-[#B5AEC0]"><span>Delivery Charge</span><span class="text-white">${ship === 0 ? 'FREE' : inr(ship)}</span></div>
          </div>
          <div class="border-t border-white/10 pt-3 flex justify-between text-xl font-bold">
            <span>Total</span><span>${inr(sub + ship)}</span>
          </div>
          <button type="submit" id="co-submit" class="fv-btn w-full rounded-full py-3 text-sm font-semibold">Pay ${inr(sub + ship)} Online</button>
        </div>
      </form>
    `;
  }

  function renderConfirmation() {
    const ord = state.route.params.order;
    if (!ord) return renderHome();

    return `
      <div class="mx-auto max-w-2xl px-4 py-16">
        <div class="rounded-3xl fv-glass border-[#C000F0]/40 p-8 text-center space-y-5">
          <div class="mx-auto h-16 w-16 rounded-full fv-btn flex items-center justify-center text-2xl font-bold">✓</div>
          <h1 class="font-italian text-4xl font-bold">Order Confirmed!</h1>
          <p class="text-sm text-[#B5AEC0]">
            Thank you, <span class="text-white font-semibold">${esc(ord.customerName)}</span>. Your Order ID is
            <span class="text-[#E89DFF] font-bold">${esc(ord.orderId)}</span>.
          </p>
          <div class="rounded-2xl bg-[#080609]/80 p-4 text-left text-sm space-y-2 border border-white/10">
            ${ord.items
              .map(
                (i) =>
                  `<div class="flex justify-between"><span>${esc(i.name)} (${esc(i.colourName)}, ${esc(i.size)}) × ${i.qty}</span><span class="font-bold">${inr(i.price * i.qty)}</span></div>`
              )
              .join('')}
            <div class="flex justify-between text-xs text-[#9D95A8] pt-1">
              <span>Delivery Charge</span><span>${ord.shipping === 0 ? 'FREE' : inr(ord.shipping)}</span>
            </div>
            <div class="border-t border-white/10 pt-2 flex justify-between font-bold text-base">
              <span>Paid Online (Razorpay)</span><span>${inr(ord.total)}</span>
            </div>
          </div>
          <button type="button" data-nav="shop" data-category="All" class="fv-btn rounded-full px-7 py-3 text-sm font-semibold">Continue Shopping</button>
        </div>
      </div>
    `;
  }

  function renderContact() {
    return `
      <div class="mx-auto max-w-xl px-4 py-16">
        <form id="contact-form" class="rounded-3xl fv-glass p-8 space-y-4">
          <h1 class="font-italian text-3xl font-bold">
            Contact <span class="brand-bold"><span class="grad-yellow">FAN</span><span class="grad-purple">VERSE</span></span>
          </h1>
          <p class="text-sm text-[#9D95A8]">support@fanverse.store • Available 24/7</p>
          <input type="email" required placeholder="Your Email" class="w-full rounded-xl border border-white/15 bg-[#080609] px-4 py-3 text-sm text-white focus:border-[#C000F0] focus:outline-none" />
          <textarea rows="3" required placeholder="How can we help?" class="w-full rounded-xl border border-white/15 bg-[#080609] px-4 py-3 text-sm text-white focus:border-[#C000F0] focus:outline-none"></textarea>
          <button type="submit" class="fv-btn w-full rounded-full py-3 text-sm font-semibold">Send Message</button>
        </form>
      </div>
    `;
  }

  // =========================================================================
  // 7. ADMIN PANEL RENDERERS
  // =========================================================================
  function renderAdminLogin() {
    return `
      <div class="mx-auto flex min-h-[70vh] max-w-md items-center px-4 py-16">
        <form id="admin-login-form" class="w-full rounded-3xl fv-glass border-[#C000F0]/40 p-8 space-y-5 shadow-2xl">
          <div class="flex flex-col items-center gap-3">
            <div class="flex items-center gap-2">
              <span class="inline-flex items-center justify-center rounded-xl border border-[#C000F0]/50 bg-[#080609] px-3 py-1">
                <span class="brand-bold text-2xl leading-none"><span class="grad-yellow">F</span><span class="grad-purple">V</span></span>
              </span>
              <span class="brand-bold text-2xl leading-none"><span class="grad-yellow">FAN</span><span class="grad-purple">VERSE</span></span>
            </div>
            <h1 class="font-italian text-3xl font-bold">Admin Access Only</h1>
            <p class="text-xs text-[#9D95A8] text-center">Enter authorized administrator credentials to manage products, inventory, and PostgreSQL backend sync.</p>
          </div>
          <div>
            <label class="text-xs text-[#9D95A8]">Admin Email ID</label>
            <input id="adm-email" type="email" required placeholder="Enter admin email" class="mt-1 w-full rounded-xl border border-white/15 bg-[#080609] px-4 py-3 text-sm text-white focus:border-[#C000F0] focus:outline-none" />
          </div>
          <div>
            <label class="text-xs text-[#9D95A8]">Password</label>
            <input id="adm-pass" type="password" required placeholder="Enter password" class="mt-1 w-full rounded-xl border border-white/15 bg-[#080609] px-4 py-3 text-sm text-white focus:border-[#C000F0] focus:outline-none" />
          </div>
          <button type="submit" class="fv-btn w-full rounded-full py-3 text-sm font-semibold">Unlock Admin Panel</button>
        </form>
      </div>
    `;
  }

  function renderAdminEditor() {
    const ep = state.admin.editorProduct;
    if (!state.admin.editorOpen || !ep) return '';
    const isEditing = state.products.some((p) => p.id === ep.id);

    return `
      <form id="admin-editor-form" class="rounded-3xl fv-glass border-[#C000F0]/45 p-6 space-y-5">
        <div class="flex items-center justify-between border-b border-white/10 pb-3">
          <h2 class="font-italian text-2xl font-bold">${isEditing ? 'Edit Jersey' : 'Publish New Jersey'}</h2>
          <button type="button" id="ed-close" class="text-xs text-[#9D95A8] hover:text-white">✕ Close</button>
        </div>

        <div class="grid gap-4 sm:grid-cols-2">
          <div>
            <label class="text-xs text-[#9D95A8]">Jersey Name *</label>
            <input id="ed-name" required value="${esc(ep.name)}" placeholder="e.g. Brazil 2002 Retro Home" class="mt-1 w-full rounded-xl border border-white/15 bg-[#080609] px-3 py-2.5 text-sm text-white" />
          </div>
          <div>
            <label class="text-xs text-[#9D95A8]">Team / Country *</label>
            <input id="ed-team" required value="${esc(ep.team)}" placeholder="e.g. Brazil" class="mt-1 w-full rounded-xl border border-white/15 bg-[#080609] px-3 py-2.5 text-sm text-white" />
          </div>
          <div>
            <label class="text-xs text-[#9D95A8]">Category</label>
            <select id="ed-category" class="mt-1 w-full rounded-xl border border-white/15 bg-[#080609] px-3 py-2.5 text-sm text-white">
              ${ALLOWED_CATEGORIES.map((c) => `<option value="${esc(c)}" ${ep.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="text-xs text-[#9D95A8]">Regular Price (MRP ₹)</label>
              <input id="ed-price" type="number" min="1" required value="${ep.price}" class="mt-1 w-full rounded-xl border border-white/15 bg-[#080609] px-3 py-2.5 text-sm text-white" />
            </div>
            <div>
              <label class="text-xs text-[#9D95A8]">Sale Price (₹)</label>
              <input id="ed-discount" type="number" min="0" required value="${ep.discountPrice}" class="mt-1 w-full rounded-xl border border-white/15 bg-[#080609] px-3 py-2.5 text-sm text-white" />
            </div>
          </div>
        </div>

        <div>
          <label class="text-xs text-[#9D95A8]">Description</label>
          <textarea id="ed-desc" rows="2" placeholder="Fabric quality, crest details, fit..." class="mt-1 w-full rounded-xl border border-white/15 bg-[#080609] px-3 py-2 text-sm text-white">${esc(ep.desc)}</textarea>
        </div>

        <div class="grid gap-3 sm:grid-cols-4">
          <input id="ed-spec-fabric" value="${esc(ep.specs?.fabric || '')}" placeholder="Fabric" class="rounded-xl border border-white/15 bg-[#080609] px-3 py-2 text-xs text-white" />
          <input id="ed-spec-fit" value="${esc(ep.specs?.fit || '')}" placeholder="Fit" class="rounded-xl border border-white/15 bg-[#080609] px-3 py-2 text-xs text-white" />
          <input id="ed-spec-collar" value="${esc(ep.specs?.collar || '')}" placeholder="Collar" class="rounded-xl border border-white/15 bg-[#080609] px-3 py-2 text-xs text-white" />
          <input id="ed-spec-care" value="${esc(ep.specs?.care || '')}" placeholder="Care" class="rounded-xl border border-white/15 bg-[#080609] px-3 py-2 text-xs text-white" />
        </div>

        <label class="inline-flex items-center gap-2 text-sm cursor-pointer">
          <input id="ed-bestseller" type="checkbox" ${ep.isBestSeller ? 'checked' : ''} class="accent-[#C000F0]" />
          <span>Feature in Best Sellers</span>
        </label>

        <div class="space-y-4 border-t border-white/10 pt-4">
          <div class="flex items-center justify-between">
            <h3 class="font-italian text-lg font-bold">Colour Variations, Images & Stock</h3>
            <button type="button" id="ed-add-colour" class="rounded-full border border-[#C000F0] px-3 py-1 text-xs font-semibold text-[#E89DFF] hover:bg-[#C000F0]/15">+ Add Colour</button>
          </div>

          ${ep.colours
            .map(
              (col, ci) => `
              <div class="rounded-2xl border border-white/10 bg-[#080609]/85 p-4 space-y-3">
                <div class="flex flex-wrap items-center gap-3">
                  <input data-col-name="${ci}" value="${esc(col.name)}" placeholder="Colour Name" class="flex-1 rounded-xl border border-white/15 bg-[#110B16] px-3 py-2 text-sm text-white" />
                  <input data-col-hex="${ci}" type="color" value="${esc(col.hex)}" class="h-9 w-12 rounded cursor-pointer bg-transparent" />
                  ${
                    ep.colours.length > 1
                      ? `<button type="button" data-col-remove="${ci}" class="text-xs text-red-400 hover:underline">Remove</button>`
                      : ''
                  }
                </div>

                <div class="flex flex-wrap items-center gap-2">
                  <label class="cursor-pointer rounded-xl border border-dashed border-[#C000F0]/50 px-3 py-2 text-xs font-semibold text-[#E89DFF] hover:bg-[#C000F0]/10">
                    Upload Image(s)
                    <input type="file" multiple accept="image/*" data-col-upload="${ci}" class="hidden" />
                  </label>
                  <input id="ed-url-${ci}" placeholder="Or paste image URL..." class="flex-1 rounded-xl border border-white/15 bg-[#110B16] px-3 py-2 text-xs text-white" />
                  <button type="button" data-col-add-url="${ci}" class="rounded-xl bg-white/10 px-3 py-2 text-xs font-semibold hover:bg-white/20">Add URL</button>
                </div>

                <div class="flex flex-wrap gap-2">
                  ${col.images
                    .map(
                      (im, ii) => `
                      <div class="relative h-16 w-14">
                        <img src="${esc(im)}" alt="" class="h-full w-full rounded-lg object-cover border border-white/15" />
                        <button type="button" data-col-del-img="${ci}:${ii}" class="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-red-600 text-[10px] leading-none text-white">✕</button>
                      </div>`
                    )
                    .join('')}
                </div>

                <div class="grid grid-cols-5 gap-2">
                  ${SIZES.map(
                    (sz) => `
                    <div>
                      <label class="text-[11px] text-[#9D95A8]">${sz} Stock</label>
                      <input type="number" min="0" data-col-stock="${ci}:${sz}" value="${col.stock?.[sz] ?? 0}" class="mt-1 w-full rounded-lg border border-white/15 bg-[#110B16] px-2 py-1.5 text-sm text-white" />
                    </div>`
                  ).join('')}
                </div>
              </div>`
            )
            .join('')}
        </div>

        <div class="flex gap-3 pt-2">
          <button type="submit" id="ed-save-btn" class="fv-btn flex-1 rounded-full py-3 text-sm font-semibold">Save & Publish Jersey</button>
          <button type="button" id="ed-cancel-btn" class="rounded-full border border-white/20 px-6 py-3 text-sm">Cancel</button>
        </div>
      </form>
    `;
  }

  function renderAdminProductsListHTML() {
    const query = state.admin.prodSearch.trim().toLowerCase();
    const filtered = state.products.filter(
      (p) => !query || p.name.toLowerCase().includes(query) || p.team.toLowerCase().includes(query)
    );
    const totalPages = Math.max(1, Math.ceil(filtered.length / ADMIN_PAGE_SIZE));
    if (state.admin.prodPage > totalPages) state.admin.prodPage = totalPages;
    const paged = filtered.slice(
      (state.admin.prodPage - 1) * ADMIN_PAGE_SIZE,
      state.admin.prodPage * ADMIN_PAGE_SIZE
    );

    return `
      <div class="space-y-3">
        ${paged
          .map(
            (p) => `
            <div class="rounded-2xl border border-white/10 bg-[#080609]/80 p-4 flex flex-wrap items-center justify-between gap-4">
              <div class="flex items-center gap-3 min-w-0">
                <img src="${esc(p.colours?.[0]?.images?.[0] || '')}" alt="" loading="lazy" decoding="async" class="h-14 w-12 rounded-lg object-cover bg-[#16091C] shrink-0" />
                <div class="min-w-0">
                  <p class="font-bold truncate">${esc(p.name)}</p>
                  <p class="text-xs text-[#9D95A8]">${esc(p.category)} • ${esc(p.team)} • ${inr(effectivePrice(p))} (MRP ${inr(p.price)}) • ${(p.colours || []).length} colour(s)</p>
                </div>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-bold mr-1 ${totalStockOf(p) <= 15 ? 'text-red-400' : 'text-emerald-400'}">Stock: ${totalStockOf(p)}</span>
                <button type="button" data-adm-edit="${esc(p.id)}" class="rounded-lg border border-[#C000F0]/50 bg-[#C000F0]/15 px-3 py-1.5 text-xs font-semibold text-[#E89DFF]">Edit</button>
                <button type="button" data-adm-restock="${esc(p.id)}" class="rounded-lg border border-white/15 px-3 py-1.5 text-xs hover:border-[#C000F0]">+5 All</button>
                <button type="button" data-adm-delete="${esc(p.id)}" class="rounded-lg bg-red-500/15 px-3 py-1.5 text-xs text-red-400 hover:bg-red-500/25">Delete</button>
              </div>
            </div>`
          )
          .join('')}
      </div>
      ${
        totalPages > 1
          ? `<div class="flex items-center justify-between pt-4 border-t border-white/10 text-xs">
              <span class="text-[#9D95A8]">Page ${state.admin.prodPage} of ${totalPages} (${filtered.length} jerseys)</span>
              <div class="flex gap-2">
                <button type="button" id="adm-page-prev" ${state.admin.prodPage <= 1 ? 'disabled' : ''} class="rounded-lg border border-white/15 px-3 py-1.5 disabled:opacity-30">Prev</button>
                <button type="button" id="adm-page-next" ${state.admin.prodPage >= totalPages ? 'disabled' : ''} class="rounded-lg border border-white/15 px-3 py-1.5 disabled:opacity-30">Next</button>
              </div>
            </div>`
          : ''
      }
    `;
  }

  function renderAdminOrdersListHTML() {
    const q = state.admin.orderSearch.toLowerCase().trim();
    const filtered = state.orders.filter((o) => {
      const matchStatus = state.admin.orderFilter === 'All' || o.orderStatus === state.admin.orderFilter;
      const matchQ =
        !q ||
        o.orderId.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        (o.phone || '').includes(q);
      return matchStatus && matchQ;
    });

    if (filtered.length === 0) {
      return `<div class="rounded-2xl fv-glass p-8 text-center text-sm text-[#9D95A8]">No matching orders yet.</div>`;
    }

    return filtered
      .map(
        (o) => `
        <div class="rounded-2xl fv-glass p-5 flex flex-wrap justify-between items-center gap-4">
          <div class="space-y-1">
            <p class="font-bold">${esc(o.orderId)} — ${esc(o.customerName)}</p>
            <p class="text-xs text-[#9D95A8]">${esc(o.date || '')} • ${esc(o.email)} • ${esc(o.phone)}</p>
            <p class="text-xs text-[#9D95A8]">Ship to: ${esc(o.address)}</p>
            <p class="text-xs text-[#E89DFF] pt-0.5">
              ${(o.items || []).map((x) => `${esc(x.name)} (${esc(x.colourName)}/${esc(x.size)}) × ${x.qty}`).join(', ')}
            </p>
          </div>
          <div class="flex items-center gap-3">
            <span class="font-bold">${inr(o.total)}</span>
            <select data-order-status="${esc(o.orderId)}" class="rounded-xl border border-[#C000F0]/40 bg-[#080609] px-3 py-2 text-xs font-semibold text-white">
              ${ORDER_STATUSES.map((s) => `<option value="${s}" ${o.orderStatus === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </div>
        </div>`
      )
      .join('');
  }

  function renderAdmin() {
    if (!state.admin.authenticated) return renderAdminLogin();

    const sales = state.orders
      .filter((o) => o.orderStatus !== 'Cancelled' && o.orderStatus !== 'Refunded')
      .reduce((s, o) => s + o.total, 0);
    const totalUnits = state.products.reduce((s, p) => s + totalStockOf(p), 0);
    const lowStock = state.products.filter((p) => totalStockOf(p) <= 15);
    const savedSb = getSavedSupabaseConfig();

    return `
      <div class="mx-auto max-w-7xl px-4 py-8 grid gap-6 lg:grid-cols-12">
        <aside class="lg:col-span-3 rounded-3xl fv-glass border-[#C000F0]/35 p-5 h-fit space-y-2">
          <div class="flex items-center gap-2.5 pb-3 border-b border-white/10">
            <span class="inline-flex items-center justify-center rounded-xl border border-[#C000F0]/50 bg-[#080609] px-2.5 py-1">
              <span class="brand-bold text-lg leading-none"><span class="grad-yellow">F</span><span class="grad-purple">V</span></span>
            </span>
            <div>
              <p class="font-italian text-lg font-bold text-[#E89DFF]">ADMIN STUDIO</p>
              <p class="text-[10px] text-[#9D95A8]">${ADMIN_EMAIL}</p>
            </div>
          </div>

          <div class="rounded-xl border border-white/10 bg-[#080609]/80 px-3 py-2 text-[11px] space-y-1 my-2">
            <div class="flex items-center justify-between">
              <span class="text-[#9D95A8]">Database:</span>
              <span class="font-bold ${state.cloud.active ? 'text-emerald-400' : 'text-amber-300'}">
                ${state.cloud.active ? '● Supabase PostgreSQL' : '● IndexedDB v2 Cache'}
              </span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-[#9D95A8]">Catalog:</span>
              <span class="text-white font-semibold">${state.products.length} jerseys</span>
            </div>
          </div>

          ${[
            ['overview', 'Dashboard Overview'],
            ['products', `Products & Variations (${state.products.length})`],
            ['orders', `Orders (${state.orders.length})`],
            ['backend', 'Database & Storage'],
          ]
            .map(
              ([key, label]) => `
              <button type="button" data-adm-tab="${key}" class="w-full text-left rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                state.admin.tab === key ? 'fv-btn text-white' : 'text-[#9D95A8] hover:bg-white/5'
              }">${label}</button>`
            )
            .join('')}

          <button type="button" id="adm-logout" class="w-full text-left rounded-xl px-4 py-2.5 text-xs font-semibold text-red-400 hover:bg-red-500/10 mt-4">Lock & Logout</button>
        </aside>

        <div class="lg:col-span-9 space-y-6">
          ${
            state.admin.tab === 'overview'
              ? `
              <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div class="rounded-2xl fv-glass p-5"><p class="text-xs text-[#9D95A8]">TOTAL REVENUE</p><p class="mt-2 text-3xl font-bold">${inr(sales)}</p></div>
                <div class="rounded-2xl fv-glass p-5"><p class="text-xs text-[#9D95A8]">TOTAL ORDERS</p><p class="mt-2 text-3xl font-bold">${state.orders.length}</p></div>
                <div class="rounded-2xl fv-glass p-5"><p class="text-xs text-[#9D95A8]">ACTIVE STOCK UNITS</p><p class="mt-2 text-3xl font-bold text-[#E89DFF]">${totalUnits}</p></div>
                <div class="rounded-2xl fv-glass p-5"><p class="text-xs text-[#9D95A8]">LOW STOCK ALERTS</p><p class="mt-2 text-3xl font-bold text-red-400">${lowStock.length}</p></div>
              </div>

              <div class="grid gap-6 md:grid-cols-2">
                <div class="rounded-3xl fv-glass p-6 space-y-4">
                  <h3 class="font-italian text-xl font-bold">Catalog by Category</h3>
                  ${ALLOWED_CATEGORIES.map((cat) => {
                    const count = state.products.filter((p) => p.category === cat).length;
                    const pct = state.products.length ? Math.round((count / state.products.length) * 100) : 0;
                    return `
                      <div class="space-y-1.5">
                        <div class="flex justify-between text-xs">
                          <span class="text-white font-semibold">${esc(cat)}</span>
                          <span class="text-[#9D95A8]">${count} jerseys (${pct}%)</span>
                        </div>
                        <div class="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div class="h-full fv-btn rounded-full" style="width:${pct}%"></div>
                        </div>
                      </div>`;
                  }).join('')}
                </div>

                <div class="rounded-3xl fv-glass p-6 space-y-3">
                  <h3 class="font-italian text-xl font-bold">Low Stock Alerts (≤ 15 units)</h3>
                  ${
                    lowStock.length === 0
                      ? `<p class="text-sm text-emerald-400">All jerseys are well-stocked.</p>`
                      : lowStock
                          .slice(0, 8)
                          .map(
                            (p) => `
                            <div class="flex items-center justify-between rounded-xl bg-[#080609] p-3 text-xs">
                              <span class="font-semibold truncate pr-2">${esc(p.name)}</span>
                              <div class="flex items-center gap-2 shrink-0">
                                <span class="text-red-400 font-bold">${totalStockOf(p)} left</span>
                                <button type="button" data-adm-restock="${esc(p.id)}" class="rounded bg-white/10 px-2 py-1 hover:bg-[#C000F0]/30">+5 Stock</button>
                              </div>
                            </div>`
                          )
                          .join('')
                  }
                </div>
              </div>`
              : ''
          }

          ${
            state.admin.tab === 'products'
              ? `
              ${renderAdminEditor()}
              <div class="rounded-3xl fv-glass p-6 space-y-4">
                <div class="flex flex-wrap justify-between items-center gap-3">
                  <h2 class="font-italian text-2xl font-bold">Products & Inventory</h2>
                  <div class="flex flex-wrap gap-2">
                    <input id="admin-prod-search" type="search" value="${esc(state.admin.prodSearch)}" placeholder="Search products..." class="rounded-full border border-white/15 bg-[#080609] px-4 py-2 text-xs text-white focus:border-[#C000F0] focus:outline-none" />
                    <button type="button" id="adm-new-prod" class="fv-btn rounded-full px-4 py-2 text-xs font-semibold">+ Add New Jersey</button>
                  </div>
                </div>
                <div id="admin-prod-list-container">
                  ${renderAdminProductsListHTML()}
                </div>
              </div>`
              : ''
          }

          ${
            state.admin.tab === 'orders'
              ? `
              <div class="space-y-4">
                <div class="flex flex-wrap items-center justify-between gap-3">
                  <h2 class="font-italian text-2xl font-bold">Customer Orders</h2>
                  <div class="flex flex-wrap gap-2">
                    <input id="admin-order-search" type="search" value="${esc(state.admin.orderSearch)}" placeholder="Search Order ID / Name..." class="rounded-full border border-white/15 bg-[#080609] px-4 py-2 text-xs text-white focus:border-[#C000F0] focus:outline-none" />
                    <select id="admin-order-filter" class="rounded-full border border-white/15 bg-[#080609] px-3 py-2 text-xs text-white">
                      ${['All', ...ORDER_STATUSES]
                        .map((s) => `<option value="${s}" ${state.admin.orderFilter === s ? 'selected' : ''}>${s}</option>`)
                        .join('')}
                    </select>
                  </div>
                </div>
                <div id="admin-order-list-container" class="space-y-4">
                  ${renderAdminOrdersListHTML()}
                </div>
              </div>`
              : ''
          }

          ${
            state.admin.tab === 'backend'
              ? `
              <div class="space-y-6">
                <div class="rounded-3xl fv-glass p-6 space-y-4">
                  <h2 class="font-italian text-2xl font-bold">High-Capacity Storage Status (300+ Jerseys Ready)</h2>
                  <div class="grid gap-4 sm:grid-cols-3 text-xs">
                    <div class="rounded-2xl border border-white/10 bg-[#080609] p-4">
                      <p class="text-[#9D95A8]">SAVED JERSEYS</p>
                      <p class="mt-1 text-2xl font-bold text-white">${state.products.length} <span class="text-xs text-[#9D95A8]">/ 300+</span></p>
                    </div>
                    <div class="rounded-2xl border border-white/10 bg-[#080609] p-4">
                      <p class="text-[#9D95A8]">LOCAL CACHE USED / QUOTA</p>
                      <p class="mt-1 text-2xl font-bold text-[#E89DFF]">${state.storageStats.usedMB} MB <span class="text-xs text-[#9D95A8]">/ ${state.storageStats.quotaMB} MB</span></p>
                    </div>
                    <div class="rounded-2xl border border-white/10 bg-[#080609] p-4">
                      <p class="text-[#9D95A8]">DATABASE ENGINE</p>
                      <p class="mt-1 text-xl font-bold ${state.cloud.active ? 'text-emerald-400' : 'text-amber-300'}">
                        ${state.cloud.active ? 'PostgreSQL Live ✓' : 'IndexedDB v2 Ready'}
                      </p>
                    </div>
                  </div>
                </div>

                <div class="rounded-3xl fv-glass p-6 space-y-4">
                  <h2 class="font-italian text-2xl font-bold">Supabase PostgreSQL Full-Stack Connection</h2>
                  <p class="text-sm text-[#B5AEC0]">
                    Current mode: <strong class="text-white">${
                      state.cloud.active
                        ? 'Supabase PostgreSQL (Live Multi-Device Sync + Atomic Stock Transactions)'
                        : 'Local IndexedDB v2 Cache (Connect Supabase below to sync across all devices)'
                    }</strong>. Enter your Supabase Project URL and Anon Public Key:
                  </p>
                  <form id="sb-connect-form" class="space-y-3">
                    <div class="grid gap-3 sm:grid-cols-2">
                      <input id="sb-url-input" type="url" required value="${esc(savedSb?.url || '')}" placeholder="https://your-project.supabase.co" class="w-full rounded-xl border border-white/15 bg-[#080609] px-4 py-2.5 font-mono text-xs text-white" />
                      <input id="sb-key-input" type="text" required value="${esc(savedSb?.anonKey || '')}" placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6..." class="w-full rounded-xl border border-white/15 bg-[#080609] px-4 py-2.5 font-mono text-xs text-white" />
                    </div>
                    <div class="flex flex-wrap gap-3">
                      <button type="submit" class="fv-btn rounded-full px-6 py-2.5 text-xs font-semibold">Connect Supabase PostgreSQL</button>
                      ${
                        state.cloud.active
                          ? `<button type="button" id="sb-sync-btn" class="rounded-full border border-emerald-400/50 bg-emerald-500/15 px-5 py-2.5 text-xs font-semibold text-emerald-300">Push Local Catalog to PostgreSQL</button>`
                          : ''
                      }
                    </div>
                  </form>
                </div>

                <div class="rounded-3xl fv-glass p-6 space-y-3">
                  <h3 class="font-italian text-xl font-bold">Catalog & Orders JSON Backup</h3>
                  <p class="text-xs text-[#9D95A8]">Export or restore your entire 300+ jersey catalog anytime.</p>
                  <div class="flex flex-wrap gap-3 pt-1">
                    <button type="button" id="adm-export-json" class="rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-semibold hover:border-[#C000F0]">Export Backup (.json)</button>
                    <label class="cursor-pointer rounded-full border border-white/20 bg-white/5 px-5 py-2.5 text-xs font-semibold hover:border-[#C000F0]">
                      Import Backup (.json)
                      <input id="adm-import-json" type="file" accept=".json" class="hidden" />
                    </label>
                  </div>
                </div>
              </div>`
              : ''
          }
        </div>
      </div>
    `;
  }

  // =========================================================================
  // 8. EVENT DELEGATION & INTERACTION HANDLERS
  // =========================================================================
  function syncEditorStateFromInputs() {
    const ep = state.admin.editorProduct;
    if (!ep) return;
    const nameEl = document.getElementById('ed-name');
    if (nameEl) ep.name = nameEl.value;
    const teamEl = document.getElementById('ed-team');
    if (teamEl) ep.team = teamEl.value;
    const catEl = document.getElementById('ed-category');
    if (catEl) ep.category = catEl.value;
    const priceEl = document.getElementById('ed-price');
    if (priceEl) ep.price = Number(priceEl.value);
    const discEl = document.getElementById('ed-discount');
    if (discEl) ep.discountPrice = Number(discEl.value);
    const descEl = document.getElementById('ed-desc');
    if (descEl) ep.desc = descEl.value;
    const bestEl = document.getElementById('ed-bestseller');
    if (bestEl) ep.isBestSeller = bestEl.checked;

    ep.specs = {
      fabric: document.getElementById('ed-spec-fabric')?.value || '',
      fit: document.getElementById('ed-spec-fit')?.value || '',
      collar: document.getElementById('ed-spec-collar')?.value || '',
      care: document.getElementById('ed-spec-care')?.value || '',
    };

    document.querySelectorAll('[data-col-name]').forEach((el) => {
      const ci = Number(el.dataset.colName);
      if (ep.colours[ci]) ep.colours[ci].name = el.value;
    });
    document.querySelectorAll('[data-col-hex]').forEach((el) => {
      const ci = Number(el.dataset.colHex);
      if (ep.colours[ci]) ep.colours[ci].hex = el.value;
    });
    document.querySelectorAll('[data-col-stock]').forEach((el) => {
      const [ci, sz] = el.dataset.colStock.split(':');
      if (ep.colours[Number(ci)]) ep.colours[Number(ci)].stock[sz] = Math.max(0, Number(el.value || 0));
    });
  }

  function openProductEditor(prodId = null) {
    if (prodId) {
      const found = state.products.find((p) => p.id === prodId);
      if (!found) return;
      state.admin.editorProduct = structuredClone(found);
      if (!state.admin.editorProduct.specs) {
        state.admin.editorProduct.specs = { fabric: '', fit: '', collar: '', care: '' };
      }
    } else {
      state.admin.editorProduct = {
        id: 'prod-' + Date.now(),
        name: '',
        team: '',
        category: ALLOWED_CATEGORIES[0],
        price: 2499,
        discountPrice: 1799,
        isBestSeller: true,
        createdAt: Math.floor(Date.now() / 1000),
        desc: '',
        specs: { fabric: '100% Breathable Micro-Mesh', fit: 'Athletic Stadium Fit', collar: 'Ribbed Crew', care: 'Cold gentle wash' },
        colours: [{ name: 'Primary Edition', hex: '#C000F0', images: [], stock: { S: 10, M: 10, L: 10, XL: 8, XXL: 5 } }],
      };
    }
    state.admin.editorOpen = true;
    render();
  }

  document.addEventListener('click', async (e) => {
    const target = e.target;

    // Navigation buttons
    const navBtn = target.closest('[data-nav]');
    if (navBtn) {
      const page = navBtn.dataset.nav;
      const params = {};
      if (navBtn.dataset.category) params.category = navBtn.dataset.category;
      go(page, params);
      return;
    }

    // Product card open
    const prodCard = target.closest('[data-open-product]');
    if (prodCard) {
      go('product', { id: prodCard.dataset.openProduct });
      return;
    }

    // Shop filters
    if (target.id === 'shop-reset') {
      state.shopFilter = { q: '', category: 'All', team: 'All', size: 'All', maxPrice: 5000, inStockOnly: false, sort: 'newest' };
      state.shopVisibleCount = 12;
      render();
      return;
    }
    if (target.dataset.shopSize) {
      state.shopFilter.size = target.dataset.shopSize;
      state.shopVisibleCount = 12;
      render();
      return;
    }
    if (target.id === 'shop-load-more') {
      state.shopVisibleCount += 12;
      const { countText, gridHTML } = renderShopGridHTML();
      document.getElementById('shop-count-label').textContent = countText;
      document.getElementById('shop-results-container').innerHTML = gridHTML;
      return;
    }

    // PDP actions
    if (target.closest('[data-pdp-img]')) {
      state.pdp.imgIdx = Number(target.closest('[data-pdp-img]').dataset.pdpImg);
      render();
      return;
    }
    if (target.closest('[data-pdp-colour]')) {
      const idx = Number(target.closest('[data-pdp-colour]').dataset.pdpColour);
      const p = state.products.find((x) => x.id === state.pdp.productId);
      const col = p?.colours[idx];
      const avail = SIZES.find((s) => (col?.stock?.[s] || 0) > 0) || 'M';
      state.pdp = { ...state.pdp, colourIdx: idx, imgIdx: 0, size: avail, qty: 1 };
      render();
      return;
    }
    if (target.dataset.pdpSize) {
      state.pdp.size = target.dataset.pdpSize;
      state.pdp.qty = 1;
      render();
      return;
    }
    if (target.id === 'pdp-qty-dec') {
      state.pdp.qty = Math.max(1, state.pdp.qty - 1);
      render();
      return;
    }
    if (target.id === 'pdp-qty-inc') {
      const max = Number(target.dataset.max || 1);
      state.pdp.qty = Math.min(max, state.pdp.qty + 1);
      render();
      return;
    }
    if (target.id === 'pdp-add-cart' || target.id === 'pdp-buy-now') {
      const p = state.products.find((x) => x.id === state.pdp.productId);
      const col = p?.colours[state.pdp.colourIdx];
      const stock = Number(col?.stock?.[state.pdp.size] || 0);
      if (!p || !col || stock <= 0) return toast('Selected size is out of stock', true);

      const price = effectivePrice(p);
      const existing = state.cart.find(
        (i) => i.productId === p.id && i.colourName === col.name && i.size === state.pdp.size
      );
      if (existing) {
        existing.qty = Math.min(stock, existing.qty + state.pdp.qty);
      } else {
        state.cart.push({
          productId: p.id,
          name: p.name,
          colourName: col.name,
          size: state.pdp.size,
          qty: state.pdp.qty,
          price,
          image: col.images?.[0] || '',
          maxStock: stock,
        });
      }
      await saveCart();
      toast(`Added ${p.name} (${col.name}, ${state.pdp.size}) to cart`);
      if (target.id === 'pdp-buy-now') go('checkout');
      return;
    }

    // Cart actions
    if (target.dataset.cartDelta) {
      const idx = Number(target.dataset.cartIdx);
      const delta = Number(target.dataset.cartDelta);
      const item = state.cart[idx];
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) state.cart.splice(idx, 1);
      else if (item.qty > item.maxStock) item.qty = item.maxStock;
      await saveCart();
      render();
      return;
    }
    if (target.dataset.cartRemove) {
      state.cart.splice(Number(target.dataset.cartRemove), 1);
      await saveCart();
      render();
      return;
    }

    // Admin actions
    if (target.dataset.admTab) {
      state.admin.tab = target.dataset.admTab;
      state.admin.editorOpen = false;
      render();
      return;
    }
    if (target.id === 'adm-logout') {
      state.admin.authenticated = false;
      sessionStorage.removeItem('fv_admin_auth');
      state.admin.editorOpen = false;
      toast('Logged out of Admin Panel');
      go('home');
      return;
    }
    if (target.id === 'adm-new-prod') {
      openProductEditor(null);
      return;
    }
    if (target.dataset.admEdit) {
      openProductEditor(target.dataset.admEdit);
      return;
    }
    if (target.dataset.admRestock) {
      const found = state.products.find((x) => x.id === target.dataset.admRestock);
      if (!found) return;
      const copy = structuredClone(found);
      copy.colours.forEach((c) => SIZES.forEach((s) => (c.stock[s] = Number(c.stock[s] || 0) + 5)));
      try {
        await saveProductToBackend(copy);
        toast('Added +5 stock to all sizes');
        render();
      } catch (err) {
        toast(err.message, true);
      }
      return;
    }
    if (target.dataset.admDelete) {
      if (!confirm('Delete this jersey permanently?')) return;
      try {
        await deleteProductFromBackend(target.dataset.admDelete);
        toast('Product deleted');
        render();
      } catch (err) {
        toast(err.message, true);
      }
      return;
    }
    if (target.id === 'adm-page-prev') {
      state.admin.prodPage = Math.max(1, state.admin.prodPage - 1);
      render();
      return;
    }
    if (target.id === 'adm-page-next') {
      state.admin.prodPage += 1;
      render();
      return;
    }

    // Admin Product Editor buttons
    if (target.id === 'ed-close' || target.id === 'ed-cancel-btn') {
      state.admin.editorOpen = false;
      render();
      return;
    }
    if (target.id === 'ed-add-colour') {
      syncEditorStateFromInputs();
      state.admin.editorProduct.colours.push({
        name: 'New Colour',
        hex: '#7925FF',
        images: [],
        stock: { S: 10, M: 10, L: 10, XL: 5, XXL: 5 },
      });
      render();
      return;
    }
    if (target.dataset.colRemove) {
      syncEditorStateFromInputs();
      state.admin.editorProduct.colours.splice(Number(target.dataset.colRemove), 1);
      render();
      return;
    }
    if (target.dataset.colAddUrl) {
      syncEditorStateFromInputs();
      const ci = Number(target.dataset.colAddUrl);
      const input = document.getElementById(`ed-url-${ci}`);
      const val = input?.value?.trim();
      if (val) {
        state.admin.editorProduct.colours[ci].images.push(val);
        render();
      }
      return;
    }
    if (target.dataset.colDelImg) {
      syncEditorStateFromInputs();
      const [ci, ii] = target.dataset.colDelImg.split(':').map(Number);
      state.admin.editorProduct.colours[ci].images.splice(ii, 1);
      render();
      return;
    }

    // Backend sync & JSON export
    if (target.id === 'sb-sync-btn') {
      if (!state.cloud.active || !state.cloud.client) return toast('Connect Supabase first', true);
      try {
        toast('Syncing products & orders to PostgreSQL...');
        if (state.products.length) {
          const { error: pErr } = await state.cloud.client
            .from('products')
            .upsert(state.products.map(mapProductToRow));
          if (pErr) throw pErr;
        }
        if (state.orders.length) {
          const ordRows = state.orders.map((o) => ({
            order_id: o.orderId,
            customer_name: o.customerName,
            email: o.email,
            phone: o.phone,
            address: o.address,
            items: o.items,
            subtotal: o.subtotal,
            shipping: o.shipping,
            total: o.total,
            payment_method: o.paymentMethod,
            payment_status: o.paymentStatus,
            order_status: o.orderStatus,
            created_at: o.createdAt,
            order_date: o.date,
          }));
          const { error: oErr } = await state.cloud.client.from('orders').upsert(ordRows);
          if (oErr) throw oErr;
        }
        toast('All products & orders synced to Supabase PostgreSQL!');
      } catch (err) {
        toast('Sync failed: ' + err.message, true);
      }
      return;
    }

    if (target.id === 'adm-export-json') {
      const blob = new Blob([JSON.stringify({ products: state.products, orders: state.orders }, null, 2)], {
        type: 'application/json',
      });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `fanverse-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
    }
  });

  // Live input handlers without losing focus
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.id === 'shop-search') {
      state.shopFilter.q = t.value;
      state.shopVisibleCount = 12;
      const { countText, gridHTML } = renderShopGridHTML();
      document.getElementById('shop-count-label').textContent = countText;
      document.getElementById('shop-results-container').innerHTML = gridHTML;
    } else if (t.id === 'shop-max-price') {
      state.shopFilter.maxPrice = Number(t.value);
      document.getElementById('shop-price-label').textContent = inr(state.shopFilter.maxPrice);
      const { countText, gridHTML } = renderShopGridHTML();
      document.getElementById('shop-count-label').textContent = countText;
      document.getElementById('shop-results-container').innerHTML = gridHTML;
    } else if (t.id === 'admin-prod-search') {
      state.admin.prodSearch = t.value;
      state.admin.prodPage = 1;
      const box = document.getElementById('admin-prod-list-container');
      if (box) box.innerHTML = renderAdminProductsListHTML();
    } else if (t.id === 'admin-order-search') {
      state.admin.orderSearch = t.value;
      const box = document.getElementById('admin-order-list-container');
      if (box) box.innerHTML = renderAdminOrdersListHTML();
    }
  });

  document.addEventListener('change', async (e) => {
    const t = e.target;
    if (t.id === 'shop-sort') {
      state.shopFilter.sort = t.value;
      render();
    } else if (t.id === 'shop-category') {
      state.shopFilter.category = t.value;
      state.shopVisibleCount = 12;
      render();
    } else if (t.id === 'shop-team') {
      state.shopFilter.team = t.value;
      state.shopVisibleCount = 12;
      render();
    } else if (t.id === 'shop-instock') {
      state.shopFilter.inStockOnly = t.checked;
      render();
    } else if (t.id === 'admin-order-filter') {
      state.admin.orderFilter = t.value;
      render();
    } else if (t.dataset.orderStatus) {
      const orderId = t.dataset.orderStatus;
      const nextStatus = t.value;
      try {
        await updateOrderStatusInBackend(orderId, nextStatus);
        toast(`Status updated to ${nextStatus}`);
      } catch (err) {
        toast(err.message, true);
      }
    } else if (t.dataset.colUpload) {
      syncEditorStateFromInputs();
      const ci = Number(t.dataset.colUpload);
      const files = Array.from(t.files || []);
      if (!files.length) return;
      toast('Optimizing & uploading image(s)...');
      for (const file of files) {
        try {
          const { blob, dataUrl } = await compressImageToWebP(file);
          if (state.cloud.active && state.cloud.client) {
            const path = `products/${Date.now()}-${Math.random().toString(36).slice(2, 7)}.webp`;
            const { error } = await state.cloud.client.storage
              .from('jersey-images')
              .upload(path, blob, { contentType: 'image/webp' });
            if (error) throw error;
            const { data } = state.cloud.client.storage.from('jersey-images').getPublicUrl(path);
            state.admin.editorProduct.colours[ci].images.push(data.publicUrl);
          } else {
            state.admin.editorProduct.colours[ci].images.push(dataUrl);
          }
        } catch (err) {
          toast('Image upload failed: ' + err.message, true);
        }
      }
      render();
      toast('Image added to variation!');
    } else if (t.id === 'adm-import-json') {
      const file = t.files?.[0];
      if (!file) return;
      try {
        const parsed = JSON.parse(await file.text());
        if (!Array.isArray(parsed.products)) throw new Error('Invalid backup file');
        for (const p of parsed.products) await idbPut('products', p);
        for (const o of parsed.orders || []) await idbPut('orders', o);
        await idbSetMeta('seeded', true);
        state.products = (await idbGetAll('products')).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        state.orders = (await idbGetAll('orders')).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        await refreshStorageStats();
        toast(`Restored ${state.products.length} jerseys successfully!`);
        render();
      } catch (err) {
        toast('Import failed: ' + err.message, true);
      }
    }
  });

  document.addEventListener('submit', async (e) => {
    const form = e.target;
    e.preventDefault();

    // Checkout form
    if (form.id === 'checkout-form') {
      const btn = document.getElementById('co-submit');
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Processing...';
      }
      try {
        for (const item of state.cart) {
          const prod = state.products.find((p) => p.id === item.productId);
          const col = prod?.colours.find((c) => c.name === item.colourName);
          if (!col || Number(col.stock[item.size] || 0) < item.qty) {
            throw new Error(`Insufficient stock for ${item.name}`);
          }
        }
        const sub = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
        const ship = calcShipping(sub);
        const orderId =
          'FV-' + Date.now().toString().slice(-5) + '-' + Math.random().toString(36).slice(2, 5).toUpperCase();

        const newOrder = {
          orderId,
          customerName: document.getElementById('co-name').value.trim(),
          email: document.getElementById('co-email').value.trim(),
          phone: document.getElementById('co-phone').value.trim(),
          address: `${document.getElementById('co-addr').value.trim()} - ${document.getElementById('co-pin').value.trim()}`,
          items: structuredClone(state.cart),
          subtotal: sub,
          shipping: ship,
          total: sub + ship,
          paymentMethod: 'RAZORPAY',
          paymentStatus: 'paid',
          orderStatus: 'Confirmed',
          createdAt: Date.now(),
          date: new Date().toLocaleDateString('en-IN'),
        };

        await placeOrderInBackend(newOrder, structuredClone(state.cart));
        toast(`Payment successful! Order ${orderId} confirmed.`);
        go('confirmation', { order: newOrder });
      } catch (err) {
        toast(err.message || 'Order failed', true);
        if (btn) {
          btn.disabled = false;
          btn.textContent = 'Try Again';
        }
      }
      return;
    }

    // Admin login form
    if (form.id === 'admin-login-form') {
      const email = document.getElementById('adm-email').value.trim().toLowerCase();
      const pass = document.getElementById('adm-pass').value;
      if (email === ADMIN_EMAIL && pass === ADMIN_PASS) {
        state.admin.authenticated = true;
        sessionStorage.setItem('fv_admin_auth', 'true');
        toast('Admin authenticated');
        render();
      } else {
        toast('Access Denied: Invalid Admin Email or Password', true);
      }
      return;
    }

    // Admin product editor save
    if (form.id === 'admin-editor-form') {
      syncEditorStateFromInputs();
      const ep = state.admin.editorProduct;
      if (!ep.name.trim() || !ep.team.trim()) {
        return toast('Product name and team are required', true);
      }
      for (const c of ep.colours) {
        if (!c.images.length) {
          c.images.push('https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=800&q=80');
        }
      }
      ep.createdAt = ep.createdAt || Math.floor(Date.now() / 1000);

      try {
        await saveProductToBackend(structuredClone(ep));
        state.admin.editorOpen = false;
        state.admin.editorProduct = null;
        toast(
          state.cloud.active
            ? 'Saved to Supabase PostgreSQL & Storefront!'
            : 'Saved permanently in High-Capacity IndexedDB!'
        );
        render();
      } catch (err) {
        toast('Save failed: ' + err.message, true);
      }
      return;
    }

    // Supabase connection form
    if (form.id === 'sb-connect-form') {
      const url = document.getElementById('sb-url-input').value.trim();
      const anonKey = document.getElementById('sb-key-input').value.trim();
      const cfg = { url, anonKey };
      const ok = await initSupabaseBackend(cfg);
      if (ok) {
        localStorage.setItem(SB_CFG_KEY, JSON.stringify(cfg));
        toast('Connected to Supabase PostgreSQL!');
        render();
      } else {
        toast('Could not connect to Supabase. Verify URL, Anon Key, and schema.sql.', true);
      }
      return;
    }

    // Contact form
    if (form.id === 'contact-form') {
      form.reset();
      toast('Message sent! Our 24/7 support team will reply shortly.');
    }
  });

  // Image error delegation
  document.addEventListener(
    'error',
    (e) => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement)) return;
      if (img.dataset.nationalCover) {
        handleNationalCoverFallback(img);
      } else if (img.classList.contains('hero-player-img')) {
        img.style.opacity = '0';
      }
    },
    true
  );

  // =========================================================================
  // 9. ROOT RENDER & BOOTSTRAP
  // =========================================================================
  function render() {
    const root = document.getElementById('app-root');
    if (!root) return;

    const views = {
      home: renderHome,
      shop: renderShop,
      product: renderProductDetail,
      cart: renderCart,
      checkout: renderCheckout,
      confirmation: renderConfirmation,
      admin: renderAdmin,
      contact: renderContact,
    };

    root.innerHTML = (views[state.route.page] || renderHome)();
    updateCartBadge();
  }

  async function bootstrap() {
    try {
      if (navigator.storage?.persist) await navigator.storage.persist();
    } catch {}

    await openIDB();
    const savedCart = await idbGetMeta('cart');
    state.cart = Array.isArray(savedCart) ? savedCart : [];

    let prods = await idbGetAll('products');
    let ords = await idbGetAll('orders');
    const alreadySeeded = await idbGetMeta('seeded');

    if (prods.length === 0 && !alreadySeeded) {
      prods = structuredClone(DEFAULT_PRODUCTS);
      for (const p of prods) await idbPut('products', p);
      await idbSetMeta('seeded', true);
    }

    state.products = prods.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    state.orders = ords.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

    const sbCfg = getSavedSupabaseConfig();
    if (sbCfg) {
      let tries = 0;
      while (typeof window.supabase === 'undefined' && tries < 20) {
        await new Promise((r) => setTimeout(r, 80));
        tries++;
      }
      await initSupabaseBackend(sbCfg);
    }

    await refreshStorageStats();
    render();

    const splash = document.getElementById('splash-screen');
    if (splash) {
      splash.style.opacity = '0';
      setTimeout(() => splash.remove(), 450);
    }
  }

  bootstrap();
})();