import { useState, useEffect } from "react";

// ── DATA ────────────────────────────────────────────────────────────────────
const MENU = [ 
  {
    id: "starters",
    label: "Starters",
    emoji: "🥗",
    color: "#22c55e",
    items: [
      { id: "s1", name: "Bruschetta Platter", desc: "Toasted sourdough with tomato, basil & balsamic glaze", price: 8.99, serves: 4, veg: true, spicy: false },
      { id: "s2", name: "Chicken Wings", desc: "Crispy wings tossed in smoky BBQ or buffalo sauce", price: 12.99, serves: 6, veg: false, spicy: true },
      { id: "s3", name: "Paneer Tikka Skewers", desc: "Marinated cottage cheese grilled with peppers & onions", price: 10.99, serves: 4, veg: true, spicy: true },
      { id: "s4", name: "Stuffed Mushrooms", desc: "Cream cheese & herb stuffed baby bella mushrooms", price: 9.49, serves: 5, veg: true, spicy: false },
      { id: "s5", name: "Prawn Cocktail", desc: "Chilled tiger prawns with Marie Rose sauce & lemon", price: 13.99, serves: 4, veg: false, spicy: false },
    ],
  },
  {
    id: "mains",
    label: "Main Course",
    emoji: "🍽️",
    color: "#f59e0b",
    items: [
      { id: "m1", name: "Butter Chicken", desc: "Slow-cooked chicken in velvety tomato-cream sauce", price: 18.99, serves: 6, veg: false, spicy: false },
      { id: "m2", name: "Grilled Salmon Fillet", desc: "Atlantic salmon with lemon-dill butter & seasonal veg", price: 22.49, serves: 4, veg: false, spicy: false },
      { id: "m3", name: "Dal Makhani", desc: "Slow-cooked black lentils in rich tomato & cream base", price: 14.99, serves: 6, veg: true, spicy: false },
      { id: "m4", name: "Lamb Rogan Josh", desc: "Kashmiri-spiced slow-braised lamb with saffron rice", price: 24.99, serves: 5, veg: false, spicy: true },
      { id: "m5", name: "Mushroom Risotto", desc: "Arborio rice, wild mushrooms, truffle oil & parmesan", price: 16.49, serves: 4, veg: true, spicy: false },
      { id: "m6", name: "BBQ Pulled Pork Sliders", desc: "Slow-smoked pulled pork with coleslaw on brioche buns", price: 19.99, serves: 8, veg: false, spicy: false },
    ],
  },
  {
    id: "sides",
    label: "Sides",
    emoji: "🥦",
    color: "#06b6d4",
    items: [
      { id: "si1", name: "Garlic Naan Basket", desc: "Freshly baked naan brushed with garlic butter & cilantro", price: 5.99, serves: 4, veg: true, spicy: false },
      { id: "si2", name: "Roasted Potatoes", desc: "Crispy herb-roasted baby potatoes with rosemary & sea salt", price: 6.49, serves: 6, veg: true, spicy: false },
      { id: "si3", name: "Caesar Salad", desc: "Romaine, house-made dressing, croutons & parmesan shavings", price: 7.99, serves: 4, veg: true, spicy: false },
      { id: "si4", name: "Peri-Peri Corn", desc: "Grilled corn on cob with peri-peri butter & lime zest", price: 5.49, serves: 4, veg: true, spicy: true },
    ],
  },
  {
    id: "drinks",
    label: "Drinks",
    emoji: "🍹",
    color: "#8b5cf6",
    items: [
      { id: "d1", name: "Virgin Mojito Pitcher", desc: "Fresh mint, lime, soda & crushed ice — serves a crowd", price: 14.99, serves: 8, veg: true, spicy: false },
      { id: "d2", name: "Mango Lassi Jug", desc: "Chilled yogurt blended with Alphonso mango & cardamom", price: 12.49, serves: 6, veg: true, spicy: false },
      { id: "d3", name: "Sangria Punch Bowl", desc: "Red wine, citrus, berries & brandy — party sized", price: 24.99, serves: 10, veg: true, spicy: false },
      { id: "d4", name: "Sparkling Water Crate", desc: "Premium sparkling water, assorted flavours, 12 cans", price: 9.99, serves: 12, veg: true, spicy: false },
    ],
  },
  {
    id: "desserts",
    label: "Desserts",
    emoji: "🍰",
    color: "#ec4899",
    items: [
      { id: "de1", name: "Gulab Jamun Tower", desc: "Warm milk-dumplings in rose-scented sugar syrup", price: 10.99, serves: 8, veg: true, spicy: false },
      { id: "de2", name: "Chocolate Lava Cake", desc: "Individual warm cakes with molten dark chocolate centre", price: 8.99, serves: 4, veg: true, spicy: false },
      { id: "de3", name: "Tiramisu Tray", desc: "Classic Italian espresso & mascarpone dessert, tray bake", price: 16.99, serves: 10, veg: true, spicy: false },
      { id: "de4", name: "Fruit Skewers & Dip", desc: "Seasonal fruit skewers with chocolate & honey dips", price: 11.49, serves: 6, veg: true, spicy: false },
    ],
  },
];

