import React from 'react';
import { useApp } from '../context/AppContext';
import { AlertCircle, RotateCcw, CreditCard, ShieldAlert, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export const FailurePage: React.FC = () => {
  const { paymentError, setView, activeOrderId } = useApp();

  const handleRetry = () => {
    // If we have an active draft order ID still tracked in memory, go back to order payment stage
    if (activeOrderId) {
      setView('place-order');
    } else {
      setView('cart');
    }
  };

  return (
    <div className="flex-1 bg-white py-16 px-4 flex items-center justify-center font-sans">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl p-8 sm:p-12 border border-red-200 rounded-sm bg-red-50/40 text-center space-y-8 flex flex-col items-center shadow-sm"
      >
        {/* Urgent Warning red bubble */}
        <div className="w-16 h-16 bg-red-100 text-red-650 rounded-full flex items-center justify-center animate-pulse border border-red-200">
          <AlertCircle className="w-8 h-8" />
        </div>

        <div className="space-y-1.5">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-red-700">❌ NETWORK EXCEPTION CAUGHT</span>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-red-950 font-sans leading-none">
            PAYMENT SETTLEMENT FAILED
          </h1>
          <p className="text-zinc-500 text-xs font-light max-w-xs mx-auto leading-relaxed">
            The transactions could not be resolved. The microservices API returned an error code.
          </p>
        </div>

        {/* Detailed Error message box */}
        <div className="w-full bg-white border border-red-200 rounded-sm p-5 text-left space-y-3 shadow-inner">
          <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-red-900 leading-none">
            Server API Response Reason:
          </p>
          <div className="p-3 bg-red-50 border border-red-100 rounded-sm text-red-700 font-mono text-[11px] leading-relaxed break-words font-bold">
            {paymentError || "No customer found with the email id / Order not found / The transaction already executed for given order id / Are you sure you want to pay for order which doesn't belongs to you? / invalid data"}
          </div>
          <div className="text-[10px] text-zinc-500 leading-normal font-light">
            <span className="font-semibold text-zinc-800">Troubleshoot Tips:</span> Check your network gateway, verify card's remaining limits, and confirm the CVV matches the card.
          </div>
        </div>

        {/* Diagnostic security banner */}
        <div className="p-4 bg-zinc-950 text-zinc-400 rounded-sm text-[11px] text-left flex items-start gap-3 w-full border border-zinc-900">
          <ShieldAlert className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5 text-zinc-300">
            <span className="font-bold text-zinc-100 leading-none">Security Intercept Protocol:</span>
            <p className="font-light mt-1">Symmetric CVV codes are securely hashed under PCI standards. Verify details prior to requesting another settlement gateway payload.</p>
          </div>
        </div>

        {/* Functional Actions */}
        <div className="grid sm:grid-cols-2 gap-3 w-full pt-1 border-t border-red-100">
          <button
            onClick={handleRetry}
            className="py-3.5 px-5 bg-zinc-950 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-sm"
          >
            <RotateCcw className="w-4 h-4 text-zinc-400" />
            Retry payment code
          </button>
          
          <button
            onClick={() => setView('place-order')}
            className="py-3.5 px-5 bg-white border border-zinc-250 text-zinc-900 hover:bg-zinc-100 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            <CreditCard className="w-4 h-4 text-zinc-500" />
            Change Card Selection
          </button>
        </div>

        <div>
          <button
            type="button"
            onClick={() => setView('cart')}
            className="text-[10px] uppercase font-mono font-bold tracking-widest text-zinc-400 hover:text-zinc-950 flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Return to Cart Summary
          </button>
        </div>

      </motion.div>
    </div>
  );
};
