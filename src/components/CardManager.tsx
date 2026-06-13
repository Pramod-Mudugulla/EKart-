import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Save, RefreshCcw, ArrowLeft, CreditCard, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const CardManager: React.FC = () => {
  const { saveCard, setView, user } = useApp();
  const [cardType, setCardType] = useState<'Credit' | 'Debit' | ''>('');
  const [cardNumber, setCardNumber] = useState('');
  const [nameOnCard, setNameOnCard] = useState('');
  const [cvv, setCvv] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  
  const [errorLocal, setErrorLocal] = useState<string | null>(null);

  const validateCard = () => {
    // 1. Card Type dropdown validation
    if (!cardType) {
      return "Please select Card Type";
    }

    // 2. Card Number validation: 16 digits
    if (!cardNumber) {
      return "Please enter a 16-digit Card Number";
    }
    const cardNumRegex = /^\d{16}$/;
    if (!cardNumRegex.test(cardNumber.replace(/\s+/g, ''))) {
      return "Card Number should be of 16 digits";
    }

    // 3. CVV validation: 3 digits
    if (!cvv) {
      return "Please enter a 3-digit CVV";
    }
    const cvvRegex = /^\d{3}$/;
    if (!cvvRegex.test(cvv)) {
      return "CVV should be of 3 digits";
    }

    // 4. Name on Card validation: English letters and spaces, single-space format, max 50 chars, no empty spaces
    if (!nameOnCard.trim()) {
      return "Please enter Name on Card";
    }
    const nameRegex = /^[a-zA-Z]+( [a-zA-Z]+)*$/;
    if (!nameRegex.test(nameOnCard)) {
      return "Name on Card should contain only English letters with single space between words";
    }
    if (nameOnCard.length > 50) {
      return "Name on Card must not exceed 50 characters";
    }

    // 5. Expiry Date validation: future date
    if (!expiryDate) {
      return "Please enter Expiry Date";
    }
    const expiry = new Date(expiryDate);
    const today = new Date();
    // Compare year and month
    if (expiry <= today) {
      return "Expiry Date should be of future date";
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorLocal(null);

    const validationError = validateCard();
    if (validationError) {
      setErrorLocal(validationError);
      return;
    }

    if (!user) return;

    await saveCard({
      cardType: cardType as 'Credit' | 'Debit',
      cardNumber: cardNumber.replace(/\s+/g, ''),
      nameOnCard: nameOnCard.trim(),
      cvv: parseInt(cvv),
      expiryDate: expiryDate,
      customerEmailId: user.emailId
    });
  };

  const handleReset = () => {
    setCardType('');
    setCardNumber('');
    setNameOnCard('');
    setCvv('');
    setExpiryDate('');
    setErrorLocal(null);
  };

  return (
    <div className="flex-1 bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto bg-zinc-50 border border-zinc-200 rounded-sm shadow-sm overflow-hidden grid md:grid-cols-12">
        
        {/* Left column Illustration */}
        <div className="hidden md:flex md:col-span-5 bg-zinc-950 p-8 flex-col justify-between relative overflow-hidden text-white">
          <div className="absolute inset-0 z-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=600')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-zinc-950/90 to-transparent z-10" />

          <button
            onClick={() => setView('place-order')}
            className="self-start flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400 hover:text-white transition-colors z-20 cursor-pointer animate-none"
          >
            <ArrowLeft className="w-4 h-4" />
            Want to Place Order? Go Back
          </button>

          <div className="relative z-20 my-10">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-500 pb-0.5 inline-block">SECURE PROFILE GATEWAY</span>
            <h2 className="text-2xl font-bold uppercase tracking-tight mt-2 font-sans">WALLET VAULT</h2>
            <p className="text-zinc-400 text-xs mt-3 leading-relaxed">
              Register Debit or Credit cards to enable single-click CVV payments on matching active microservices databases.
            </p>
          </div>

          <div className="relative z-20 text-[10px] font-mono text-zinc-500">
            PCI-DSS COMPLIANT ENCRYPTION PROTECTED
          </div>
        </div>

        {/* Right column Form */}
        <form onSubmit={handleSubmit} className="p-8 sm:p-12 md:col-span-7 flex flex-col justify-center space-y-6">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tight text-zinc-900 font-sans">SAVE YOUR CARD</h1>
            <p className="text-zinc-400 text-xs mt-1">Add electronic payment methods to enable instant ordering.</p>
          </div>

          {errorLocal && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 bg-red-50 border border-red-200 rounded-sm flex items-start gap-2.5"
            >
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div className="text-xs leading-4">
                <p className="font-bold text-red-900 uppercase tracking-wide">Validation alert</p>
                <p className="text-red-700 font-medium">{errorLocal}</p>
              </div>
            </motion.div>
          )}

          <div className="space-y-4">
            
            {/* Card Type */}
            <div>
              <label htmlFor="cardType" className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Card Type</label>
              <select
                id="cardType"
                value={cardType}
                onChange={(e) => { setCardType(e.target.value as 'Credit' | 'Debit'); setErrorLocal(null); }}
                className="w-full px-3 py-2.5 bg-white border border-zinc-200 rounded-sm text-xs font-semibold uppercase tracking-wider text-zinc-800 focus:outline-none focus:border-zinc-950 transition-all cursor-pointer"
              >
                <option value="">-- Choose Card Type --</option>
                <option value="Credit">Credit Card (10% Checkout Disc)</option>
                <option value="Debit">Debit Card (5% Checkout Disc)</option>
              </select>
            </div>

            {/* Card Number */}
            <div>
              <label htmlFor="cardNumber" className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Card Number</label>
              <div className="relative">
                <CreditCard className="absolute left-3 top-3 w-4.5 h-4.5 text-zinc-400" />
                <input
                  id="cardNumber"
                  type="text"
                  maxLength={19}
                  placeholder="e.g. 9876543210987654"
                  value={cardNumber}
                  onChange={(e) => { 
                    // Support numbers only
                    const cleaned = e.target.value.replace(/\D/g, '');
                    setCardNumber(cleaned); 
                    setErrorLocal(null); 
                  }}
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-zinc-200 rounded-sm text-xs text-zinc-900 focus:outline-none focus:border-zinc-950 font-mono tracking-widest"
                />
              </div>
              <p className="text-[9px] text-zinc-400 mt-1">Please enter a 16-digit Card Number</p>
            </div>

            {/* Exp Date & CVV side by side */}
            <div className="grid grid-cols-2 gap-4">
              
              <div>
                <label htmlFor="expiryDate" className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Expiry Date</label>
                <input
                  id="expiryDate"
                  type="date"
                  value={expiryDate}
                  onChange={(e) => { setExpiryDate(e.target.value); setErrorLocal(null); }}
                  className="w-full px-3 py-2.5 bg-white border border-zinc-200 rounded-sm text-xs font-mono text-zinc-800 focus:outline-none focus:border-zinc-950 cursor-pointer"
                />
                <p className="text-[9px] text-zinc-400 mt-1">Expiry Date should be of future date</p>
              </div>

              <div>
                <label htmlFor="cvv" className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Card Verification Code (CVV)</label>
                <input
                  id="cvv"
                  type="password"
                  maxLength={3}
                  placeholder="e.g. 123"
                  value={cvv}
                  onChange={(e) => { 
                    const v = e.target.value.replace(/\D/g, '');
                    setCvv(v); 
                    setErrorLocal(null); 
                  }}
                  className="w-full px-3 py-2.5 bg-white border border-zinc-200 rounded-sm text-xs font-mono text-zinc-900 tracking-widest focus:outline-none focus:border-zinc-950"
                />
                <p className="text-[9px] text-zinc-400 mt-1">Please enter a 3-digit CVV</p>
              </div>

            </div>

            {/* Name on Card */}
            <div>
              <label htmlFor="nameOnCard" className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Name on Card</label>
              <input
                id="nameOnCard"
                type="text"
                placeholder="e.g. AMY"
                value={nameOnCard}
                onChange={(e) => { setNameOnCard(e.target.value); setErrorLocal(null); }}
                className="w-full px-3 py-2.5 bg-white border border-zinc-200 rounded-sm text-xs font-bold uppercase text-zinc-900 focus:outline-none focus:border-zinc-950"
              />
              <p className="text-[9px] text-zinc-400 mt-1">Please enter a valid Name (Only English letters and spaces, up to 50 chars)</p>
            </div>

          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-150">
            <button
              type="button"
              onClick={handleReset}
              className="py-3 bg-zinc-205 hover:bg-zinc-300 text-zinc-800 text-xs font-bold uppercase tracking-widest rounded-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
              Reset
            </button>
            <button
              type="submit"
              className="py-3 bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-widest rounded-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <Save className="w-3.5 h-3.5" />
              Save
            </button>
          </div>

          <div className="text-center md:hidden">
            <button
              type="button"
              onClick={() => setView('place-order')}
              className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500 hover:text-zinc-950 underline"
            >
              Want to Place Order? Go Back
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