// ── STYLES ──────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0f0e13;
    --surface: #1a1825;
    --surface2: #221f31;
    --border: rgba(255,255,255,0.07);
    --text: #f0eef8;
    --muted: #8b89a0;
    --accent: #c084fc;
    --accent2: #f472b6;
    --gold: #fbbf24;
    --radius: 16px;
    --radius-sm: 10px;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
  }

  /* LAYOUT */
  .app { display: flex; flex-direction: column; min-height: 100vh; }

  /* HERO */
  .hero {
    position: relative;
    padding: 56px 24px 40px;
    text-align: center;
    overflow: hidden;
  }
  .hero::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse 80% 60% at 50% -10%, rgba(192,132,252,0.18) 0%, transparent 70%);
    pointer-events: none;
  }
  .hero-eyebrow {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 11px; font-weight: 600; letter-spacing: 2.5px;
    text-transform: uppercase; color: var(--accent);
    background: rgba(192,132,252,0.1);
    border: 1px solid rgba(192,132,252,0.25);
    padding: 6px 14px; border-radius: 100px;
    margin-bottom: 20px;
  }
  .hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(36px, 6vw, 72px);
    font-weight: 900;
    line-height: 1.05;
    letter-spacing: -1.5px;
    background: linear-gradient(135deg, #fff 0%, #c084fc 50%, #f472b6 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 14px;
  }
  .hero p {
    color: var(--muted);
    font-size: 16px;
    max-width: 480px;
    margin: 0 auto 32px;
    line-height: 1.6;
  }
  .hero-stats {
    display: flex; justify-content: center; gap: 32px;
    flex-wrap: wrap;
  }
  .hero-stat { text-align: center; }
  .hero-stat strong { display: block; font-family: 'Playfair Display', serif; font-size: 28px; color: var(--text); }
  .hero-stat span { font-size: 12px; color: var(--muted); letter-spacing: 0.5px; }

  /* MAIN BODY */
  .body-wrap {
    display: grid;
    grid-template-columns: 1fr 340px;
    gap: 24px;
    max-width: 1260px;
    margin: 0 auto;
    padding: 0 24px 80px;
    width: 100%;
  }

  /* CATEGORY TABS */
  .cat-tabs {
    display: flex; gap: 10px;
    flex-wrap: wrap;
    margin-bottom: 24px;
  }
  .cat-tab {
    display: flex; align-items: center; gap: 8px;
    padding: 8px 18px;
    border-radius: 100px;
    border: 1.5px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    font-size: 14px; font-weight: 500; font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.2s;
  }
  .cat-tab:hover { border-color: rgba(255,255,255,0.18); color: var(--text); }
  .cat-tab.active { background: rgba(192,132,252,0.15); border-color: var(--accent); color: var(--accent); }

  /* FILTER BAR */
  .filter-bar {
    display: flex; gap: 10px; align-items: center;
    margin-bottom: 24px; flex-wrap: wrap;
  }
  .filter-label { font-size: 12px; color: var(--muted); letter-spacing: 0.5px; text-transform: uppercase; }
  .filter-chip {
    padding: 5px 14px;
    border-radius: 100px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--muted);
    font-size: 12px; font-weight: 500; font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.2s;
  }
  .filter-chip.active-veg { background: rgba(34,197,94,0.15); border-color: #22c55e; color: #22c55e; }
  .filter-chip.active-spicy { background: rgba(239,68,68,0.15); border-color: #ef4444; color: #ef4444; }

  /* SECTION HEADING */
  .section-heading {
    display: flex; align-items: center; gap: 10px;
    margin-bottom: 18px;
  }
  .section-heading h2 {
    font-family: 'Playfair Display', serif;
    font-size: 22px; font-weight: 700;
    color: var(--text);
  }
  .section-dot {
    width: 10px; height: 10px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  /* MENU GRID */
  .menu-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 16px;
    margin-bottom: 36px;
  }

  /* MENU CARD */
  .menu-card {
    background: var(--surface);
    border: 1.5px solid var(--border);
    border-radius: var(--radius);
    padding: 20px;
    cursor: pointer;
    transition: all 0.22s;
    position: relative;
    overflow: hidden;
  }
  .menu-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: var(--card-accent, #c084fc);
    opacity: 0;
    transition: opacity 0.2s;
  }
  .menu-card:hover { border-color: rgba(255,255,255,0.15); transform: translateY(-2px); }
  .menu-card:hover::before { opacity: 1; }
  .menu-card.selected {
    background: var(--surface2);
    border-color: var(--card-accent, #c084fc);
  }
  .menu-card.selected::before { opacity: 1; }

  .card-top {
    display: flex; justify-content: space-between; align-items: flex-start;
    margin-bottom: 10px;
  }
  .card-name { font-weight: 600; font-size: 15px; line-height: 1.3; flex: 1; }
  .card-check {
    width: 24px; height: 24px; flex-shrink: 0;
    border-radius: 50%;
    border: 2px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    font-size: 13px;
    transition: all 0.2s;
    margin-left: 10px;
  }
  .card-check.checked {
    border-color: var(--card-accent, #c084fc);
    background: var(--card-accent, #c084fc);
    color: #fff;
  }

  .card-desc {
    font-size: 13px; color: var(--muted); line-height: 1.55;
    margin-bottom: 14px;
  }
  .card-footer {
    display: flex; justify-content: space-between; align-items: center;
  }
  .card-price { font-family: 'Playfair Display', serif; font-size: 18px; font-weight: 700; color: var(--text); }
  .card-badges { display: flex; gap: 6px; }
  .badge {
    font-size: 10px; font-weight: 600; letter-spacing: 0.5px;
    padding: 3px 8px; border-radius: 100px;
    text-transform: uppercase;
  }
  .badge-veg { background: rgba(34,197,94,0.15); color: #22c55e; border: 1px solid rgba(34,197,94,0.3); }
  .badge-spicy { background: rgba(239,68,68,0.15); color: #ef4444; border: 1px solid rgba(239,68,68,0.3); }
  .badge-serves { background: rgba(255,255,255,0.06); color: var(--muted); border: 1px solid var(--border); }

  /* QTY CONTROLS */
  .qty-row {
    display: flex; align-items: center; gap: 10px;
    margin-top: 14px; padding-top: 14px;
    border-top: 1px solid var(--border);
  }
  .qty-label { font-size: 12px; color: var(--muted); flex: 1; }
  .qty-btn {
    width: 28px; height: 28px;
    border-radius: 50%;
    border: 1.5px solid var(--border);
    background: var(--surface);
    color: var(--text);
    font-size: 16px; font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.15s;
    line-height: 1;
  }
  .qty-btn:hover { border-color: var(--accent); color: var(--accent); }
  .qty-val { font-weight: 600; font-size: 15px; min-width: 20px; text-align: center; }

  /* SIDEBAR */
  .sidebar { position: sticky; top: 24px; align-self: start; }
  .sidebar-card {
    background: var(--surface);
    border: 1.5px solid var(--border);
    border-radius: var(--radius);
    overflow: hidden;
  }
  .sidebar-header {
    background: linear-gradient(135deg, rgba(192,132,252,0.15) 0%, rgba(244,114,182,0.1) 100%);
    padding: 20px 22px 18px;
    border-bottom: 1px solid var(--border);
  }
  .sidebar-header h3 {
    font-family: 'Playfair Display', serif;
    font-size: 18px; font-weight: 700;
    display: flex; align-items: center; gap: 8px;
  }
  .sidebar-header p { font-size: 12px; color: var(--muted); margin-top: 4px; }

  .sidebar-body { padding: 16px 22px; }
  .empty-cart {
    text-align: center; padding: 36px 20px;
    color: var(--muted); font-size: 14px;
  }
  .empty-cart-icon { font-size: 40px; margin-bottom: 12px; opacity: 0.5; }

  .order-item {
    display: flex; justify-content: space-between; align-items: flex-start;
    padding: 12px 0;
    border-bottom: 1px solid var(--border);
  }
  .order-item:last-child { border-bottom: none; }
  .oi-name { font-size: 13px; font-weight: 500; line-height: 1.3; }
  .oi-meta { font-size: 11px; color: var(--muted); margin-top: 2px; }
  .oi-right { text-align: right; flex-shrink: 0; margin-left: 12px; }
  .oi-price { font-size: 13px; font-weight: 600; }
  .oi-remove {
    font-size: 10px; color: var(--muted); cursor: pointer;
    border: none; background: none;
    font-family: 'DM Sans', sans-serif; margin-top: 4px;
    display: block; text-align: right;
    transition: color 0.15s;
  }
  .oi-remove:hover { color: #ef4444; }

  .sidebar-footer { padding: 16px 22px; border-top: 1px solid var(--border); }
  .total-row {
    display: flex; justify-content: space-between; align-items: center;
    margin-bottom: 6px;
  }
  .total-label { font-size: 13px; color: var(--muted); }
  .total-val { font-size: 13px; }
  .total-grand {
    display: flex; justify-content: space-between; align-items: center;
    padding-top: 12px; margin-top: 6px;
    border-top: 1.5px solid var(--border);
    margin-bottom: 18px;
  }
  .total-grand span:first-child { font-weight: 600; font-size: 15px; }
  .total-grand span:last-child {
    font-family: 'Playfair Display', serif;
    font-size: 22px; font-weight: 700;
    color: var(--accent);
  }

  .btn-confirm {
    width: 100%;
    padding: 14px 20px;
    border-radius: var(--radius-sm);
    border: none;
    background: linear-gradient(135deg, #c084fc 0%, #f472b6 100%);
    color: #fff;
    font-size: 15px; font-weight: 600; font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.3px;
  }
  .btn-confirm:hover { opacity: 0.88; transform: translateY(-1px); }
  .btn-confirm:disabled { opacity: 0.35; cursor: not-allowed; transform: none; }

  .serves-info {
    display: flex; align-items: center; gap: 6px;
    font-size: 12px; color: var(--muted);
    margin-top: 10px; justify-content: center;
  }
  .serves-dot { width: 6px; height: 6px; background: var(--accent); border-radius: 50%; }

  /* MODAL */
  .modal-overlay {
    position: fixed; inset: 0;
    background: rgba(0,0,0,0.8);
    backdrop-filter: blur(4px);
    display: flex; align-items: center; justify-content: center;
    z-index: 999; padding: 24px;
    animation: fadeIn 0.2s;
  }
  @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
  .modal {
    background: var(--surface);
    border: 1.5px solid rgba(192,132,252,0.3);
    border-radius: 20px;
    padding: 40px 36px;
    max-width: 480px; width: 100%;
    text-align: center;
    animation: slideUp 0.25s cubic-bezier(0.34,1.56,0.64,1);
  }
  @keyframes slideUp { from { opacity: 0; transform: translateY(24px) } to { opacity: 1; transform: none } }
  .modal-icon { font-size: 64px; margin-bottom: 16px; }
  .modal h2 {
    font-family: 'Playfair Display', serif;
    font-size: 26px; font-weight: 700; margin-bottom: 10px;
  }
  .modal p { color: var(--muted); font-size: 14px; line-height: 1.6; margin-bottom: 28px; }
  .modal-items {
    background: var(--surface2);
    border-radius: var(--radius-sm);
    padding: 16px 20px; margin-bottom: 28px;
    text-align: left;
  }
  .modal-item { font-size: 13px; padding: 5px 0; color: var(--muted); display: flex; justify-content: space-between; }
  .modal-item span:last-child { color: var(--text); }
  .btn-done {
    padding: 12px 36px;
    border-radius: 100px;
    border: none;
    background: linear-gradient(135deg, #c084fc, #f472b6);
    color: #fff;
    font-size: 15px; font-weight: 600; font-family: 'DM Sans', sans-serif;
    cursor: pointer;
  }

  /* SEARCH */
  .search-wrap { position: relative; margin-bottom: 20px; }
  .search-input {
    width: 100%;
    background: var(--surface);
    border: 1.5px solid var(--border);
    border-radius: var(--radius-sm);
    padding: 11px 16px 11px 42px;
    color: var(--text);
    font-size: 14px; font-family: 'DM Sans', sans-serif;
    outline: none;
    transition: border-color 0.2s;
  }
  .search-input::placeholder { color: var(--muted); }
  .search-input:focus { border-color: rgba(192,132,252,0.5); }
  .search-icon {
    position: absolute; left: 14px; top: 50%; transform: translateY(-50%);
    color: var(--muted); font-size: 16px; pointer-events: none;
  }

  /* GUEST COUNTER */
  .guest-row {
    display: flex; align-items: center; gap: 14px;
    margin-bottom: 24px;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    padding: 14px 18px;
  }
  .guest-icon { font-size: 22px; }
  .guest-label { font-size: 13px; color: var(--muted); flex: 1; }
  .guest-label strong { display: block; font-size: 15px; color: var(--text); }
  .guest-controls { display: flex; align-items: center; gap: 12px; }
  .guest-val { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700; min-width: 30px; text-align: center; }

  @media (max-width: 900px) {
    .body-wrap { grid-template-columns: 1fr; }
    .sidebar { position: static; }
  }
`;

// ── HELPERS ─────────────────────────────────────────────────────────────────
const formatPrice = (n) => `$${n.toFixed(2)}`;

// ── COMPONENT ────────────────────────────────────────────────────────────────
export default function PartyMenuApp() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [vegOnly, setVegOnly] = useState(false);
  const [spicyOnly, setSpicyOnly] = useState(false);
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState({}); // { itemId: qty }
  const [guests, setGuests] = useState(20);
  const [confirmed, setConfirmed] = useState(false);

  // Inject CSS once
  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = css;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);

  // Derived
  const allItems = MENU.flatMap((c) => c.items.map((i) => ({ ...i, categoryId: c.id, categoryColor: c.color })));

  const visibleCategories = activeCategory === "all" ? MENU : MENU.filter((c) => c.id === activeCategory);

  const filteredMenu = visibleCategories.map((cat) => ({
    ...cat,
    items: cat.items.filter((item) => {
      if (vegOnly && !item.veg) return false;
      if (spicyOnly && !item.spicy) return false;
      if (search && !item.name.toLowerCase().includes(search.toLowerCase()) && !item.desc.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    }),
  })).filter((cat) => cat.items.length > 0);

  const cartItems = Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const item = allItems.find((i) => i.id === id);
      return { ...item, qty };
    });

  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax = subtotal * 0.1;
  const total = subtotal + tax;
  const totalServes = cartItems.reduce((sum, i) => sum + i.serves * i.qty, 0);

  const toggleItem = (id) => {
    setCart((prev) => {
      const cur = prev[id] || 0;
      return { ...prev, [id]: cur > 0 ? 0 : 1 };
    });
  };

  const changeQty = (id, delta) => {
    setCart((prev) => {
      const next = Math.max(0, (prev[id] || 0) + delta);
      return { ...prev, [id]: next };
    });
  };

  const isSelected = (id) => (cart[id] || 0) > 0;

  return (
    <div className="app">
      {/* HERO */}
      <header className="hero">
        <div className="hero-eyebrow">🎉 Party Planner</div>
        <h1>Build Your<br />Perfect Menu</h1>
        <p>Browse our curated categories, pick your dishes, and we'll handle the rest. Food for everyone, stress for no one.</p>
        <div className="hero-stats">
          <div className="hero-stat"><strong>{allItems.length}</strong><span>Dishes Available</span></div>
          <div className="hero-stat"><strong>{MENU.length}</strong><span>Categories</span></div>
          <div className="hero-stat"><strong>{cartItems.length}</strong><span>Items Selected</span></div>
        </div>
      </header>

      {/* BODY */}
      <div className="body-wrap">
        {/* LEFT — MENU */}
        <main>
          {/* Guest counter */}
          <div className="guest-row">
            <span className="guest-icon">👥</span>
            <div className="guest-label">
              <strong>Guest Count</strong>
              Helps estimate serving quantities
            </div>
            <div className="guest-controls">
              <button className="qty-btn" onClick={() => setGuests((g) => Math.max(5, g - 5))}>−</button>
              <span className="guest-val">{guests}</span>
              <button className="qty-btn" onClick={() => setGuests((g) => g + 5)}>+</button>
            </div>
          </div>

          {/* Search */}
          <div className="search-wrap">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              placeholder="Search dishes…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Category tabs */}
          <div className="cat-tabs">
            <button
              className={`cat-tab ${activeCategory === "all" ? "active" : ""}`}
              onClick={() => setActiveCategory("all")}
            >
              ✨ All
            </button>
            {MENU.map((cat) => (
              <button
                key={cat.id}
                className={`cat-tab ${activeCategory === cat.id ? "active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.emoji} {cat.label}
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="filter-bar">
            <span className="filter-label">Filter:</span>
            <button
              className={`filter-chip ${vegOnly ? "active-veg" : ""}`}
              onClick={() => setVegOnly((v) => !v)}
            >
              🥦 Veg Only
            </button>
            <button
              className={`filter-chip ${spicyOnly ? "active-spicy" : ""}`}
              onClick={() => setSpicyOnly((v) => !v)}
            >
              🌶️ Spicy Only
            </button>
          </div>

          {/* Menu sections */}
          {filteredMenu.length === 0 ? (
            <div className="empty-cart" style={{ paddingTop: 60 }}>
              <div className="empty-cart-icon">🔍</div>
              <p>No dishes match your filters.<br />Try adjusting the search or filters above.</p>
            </div>
          ) : (
            filteredMenu.map((cat) => (
              <div key={cat.id}>
                <div className="section-heading">
                  <span className="section-dot" style={{ background: cat.color }} />
                  <h2>{cat.emoji} {cat.label}</h2>
                </div>
                <div className="menu-grid">
                  {cat.items.map((item) => {
                    const sel = isSelected(item.id);
                    const qty = cart[item.id] || 0;
                    return (
                      <div
                        key={item.id}
                        className={`menu-card ${sel ? "selected" : ""}`}
                        style={{ "--card-accent": cat.color }}
                        onClick={() => !sel && toggleItem(item.id)}
                      >
                        <div className="card-top">
                          <span className="card-name">{item.name}</span>
                          <div
                            className={`card-check ${sel ? "checked" : ""}`}
                            style={sel ? { background: cat.color, borderColor: cat.color } : {}}
                            onClick={(e) => { e.stopPropagation(); toggleItem(item.id); }}
                          >
                            {sel ? "✓" : ""}
                          </div>
                        </div>
                        <p className="card-desc">{item.desc}</p>
                        <div className="card-footer">
                          <span className="card-price">{formatPrice(item.price)}</span>
                          <div className="card-badges">
                            <span className="badge badge-serves">Serves {item.serves}</span>
                            {item.veg && <span className="badge badge-veg">Veg</span>}
                            {item.spicy && <span className="badge badge-spicy">Spicy</span>}
                          </div>
                        </div>
                        {sel && (
                          <div className="qty-row" onClick={(e) => e.stopPropagation()}>
                            <span className="qty-label">Quantity</span>
                            <button className="qty-btn" onClick={() => changeQty(item.id, -1)}>−</button>
                            <span className="qty-val">{qty}</span>
                            <button className="qty-btn" onClick={() => changeQty(item.id, 1)}>+</button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </main>

        {/* SIDEBAR — ORDER SUMMARY */}
        <aside className="sidebar">
          <div className="sidebar-card">
            <div className="sidebar-header">
              <h3>🛒 Your Order</h3>
              <p>{cartItems.length} item{cartItems.length !== 1 ? "s" : ""} selected for {guests} guests</p>
            </div>
            <div className="sidebar-body">
              {cartItems.length === 0 ? (
                <div className="empty-cart">
                  <div className="empty-cart-icon">🍽️</div>
                  <p>No dishes added yet.<br />Browse the menu and tap a card to add!</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="order-item">
                    <div>
                      <div className="oi-name">{item.name}</div>
                      <div className="oi-meta">Qty {item.qty} · Serves {item.serves * item.qty}</div>
                    </div>
                    <div className="oi-right">
                      <div className="oi-price">{formatPrice(item.price * item.qty)}</div>
                      <button className="oi-remove" onClick={() => toggleItem(item.id)}>Remove</button>
                    </div>
                  </div>
                ))
              )}
            </div>
            {cartItems.length > 0 && (
              <div className="sidebar-footer">
                <div className="total-row">
                  <span className="total-label">Subtotal</span>
                  <span className="total-val">{formatPrice(subtotal)}</span>
                </div>
                <div className="total-row">
                  <span className="total-label">Tax (10%)</span>
                  <span className="total-val">{formatPrice(tax)}</span>
                </div>
                <div className="total-grand">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <button className="btn-confirm" onClick={() => setConfirmed(true)}>
                  Confirm Order →
                </button>
                <div className="serves-info">
                  <span className="serves-dot" />
                  Estimated {totalServes} servings for {guests} guests
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* CONFIRMATION MODAL */}
      {confirmed && (
        <div className="modal-overlay" onClick={() => setConfirmed(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">🎉</div>
            <h2>Order Confirmed!</h2>
            <p>Your party menu has been locked in. Time to celebrate — your guests are going to love it.</p>
            <div className="modal-items">
              {cartItems.map((item) => (
                <div key={item.id} className="modal-item">
                  <span>{item.name} ×{item.qty}</span>
                  <span>{formatPrice(item.price * item.qty)}</span>
                </div>
              ))}
              <div className="modal-item" style={{ paddingTop: 10, marginTop: 6, borderTop: "1px solid rgba(255,255,255,0.08)", color: "var(--text)", fontWeight: 600 }}>
                <span>Total</span>
                <span style={{ color: "#c084fc" }}>{formatPrice(total)}</span>
              </div>
            </div>
            <button className="btn-done" onClick={() => { setConfirmed(false); setCart({}); }}>
              Start New Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
