/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { 
  Menu, 
  ShoppingBag, 
  Search, 
  Home as HomeIcon, 
  LayoutGrid, 
  Heart, 
  User, 
  Plus, 
  Minus, 
  Trash2, 
  ChevronRight, 
  ChevronDown,
  Instagram,
  Facebook,
  Mail,
  Lock,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PRODUCTS } from './constants';
import { View, Product, CartItem } from './types';

// --- Shared Components ---

const Header = ({ currentView, setView, cartCount }: { currentView: View, setView: (v: View) => void, cartCount: number }) => (
  <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-surface-container-highest h-20 flex justify-between items-center px-4 md:px-margin-edge">
    <div className="flex items-center gap-4">
      <button className="hover:opacity-70 transition-opacity">
        <Menu size={24} strokeWidth={1.5} />
      </button>
      <div className="hidden md:flex gap-8 ml-8">
        <button 
          onClick={() => setView('home')}
          className={`text-[12px] font-semibold tracking-widest uppercase transition-colors ${currentView === 'home' ? 'text-primary border-b border-primary' : 'text-secondary hover:text-primary'}`}
        >
          Home
        </button>
        <button 
          onClick={() => setView('shop')}
          className={`text-[12px] font-semibold tracking-widest uppercase transition-colors ${currentView === 'shop' ? 'text-primary border-b border-primary' : 'text-secondary hover:text-primary'}`}
        >
          Collections
        </button>
      </div>
    </div>
    
    <div className="absolute left-1/2 -translate-x-1/2 cursor-pointer" onClick={() => setView('home')}>
      <h1 className="font-serif text-2xl md:text-3xl font-bold tracking-[0.3em] uppercase whitespace-nowrap">First Line</h1>
    </div>

    <div className="flex items-center gap-4 md:gap-6">
      <button className="hidden md:block hover:opacity-70 transition-opacity">
        <Search size={22} strokeWidth={1.5} />
      </button>
      <button 
        onClick={() => setView('cart')}
        className="relative hover:opacity-70 transition-opacity"
      >
        <ShoppingBag size={24} strokeWidth={1.5} />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-primary text-on-primary text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-primary text-on-primary py-24 px-4 md:px-margin-edge mt-section-gap">
    <div className="max-w-7xl mx-auto flex flex-col gap-16">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-5">
          <h2 className="font-serif text-3xl font-bold tracking-[0.3em] mb-8 uppercase">First Line</h2>
          <p className="text-surface-container-high/60 max-w-sm leading-relaxed text-sm lg:text-base">
            Defining the contemporary silhouette through minimalist precision and artisanal quality. Our commitment to luxury is found in the details that most overlook.
          </p>
        </div>
        <div className="md:col-span-3">
          <h4 className="text-[12px] font-semibold tracking-[0.2em] mb-8 text-on-primary uppercase">Assistance</h4>
          <ul className="flex flex-col gap-4 text-surface-container-high/60 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Store Locator</a></li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <h4 className="text-[12px] font-semibold tracking-[0.2em] mb-8 text-on-primary uppercase">Editorial</h4>
          <p className="text-surface-container-high/60 text-sm mb-6">Stay informed about our latest collections and exclusive invites.</p>
          <div className="flex border-b border-on-primary/20 pb-2">
            <input 
              type="email" 
              placeholder="YOUR EMAIL" 
              className="bg-transparent border-none focus:ring-0 text-white w-full text-xs tracking-widest placeholder:text-on-primary/30"
            />
            <button className="text-[12px] font-semibold tracking-widest px-4 hover:opacity-70 uppercase">Join</button>
          </div>
        </div>
      </div>
      
      <div className="pt-12 border-t border-on-primary/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] tracking-[0.3em] uppercase text-on-primary/40">
        <p>© 2026 FIRST LINE. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8">
          <span>MADE IN ITALY</span>
          <span>DESIGNED FOR THE DISCERNING</span>
        </div>
      </div>
    </div>
  </footer>
);

