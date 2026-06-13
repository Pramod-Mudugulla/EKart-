import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingCart, User, LogOut, ChevronDown, Activity, Settings, Database, Server } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC<{ onOpenDevPanel: () => void }> = ({ onOpenDevPanel }) => {
  const { user, cart, view, setView, logout, apiConfig } = useApp();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  // Calculate cart count
  const cartCount = cart.reduce((tot, item) => tot + item.quantity, 0);

  const navItems = [
    { label: 'Products', action: () => setView('home'), active: view === 'home' || view === 'product-detail' },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-zinc-200 text-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo */}
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setView(user ? 'home' : 'landing')} 
              className="group flex items-center gap-2 font-sans text-2xl tracking-tighter font-black text-zinc-950 hover:text-zinc-600 transition-colors uppercase"
            >
              e<span className="text-zinc-500 group-hover:text-zinc-950 transition-colors">kart</span>
            </button>

            {/* Nav Menu for Logged In/Out users */}
            {user && (
              <div className="hidden md:flex space-x-6 text-sm font-medium tracking-wide">
                {navItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={item.action}
                    className={`relative py-2 hover:text-zinc-950 transition-colors uppercase ${
                      item.active ? 'text-zinc-950 font-bold' : 'text-zinc-500'
                    }`}
                  >
                    {item.label}
                    {item.active && (
                      <motion.div
                        layoutId="activeNavLine"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-zinc-950"
                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                      />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right actions */}
          <div className="flex items-center space-x-3 sm:space-x-6">
            
            {/* Connection Mode Indicator */}
            <button
              onClick={onOpenDevPanel}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-[11px] font-mono tracking-wider uppercase bg-zinc-50 border border-zinc-200 text-zinc-600 hover:bg-zinc-100 transition-all font-semibold"
              title="Click to configure API endpoints"
            >
              <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${
                apiConfig.mode === 'simulator' ? 'bg-indigo-600' : 'bg-emerald-500'
              }`} />
              <span className="hidden sm:inline">
                {apiConfig.mode === 'simulator' ? 'Sim-Engine' : 'Live REST'}
              </span>
            </button>

            {user ? (
              <>
                {/* Cart link */}
                <button
                  onClick={() => setView('cart')}
                  className="relative p-2.5 rounded-full bg-zinc-50 border border-zinc-200 hover:bg-zinc-100 text-zinc-800 transition-all"
                  aria-label="Shopping Cart"
                >
                  <ShoppingCart className="w-4.5 h-4.5" />
                  <AnimatePresence>
                    {cartCount > 0 && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0 }}
                        className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-zinc-950 text-[10px] font-mono font-bold text-white ring-2 ring-white"
                      >
                        {cartCount}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>

                {/* Profile dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-sm hover:bg-zinc-100 text-zinc-800 hover:text-zinc-950 transition-all text-sm font-medium tracking-wide uppercase"
                  >
                    <div className="w-7 h-7 bg-zinc-950 flex items-center justify-center text-xs font-bold text-white uppercase rounded-sm">
                      {user.name.charAt(0)}
                    </div>
                    <span className="hidden leading-none sm:inline max-w-[100px] truncate">
                      {user.name.split(' ')[0]}
                    </span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform text-zinc-500 ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <>
                        {/* Overlay backdrop to close */}
                        <div onClick={() => setDropdownOpen(false)} className="fixed inset-0 z-30" />
                        
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.95 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 mt-2 w-52 rounded-sm bg-white border border-zinc-200 py-1.5 shadow-xl z-40"
                        >
                          <div className="px-4 py-2 border-b border-zinc-100">
                            <p className="text-[10px] font-mono text-zinc-400 font-bold uppercase tracking-widest leading-tight">ACTIVE CUSTOMER</p>
                            <p className="text-sm font-bold truncate text-zinc-900 leading-normal mt-0.5">{user.name}</p>
                            <p className="text-xs text-zinc-500 truncate leading-none mt-0.5">{user.emailId}</p>
                          </div>

                          <button
                            onClick={() => { setView('profile'); setDropdownOpen(false); }}
                            className="w-full text-left px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 transition-colors uppercase tracking-wider font-bold flex items-center gap-2"
                          >
                            <User className="w-4 h-4 text-zinc-500" />
                            My Details
                          </button>

                          <button
                            onClick={() => { setView('orders-history'); setDropdownOpen(false); }}
                            className="w-full text-left px-4 py-2 text-xs text-zinc-700 hover:bg-zinc-50 hover:text-zinc-950 transition-colors uppercase tracking-wider font-bold flex items-center gap-2"
                          >
                            <Database className="w-4 h-4 text-zinc-500" />
                            My Orders
                          </button>

                          <div className="border-t border-zinc-100 my-1" />

                          <button
                            onClick={() => { logout(); setDropdownOpen(false); }}
                            className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors uppercase tracking-wider font-bold flex items-center gap-2"
                          >
                            <LogOut className="w-4 h-4" />
                            Logout
                          </button>
                        </motion.div>
                      </>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setView('login')}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-900"
                >
                  Login
                </button>
                <button
                  onClick={() => setView('register')}
                  className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider bg-zinc-950 text-white hover:bg-black rounded-sm transition-all"
                >
                  Register
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};
