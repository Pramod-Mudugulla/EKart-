import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';
import { apiService } from '../utils/apiService';
import { Search, SlidersHorizontal, ArrowRight, Sparkles, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const ProductCatalog: React.FC = () => {
  const { addToCart, setView, setSelectedProduct, showToast, cart } = useApp();
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProducts, setActiveProducts] = useState<Product[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [loading, setLoading] = useState(false);
  
  const suggestionsRef = useRef<HTMLDivElement>(null);

  // Fetch products on mount
  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const data = await apiService.getAllProducts();
        setProducts(data);
        setActiveProducts(data);
      } catch (e: any) {
        showToast(e.message || 'Failed to fetch catalog', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // Filter products on query, brand, or category changes
  const executeFilterSearch = (queryStr: string = searchQuery, brandVal: string | null = selectedBrand, catVal: string | null = selectedCategory) => {
    let filtered = [...products];

    if (queryStr.trim() !== '') {
      const normalizedQuery = queryStr.toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(normalizedQuery) || 
        p.brand.toLowerCase().includes(normalizedQuery)
      );
    }

    if (brandVal) {
      filtered = filtered.filter(p => p.brand.toLowerCase() === brandVal.toLowerCase());
    }

    if (catVal) {
      filtered = filtered.filter(p => p.category.toLowerCase() === catVal.toLowerCase());
    }

    setActiveProducts(filtered);
    setIsTyping(false);
  };

  // Autocomplete Suggestions logic
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSuggestions([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const matches: string[] = [];
    
    products.forEach(p => {
      if (p.name.toLowerCase().includes(query) && !matches.includes(p.name)) {
        matches.push(p.name);
      }
      if (p.brand.toLowerCase().includes(query) && !matches.includes(p.brand)) {
        matches.push(p.brand);
      }
    });

    setSuggestions(matches.slice(0, 6)); // limit to top 6
  }, [searchQuery, products]);

  // Handle outside clicks to close suggestion box
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(e.target as Node)) {
        setIsTyping(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSuggestionClick = (val: string) => {
    setSearchQuery(val);
    setSuggestions([]);
    executeFilterSearch(val);
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeFilterSearch();
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedBrand(null);
    setSelectedCategory(null);
    setActiveProducts(products);
    setIsTyping(false);
  };

  const categories: string[] = Array.from(new Set(products.map(p => p.category))) as string[];
  const brands: string[] = Array.from(new Set(products.map(p => p.brand))) as string[];

  return (
    <div className="flex-1 bg-white flex flex-col font-sans">
      
      {/* Title Hero area */}
      <div className="bg-zinc-50 border-b border-zinc-100 py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-orange-500">EKART ELITE CATALOG</span>
            <h1 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-zinc-950 leading-none">THE COLLECTION</h1>
            <p className="text-zinc-500 text-sm max-w-md font-light">
              Pristine geometric silhouettes housing premium grade components. Filter by specifications or search brand tags natively.
            </p>
          </div>

          {/* Dynamic Categories Segment Switcher */}
          <div className="flex flex-wrap gap-1.5 bg-zinc-100 p-1 rounded-sm border border-zinc-200">
            <button
              onClick={() => { setSelectedCategory(null); executeFilterSearch(searchQuery, selectedBrand, null); }}
              className={`px-3 py-1.5 rounded-sm text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                selectedCategory === null ? 'bg-zinc-950 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-950'
              }`}
            >
              All Items
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => { setSelectedCategory(cat); executeFilterSearch(searchQuery, selectedBrand, cat); }}
                className={`px-3 py-1.5 rounded-sm text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === cat ? 'bg-zinc-950 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-950'
                }`}
              >
                {cat.split(' - ')[1] || cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Filter and Search Panels (3cols) */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Autocomplete Search input */}
          <div className="space-y-1.5 relative">
            <label className="block text-[11px] font-bold uppercase tracking-widest text-zinc-400">Search Products</label>
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onFocus={() => setIsTyping(true)}
                onChange={(e) => { setSearchQuery(e.target.value); setIsTyping(true); }}
                onKeyDown={handleSearchKeyPress}
                placeholder="Search by brand or name..."
                className="w-full pl-10 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm text-xs font-medium text-zinc-900 focus:outline-none focus:border-zinc-950 focus:bg-white transition-all placeholder:text-zinc-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => { setSearchQuery(''); executeFilterSearch('', selectedBrand, selectedCategory); }}
                  className="absolute right-3 top-3.5 text-[10px] font-mono hover:text-zinc-950 text-zinc-400 uppercase tracking-wider font-semibold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Auto Suggestions Popover dropdown */}
            <AnimatePresence>
              {isTyping && suggestions.length > 0 && (
                <motion.div
                  ref={suggestionsRef}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute left-0 right-0 mt-1.5 bg-white border border-zinc-200 rounded-sm shadow-xl z-20 overflow-hidden text-xs"
                >
                  <div className="px-3 py-1.5 bg-zinc-50 border-b border-zinc-100 text-[10px] font-bold font-mono text-zinc-400 uppercase tracking-widest">
                    Matching Recommendations
                  </div>
                  <ul>
                    {suggestions.map((item, idx) => (
                      <li key={idx}>
                        <button
                          type="button"
                          onClick={() => handleSuggestionClick(item)}
                          className="w-full text-left px-4 py-2 hover:bg-zinc-50 text-zinc-700 hover:text-black font-medium border-b border-zinc-50 last:border-b-0 flex items-center justify-between"
                        >
                          <span>{item}</span>
                          <ArrowRight className="w-3 h-3 text-zinc-300" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick specs selection */}
          <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-sm space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-black uppercase tracking-wider text-zinc-800 flex items-center gap-1.5">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Refine Brand
              </span>
              {(selectedBrand || selectedCategory || searchQuery) && (
                <button
                  onClick={handleResetFilters}
                  className="text-[10px] font-mono text-zinc-500 hover:text-zinc-950 underline uppercase tracking-wider font-bold"
                >
                  Reset All
                </button>
              )}
            </div>

            <div className="space-y-1">
              <button
                onClick={() => { setSelectedBrand(null); executeFilterSearch(searchQuery, null, selectedCategory); }}
                className={`w-full text-left py-1.5 px-2 rounded-sm font-mono text-xs uppercase tracking-wide flex items-center justify-between ${
                  selectedBrand === null ? 'font-bold text-zinc-950 bg-zinc-200/50' : 'text-zinc-500 hover:text-zinc-950'
                }`}
              >
                <span>All Brands</span>
                <span className="text-[10px] text-zinc-400">({products.length})</span>
              </button>

              {brands.map(br => {
                const count = products.filter(p => p.brand === br).length;
                return (
                  <button
                    key={br}
                    onClick={() => { setSelectedBrand(br); executeFilterSearch(searchQuery, br, selectedCategory); }}
                    className={`w-full text-left py-1.5 px-2 rounded-sm font-mono text-xs uppercase tracking-wide flex items-center justify-between ${
                      selectedBrand === br ? 'font-bold text-zinc-950 bg-zinc-200' : 'text-zinc-500 hover:text-zinc-950'
                    }`}
                  >
                    <span>{br}</span>
                    <span className="text-[10px] text-zinc-400">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Side: Product Cards Grid (9cols) */}
        <div className="lg:col-span-9 flex flex-col">
          {loading ? (
            <div className="flex-1 flex flex-col items-center justify-center py-20 space-y-3">
              <div className="w-10 h-10 border-2 border-zinc-300 border-t-zinc-950 animate-spin rounded-full" />
              <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest">Loading Catalog...</p>
            </div>
          ) : activeProducts.length === 0 ? (
            <div className="flex-1 border border-dashed border-zinc-200 rounded-sm bg-zinc-50 flex flex-col items-center justify-center p-8 text-center min-h-[350px]">
              <span className="text-2xl font-black uppercase tracking-tight text-zinc-950 font-sans mb-3 block">No products available</span>
              <p className="text-zinc-500 text-xs max-w-sm font-light leading-relaxed mb-6">
                No articles matching your search tags find in stock. Please try adjusting your filter matrix parameters or click Reset.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-6 py-2.5 bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider rounded-sm hover:bg-zinc-800 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {activeProducts.map((p) => {
                const isAlreadyInCart = cart.some(item => item.product.productId === p.productId);
                
                return (
                  <motion.div
                    layout
                    key={p.productId}
                    className="group bg-white border border-zinc-200 rounded-sm overflow-hidden shadow-sm hover:border-zinc-400 hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    {/* Media Card */}
                    <div 
                      onClick={() => { setSelectedProduct(p); setView('product-detail'); }}
                      className="relative bg-zinc-50 aspect-[4/3] overflow-hidden cursor-pointer border-b border-zinc-100"
                    >
                      <img
                        referrerPolicy="no-referrer"
                        src={p.image || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600"}
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      
                      {/* Premium category tag overlay */}
                      <span className="absolute bottom-3 left-3 px-2 py-1 bg-zinc-950 rounded-sm text-[9px] font-mono font-bold tracking-wider uppercase text-zinc-100">
                        {p.category.split(' - ')[1] || p.category}
                      </span>

                      {/* Brand Label */}
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-white border border-zinc-250 text-black text-[9px] font-bold font-mono tracking-wider uppercase rounded-sm shadow-sm">
                        {p.brand}
                      </span>
                    </div>

                    {/* Card Specs Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div 
                        onClick={() => { setSelectedProduct(p); setView('product-detail'); }}
                        className="cursor-pointer space-y-1"
                      >
                        <h4 className="font-bold text-zinc-950 group-hover:text-zinc-600 transition-colors uppercase tracking-tight font-sans text-sm line-clamp-1">
                          {p.name}
                        </h4>
                        <p className="text-zinc-500 text-[11px] font-light leading-relaxed line-clamp-2">
                          {p.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="font-mono text-xs font-bold text-zinc-950">
                          Rs. {p.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>

                        <button
                          type="button"
                          onClick={() => addToCart(p.productId, 1)}
                          className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-sm transition-all cursor-pointer flex items-center gap-1.5 ${
                            isAlreadyInCart 
                              ? 'bg-zinc-100 border border-zinc-200 text-zinc-400 hover:bg-zinc-200 hover:text-zinc-500'
                              : 'bg-zinc-950 text-white hover:bg-zinc-850 shadow-sm'
                          }`}
                        >
                          <ShoppingBag className="w-3 h-3" />
                          {isAlreadyInCart ? 'In Cart' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