const BottomNav = ({ setView, currentView }: { setView: (v: View) => void, currentView: View }) => (
  <nav className="md:hidden fixed bottom-0 w-full z-50 bg-surface border-t border-surface-container-highest flex justify-around items-center h-16 px-4">
    <button 
      onClick={() => setView('home')}
      className={`flex flex-col items-center justify-center gap-1 ${currentView === 'home' ? 'text-primary' : 'text-secondary'}`}
    >
      <HomeIcon size={20} fill={currentView === 'home' ? 'currentColor' : 'none'} strokeWidth={1.5} />
      <span className="text-[10px] font-bold tracking-widest">HOME</span>
    </button>
    <button 
      onClick={() => setView('shop')}
      className={`flex flex-col items-center justify-center gap-1 ${currentView === 'shop' ? 'text-primary' : 'text-secondary'}`}
    >
      <LayoutGrid size={20} fill={currentView === 'shop' ? 'currentColor' : 'none'} strokeWidth={1.5} />
      <span className="text-[10px] font-bold tracking-widest">SHOP</span>
    </button>
    <button 
      onClick={() => setView('cart')}
      className={`flex flex-col items-center justify-center gap-1 ${currentView === 'cart' ? 'text-primary' : 'text-secondary'}`}
    >
      <ShoppingBag size={20} fill={currentView === 'cart' ? 'currentColor' : 'none'} strokeWidth={1.5} />
      <span className="text-[10px] font-bold tracking-widest">CART</span>
    </button>
    <button className="flex flex-col items-center justify-center gap-1 text-secondary">
      <User size={20} strokeWidth={1.5} />
      <span className="text-[10px] font-bold tracking-widest">ACCOUNT</span>
    </button>
  </nav>
);

// --- Page Views ---

