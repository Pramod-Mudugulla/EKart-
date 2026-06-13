import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Eye, EyeOff, AlertCircle, Sparkles, LogIn, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export const Login: React.FC = () => {
  const { login, setView, showToast } = useApp();
  const [emailId, setEmailId] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [errorLocal, setErrorLocal] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Validation patterns
  const validate = () => {
    if (!emailId.trim()) {
      return "Email ID is mandatory";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailId)) {
      return "Email ID Pattern is invalid";
    }
    if (!password) {
      return "Password is mandatory";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorLocal(null);

    const validationError = validate();
    if (validationError) {
      setErrorLocal(validationError);
      return;
    }

    setLoading(true);
    try {
      await login(emailId, password);
    } catch (err: any) {
      setErrorLocal(err.message || 'No customer found with the email id / invalid data');
    } finally {
      setLoading(false);
    }
  };

  const handlePreFill = (email: string, pass: string) => {
    setEmailId(email);
    setPassword(pass);
    setErrorLocal(null);
  };

  return (
    <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-zinc-50">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl bg-white rounded-sm shadow-lg overflow-hidden border border-zinc-200 grid md:grid-cols-12"
      >
        {/* Left Side: Editorial Banner */}
        <div className="hidden md:flex md:col-span-5 bg-zinc-950 p-8 flex-col justify-between relative overflow-hidden text-white">
          <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&q=80&w=600')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-zinc-950/90 to-transparent z-10" />
          
          <div className="relative z-20">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400">EKART PLATFORM</span>
            <h2 className="text-3xl font-black uppercase tracking-tight mt-3 font-sans">EXPERIENCE THE FLOW</h2>
          </div>

          <div className="relative z-20 space-y-4">
            <p className="text-xs text-zinc-400 font-light leading-relaxed">
              Clean geometric structures paired with minimal layout bounds. Log in to manage product catalogs and complete payments instantly.
            </p>
            <div className="p-3.5 bg-zinc-900 border border-zinc-800 rounded-sm space-y-2">
              <span className="text-[10px] font-mono tracking-wider uppercase font-bold text-zinc-300">Sandbox Quick-Logins:</span>
              <div className="flex flex-col gap-1.5">
                <button
                  onClick={() => handlePreFill('pramodmudugulla@gmail.com', 'Password123!')}
                  type="button"
                  className="w-full text-left font-mono text-[11px] text-zinc-400 hover:text-white transition-colors truncate font-semibold"
                >
                  👥 pramodmudugulla@gmail
                </button>
                <button
                  onClick={() => handlePreFill('amy@infosys.com', 'AmyPass123!')}
                  type="button"
                  className="w-full text-left font-mono text-[11px] text-zinc-400 hover:text-white transition-colors truncate font-semibold"
                >
                  🌸 amy@infosys.com
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <form onSubmit={handleSubmit} className="p-8 sm:p-12 md:col-span-7 flex flex-col justify-center space-y-8">
          <div>
            <h1 className="text-3xl font-black uppercase tracking-tight text-zinc-950 font-sans leading-none">LOGIN TO ACCOUNT</h1>
            <p className="text-zinc-500 text-xs mt-1">Please enter your credentials to access the services.</p>
          </div>

          {errorLocal && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 bg-red-50 border border-red-200 rounded-sm flex items-start gap-3"
            >
              <AlertCircle className="w-5 h-5 text-red-650 shrink-0 mt-0.5" />
              <div className="text-xs leading-5">
                <p className="font-bold text-red-950 uppercase tracking-wide">Validation Notice</p>
                <p className="text-red-700 font-semibold">{errorLocal}</p>
              </div>
            </motion.div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="emailId" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1.5">Email Address</label>
              <input
                id="emailId"
                type="text"
                placeholder="name@domain.com"
                value={emailId}
                onChange={(e) => { setEmailId(e.target.value); setErrorLocal(null); }}
                className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm text-xs text-zinc-900 focus:outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1.5">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPass ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setErrorLocal(null); }}
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-sm text-xs text-zinc-900 focus:outline-none focus:border-zinc-950 focus:bg-white transition-all pr-12 font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 rounded hover:bg-zinc-100 text-zinc-400 hover:text-zinc-650 transition-colors"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-zinc-950 hover:bg-zinc-800 text-white rounded-sm font-black text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2 disabled:bg-zinc-400 cursor-pointer"
            >
              {loading ? 'Authenticating...' : 'Sign In'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="text-center pt-4 border-t border-zinc-100">
            <p className="text-xs text-zinc-500 font-medium">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => setView('register')}
                className="font-bold text-zinc-950 hover:text-zinc-605 underline transition-colors cursor-pointer uppercase text-xs tracking-widest pl-1"
              >
                Register here
              </button>
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
