import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Card } from '../types';
import { Plus, CreditCard, ShieldCheck, Check, AlertCircle, ShoppingBag, Landmark } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const PlaceOrder: React.FC = () => {
  const { 
    cart, 
    user, 
    fetchCards, 
    placeOrder, 
    executePayment, 
    setView, 
    activeOrderId, 
    setActiveOrderId,
    showToast
  } = useApp();

  const [debitCards, setDebitCards] = useState<Card[]>([]);
  const [creditCards, setCreditCards] = useState<Card[]>([]);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  
  // Status stages: 'select-card' -> 'card-confirmed' (asks to confirm order) -> 'order-placed' (asks for CVV to pay)
  const [stage, setStage] = useState<'select-card' | 'card-confirmed' | 'order-placed'>('select-card');
  const [cvvInput, setCvvInput] = useState('');
  const [submittingPayment, setSubmittingPayment] = useState(false);
  const [loadingCards, setLoadingCards] = useState(false);

  // Compute basket total
  const subtotal = cart.reduce((tot, item) => tot + item.product.price * item.quantity, 0);

  // Load registered cards from client API
  const loadProfileCards = async () => {
    if (!user) return;
    setLoadingCards(true);
    try {
      const db = await fetchCards('Debit');
      const cr = await fetchCards('Credit');
      setDebitCards(db);
      setCreditCards(cr);
    } catch (e) {
      showToast('Could not fetch saved wallets', 'error');
    } finally {
      setLoadingCards(false);
    }
  };

  useEffect(() => {
    loadProfileCards();
  }, [user]);

  const handleSelectCard = (card: Card) => {
    setSelectedCard(card);
    setStage('card-confirmed');
  };

  // Step 1: Confirm Order & Generate Order ID
  const handleConfirmOrder = async () => {
    if (!selectedCard) return;
    try {
      // paymentThrough mapping for order api
      const payType = selectedCard.cardType === 'Credit' ? 'CREDIT_CARD' : 'DEBIT_CARD';
      const orderId = await placeOrder(payType);
      
      showToast(`Order drafted successfully with ID ${orderId}!`, 'success');
      setStage('order-placed');
    } catch (e: any) {
      showToast(e.message || 'Draft placement failed.', 'error');
    }
  };

  // Step 2: Input CVV & Make Core payment API call
  const handleExecutePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCard || activeOrderId === null) return;

    if (!cvvInput || !/^\d{3}$/.test(cvvInput)) {
      showToast('Please enter a valid 3-digit CVV to complete the transaction', 'error');
      return;
    }

    setSubmittingPayment(true);
    try {
      // Execute payment API (which will call makePayment and route to Success or Failure/Retry pages)
      await executePayment(selectedCard.cardId, parseInt(cvvInput), subtotal, selectedCard.cardType);
    } catch (err: any) {
      // Handled in Context state redirects
    } finally {
      setSubmittingPayment(false);
    }
  };

  // Calculate discount and net price based on card type
  const discountRate = selectedCard?.cardType === 'Credit' ? 10 : selectedCard?.cardType === 'Debit' ? 5 : 0;
  const discountAmount = (subtotal * discountRate) / 100;
  const netAmount = subtotal - discountAmount;

  return (
    <div className="flex-1 bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Floating Amount Board as seen in screenshots */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-150">
          <div>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-900 pb-0.5 inline-block">EKART ORDER CHECKOUT</span>
            <h1 className="text-3xl font-black uppercase tracking-tight text-zinc-950">Payment Gateway</h1>
            <p className="text-zinc-500 text-xs mt-1">Select card and confirm CVV authentication.</p>
          </div>

          <div className="bg-zinc-100 border border-zinc-200 text-right p-4 rounded-sm shadow-inner shrink-0 sm:min-w-[180px]">
            <p className="text-[10px] font-mono font-bold tracking-widest text-zinc-400 uppercase leading-none mb-1">Amount to be paid</p>
            <p className="font-mono text-2xl font-black text-zinc-950">
              Rs. {subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        {/* Dynamic Actions Bar */}
        <div className="flex items-center gap-3 mb-8">
          <button
            onClick={() => setView('save-card')}
            className="px-4 py-2.5 bg-zinc-950 hover:bg-zinc-800 font-bold uppercase text-[10px] tracking-widest text-white rounded-sm transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            Add New Card
          </button>
          
          <button
            onClick={() => setView('cart')}
            className="px-4 py-2.5 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-bold uppercase text-[10px] tracking-widest rounded-sm transition-colors cursor-pointer"
          >
            Return to Cart
          </button>
        </div>

        {/* If no card added at all */}
        {!loadingCards && debitCards.length === 0 && creditCards.length === 0 && (
          <div className="py-12 border border-dashed border-zinc-200 bg-zinc-50 rounded-sm flex flex-col items-center justify-center text-center p-6 mb-8 max-w-lg mx-auto">
            <CreditCard className="w-12 h-12 text-zinc-400 mb-3" />
            <h3 className="text-xs uppercase font-extrabold text-zinc-800 tracking-wider">No registered card found</h3>
            <p className="text-zinc-500 text-xs mt-1 max-w-xs font-light mb-4">
              Please register a Debit or Credit card under your customer profile to continue checkout.
            </p>
            <button
              onClick={() => setView('save-card')}
              className="px-5 py-2.5 bg-zinc-950 text-white rounded-sm text-xs uppercase font-bold tracking-widest hover:bg-zinc-800 transition-colors"
            >
              Add New Card
            </button>
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Main interface Left side (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* STAGE 1: CARD SELECTION */}
            {stage === 'select-card' && (
              <div className="space-y-6">
                
                {/* Debit cards section */}
                <div className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400 pb-1.5 border-b border-zinc-100">
                    Your Saved Debit Cards
                  </h3>
                  {loadingCards ? (
                    <div className="text-xs text-zinc-400 font-mono">Loading lists...</div>
                  ) : debitCards.length === 0 ? (
                    <p className="text-xs text-zinc-400 italic">No custom Debit Card saved.</p>
                  ) : (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {debitCards.map(c => (
                        <CardVisual key={c.cardId} card={c} onSelect={() => handleSelectCard(c)} />
                      ))}
                    </div>
                  )}
                </div>

                {/* Credit cards section */}
                <div className="space-y-4">
                  <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400 pb-1.5 border-b border-zinc-100">
                    Your Saved Credit Cards (10% Discount)
                  </h3>
                  {loadingCards ? (
                    <div className="text-xs text-zinc-400 font-mono">Loading lists...</div>
                  ) : creditCards.length === 0 ? (
                    <p className="text-xs text-zinc-400 italic">No custom Credit Card saved.</p>
                  ) : (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {creditCards.map(c => (
                        <CardVisual key={c.cardId} card={c} onSelect={() => handleSelectCard(c)} />
                      ))}
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* STAGE 2: CARD SELECTED - CONFIRM ORDER */}
            {stage === 'card-confirmed' && selectedCard && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-sm space-y-1">
                  <h4 className="text-xs font-bold uppercase text-zinc-500 tracking-wider">Confirm Your Selected Card</h4>
                  <p className="text-xs text-zinc-400">Review selected payment card. Press Confirm Order to lock items in active database.</p>
                </div>

                <div className="max-w-md mx-auto">
                  <CardVisual card={selectedCard} isSelected />
                </div>

                <div className="flex justify-center gap-4 pt-1 border-t border-zinc-200">
                  <button
                    onClick={() => { setSelectedCard(null); setStage('select-card'); }}
                    className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 rounded-sm text-xs font-bold uppercase tracking-wider text-zinc-650 cursor-pointer"
                  >
                    Change Card Selection
                  </button>
                  <button
                    onClick={handleConfirmOrder}
                    className="px-6 py-2 bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-black uppercase tracking-widest rounded-sm shadow-sm cursor-pointer"
                  >
                    Confirm Order
                  </button>
                </div>
              </motion.div>
            )}

            {/* STAGE 3: ORDER PLACED (ID generated) - CVV PAYMENT */}
            {stage === 'order-placed' && selectedCard && activeOrderId !== null && (
              <motion.div
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="p-6 bg-zinc-950 text-white rounded-sm border border-zinc-800 space-y-6"
              >
                <div className="space-y-1 pb-4 border-b border-zinc-800 text-center">
                  <span className="inline-block px-3 py-1 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-300 text-[10px] font-mono tracking-widest uppercase mb-2">✓ Order Draft Created</span>
                  <h3 className="text-base font-extrabold leading-none text-zinc-100 uppercase tracking-tight">Order successfully placed with order id: {activeOrderId}</h3>
                  <p className="text-[11px] text-zinc-400 max-w-sm mx-auto mt-1 leading-normal font-light">Draft transaction has been locked. Enter payment card CVV to submit to final settlement.</p>
                </div>

                <div className="max-w-sm mx-auto opacity-75 pointer-events-none scale-95 origin-center">
                  <CardVisual card={selectedCard} isSelected />
                </div>

                <form onSubmit={handleExecutePayment} className="max-w-sm mx-auto space-y-4 pt-2">
                  <div className="space-y-1.5">
                    <label className="block text-[11px] font-mono text-zinc-400 uppercase tracking-widest text-center">Enter card CVV for payment authentication</label>
                    <input
                      type="password"
                      maxLength={3}
                      placeholder="e.g. 123"
                      value={cvvInput}
                      onChange={(e) => setCvvInput(e.target.value.replace(/\D/g, ''))}
                      className="w-full text-center px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-sm text-sm text-white font-mono tracking-widest focus:outline-none focus:border-zinc-500"
                    />
                    <p className="text-[10px] text-zinc-500 text-center">Enter your selected card's CVV (3-digits)</p>
                  </div>

                  <button
                    type="submit"
                    disabled={submittingPayment}
                    className="w-full py-4 bg-white border border-zinc-800 text-zinc-950 hover:bg-zinc-100 font-black uppercase tracking-widest text-xs rounded-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5 disabled:bg-zinc-500"
                  >
                    {submittingPayment ? 'Settling Payment...' : 'PAY NOW'}
                  </button>
                </form>
              </motion.div>
            )}

          </div>

          {/* Right Summary sidebar (5 cols) */}
          <div className="lg:col-span-5 bg-zinc-50 border border-zinc-200 rounded-sm p-6 sm:p-8 space-y-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-zinc-400 pb-3 border-b border-zinc-200">
              Billing Ledger Summary
            </h3>

            <div className="space-y-4 max-h-[180px] overflow-y-auto pr-2 divide-y divide-zinc-100">
              {cart.map(item => (
                <div key={item.product.productId} className="flex justify-between items-center text-xs pt-2.5 first:pt-0">
                  <span className="text-zinc-600 truncate max-w-[130px]">{item.product.name} <span className="font-mono text-[10px] text-zinc-400">x{item.quantity}</span></span>
                  <span className="font-mono font-bold text-zinc-900 shrink-0">
                    Rs. {(item.product.price * item.quantity).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-zinc-200 space-y-2.5 text-xs">
              <div className="flex justify-between items-center text-zinc-500 font-light">
                <span>Items Subtotal</span>
                <span className="font-mono text-zinc-900 font-bold">
                  Rs. {subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
              
              <div className="flex justify-between items-center text-zinc-500 font-light">
                <span>Card Discount Applied ({discountRate}%)</span>
                <span className="font-mono text-red-600 font-bold">
                  {discountAmount > 0 ? `- Rs. ${discountAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : 'Rs. 0.00'}
                </span>
              </div>

              <div className="flex justify-between items-center text-zinc-500 font-light">
                <span>Shipping & Express Courier</span>
                <span className="font-bold text-emerald-600 uppercase tracking-wider text-[10px]">FREE SHIPPING</span>
              </div>

              <div className="border-t border-zinc-200 pt-3 flex justify-between items-end">
                <span className="text-xs font-black uppercase tracking-wider text-zinc-800">Final Charge To Wallet</span>
                <span className="font-mono text-xl font-black text-zinc-950">
                  Rs. {netAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            <div className="p-3 bg-zinc-100 border border-zinc-200 text-[10px] text-zinc-500 font-mono uppercase tracking-wider flex items-center gap-2 rounded-sm justify-center">
              <ShieldCheck className="w-4 h-4 text-zinc-700 shrink-0" />
              Symmetric Encryption Standard Secure
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

// Internal reusable card visualization component
interface CardVisualProps {
  card: Card;
  onSelect?: () => void;
  isSelected?: boolean;
}

const CardVisual: React.FC<CardVisualProps> = ({ card, onSelect, isSelected }) => {
  // Format Card Number into clean blocks: 1234-5678-9012-3444
  const formatCardNumber = (num: string) => {
    const cleaned = num.replace(/\s+/g, '');
    const blocks = [];
    for (let i = 0; i < cleaned.length; i += 4) {
      blocks.push(cleaned.substring(i, i + 4));
    }
    return blocks.join('-');
  };

  const isCredit = card.cardType === 'Credit';

  return (
    <div 
      onClick={onSelect}
      className={`relative w-full aspect-[1.58/1] rounded-sm overflow-hidden p-5 sm:p-6 text-white transition-all shadow-md group ${
        onSelect ? 'cursor-pointer hover:-translate-y-1 hover:shadow-lg' : ''
      } ${
        isSelected 
          ? 'ring-4 ring-zinc-950 ring-offset-2' 
          : 'ring-1 ring-white/10'
      } ${
        isCredit 
          ? 'bg-gradient-to-br from-zinc-900 via-neutral-950 to-zinc-900' 
          : 'bg-gradient-to-br from-zinc-900 via-zinc-950 to-neutral-900'
      }`}
    >
      <div className="absolute inset-0 bg-white/[0.02] bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.06),transparent)] pointer-events-none" />
      
      {/* Card Header branding, debit/credit info */}
      <div className="flex items-start justify-between">
        <Landmark className="w-8 h-8 text-zinc-300" />
        <span className="px-2 py-0.5 rounded-sm bg-white/10 text-[9px] font-mono tracking-widest uppercase text-zinc-100 font-bold border border-white/5">
          {card.cardType}
        </span>
      </div>

      {/* Embedded Chip graphic */}
      <div className="w-9 h-7 bg-zinc-800 border border-zinc-700 rounded-sm mt-4 flex items-center justify-center">
        <div className="w-7 h-5 border border-zinc-700/50 rounded-sm" />
      </div>

      {/* Formatted Number display */}
      <div className="text-sm font-mono tracking-widest mt-4 text-center text-zinc-100">
        {formatCardNumber(card.cardNumber)}
      </div>

      {/* Card Footer Holder Detail */}
      <div className="flex items-end justify-between mt-auto">
        <div>
          <p className="text-[8px] font-mono uppercase tracking-widest text-zinc-500">Cardholder</p>
          <p className="text-xs font-bold uppercase tracking-wide truncate max-w-[130px] mt-0.5 text-zinc-300">{card.nameOnCard}</p>
        </div>
        <div className="text-right">
          <p className="text-[8px] font-mono uppercase tracking-widest text-zinc-550">Val Exp</p>
          <p className="text-[11px] font-mono font-bold text-zinc-350">{card.expiryDate.split('-')[1]}/{(card.expiryDate.split('-')[0] || '').substring(2)}</p>
        </div>
      </div>

      {/* Selection Check Hover circle */}
      {onSelect && (
        <div className="absolute bottom-4 right-4 w-7 h-7 bg-white/5 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-white/10 text-white hover:bg-zinc-850">
          <Check className="w-3.5 h-3.5" />
        </div>
      )}
    </div>
  );
};