const HomeView = ({ onSelectProduct, setView }: { onSelectProduct: (p: Product) => void, setView: (v: View) => void }) => {
  const newArrivals = PRODUCTS.slice(0, 4);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[90vh] w-full flex items-center overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuBJMiZvLVnZoh-ZWvBStqZdukI8cjwfk4yUs5Pm7-FqpEkDY_bIMClr0s54jvwa7V7DbF5gVcv5fWY4sI5LUMk9BfBAkAUVs8JKzC2K8mDt0wf7_bB9F-m39gVwxpdVbGaoW3CWO6ewhsiduwezHUefy1d59AN_1JkuK4ILMly2IEWOUtwdPZIgdW8PEzzeNoRAc03pqKYwEqwQnAGg-0csCj_lPKMR6T9AmW7dt9nfN7VHsnMJarofmCf4rsx3dEja_YYzs9yRhfMC')` }}
        >
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>
        
        <div className="relative z-10 px-4 md:px-margin-edge w-full max-w-7xl mx-auto text-white">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="max-w-2xl"
          >
            <p className="text-[12px] font-bold tracking-[0.4em] uppercase mb-4 text-white/90">New Season</p>
            <h1 
              className="text-left italic text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight no-underline"
              style={{ fontFamily: 'Arial' }}
            >
              Summer <br /> Collection <br /> 2026
            </h1>
            <button 
              onClick={() => setView('shop')}
              className="bg-white text-primary px-12 py-5 text-[12px] font-bold tracking-[0.2em] uppercase hover:bg-primary hover:text-white transition-all duration-500"
            >
              Shop Now
            </button>
          </motion.div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-section-gap px-4 md:px-margin-edge max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="font-serif text-4xl mb-4">New Arrivals</h2>
            <p className="text-secondary">Curated pieces for the contemporary wardrobe.</p>
          </div>
          <button 
            onClick={() => setView('shop')}
            className="text-[12px] font-bold tracking-widest border-b border-primary pb-1 hover:text-secondary hover:border-secondary transition-colors uppercase"
          >
            View All
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Feature Card */}
          <div className="md:col-span-8 lg:col-span-5 group cursor-pointer" onClick={() => onSelectProduct(newArrivals[0])}>
            <div className="aspect-3-4 overflow-hidden mb-6 bg-surface-container">
              <img 
                src={newArrivals[0].image} 
                alt={newArrivals[0].name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-bold tracking-widest text-secondary uppercase mb-1">{newArrivals[0].category}</p>
                <h3 className="font-serif text-2xl uppercase tracking-tighter">{newArrivals[0].name}</h3>
              </div>
              <span className="text-lg">${newArrivals[0].price}</span>
            </div>
          </div>

          {/* Secondary Stack */}
          <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-12">
            {newArrivals.slice(1, 3).map(product => (
              <div key={product.id} className="group cursor-pointer" onClick={() => onSelectProduct(product)}>
                <div className="aspect-square overflow-hidden mb-4 bg-surface-container">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex justify-between">
                  <div>
                    <p className="text-[10px] font-bold tracking-widest text-secondary uppercase mb-1">{product.category}</p>
                    <h3 className="text-sm font-bold uppercase tracking-tight">{product.name}</h3>
                  </div>
                  <span className="text-sm text-secondary">${product.price}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Third Feature Card */}
          <div className="md:col-span-12 lg:col-span-4 group cursor-pointer" onClick={() => onSelectProduct(newArrivals[3])}>
            <div className="aspect-3-4 overflow-hidden mb-6 bg-surface-container">
              <img 
                src={newArrivals[3].image} 
                alt={newArrivals[3].name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-bold tracking-widest text-secondary uppercase mb-1">{newArrivals[3].category}</p>
                <h3 className="font-serif text-2xl uppercase tracking-tighter">{newArrivals[3].name}</h3>
              </div>
              <span className="text-lg">${newArrivals[3].price}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-surface-container-low py-section-gap overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-margin-edge">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <h2 className="text-[12px] font-bold tracking-[0.4em] text-secondary mb-6 uppercase">Our Philosophy</h2>
              <h3 className="font-serif text-5xl md:text-6xl mb-8 leading-[1.1]">The Art of <br /> Restraint</h3>
              <p className="text-lg text-secondary mb-10 leading-relaxed max-w-lg">
                First Line is founded on the belief that luxury is found in the details that most overlook. We prioritize exceptional materials and precision tailoring over transient trends, creating a timeless wardrobe for those who seek quality over quantity.
              </p>
              <button className="bg-primary text-on-primary px-10 py-4 text-[12px] font-bold tracking-widest hover:bg-secondary transition-colors uppercase">
                Read Our Story
              </button>
            </div>
            <div className="lg:col-span-7 flex justify-end order-1 lg:order-2">
              <div className="relative w-full max-w-2xl">
                <div className="aspect-3-4 bg-surface-container-highest overflow-hidden">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDn3-SZT9JRXvjhDrWnozi2RQjqOzOIyxIKtej7_C81Jyg3FT7W8SP5kz0BOm0Su2QLNHxNI1VVFns2VbezHVjr_V0TQwo6JsBYqnTMVgrEPfrpBDk9FslF0ITN_9tuPAHoJ2N_hT99TUqydAiN_KUg7YANskJ5PTZabh7C8Nz61_olq9W6CU1iuNmW4I09yck-1pCIl_NAoMMUq31spFZDEewXPlcafXoWtC1R0FB_cjvxg-IdTLvQHDXTiKTHBNX9aTH9YYTJ1tlF" 
                    alt="Craftsmanship" 
                    className="w-full h-full object-cover grayscale brightness-90 hover:brightness-100 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-section-gap px-4 md:px-margin-edge text-center bg-surface">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl mb-6">Stay Connected</h2>
          <p className="text-secondary mb-12">Subscribe for early access to our seasonal drops and editorial insights.</p>
          <div className="flex border-b border-primary max-w-md mx-auto focus-within:border-gold transition-colors">
            <input 
              type="email" 
              placeholder="YOUR EMAIL" 
              className="bg-transparent border-none focus:ring-0 flex-grow py-4 text-xs font-bold tracking-widest"
            />
            <button className="text-[12px] font-bold py-4 px-6 hover:opacity-70 transition-opacity uppercase">Join</button>
          </div>
        </div>
      </section>
    </div>
  );
};

const ShopView = ({ onSelectProduct }: { onSelectProduct: (p: Product) => void }) => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Outerwear', 'Dresses', 'Tops', 'Accessories', 'Footwear'];

  const filteredProducts = filter === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === filter);

  return (
    <div className="pt-24 min-h-screen px-4 md:px-margin-edge max-w-7xl mx-auto">
      <div className="mb-12">
        <h2 className="font-serif text-5xl md:text-6xl mb-6 uppercase tracking-tighter">New Collection</h2>
        <p className="text-lg text-secondary max-w-2xl leading-relaxed">
          Contemporary designs defined by simplicity and boldness. Meticulously crafted for the minimal wardrobe.
        </p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-surface-container-highest pb-4 mb-12 overflow-x-auto">
        <div className="flex gap-8 mb-6 md:mb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-[12px] font-bold tracking-widest uppercase transition-colors whitespace-nowrap ${filter === cat ? 'text-primary border-b-2 border-primary pb-2' : 'text-secondary hover:text-primary pb-2'}`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 text-secondary hover:text-primary cursor-pointer transition-colors pb-2">
          <span className="text-[12px] font-bold tracking-widest uppercase">Sort By</span>
          <ChevronDown size={14} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-y-24 gap-x-8">
        {filteredProducts.map((product) => (
          <motion.div 
            layout
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            key={product.id} 
            className="group cursor-pointer" 
            onClick={() => onSelectProduct(product)}
          >
            <div className="aspect-3-4 overflow-hidden mb-6 bg-surface-container relative">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <button className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                <Plus size={18} strokeWidth={2} />
              </button>
            </div>
            <div className="flex justify-between items-start">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-secondary uppercase mb-1 tracking-widest">{product.category}</span>
                <h3 className="text-sm font-bold uppercase tracking-tight">{product.name}</h3>
              </div>
              <span className="text-sm font-bold text-primary">${product.price}</span>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="flex justify-center mt-24 mb-12">
        <button className="px-12 py-5 bg-primary text-on-primary text-[12px] font-bold tracking-[0.2em] uppercase hover:bg-secondary transition-colors duration-300">
          Load More Products
        </button>
      </div>
    </div>
  );
};

const ProductDetailView = ({ product, onAddToCart, setView }: { product: Product, onAddToCart: (p: Product, s: string, c: string) => void, setView: (v: View) => void }) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || '#FFFFFF');

  return (
    <div className="pt-24 min-h-screen px-4 md:px-margin-edge max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Images */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="aspect-3-4 bg-surface-container overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-3-4 bg-surface-container-high overflow-hidden opacity-50 hover:opacity-100 transition-opacity">
               <img src={product.image} alt="alt detail" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
            </div>
            <div className="aspect-3-4 bg-surface-container-high overflow-hidden opacity-50 hover:opacity-100 transition-opacity">
               <img src={product.image} alt="alt detail" className="w-full h-full object-cover blur-[2px]" referrerPolicy="no-referrer" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-5 flex flex-col sticky top-24 h-fit">
          <nav className="mb-6 flex items-center gap-2 text-secondary text-[11px] font-bold tracking-widest uppercase">
            <button onClick={() => setView('shop')} className="hover:text-primary transition-colors">Shop</button>
            <span className="text-[10px] opacity-30">/</span>
            <span>{product.category}</span>
          </nav>
          
          <h2 className="font-serif text-4xl lg:text-5xl mb-4 leading-tight uppercase tracking-tight">{product.name}</h2>
          <p className="text-2xl mb-8">${product.price}</p>
          
          <div className="h-px bg-surface-container-highest mb-8" />
          
          <div className="mb-8">
            <p className="text-secondary leading-relaxed text-base lg:text-lg">
              {product.description || "A structural masterpiece crafted for timeless elegance. Defining the contemporary silhouette through minimalist precision and artisanal quality."}
            </p>
          </div>

          <div className="mb-8">
            <span className="text-[11px] font-bold uppercase tracking-widest block mb-4">Color</span>
            <div className="flex gap-4">
              {product.colors?.map(color => (
                <button 
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 flex items-center justify-center p-0.5 border ${selectedColor === color ? 'border-primary ring-1 ring-primary/20 ring-offset-2' : 'border-surface-container-highest hover:border-secondary'}`}
                >
                  <div className="w-full h-full" style={{ backgroundColor: color }} />
                </button>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[11px] font-bold uppercase tracking-widest">Size</span>
              <button className="text-[11px] font-bold uppercase underline text-secondary hover:text-primary transition-colors">Size Guide</button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.sizes?.map(size => (
                <button 
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`border py-3 text-[12px] font-bold transition-all duration-300 ${selectedSize === size ? 'border-primary bg-primary text-on-primary' : 'border-surface-container-highest text-secondary hover:border-primary hover:text-primary'}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <button 
              onClick={() => onAddToCart(product, selectedSize, selectedColor)}
              className="w-full bg-primary text-on-primary py-5 text-[12px] font-bold tracking-[0.2em] uppercase hover:bg-secondary transition-colors duration-300 transform active:scale-[0.98]"
            >
              Add To Bag
            </button>
            <button className="w-full border border-surface-container-highest py-5 text-[12px] font-bold tracking-[0.2em] uppercase hover:border-primary transition-colors flex items-center justify-center gap-2">
              <Heart size={16} strokeWidth={2} />
              Add To Wishlist
            </button>
          </div>

          <div className="mt-16 space-y-6">
            <details className="group border-b border-surface-container-highest pb-4 cursor-pointer" open>
              <summary className="list-none flex justify-between items-center text-[11px] font-bold uppercase tracking-widest py-2">
                Composition & Care
                <ChevronDown size={14} className="group-open:rotate-180 transition-transform" />
              </summary>
              <div className="pt-4 text-sm text-secondary leading-relaxed">
                <p>Outer: 100% Traceable Wool <br /> Lining: 100% Cupro Silk</p>
                <p className="mt-2">Professional dry clean only. Fabric may show natural variations due to artisanal weaving processes.</p>
              </div>
            </details>
            <details className="group border-b border-surface-container-highest pb-4 cursor-pointer">
              <summary className="list-none flex justify-between items-center text-[11px] font-bold uppercase tracking-widest py-2">
                Shipping & Returns
                <ChevronDown size={14} className="group-open:rotate-180 transition-transform" />
              </summary>
              <div className="pt-4 text-sm text-secondary leading-relaxed">
                <p>Complimentary express shipping on orders over $500. Returns accepted within 14 days of delivery in original condition.</p>
              </div>
            </details>
          </div>
        </div>
      </div>

      <div className="md:hidden fixed bottom-16 left-0 w-full p-4 bg-surface/90 backdrop-blur-md border-t border-surface-container-highest z-40">
        <button 
          onClick={() => onAddToCart(product, selectedSize, selectedColor)}
          className="w-full bg-primary text-on-primary py-4 text-[12px] font-bold tracking-[0.2em] uppercase shadow-xl"
        >
          Add To Bag — ${product.price}
        </button>
      </div>
    </div>
  );
};

const CartView = ({ items, onUpdateQty, onRemove, setView }: { items: CartItem[], onUpdateQty: (id: string, delta: number) => void, onRemove: (id: string) => void, setView: (v: View) => void }) => {
  const subtotal = useMemo(() => items.reduce((acc, item) => acc + (item.price * item.quantity), 0), [items]);
  const shipping = subtotal > 500 ? 0 : 25;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <div className="pt-24 min-h-screen px-4 md:px-margin-edge max-w-7xl mx-auto">
      <div className="mb-12 border-b border-surface-container-highest pb-8">
        <h2 className="font-serif text-5xl md:text-6xl uppercase tracking-tighter">Shopping Bag</h2>
        <p className="text-secondary mt-4">You have {items.length} item{items.length === 1 ? '' : 's'} in your bag</p>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center py-24 text-center">
          <ShoppingBag size={64} strokeWidth={1} className="text-surface-container-highest mb-8" />
          <h3 className="font-serif text-3xl mb-4">Your bag is empty</h3>
          <p className="text-secondary mb-12">Discover our new arrivals to start your journey.</p>
          <button 
            onClick={() => setView('shop')}
            className="bg-primary text-on-primary px-12 py-5 text-[12px] font-bold tracking-widest uppercase hover:bg-secondary transition-all"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* List */}
          <div className="lg:col-span-8 flex flex-col gap-12">
            {items.map((item) => (
              <div key={item.id} className="flex flex-col md:flex-row gap-8 pb-12 border-b border-surface-container-highest group">
                <div className="w-full md:w-48 aspect-3-4 bg-surface-container overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-grow flex flex-col justify-between py-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-bold text-secondary tracking-widest uppercase mb-1 block">
                        {item.subCategory || item.category}
                      </span>
                      <h3 className="font-serif text-2xl uppercase tracking-tight">{item.name}</h3>
                      <p className="text-sm text-secondary mt-2">
                        Size: {item.selectedSize} | Color: {item.selectedColor === '#FFFFFF' ? 'Ivory' : item.selectedColor === '#000000' ? 'Black' : 'Custom'}
                      </p>
                    </div>
                    <span className="text-2xl">${item.price}</span>
                  </div>
                  
                  <div className="flex items-center justify-between mt-12 md:mt-0">
                    <div className="flex items-center border border-surface-container-highest p-1 bg-white">
                      <button 
                        onClick={() => onUpdateQty(item.id, -1)}
                        className="p-2 hover:bg-surface-container group/btn transition-colors disabled:opacity-30"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-6 font-bold text-sm min-w-[50px] text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQty(item.id, 1)}
                        className="p-2 hover:bg-surface-container group/btn transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="flex items-center gap-2 text-secondary hover:text-primary transition-colors text-[10px] font-bold tracking-widest uppercase"
                    >
                      <Trash2 size={16} strokeWidth={1.5} />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary Sidebar */}
          <aside className="lg:col-span-4">
            <div className="bg-surface-container-low p-8 border border-surface-container-highest sticky top-32">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase mb-12 border-b border-surface-container-highest pb-4">Order Summary</h3>
              <div className="space-y-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-secondary">Subtotal</span>
                  <span className="font-bold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Shipping</span>
                  <span className="font-bold">{shipping > 0 ? `$${shipping.toFixed(2)}` : 'FREE'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Estimated Tax</span>
                  <span className="font-bold">${tax.toFixed(2)}</span>
                </div>
                <div className="pt-8 mt-12 border-t border-surface-container-highest">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs font-bold tracking-widest uppercase">Order Total</span>
                    <span className="font-serif text-3xl font-bold">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-12 space-y-4">
                <button className="w-full bg-primary text-on-primary py-5 text-[11px] font-bold tracking-[0.3em] uppercase hover:bg-secondary transition-all flex items-center justify-center gap-2">
                  Proceed to Checkout
                  <ArrowRight size={14} />
                </button>
                <div className="flex items-center justify-center gap-2 opacity-40 py-4">
                  <Lock size={12} strokeWidth={2} />
                  <span className="text-[10px] font-bold tracking-widest uppercase">Secure Checkout Guaranteed</span>
                </div>
              </div>

              <div className="mt-12 pt-12 border-t border-surface-container-highest">
                 <p className="text-[10px] font-bold text-secondary tracking-widest uppercase mb-6 text-center">Accepted Payments</p>
                 <div className="flex justify-center gap-6 opacity-30 grayscale items-center">
                    <div className="w-8 h-5 bg-secondary-container rounded-sm" />
                    <div className="w-8 h-5 bg-secondary-container rounded-sm" />
                    <div className="w-8 h-5 bg-secondary-container rounded-sm" />
                    <div className="w-8 h-5 bg-secondary-container rounded-sm" />
                 </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [currentView, setView] = useState<View>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setView('detail');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const addToCart = (product: Product, size: string, color: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          item.id === product.id && item.selectedSize === size 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...product, quantity: 1, selectedSize: size, selectedColor: color }];
    });
    setView('cart');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const updateCartQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotalItems = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);

  return (
    <div className="min-h-screen pb-16 md:pb-0 overflow-x-hidden">
      <Header currentView={currentView} setView={setView} cartCount={cartTotalItems} />
      
      <main className="w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView + (selectedProduct?.id || '')}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            {currentView === 'home' && (
              <HomeView onSelectProduct={handleSelectProduct} setView={setView} />
            )}
            {currentView === 'shop' && (
              <ShopView onSelectProduct={handleSelectProduct} />
            )}
            {currentView === 'detail' && selectedProduct && (
              <ProductDetailView 
                product={selectedProduct} 
                onAddToCart={addToCart} 
                setView={setView}
              />
            )}
            {currentView === 'cart' && (
              <CartView 
                items={cart} 
                onUpdateQty={updateCartQty} 
                onRemove={removeFromCart} 
                setView={setView}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <BottomNav setView={setView} currentView={currentView} />
    </div>
  );
}
