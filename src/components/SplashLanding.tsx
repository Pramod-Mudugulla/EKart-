import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, Sparkles, Shield, Compass, Truck, CreditCard } from 'lucide-react';
import { motion } from 'motion/react';

export const SplashLanding: React.FC = () => {
  const { setView } = useApp();

  const featured = [
    {
      name: "Canyon JetCam",
      price: "Rs. 50,000",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=400",
      tag: "COMMERCIAL PRIME"
    },
    {
      name: "Bot E5s Plus",
      price: "Rs. 16,000",
      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&q=80&w=400",
      tag: "TITANIUM SHIELD"
    },
    {
      name: "Front LP 6677",
      price: "Rs. 45,000",
      image: "https://images.unsplash.com/photo-1496181130204-755241524eab?auto=format&fit=crop&q=80&w=400",
      tag: "STEALTH BLACK"
    }
  ];

  return (
    <div className="flex-1 bg-white flex flex-col font-sans">
      
      {/* 1. HERO HERO STARK BOARD */}
      <div className="relative bg-zinc-950 text-white py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden border-b border-zinc-900 text-center">
        {/* Editorial overlay background */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-zinc-950/80 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <span className="inline-block px-3 py-1 bg-white/10 border border-white/25 text-white text-[10px] sm:text-xs font-mono tracking-widest uppercase font-bold">
            EKART MICROSERVICES PORTAL
          </span>
          
          <h1 className="text-5xl sm:text-7xl font-sans font-black uppercase tracking-tight leading-none text-zinc-100">
            CHOOSE THE <br/>UNEXPECTED
          </h1>

          <p className="text-zinc-400 text-sm sm:text-base max-w-lg mx-auto font-light leading-relaxed">
            Where extreme geometric minimalism meets scalable high-purity database checkout channels. Log in to explore the catalogs and checkout utilizing Credit Card discount policies.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-4">
            <button
              onClick={() => setView('login')}
              className="w-full sm:w-auto px-8 py-4 bg-white text-zinc-950 font-black text-xs uppercase tracking-widest hover:bg-zinc-200 transition-colors cursor-pointer rounded-sm shadow-md flex items-center justify-center gap-2"
            >
              Sign In To Account
              <ArrowRight className="w-4 h-4 text-zinc-950" />
            </button>
            
            <button
              onClick={() => setView('register')}
              className="w-full sm:w-auto px-8 py-4 bg-zinc-900 border border-zinc-805 text-white font-bold text-xs uppercase tracking-widest hover:bg-zinc-800 transition-colors cursor-pointer rounded-sm"
            >
              Register Customer Profile
            </button>
          </div>
        </div>
      </div>

      {/* 2. THREE BENEFIT MODULES */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 border-b border-zinc-100">
        <div className="grid md:grid-cols-3 gap-8">
          
          <div className="space-y-3.5 p-6 bg-white rounded-sm border border-zinc-200 border-l-4 border-l-zinc-950 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-zinc-100 text-zinc-900 flex items-center justify-center">
              <Compass className="w-5 h-5 text-zinc-900" />
            </div>
            <h3 className="text-xs font-black uppercase tracking-wider text-zinc-900 font-sans">MICROSERVICES EDGE</h3>
            <p className="text-zinc-500 text-xs font-light leading-relaxed">
              Interconnected micro-architectures (Customer, Product, Cart, Payment, & Order APIs) routing through highly resilient secure channels on Spring Boot.
            </p>
          </div>

          <div className="space-y-3.5 p-6 bg-white rounded-sm border border-zinc-200 border-l-4 border-l-zinc-300 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-zinc-100 text-zinc-900 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-zinc-900" />
            </div>
            <h3 className="text-xs font-black uppercase tracking-wider text-zinc-900 font-sans">SAVED CARDS PAYMENT</h3>
            <p className="text-zinc-500 text-xs font-light leading-relaxed">
              Safely register credit or debit instruments. Credit checkouts automatically apply 10% discounts globally, while debit applies 5%.
            </p>
          </div>

          <div className="space-y-3.5 p-6 bg-white rounded-sm border border-zinc-200 border-l-4 border-l-zinc-300 shadow-sm">
            <div className="w-10 h-10 rounded-full bg-zinc-100 text-zinc-900 flex items-center justify-center">
              <Truck className="w-5 h-5 text-zinc-900" />
            </div>
            <h3 className="text-xs font-black uppercase tracking-wider text-zinc-900 font-sans">BUYER PROTECTION</h3>
            <p className="text-zinc-500 text-xs font-light leading-relaxed">
              Every dispatched checkout order generates tracking registries on MySQL collections. Free trackable freight couriers are deployed as standard.
            </p>
          </div>

        </div>
      </div>

      {/* 3. SHOWCASE REELS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-2 text-center mb-12">
          <span className="text-[10px] font-mono tracking-widest uppercase text-zinc-500 font-extrabold border-b border-zinc-900 pb-1 px-1">PRISTINE COMMODITIES</span>
          <h2 className="text-3xl font-black uppercase tracking-tight text-zinc-955 font-sans pt-2">FEATURED ARTICLES</h2>
          <p className="text-zinc-550 text-xs max-w-sm mx-auto font-light leading-normal">
            A small taste of the pristine, high-resolution listings available in the logged-in product catalog suite.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((item, idx) => (
            <div key={idx} className="group border border-zinc-200 rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-all bg-white">
              <div className="aspect-[4/3] bg-zinc-50 overflow-hidden relative">
                <img
                  referrerPolicy="no-referrer"
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute bottom-3 left-3 px-2 py-0.5 bg-zinc-950 rounded-sm text-[8px] font-mono font-bold tracking-wider uppercase text-zinc-100">
                  {item.tag}
                </span>
              </div>
              
              <div className="p-5 flex justify-between items-center bg-white border-t border-zinc-100">
                <div>
                  <h4 className="font-extrabold text-zinc-950 uppercase tracking-tight text-xs">{item.name}</h4>
                  <p className="text-[10px] font-mono text-zinc-400 font-bold tracking-wider uppercase mt-0.5">EKart Stock Range</p>
                </div>
                <span className="font-mono text-xs font-bold text-zinc-950 bg-zinc-50 px-2.5 py-1.5 rounded-sm border border-zinc-200">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Call to register banner bottom page */}
        <div className="mt-20 p-8 sm:p-12 rounded-sm bg-zinc-950 text-white relative overflow-hidden flex flex-col items-center justify-center text-center gap-6 border border-zinc-900 shadow-xl">
          <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center" />
          
          <div className="relative z-10 max-w-lg space-y-2">
            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight leading-none text-zinc-105">READY TO EXPLORE THE GEAR?</h3>
            <p className="text-zinc-400 text-xs font-light max-w-sm mx-auto leading-normal">Create your customer login instantly today to fill up your shopping bags and trigger valid card payment gateway codes.</p>
          </div>

          <button
            onClick={() => setView('register')}
            className="relative z-10 px-8 py-3.5 bg-white text-zinc-950 font-black uppercase text-xs tracking-widest hover:bg-zinc-200 transition-colors cursor-pointer rounded-sm shadow-md"
          >
            Create Customer Profile
          </button>
        </div>

      </div>

    </div>
  );
};
