import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X, Server, Database, AlertCircle, Sparkles, RefreshCw, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface DeveloperPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeveloperPanel: React.FC<DeveloperPanelProps> = ({ isOpen, onClose }) => {
  const { apiConfig, setApiConfig, showToast } = useApp();
  const [mode, setMode] = useState<'simulator' | 'live'>(apiConfig.mode);
  const [baseUrl, setBaseUrl] = useState(apiConfig.baseUrl);
  const [forceFail, setForceFail] = useState(false);

  useEffect(() => {
    setMode(apiConfig.mode);
    setBaseUrl(apiConfig.baseUrl);
    setForceFail(localStorage.getItem('ekart_simulate_payment_fail') === 'true');
  }, [apiConfig, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    setApiConfig({ mode, baseUrl });
    onClose();
  };

  const handleToggleFail = (val: boolean) => {
    setForceFail(val);
    localStorage.setItem('ekart_simulate_payment_fail', val ? 'true' : 'false');
    showToast(
      val 
        ? "Forced Payment Fail is ACTIVE. Checkout will trigger Failure/Retry redirect with 400 Bad Request error reason." 
        : "Forced failures disabled. Checkout will succeed.",
      'success'
    );
  };

  const handleResetSimulator = () => {
    if (confirm("Reset simulator database (cleans cart, cards, registration logs)?")) {
      localStorage.removeItem('ekart_sim_carts');
      localStorage.removeItem('ekart_sim_cards');
      localStorage.removeItem('ekart_sim_orders');
      localStorage.removeItem('ekart_sim_users');
      localStorage.removeItem('ekart_simulate_payment_fail');
      showToast("Simulation databases successfully rebuilt!", 'success');
      setTimeout(() => window.location.reload(), 1000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="w-full max-w-md bg-zinc-900 border border-zinc-800 text-white rounded-sm shadow-2xl overflow-hidden font-sans"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <Server className="w-5 h-5 text-zinc-400" />
            <h3 className="text-base font-bold uppercase tracking-wider">API Connection Sandbox</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-sm text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Service Mode Selector */}
          <div>
            <label className="block text-xs font-mono text-zinc-400 uppercase tracking-widest mb-2">Endpoint Engine Mode</label>
            <div className="grid grid-cols-2 gap-2 bg-zinc-950 p-1.5 rounded-sm border border-zinc-800">
              <button
                type="button"
                onClick={() => setMode('simulator')}
                className={`py-2 px-3 rounded-sm text-xs font-bold uppercase tracking-wide transition-all ${
                  mode === 'simulator' 
                    ? 'bg-zinc-800 text-white shadow-md' 
                    : 'text-zinc-500 hover:text-white'
                }`}
              >
                Simulator Mode
              </button>
              <button
                type="button"
                onClick={() => setMode('live')}
                className={`py-2 px-3 rounded-sm text-xs font-bold uppercase tracking-wide transition-all ${
                  mode === 'live' 
                    ? 'bg-zinc-800 text-white shadow-md' 
                    : 'text-zinc-500 hover:text-white'
                }`}
              >
                Live Microservices
              </button>
            </div>
            <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
              {mode === 'simulator' 
                ? '💻 Using a local high-fidelity database engine. Fully interactive, loaded with default products, saved cards, registration logic, and realistic latency.'
                : '🌐 Making real REST calls to your spring-boot microservices (/customer-api, /product-api, /cart-api, /payment-api, /order-api).'}
            </p>
          </div>

          {/* Base URL (only in Live) */}
          {mode === 'live' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="space-y-2"
            >
              <label className="block text-xs font-mono text-zinc-400 uppercase tracking-widest">Gateway Base URL</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. http://localhost:8080"
                  value={baseUrl}
                  onChange={(e) => setBaseUrl(e.target.value)}
                  className="flex-1 px-3 py-2 bg-zinc-950 border border-zinc-800 rounded-sm text-sm text-white font-mono focus:outline-none focus:ring-1 focus:ring-zinc-400"
                />
              </div>
              <p className="text-[11px] text-zinc-500 leading-normal">
                Leave empty for relative routes (routes through sandbox reverse proxy), or pass your custom production/local address.
              </p>
            </motion.div>
          )}

          {/* Simulate Payment Failure Toggle */}
          <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-sm space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <AlertCircle className="w-4 h-4 text-zinc-400" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-200">Simulate Payment Failure</h4>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  Toggle to force CVV verification failure (400 Bad Request simulation) to verify the required "Failure/Retry page".
                </p>
              </div>
              
              <input
                type="checkbox"
                checked={forceFail}
                onChange={(e) => handleToggleFail(e.target.checked)}
                className="w-4 h-4 text-zinc-300 bg-zinc-800 border-zinc-750 rounded-sm focus:ring-zinc-500"
              />
            </div>
          </div>

          {/* Re-seed button */}
          <div className="flex justify-between items-center text-xs text-zinc-400 pt-2 border-t border-zinc-800">
            <span>Simulator diagnostics:</span>
            <button
              onClick={handleResetSimulator}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-zinc-950 border border-zinc-800 hover:text-white hover:border-zinc-700 transition-colors uppercase tracking-wider font-semibold font-mono"
            >
              <RefreshCw className="w-3 h-3" />
              Reset DB Seed
            </button>
          </div>

        </div>

        <div className="px-6 py-4 border-t border-zinc-800 bg-zinc-950 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 rounded-sm bg-white border border-zinc-700 text-zinc-950 hover:bg-zinc-100 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            Save Configuration
          </button>
        </div>
      </motion.div>
    </div>
  );
};
