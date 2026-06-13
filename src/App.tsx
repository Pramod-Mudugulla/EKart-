import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { SplashLanding } from './components/SplashLanding';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetails } from './components/ProductDetails';
import { Cart } from './components/Cart';
import { CardManager } from './components/CardManager';
import { PlaceOrder } from './components/PlaceOrder';
import { OrderConfirmation } from './components/OrderConfirmation';
import { FailurePage } from './components/FailurePage';
import { OrderHistory } from './components/OrderHistory';
import { ProfileDetails } from './components/ProfileDetails';
import { DeveloperPanel } from './components/DeveloperPanel';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function AppContent() {
  const { view, message, clearToast, loading } = useApp();
  const [devPanelOpen, setDevPanelOpen] = useState(false);

  // Render sub-components based on view selection
  const renderActiveView = () => {
    switch (view) {
      case 'landing':
        return <SplashLanding />;
      case 'login':
        return <Login />;
      case 'register':
        return <Register />;
      case 'home':
        return <ProductCatalog />;
      case 'product-detail':
        return <ProductDetails />;
      case 'cart':
        return <Cart />;
      case 'save-card':
        return <CardManager />;
      case 'place-order':
        return <PlaceOrder />;
      case 'success-page':
        return <OrderConfirmation />;
      case 'failure-page':
        return <FailurePage />;
      case 'orders-history':
        return <OrderHistory />;
      case 'profile':
        return <ProfileDetails />;
      default:
        return <SplashLanding />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 flex flex-col antialiased selection:bg-zinc-900 selection:text-white">
      
      {/* 1. BRAND HEADER NAVBAR */}
      <Navbar onOpenDevPanel={() => setDevPanelOpen(true)} />

      {/* 2. LOADING SCREEN OVERLAY */}
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
          <div className="bg-zinc-950 border border-zinc-800 p-6 rounded-sm flex flex-col items-center gap-3 text-white shadow-2xl">
            <div className="w-8 h-8 border-2 border-zinc-700 border-t-zinc-100 animate-spin rounded-full" />
            <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-400 font-bold">Synchronizing database...</span>
          </div>
        </div>
      )}

      {/* 3. DYNAMIC VIEWS HUB */}
      <main className="flex-1 flex flex-col">
        {renderActiveView()}
      </main>

      {/* 4. BRAND CORE SLATE FOOTER */}
      <footer className="bg-zinc-950 border-t border-zinc-900 text-zinc-500 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 text-xs border-b border-zinc-900 pb-12 mb-12">
          
          <div className="space-y-4">
            <span className="font-mono text-lg font-black tracking-widest text-white uppercase">e<span className="text-zinc-400">kart</span></span>
            <p className="text-zinc-400 font-light leading-relaxed">
              Designed around purity. Merging high contrast canvas bounds with ultra robust microservices integration patterns.
            </p>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold uppercase tracking-wider text-white">Active Services</h5>
            <ul className="space-y-2 font-mono text-zinc-400">
              <li>- customer-api (/customer-api)</li>
              <li>- product-api (/product-api)</li>
              <li>- cart-api (/cart-api)</li>
              <li>- payment-api (/payment-api)</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold uppercase tracking-wider text-white">Platform Safeguards</h5>
            <ul className="space-y-2 font-light text-zinc-400">
              <li>- PCI DSS compliant crypts</li>
              <li>- Dynamic discount deductions</li>
              <li>- Graphene tracking modems</li>
              <li>- Courier freight protections</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold uppercase tracking-wider text-white font-sans">Review Sandbox</h5>
            <p className="text-zinc-400 leading-relaxed font-light">
              Toggle Sim-Engine or Live mode inside the header control badge anytime to test mock outcomes or live microservices controllers.
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono font-semibold tracking-wider text-zinc-550">
          <p>© 2026 EKART WEB PLATFORM. ALL SPECIFICATIONS COMPLETED.</p>
          <p>NIKE MINIMAL INSPIRATION CODES</p>
        </div>
      </footer>

      {/* 5. FLOATING DEVELOPER PANEL */}
      <DeveloperPanel isOpen={devPanelOpen} onClose={() => setDevPanelOpen(false)} />

      {/* 6. TOAST NOTIFICATION MESSAGE HUB */}
      <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: 0 }}
            animate={{ opacity: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm w-full bg-zinc-950 border border-zinc-800 text-white rounded-sm shadow-2xl p-4 flex items-start gap-3.5"
          >
            {message.type === 'success' ? (
              <CheckCircle2 className="w-5.5 h-5.5 text-emerald-400 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5.5 h-5.5 text-red-400 shrink-0 mt-0.5" />
            )}

            <div className="flex-1 text-xs">
              <p className="font-bold uppercase tracking-wider text-zinc-250 font-sans">
                {message.type === 'success' ? 'SYSTEM RECEIPT' : 'SYSTEM ALERT'}
              </p>
              <p className="text-zinc-300 font-light leading-relaxed mt-0.5 font-medium">{message.text}</p>
            </div>

            <button 
              onClick={clearToast}
              className="p-1 rounded hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors shrink-0"
              aria-label="Dismiss Alert"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
