import React from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart, ShoppingBag, ShoppingBagIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Cart: React.FC = () => {
  const { cart, updateCartQty, deleteCartItem, setView, showToast } = useApp();

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleQtyIncrease = async (productId: number, currentQty: number, maxQty: number) => {
    if (currentQty >= maxQty) {
      showToast(`Only ${maxQty} units of list item are in stock.`, 'error');
      return;
    }
    await updateCartQty(productId, currentQty + 1);
  };

  const handleQtyDecrease = async (productId: number, currentQty: number) => {
    if (currentQty <= 1) {
      handleRemoveItem(productId);
      return;
    }
    await updateCartQty(productId, currentQty - 1);
  };

  const handleRemoveItem = async (productId: number) => {
    // US 06 requirement: "Customer should be prompted to confirm the delete operation before the delete operation is performed."
    const conf = window.confirm("Are you sure you want to remove this product from your cart?");
    if (conf) {
      await deleteCartItem(productId);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="flex-1 bg-white py-16 px-4 flex flex-col items-center justify-center text-center font-sans">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md p-8 bg-zinc-50 border border-zinc-200 rounded-sm shadow-sm space-y-6 flex flex-col items-center"
        >
          {/* Custom Visual Empty Cart Warning */}
          <div className="w-16 h-16 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-zinc-600">
            <ShoppingCart className="w-8 h-8" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-3xl font-black uppercase tracking-tight text-zinc-950">Your Cart is Empty!</h2>
            <p className="text-xs text-zinc-500 font-light leading-relaxed">
              You have not added any active product listings to your shopping bag context. Explore the catalogs to check out articles.
            </p>
          </div>

          <button
            onClick={() => setView('home')}
            className="w-full py-3.5 bg-zinc-950 hover:bg-zinc-800 font-bold uppercase text-[11px] tracking-widest text-white transition-all rounded-sm cursor-pointer"
          >
            Click here to add products
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Title */}
        <div className="mb-10">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-900 pb-0.5 inline-block">SHOPPING CART BAG</span>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-zinc-950 leading-tight">
            Review Selection
          </h1>
          <p className="text-zinc-500 text-xs mt-1">Review items selected under your customer context.</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: list of cart products (8col) */}
          <div className="lg:col-span-8 space-y-4">
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div
                  key={item.product.productId}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="p-5 bg-white border border-zinc-200 rounded-sm overflow-hidden flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Miniature Image and names details group */}
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-20 h-20 bg-zinc-50 rounded-sm overflow-hidden shrink-0 border border-zinc-200">
                      <img
                        referrerPolicy="no-referrer"
                        src={item.product.image || "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=200"}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-zinc-400">
                        {item.product.brand}
                      </span>
                      <h4 className="font-bold text-zinc-950 uppercase tracking-tight text-sm leading-snug line-clamp-1">
                        {item.product.name}
                      </h4>
                      <p className="font-mono text-xs font-semibold text-zinc-800 leading-normal">
                        Rs. {item.product.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </p>
                    </div>
                  </div>

                  {/* Operational interface group */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-t-0 border-zinc-100">
                    
                    {/* Quantity selectors */}
                    <div className="flex items-center border border-zinc-200 bg-zinc-50 rounded-sm overflow-hidden animate-none">
                      <button
                        onClick={() => handleQtyDecrease(item.product.productId, item.quantity)}
                        className="p-1.5 hover:bg-zinc-100 transition-colors cursor-pointer text-zinc-500 border-r border-zinc-200"
                        title="Reduce volume"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      
                      <span className="px-3 text-xs font-mono font-bold text-zinc-900 leading-none">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => handleQtyIncrease(item.product.productId, item.quantity, item.product.availableQuantity)}
                        className="p-1.5 hover:bg-zinc-100 transition-colors cursor-pointer text-zinc-500 border-l border-zinc-200"
                        title="Increase volume"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Subtotal Item calculation */}
                    <div className="text-right min-w-[90px] hidden sm:block">
                      <p className="text-[10px] uppercase font-mono tracking-widest text-zinc-400">Item Total</p>
                      <p className="font-mono text-sm font-black text-zinc-900">
                        Rs. {(item.product.price * item.quantity).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                      </p>
                    </div>

                    {/* Delete button wrapper */}
                    <button
                      onClick={() => handleRemoveItem(item.product.productId)}
                      className="p-2.5 rounded-sm border border-zinc-200 bg-zinc-50 text-zinc-600 hover:bg-zinc-100 transition-colors cursor-pointer"
                      title="Remove product"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>

                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Right panel: Checkout total details summary (4col) */}
          <div className="lg:col-span-4 bg-zinc-50 border border-zinc-200 rounded-sm p-6 sm:p-8 space-y-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400 pb-3 border-b border-zinc-200">
              Basket Calculations
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center text-zinc-500 font-light">
                <span>Total Items</span>
                <span className="font-bold font-mono text-zinc-900">
                  {cart.reduce((count, item) => count + item.quantity, 0)} units
                </span>
              </div>
              <div className="flex justify-between items-center text-zinc-500 font-light">
                <span>Sub-taxable Total</span>
                <span className="font-mono text-zinc-900 font-bold">
                  Rs. {subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              <div className="flex justify-between items-center text-zinc-500 font-light">
                <span>Courier Delivery Fee</span>
                <span className="font-mono text-emerald-600 font-bold uppercase tracking-wider text-[10px]">
                  FREE DELIVERY
                </span>
              </div>
              
              <div className="border-t border-zinc-200 my-2 pt-3 flex justify-between items-end">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-800">Final Subtotal</span>
                <span className="font-mono text-xl font-black text-zinc-950">
                  Rs. {subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {/* Microservice discount advice prompt */}
            <div className="p-3.5 bg-zinc-100 border border-zinc-200 rounded-sm text-[11px] text-zinc-700 font-light leading-relaxed">
              ❤️ <span className="font-bold">Checkout Discount Policy:</span> Pay utilizing an active <span className="font-bold uppercase">Credit Card</span> to automatically save <span className="font-bold text-zinc-900">10%</span> instantly, or save <span className="font-bold text-zinc-900">5%</span> with any other <span className="font-bold uppercase">Debit Card</span> checkouts.
            </div>

            {/* Place Order Primary Trigger */}
            <button
              onClick={() => setView('place-order')}
              className="w-full py-4 bg-zinc-950 hover:bg-zinc-850 font-bold uppercase text-xs tracking-widest text-white rounded-sm transition-all cursor-pointer flex items-center justify-center gap-2 shadow-sm"
            >
              Secure Order Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
