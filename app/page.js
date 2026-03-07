'use client';

import { useMemo, useState } from 'react';

const email = 'hello@justthisretail.co.uk';
const phone = '+44 7572382366';

const displayCategories = [
  'All',
  'Hair Care',
  'Hair Styling',
  'Hair Treatments',
  'Scalp Care',
  'Hair Tools',
  'Skincare',
  'Makeup',
  'Body Care',
  'Bath & Shower',
  'Fragrance'
];

const generationCategories = [
  'Hair Care', 'Hair Care', 'Hair Care', 'Hair Care', 'Hair Care',
  'Hair Styling', 'Hair Styling', 'Hair Styling',
  'Hair Treatments', 'Hair Treatments', 'Hair Treatments',
  'Scalp Care', 'Scalp Care',
  'Hair Tools',
  'Skincare', 'Makeup', 'Body Care', 'Bath & Shower', 'Fragrance'
];

const categoryConfig = {
  'Hair Care': {
    prefixes: ['Nourish', 'Gloss', 'Silk', 'Root', 'Hydra', 'Crown', 'Pure', 'Lustre', 'Repair', 'Velvet'],
    middles: ['Shine', 'Repair', 'Moisture', 'Restore', 'Balance', 'Smooth', 'Hydrate', 'Soft', 'Protein', 'Volume'],
    items: ['Shampoo', 'Conditioner', 'Leave-In Conditioner', 'Hair Oil', 'Hair Serum', 'Curl Shampoo', 'Colour Conditioner', 'Moisture Wash', 'Hydration Cream', 'Volume Cleanser'],
    sizes: ['100ml', '150ml', '200ml', '250ml', '300ml', '400ml'],
    base: 9,
    brands: ['Crown Culture', 'Root Theory', 'Lustre Works', 'Hydra Hair', 'Silk Strand', 'Keratin Lab', 'Gloss District', 'Volume Society'],
    details: ['Designed for wash day routines', 'Ideal for daily or weekly use', 'Premium retail-style presentation'],
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1596704017254-9758f08c7f81?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  'Hair Styling': {
    prefixes: ['Curl', 'Wave', 'Texture', 'Lift', 'Sculpt', 'Style', 'Gloss', 'Control', 'Hold', 'Define'],
    middles: ['Studio', 'Form', 'Shape', 'Boost', 'Flex', 'Finish', 'Air', 'Shine', 'Smooth', 'Grip'],
    items: ['Curl Cream', 'Mousse', 'Heat Protect Spray', 'Texture Spray', 'Volume Mist', 'Styling Gel', 'Smoothing Balm', 'Blowout Spray', 'Edge Control', 'Finishing Spray'],
    sizes: ['50ml', '75ml', '100ml', '150ml', '200ml'],
    base: 10,
    brands: ['Style Lab', 'Curl Theory', 'Wave Studio', 'Texture Co', 'Volume District', 'Hair Form', 'Air Finish', 'Studio Hold'],
    details: ['Created for styling and finishing', 'Suitable for straight, wavy, curly, and coily looks', 'Retail-ready premium branding'],
    images: [
      'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1500840216050-6ffa99d75160?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519415943484-9fa1873496d4?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  'Hair Treatments': {
    prefixes: ['Repair', 'Keratin', 'Hydra', 'Bond', 'Revive', 'Intense', 'Deep', 'Restore', 'Gloss', 'Nourish'],
    middles: ['Clinic', 'Therapy', 'Ritual', 'Rescue', 'Repair', 'Boost', 'Mask', 'Elixir', 'Fusion', 'Recovery'],
    items: ['Hair Mask', 'Bond Repair Treatment', 'Keratin Treatment', 'Overnight Mask', 'Protein Treatment', 'Split End Balm', 'Hydration Mask', 'Steam Therapy Cream', 'Strength Treatment', 'Gloss Rinse'],
    sizes: ['50ml', '100ml', '150ml', '200ml', '250ml'],
    base: 12,
    brands: ['Repair Ritual', 'Keratin Clinic', 'Hydra Restore', 'Hair Science', 'Pure Repair', 'Bond Theory', 'Gloss Rescue', 'Deep Ritual'],
    details: ['Focused on repairing and restoring hair', 'Fits weekly treatment routines', 'Premium salon-inspired concept'],
    images: [
      'https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1595433707802-6b2626ef1c91?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  'Scalp Care': {
    prefixes: ['Scalp', 'Root', 'Balance', 'Calm', 'Pure', 'Hydra', 'Botanic', 'Clear', 'Fresh', 'Restore'],
    middles: ['Science', 'Renew', 'Relief', 'Clean', 'Boost', 'Reset', 'Care', 'Therapy', 'Glow', 'Support'],
    items: ['Scalp Serum', 'Scalp Scrub', 'Clarifying Wash', 'Scalp Oil', 'Follicle Spray', 'Root Tonic', 'Scalp Mist', 'Pre-Wash Treatment', 'Scalp Mask', 'Exfoliating Treatment'],
    sizes: ['50ml', '75ml', '100ml', '120ml', '150ml'],
    base: 11,
    brands: ['Scalp Science', 'Root Reset', 'Calm Follicle', 'Hydra Scalp', 'Pure Root', 'Botanic Scalp'],
    details: ['Built around scalp-first routines', 'Helps the store feel more specialist', 'Strong retail presentation'],
    images: [
      'https://images.unsplash.com/photo-1595341595379-cf0f0f7f0f52?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  'Hair Tools': {
    prefixes: ['Salon', 'Precision', 'Smooth', 'Pro', 'Gloss', 'Ceramic', 'Thermal', 'Air', 'Wave', 'Curl'],
    middles: ['Studio', 'Edit', 'Touch', 'Control', 'Finish', 'Style', 'Flow', 'Dry', 'Lift', 'Craft'],
    items: ['Paddle Brush', 'Detangling Brush', 'Section Clips', 'Heatless Curl Set', 'Diffuser Attachment', 'Travel Comb', 'Round Brush', 'Styling Clips', 'Wide Tooth Comb', 'Microfibre Wrap'],
    sizes: ['1pc', '2pc', '3pc', 'Set of 4', 'Set of 6'],
    base: 7,
    brands: ['Salon Form', 'Pro Finish', 'Studio Tool Co', 'Thermal Edit', 'Air Craft', 'Wave Tools'],
    details: ['Added to broaden the hair assortment', 'Useful for styling routines', 'Presented like premium retail accessories'],
    images: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  'Skincare': {
    prefixes: ['Velvet', 'Radiant', 'Pure', 'Soft', 'Luna', 'Glow'],
    middles: ['Dew', 'Bloom', 'Silk', 'Fresh', 'Calm', 'Bright'],
    items: ['Cleanser', 'Moisturiser', 'Serum', 'Toner', 'Face Mist', 'Night Cream'],
    sizes: ['30ml', '50ml', '75ml', '100ml', '150ml'],
    base: 11,
    brands: ['Lumière Lab', 'Skin Theory', 'Dew & Co', 'Velora Skin'],
    details: ['A supporting beauty category', 'Kept smaller than the hair range', 'Retail-ready premium concept'],
    images: [
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  'Makeup': {
    prefixes: ['Soft', 'Golden', 'Cloud', 'Velour', 'Petal', 'Halo'],
    middles: ['Tint', 'Glow', 'Flush', 'Shine', 'Satin', 'Rose'],
    items: ['Lip Oil', 'Blush', 'Highlighter', 'Lip Gloss', 'Mascara', 'Brow Gel'],
    sizes: ['8ml', '10ml', '12ml', '15ml', '20ml'],
    base: 8,
    brands: ['Muse London', 'Halo Beauty', 'Bare Bloom', 'Veloura'],
    details: ['A light supporting category', 'Included to make the site feel broader', 'Not the main focus of the store'],
    images: [
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  'Body Care': {
    prefixes: ['Honey', 'Cocoa', 'Rose', 'Amber', 'Velvet', 'Soft'],
    middles: ['Silk', 'Glow', 'Comfort', 'Bloom', 'Cream', 'Touch'],
    items: ['Body Butter', 'Body Lotion', 'Body Oil', 'Hand Cream', 'Body Scrub', 'Body Balm'],
    sizes: ['100ml', '150ml', '200ml', '250ml', '300ml'],
    base: 9,
    brands: ['Soft Muse', 'Amber Ritual', 'Velvet Body', 'Honey Haus'],
    details: ['Adds extra retail breadth', 'Presented as a secondary category', 'Original product naming only'],
    images: [
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1607006483225-68b0b8ef8c50?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  'Bath & Shower': {
    prefixes: ['Fresh', 'Pure', 'Calm', 'Cloud', 'Botanic', 'Morning'],
    middles: ['Foam', 'Mist', 'Drift', 'Dew', 'Cloud', 'Glow'],
    items: ['Shower Gel', 'Bath Soak', 'Soap Bar', 'Bubble Bath', 'Body Wash', 'Bath Oil'],
    sizes: ['100ml', '200ml', '250ml', '300ml', '350ml'],
    base: 7,
    brands: ['Cloud Bath', 'Pure Lather', 'Morning Dew', 'Aura Wash'],
    details: ['Extra assortment for a fuller shop look', 'Kept smaller than hair categories', 'Premium presentation throughout'],
    images: [
      'https://images.unsplash.com/photo-1601612628452-9e99ced43524?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1607006344380-b6775a0824a7?auto=format&fit=crop&w=1200&q=80'
    ]
  },
  'Fragrance': {
    prefixes: ['Amber', 'Moon', 'Velvet', 'Golden', 'Bloom', 'Noir'],
    middles: ['Noir', 'Blush', 'Aura', 'Muse', 'Petal', 'Night'],
    items: ['Eau de Parfum', 'Body Mist', 'Roll-On', 'Scent Spray', 'Fragrance Oil', 'Travel Spray'],
    sizes: ['10ml', '30ml', '50ml', '75ml', '100ml'],
    base: 13,
    brands: ['Maison Velour', 'Aura No.9', 'Muse Parfum', 'Velvet Note'],
    details: ['A smaller luxury add-on category', 'Helps the shop feel complete', 'Styled to match the main brand'],
    images: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=1200&q=80'
    ]
  }
};

const badges = ['New', 'Best Seller', 'Trending', 'Editor Pick', 'Popular'];
const tones = ['Classic', 'Hydrating', 'Silky', 'Daily', 'Nourishing', 'Plumping', 'Soft Hold', 'Ultra', 'Botanical', 'Salon'];

const products = Array.from({ length: 150 }, (_, index) => {
  const category = generationCategories[index % generationCategories.length];
  const config = categoryConfig[category];
  const prefix = config.prefixes[index % config.prefixes.length];
  const middle = config.middles[Math.floor(index / 2) % config.middles.length];
  const item = config.items[Math.floor(index / 3) % config.items.length];
  const tone = tones[(index + 3) % tones.length];
  const brand = config.brands[(index + 1) % config.brands.length];
  const size = config.sizes[index % config.sizes.length];
  const image = config.images[index % config.images.length];
  const price = Number((config.base + ((index * 1.43) % 14) + 0.99).toFixed(2));

  return {
    id: index + 1,
    sku: `JTH-${String(index + 1).padStart(4, '0')}`,
    category,
    brand,
    name: `${prefix} ${middle} ${item} ${tone}`,
    size,
    image,
    price,
    badge: badges[index % badges.length],
    description: `${brand}'s ${category.toLowerCase()} product designed to give the shop a premium, retail-ready feel without relying on repetitive duplicate listings.`,
    details: config.details
  };
});

const featured = products.slice(0, 8);
const newIn = products.slice(16, 24);
const bestSellers = products.slice(40, 48);

function money(value) {
  return `£${value.toFixed(2)}`;
}

function ProductCard({ product, onAdd, onView }) {
  return (
    <article className="productCard">
      <div className="productImage">
        <img src={product.image} alt={product.name} />
        <span className="badge">{product.badge}</span>
      </div>
      <div className="productBody">
        <div className="meta">{product.brand} • {product.category}</div>
        <h3 className="productTitle">{product.name}</h3>
        <p className="productText">{product.description}</p>
        <div className="productBottom">
          <div>
            <div className="price">{money(product.price)}</div>
            <div className="small">{product.size} • {product.sku}</div>
          </div>
        </div>
        <div className="actions">
          <button className="actionBtn actionPrimary" onClick={() => onAdd(product)}>Add to bag</button>
          <button className="actionBtn actionSecondary" onClick={() => onView(product)}>View</button>
        </div>
      </div>
    </article>
  );
}

function CollectionSection({ id, title, text, items, onAdd, onView }) {
  return (
    <section className="section" id={id}>
      <div className="container">
        <div className="sectionHead">
          <div>
            <p className="sectionKicker">Collection</p>
            <h2 className="sectionTitle">{title}</h2>
          </div>
          <p className="sectionText">{text}</p>
        </div>
        <div className="collectionGrid">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} onView={onView} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Page() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filtered = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'All') {
      list = list.filter((item) => item.category === selectedCategory);
    }

    const query = search.trim().toLowerCase();
    if (query) {
      list = list.filter((item) =>
        item.name.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.sku.toLowerCase().includes(query)
      );
    }

    if (sortBy === 'price-low') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-high') list.sort((a, b) => b.price - a.price);
    if (sortBy === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [search, selectedCategory, sortBy]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);
  const delivery = subtotal === 0 || subtotal > 45 ? 0 : 4.99;
  const total = subtotal + delivery;

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      if (existing) {
        return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }

  function updateQuantity(id, change) {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: Math.max(0, item.quantity + change) } : item)
      .filter((item) => item.quantity > 0)
    );
  }

  const trendingBrands = [
    'Crown Culture', 'Root Theory', 'Hydra Hair', 'Keratin Lab', 'Gloss District', 'Curl Theory',
    'Wave Studio', 'Style Lab', 'Scalp Science', 'Bond Theory', 'Hair Science', 'Lustre Works'
  ];

  return (
    <div className="page">
      <header className="header">
        <div className="container headerInner">
          <div>
            <p className="brandKicker">Just This Hair & Beauty</p>
            <h1 className="brandName">Just This Hair & Beauty</h1>
          </div>
          <nav className="nav">
            <a href="#shop">Shop</a>
            <a href="#categories">Categories</a>
            <a href="#brands">Brands</a>
            <a href="#arrivals">New In</a>
            <a href="#bestsellers">Best Sellers</a>
            <a href="#checkout">Basket</a>
            <a href="#contact">Contact</a>
          </nav>
          <div className="headerBadges">
            <div className="pill">150 products</div>
            <div className="pill">Basket ({cartCount})</div>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container heroGrid">
          <div>
            <span className="heroBadge">Hair-first ecommerce concept</span>
            <h2 className="heroTitle">A hair-focused retail store with more depth, more variety, and far less repetition.</h2>
            <p className="heroText">
              This version is intentionally weighted toward all types of hair products: shampoos, conditioners, styling, treatments,
              scalp care, and accessories. The catalogue is built to feel fuller and more realistic as users scroll.
            </p>
            <div className="heroActions">
              <a className="btn btnPrimary" href="#shop">Browse the catalogue</a>
              <a className="btn btnSecondary" href="#checkout">View basket</a>
            </div>
            <div className="stats">
              <div className="statCard"><p className="statValue">150</p><div className="statLabel">Products live</div></div>
              <div className="statCard"><p className="statValue">70%+</p><div className="statLabel">Hair-led mix</div></div>
              <div className="statCard"><p className="statValue">12</p><div className="statLabel">Hair-first brands</div></div>
              <div className="statCard"><p className="statValue">UK</p><div className="statLabel">Retail style pricing</div></div>
            </div>
          </div>
          <div className="heroVisual">
            <img className="heroTall" src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=80" alt="Hair and beauty products" />
            <div style={{display:'grid', gap:14}}>
              <img className="heroShort" src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=1200&q=80" alt="Haircare shelf" />
              <div className="darkPanel">
                <p className="sectionKicker" style={{color:'#f9a8d4'}}>Store focus</p>
                <h3 style={{margin:'8px 0 0', fontSize:28}}>Hair takes the lead.</h3>
                <p>More shampoos, more styling, more treatments, more scalp products, and more tools than the supporting beauty categories.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="categories">
        <div className="container">
          <div className="sectionHead">
            <div>
              <p className="sectionKicker">Shop by category</p>
              <h2 className="sectionTitle">Hair categories first</h2>
            </div>
            <p className="sectionText">The assortment is intentionally led by Hair Care, Hair Styling, Hair Treatments, Scalp Care, and Hair Tools.</p>
          </div>
          <div className="categoryGrid">
            {displayCategories.map((category) => (
              <button
                key={category}
                className={`categoryCard ${selectedCategory === category ? 'categoryActive' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category === 'All' ? (
                  <div className="catPlaceholder">All Products</div>
                ) : (
                  <img src={categoryConfig[category].images[0]} alt={category} />
                )}
                <div className="categoryBody">
                  <div style={{fontWeight:700, fontSize:18}}>{category}</div>
                  <div className="small" style={{marginTop:6}}>
                    {category === 'All' ? 'Browse everything' : `${products.filter((p) => p.category === category).length} products`}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="brands">
        <div className="container">
          <div className="sectionHead">
            <div>
              <p className="sectionKicker">Trending brands</p>
              <h2 className="sectionTitle">A stronger multi-brand look</h2>
            </div>
            <p className="sectionText">Added more recognisable-feeling hair-focused brand concepts so the catalogue feels more established and less repetitive.</p>
          </div>
          <div className="brandGrid">
            {trendingBrands.map((brand) => <div key={brand} className="brandCard">{brand}</div>)}
          </div>
        </div>
      </section>

      <CollectionSection id="featured" title="Featured Products" text="Hero products give the homepage a strong retail feel from the first scroll." items={featured} onAdd={addToCart} onView={setSelectedProduct} />
      <CollectionSection id="arrivals" title="New Arrivals" text="Fresh-looking launches help the store feel active rather than static." items={newIn} onAdd={addToCart} onView={setSelectedProduct} />
      <CollectionSection id="bestsellers" title="Best Sellers" text="Popular-looking picks support trust and make the store feel more commercial." items={bestSellers} onAdd={addToCart} onView={setSelectedProduct} />

      <section className="section" id="shop">
        <div className="container">
          <div className="sectionHead">
            <div>
              <p className="sectionKicker">Full catalogue</p>
              <h2 className="sectionTitle">Shop all products</h2>
            </div>
            <div className="filters">
              <input className="input" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products, brands or SKU" />
              <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="featured">Sort: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>

          <div className="chipRow">
            {displayCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`chip ${selectedCategory === category ? 'chipActive' : ''}`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="small" style={{marginTop:14}}>Showing {filtered.length} products</div>

          <div className="productGrid">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={addToCart} onView={setSelectedProduct} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="checkout">
        <div className="container checkoutGrid">
          <div className="checkoutCard">
            <p className="sectionKicker">Basket</p>
            <h2 className="sectionTitle" style={{fontSize:34}}>Your shopping bag</h2>
            {cart.length === 0 ? (
              <p className="sectionText" style={{marginTop:20}}>No items added yet. Add products to see the checkout summary update.</p>
            ) : (
              cart.map((item) => (
                <div key={item.id} className="cartItem">
                  <div className="cartItemInfo">
                    <img src={item.image} alt={item.name} />
                    <div>
                      <div className="meta">{item.brand} • {item.category}</div>
                      <div style={{fontWeight:700, marginTop:6}}>{item.name}</div>
                      <div className="small" style={{marginTop:6}}>{item.size} • {money(item.price)}</div>
                    </div>
                  </div>
                  <div className="qtyControls">
                    <button className="qtyBtn" onClick={() => updateQuantity(item.id, -1)}>-</button>
                    <strong>{item.quantity}</strong>
                    <button className="qtyBtn" onClick={() => updateQuantity(item.id, 1)}>+</button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="checkoutCard darkCheckout">
            <p className="sectionKicker" style={{color:'#f9a8d4'}}>Order summary</p>
            <h2 className="sectionTitle" style={{fontSize:34}}>Checkout</h2>
            <div style={{marginTop:18}}>
              <div className="summaryRow"><span>Items</span><span>{cartCount}</span></div>
              <div className="summaryRow"><span>Subtotal</span><span>{money(subtotal)}</span></div>
              <div className="summaryRow"><span>Delivery</span><span>{delivery === 0 ? 'Free' : money(delivery)}</span></div>
              <div className="summaryRow summaryTotal"><span>Total</span><span>{money(total)}</span></div>
            </div>
            <button className="btn" style={{width:'100%', marginTop:24, background:'#fff', color:'#111827', fontWeight:700}}>Proceed to checkout</button>
            <p className="small" style={{color:'#9ca3af', marginTop:16}}>Demo checkout only. Add Stripe, a database, and fulfilment logic when you are ready to launch publicly.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container infoGrid">
          <div className="infoCard darkInfo">
            <p className="sectionKicker" style={{color:'#f9a8d4'}}>What this package includes</p>
            <h2 className="sectionTitle" style={{fontSize:34}}>Built to look more launch-ready</h2>
            <ul style={{lineHeight:1.9, marginTop:16}}>
              <li>Hair-first catalogue with 150 original products</li>
              <li>More hair items than all other categories</li>
              <li>Search, filters, sorting, basket, and quick-view modal</li>
              <li>Less repetition in naming, images, and category balance</li>
              <li>Deploy-ready Next.js structure for Vercel</li>
            </ul>
          </div>
          <div className="infoCard" id="contact">
            <p className="sectionKicker">Customer care</p>
            <h2 className="sectionTitle" style={{fontSize:34}}>Need help with your order?</h2>
            <p className="sectionText">Reach out for customer support, stock questions, returns, or general retail enquiries.</p>
            <div className="contactGrid" style={{marginTop:18}}>
              <div className="contactTile">
                <div className="small">Email</div>
                <div style={{fontWeight:700, marginTop:8, wordBreak:'break-word'}}>{email}</div>
              </div>
              <div className="contactTile alt">
                <div className="small">Telephone</div>
                <div style={{fontWeight:700, marginTop:8}}>{phone}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footerInner">
          <div>© 2026 Just This Hair & Beauty. All rights reserved.</div>
          <div>Hair-first retail • skincare • makeup • body care • fragrance</div>
        </div>
      </footer>

      {selectedProduct && (
        <div className="modalOverlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <div className="modalBody">
              <div style={{display:'flex', justifyContent:'space-between', gap:16, alignItems:'start'}}>
                <div>
                  <div className="meta" style={{color:'#db2777'}}>{selectedProduct.brand} • {selectedProduct.category}</div>
                  <h2 className="sectionTitle" style={{fontSize:36}}>{selectedProduct.name}</h2>
                </div>
                <button className="btn btnSecondary" onClick={() => setSelectedProduct(null)}>Close</button>
              </div>
              <p className="sectionText" style={{marginTop:14}}>{selectedProduct.description}</p>
              <div style={{display:'flex', gap:10, flexWrap:'wrap', marginTop:18}}>
                <div className="pill">{money(selectedProduct.price)}</div>
                <div className="pill">{selectedProduct.size}</div>
                <div className="pill">{selectedProduct.sku}</div>
              </div>
              <div className="detailList">
                {selectedProduct.details.map((detail) => <div key={detail} className="detailItem">{detail}</div>)}
              </div>
              <div className="heroActions" style={{marginTop:20}}>
                <button className="btn btnPrimary" onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}>Add to bag</button>
                <button className="btn btnSecondary" onClick={() => setSelectedProduct(null)}>Continue shopping</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
