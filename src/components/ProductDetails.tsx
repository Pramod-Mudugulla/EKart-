import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, ShoppingBag, ShoppingCart, CheckCircle, AlertTriangle, ShieldCheck, Heart } from 'lucide-react';
import { motion } from 'motion/react';

export const ProductDetails: React.FC = () => {
  const { selectedProduct, addToCart, setView, cart } = useApp();
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [dupError, setDupError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  if (!selectedProduct) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-zinc-50 text-center">
        <p className="text-zinc-500 text-sm">No product selected.</p>
        <button onClick={() => setView('home')} className="mt-4 px-4 py-2 bg-zinc-950 text-white rounded text-xs uppercase font-bold tracking-wider">
          Return to Catalog
        </button>
      </div>
    );
  }

  // Check if item already exists in customer's cart
  const isItemInCart = cart.some(item => item.product.productId === selectedProduct.productId);

  const handleAddToCartDetails = async () => {
    setSuccessMsg(null);
    setDupError(null);
    try {
      await addToCart(selectedProduct.productId, quantity);
      setSuccessMsg(`${selectedProduct.name} is successfully added to your cart`);
    } catch (e: any) {
      setDupError("Already added to Cart. Go to cart for modifying your selection.");
    }
  };

  return (
    <div className="flex-1 bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Back Link */}
        <button
          onClick={() => setView('home')}
          className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500 hover:text-zinc-950 transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Listings
        </button>

        <div className="grid md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Panel: Symmetrical Image Container */}
          <div className="md:col-span-6 space-y-4">
            <div className="relative bg-zinc-50 aspect-[4/3] rounded-sm overflow-hidden border border-zinc-200 shadow-sm">
              <img
                referrerPolicy="no-referrer"
                src={selectedProduct.image || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800"}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-4 left-4 px-3 py-1 bg-zinc-950 text-white font-mono font-black text-[10px] uppercase tracking-widest rounded-sm">
                {selectedProduct.brand}
              </span>
            </div>
            
            {/* Guarantee badge */}
            <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-sm flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-zinc-800" />
              <div className="text-[11px] text-zinc-500 leading-normal font-light">
                <span className="font-semibold text-zinc-800">Genuine Product.</span> Backed by full EKart buyer protection protocols. Double packaging inspection prior to dispatch.
              </div>
            </div>
          </div>

          {/* Right Panel: Clean Typography Spec Sheet */}
          <div className="md:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              
              {/* Product Title */}
              <div className="space-y-1.5 pt-1.5">
                <span className="text-[10px] font-mono font-black uppercase tracking-widest text-zinc-650 border-b border-zinc-950 pb-0.5 inline-block">{selectedProduct.category}</span>
                <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-zinc-955 leading-tight">
                  {selectedProduct.name}
                </h1>
                <p className="text-sm font-semibold font-mono text-zinc-500 whitespace-nowrap">
                   BY {selectedProduct.brand.toUpperCase()}
                </p>
              </div>

              {/* Price Tag */}
              <div className="py-3 border-y border-zinc-200 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-400">Retail Value</span>
                <span className="font-mono text-xl font-bold text-zinc-950">
                  Rs. {selectedProduct.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>

              {/* Duplicate Error Alert check */}
              {dupError && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-sm bg-red-50 border border-red-200 text-red-800 flex items-start gap-3"
                >
                  <AlertTriangle className="w-5 h-5 text-red-650 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-extrabold uppercase tracking-widest text-red-950">DUPLICATE CONFLICT</p>
                    <p className="mt-1 font-medium">{dupError}</p>
                    <button
                      onClick={() => setView('cart')}
                      className="mt-2 text-[10px] font-bold text-red-955 uppercase tracking-wide hover:underline cursor-pointer"
                    >
                      Go to Cart &rarr;
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Adding Success alert check */}
              {successMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-sm bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start gap-3 animate-pulse"
                >
                  <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div className="text-xs">
                    <p className="font-extrabold uppercase tracking-widest text-emerald-950">SUCCESSFULLY ADDED</p>
                    <p className="mt-0.5 font-medium">{successMsg}</p>
                    <button
                      onClick={() => setView('cart')}
                      className="mt-1.5 text-[10px] font-bold text-emerald-950 uppercase tracking-wide hover:underline cursor-pointer"
                    >
                      View Cart & Check Out &rarr;
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Product description */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Description</h4>
                <p className="text-sm text-zinc-600 font-light leading-relaxed">
                  {selectedProduct.description}
                </p>
              </div>

              {/* Detailed Specs list table */}
              <div className="space-y-2 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Specifications</h4>
                <div className="border border-zinc-200 rounded-sm overflow-hidden text-xs">
                  <div className="grid grid-cols-3 border-b border-zinc-200 py-2.5 px-3 bg-zinc-50">
                    <span className="font-semibold text-zinc-500">Component Attribute</span>
                    <span className="col-span-2 text-zinc-900 font-medium">Standard Value Description</span>
                  </div>
                  <div className="grid grid-cols-3 border-b border-zinc-200 py-2.5 px-3">
                    <span className="font-semibold text-zinc-500">Brand License</span>
                    <span className="col-span-2 text-zinc-900 font-mono">{selectedProduct.brand} Premium</span>
                  </div>
                  <div className="grid grid-cols-3 border-b border-zinc-200 py-2.5 px-3 bg-zinc-50/50">
                    <span className="font-semibold text-zinc-500">Classification</span>
                    <span className="col-span-2 text-zinc-900">{selectedProduct.category}</span>
                  </div>
                  <div className="grid grid-cols-3 py-2.5 px-3">
                    <span className="font-semibold text-zinc-500">Limit Stock</span>
                    <span className="col-span-2 text-zinc-900 font-mono">{selectedProduct.availableQuantity} units available</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Actions Form */}
            <div className="space-y-4 pt-6 border-t border-zinc-200">
              <div className="flex items-center gap-4">
                
                {/* Quantity select */}
                <div className="flex items-center border border-zinc-200 rounded-sm overflow-hidden h-12 bg-zinc-50">
                  <button
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    type="button"
                    className="px-3.5 hover:bg-zinc-100 transition-colors font-mono font-bold text-sm text-zinc-600 cursor-pointer h-full border-r border-zinc-200"
                  >
                    -
                  </button>
                  <span className="px-5 text-xs font-mono font-bold text-zinc-900 leading-none">{quantity}</span>
                  <button
                    onClick={() => setQuantity(q => Math.min(selectedProduct.availableQuantity, q + 1))}
                    type="button"
                    className="px-3.5 hover:bg-zinc-100 transition-colors font-mono font-bold text-sm text-zinc-600 cursor-pointer h-full border-l border-zinc-200"
                  >
                    +
                  </button>
                </div>

                {/* Primary Add Action */}
                <button
                  type="button"
                  onClick={handleAddToCartDetails}
                  className="flex-1 h-12 bg-zinc-950 hover:bg-zinc-850 text-white rounded-sm font-bold text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add To Basket
                </button>
              </div>

              {isItemInCart && (
                <p className="text-center text-[10px] text-zinc-400 font-mono uppercase tracking-widest font-semibold">
                  ✓ Already in your cart context.
                </p>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
