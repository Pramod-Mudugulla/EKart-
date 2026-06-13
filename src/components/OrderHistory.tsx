import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { apiService } from '../utils/apiService';
import { Database, Calendar, MapPin, CreditCard, ChevronRight, Inbox, HelpCircle, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const OrderHistory: React.FC = () => {
  const { user, showToast } = useApp();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchHistory = async () => {
      if (!user) return;
      setLoading(true);
      try {
        const list = await apiService.getOrders(user.emailId);
        setOrders(list);
      } catch (e: any) {
        showToast('Could not fetch historical order reports', 'error');
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [user]);

  // Format dynamic dates: "2023-04-02T20:00:09" -> formatted nicely
  const formatDate = (dateStr: string) => {
    try {
      const dt = new Date(dateStr);
      return dt.toLocaleString();
    } catch (e) {
      return dateStr;
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-24 space-y-3 bg-zinc-50 font-sans">
        <div className="w-8 h-8 border-2 border-zinc-300 border-t-zinc-950 animate-spin rounded-full" />
        <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest">Loading Order Registers...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Center Header styled elegantly */}
        <div className="text-center bg-zinc-100 border border-zinc-200 py-8 px-6 rounded-sm shadow-inner space-y-1">
          <Database className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
          <h1 className="text-3xl font-black uppercase tracking-tight text-zinc-950">My Orders</h1>
          <p className="text-zinc-500 text-xs max-w-sm mx-auto font-light leading-normal">
            Past checkout transactions recorded under customer context: <span className="font-semibold text-zinc-800">{user?.emailId}</span>
          </p>
        </div>

        {orders.length === 0 ? (
          <div className="border border-dashed border-zinc-250 py-16 px-6 bg-zinc-50 rounded-sm text-center space-y-4 max-w-lg mx-auto">
            <Inbox className="w-12 h-12 text-zinc-300 mx-auto" />
            <h3 className="text-sm font-extrabold text-zinc-800 uppercase tracking-widest leading-none">No historical orders filed</h3>
            <p className="text-zinc-550 text-xs max-w-xs mx-auto font-light leading-relaxed">
              You haven't completed any paid card checkouts. Add items into your cart to lodge an order reference.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((o) => (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                key={o.orderId}
                className="border border-zinc-250 rounded-sm overflow-hidden hover:shadow-md transition-shadow group bg-zinc-50/50"
              >
                {/* Visual blue themed card title header exactly like screenshot page 39 */}
                <div className="bg-zinc-950 border-b border-zinc-850 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white">
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-mono tracking-widest uppercase text-zinc-400 font-bold">TRANSACTION LEDGER REFERENCE</span>
                    <h2 className="text-sm font-black tracking-tight font-mono">Order Number: <span className="text-zinc-300">{o.orderId}</span></h2>
                  </div>
                  
                  <span className="self-start sm:self-center px-2.5 py-1 rounded-sm bg-zinc-900 border border-zinc-850 text-[10px] font-mono tracking-widest uppercase font-bold text-zinc-300">
                    {o.orderStatus || 'SUCCESS'}
                  </span>
                </div>

                {/* Specs metadata details */}
                <div className="p-6 space-y-5 bg-white">
                  
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                    
                    <div className="space-y-0.5">
                      <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        Date and Time of Order
                      </p>
                      <p className="font-semibold text-zinc-800 font-mono mt-0.5">
                        {formatDate(o.dateOfOrder)}
                      </p>
                    </div>

                    <div className="space-y-0.5">
                      <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        Shipping Address
                      </p>
                      <p className="font-semibold text-zinc-800 mt-0.5 truncate">
                        {o.deliveryAddress || '123, civil lines, Delhi'}
                      </p>
                    </div>

                    <div className="space-y-0.5">
                      <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-1">
                        <CreditCard className="w-3.5 h-3.5" />
                        Payment Method
                      </p>
                      <p className="font-semibold text-zinc-800 uppercase tracking-wider text-[11px] mt-0.5">
                        {o.paymentThrough?.replace('_', ' ') || 'DEBIT CARD'}
                      </p>
                    </div>

                  </div>

                  {/* Dynamic discount notice */}
                  {o.discount > 0 && (
                    <div className="p-3 bg-red-50 text-red-955 rounded-sm flex items-center justify-between text-xs font-mono font-semibold">
                      <span>Card Discount Saved:</span>
                      <span className="text-red-750">- Rs. {o.discount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                    </div>
                  )}

                  {/* Purchased articles listing */}
                  <div className="border-t border-zinc-100 pt-4 space-y-3">
                    <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 mb-2">Purchased Articles</p>
                    
                    <div className="divide-y divide-zinc-100 bg-zinc-50/50 p-4 rounded-sm border border-zinc-100">
                      {o.orderedProducts?.map((item: any) => (
                        <div key={item.orderedProductId} className="flex justify-between items-center py-2.5 first:pt-0 last:pb-0 text-xs">
                          <div className="font-medium text-zinc-900 flex items-center gap-2">
                            <span className="font-bold text-zinc-750 block truncate max-w-[150px]">{item.product?.name || 'EKart Item'}</span>
                            <span className="px-1.5 py-0.5 rounded-sm bg-zinc-200 text-[10px] font-mono font-bold text-zinc-500">x{item.quantity}</span>
                          </div>
                          
                          <span className="font-mono font-bold text-zinc-600">
                            Rs. {((item.product?.price || 0.00) * item.quantity).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Finalized Total Charge */}
                  <div className="border-t border-zinc-100 pt-4 flex justify-between items-baseline">
                    <span className="text-xs font-black uppercase tracking-wider text-zinc-900">Total Price Paid</span>
                    <span className="font-mono text-lg font-black text-zinc-950">
                      Rs. {o.totalPrice?.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </span>
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};
