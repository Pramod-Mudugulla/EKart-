import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, ShoppingBag, ArrowRight, ClipboardCheck, Gift } from 'lucide-react';
import { motion } from 'motion/react';

export const OrderConfirmation: React.FC = () => {
  const { successPaymentDetails, setView } = useApp();

  const generatedId = successPaymentDetails?.orderId || Math.floor(Math.random() * 90000) + 10000;
  const amountPaid = successPaymentDetails?.amount || 0.00;

  return (
    <div className="flex-1 bg-white py-16 px-4 flex items-center justify-center font-sans">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl text-center p-8 sm:p-12 border border-zinc-200 rounded-sm bg-zinc-50 shadow-sm space-y-8 flex flex-col items-center"
      >
        {/* Animated Check icon */}
        <div className="w-20 h-20 bg-emerald-50 border border-emerald-100 text-emerald-500 rounded-full flex items-center justify-center animate-bounce">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-emerald-600">✓ PAYMENT COMPLETED</span>
          <h1 className="text-3xl font-black uppercase tracking-tight text-zinc-950 font-sans leading-none">ORDER CONFIRMED</h1>
          <p className="text-zinc-500 text-xs font-light max-w-xs mx-auto">
            We have received your payment. Your order has been successfully lodged in the microservices database.
          </p>
        </div>

        {/* Specs Table */}
        <div className="w-full bg-white border border-zinc-200 rounded-sm overflow-hidden p-5 space-y-4 text-xs font-mono">
          <div className="flex justify-between items-center text-zinc-400">
            <span>Transaction State:</span>
            <span className="font-bold text-emerald-600 uppercase tracking-widest text-[10px]">SUCCESS (200 OK)</span>
          </div>
          <div className="flex justify-between items-center text-zinc-500 border-t border-zinc-100 pt-3">
            <span>Order Tracker ID:</span>
            <span className="font-black text-zinc-950 text-sm">#{generatedId}</span>
          </div>
          <div className="flex justify-between items-center text-zinc-500 border-t border-zinc-100 pt-3">
            <span>Settlement Amount:</span>
            <span className="font-bold text-zinc-900">
              Rs. {amountPaid.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
          </div>
          <div className="flex justify-between items-center text-zinc-500 border-t border-zinc-100 pt-3">
            <span>Estimated Courier Delivery:</span>
            <span className="font-bold text-zinc-900">3-4 Working Days</span>
          </div>
        </div>

        {/* Courier notification card */}
        <div className="p-4 bg-zinc-950 text-zinc-100 rounded-sm text-[11px] leading-relaxed text-left flex items-start gap-3 w-full border border-zinc-800">
          <ClipboardCheck className="w-5 h-5 text-zinc-400 shrink-0 mt-0.5" />
          <div className="space-y-0.5 text-zinc-300">
            <span className="font-bold text-zinc-100">Dispatched Notification Checklist:</span>
            <p className="font-light">A digital packing manifest containing tracking codes and tax ledgers has been logged. Deliveries are protected under EKart Buyer Insurance.</p>
          </div>
        </div>

        {/* Navigation Actions */}
        <div className="grid sm:grid-cols-2 gap-3 w-full">
          <button
            onClick={() => setView('home')}
            className="py-3.5 px-5 bg-zinc-900 hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer"
          >
            Continue Shopping
          </button>
          
          <button
            onClick={() => setView('orders-history')}
            className="py-3.5 px-5 bg-white border border-zinc-250 text-zinc-900 hover:bg-zinc-100 font-bold text-xs uppercase tracking-widest rounded-sm transition-colors cursor-pointer flex items-center justify-center gap-1.5"
          >
            Review My Orders
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </motion.div>
    </div>
  );
};
