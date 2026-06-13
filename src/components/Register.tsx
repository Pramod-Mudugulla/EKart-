import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { KeyRound, User, Phone, MapPin, Mail, AlertCircle, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export const Register: React.FC = () => {
  const { register, setView } = useApp();
  const [name, setName] = useState('');
  const [emailId, setEmailId] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [errorLocal, setErrorLocal] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Form Validation
  const validateForm = () => {
    // 1. Name validation: only alphabets with a single space between words.
    if (!name.trim()) {
      return "Name is mandatory";
    }
    const nameRegex = /^[a-zA-Z]+( [a-zA-Z]+)*$/;
    if (!nameRegex.test(name)) {
      return "Name should contain only alphabets with a single space between the words.";
    }
    if (name.length > 50) {
      return "Name should not be more than 50 characters.";
    }

    // 2. Email validation
    if (!emailId.trim()) {
      return "Email ID is mandatory";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailId)) {
      return "Email ID Pattern is invalid";
    }

    // 3. Phone number validation: 10 digits
    if (!phoneNumber) {
      return "Phone Number is mandatory";
    }
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phoneNumber)) {
      return "Phone Number should be of 10 digits.";
    }

    // 4. Address validation
    if (!address.trim()) {
      return "Address is mandatory";
    }

    // 5. Password validation: at least one uppercase, localcase, digit, special char
    if (!password) {
      return "Password is mandatory";
    }
    const regexUpper = /[A-Z]/;
    const regexLower = /[a-z]/;
    const regexDigit = /[0-9]/;
    const regexSpecial = /[^A-Za-z0-9]/;

    if (!regexUpper.test(password) || !regexLower.test(password) || !regexDigit.test(password) || !regexSpecial.test(password)) {
      return "Password should contain at least one uppercase, one lowercase, one digit and one special character.";
    }

    // 6. Confirm password validation
    if (!confirmPassword) {
      return "Confirm Password is mandatory";
    }
    if (password !== confirmPassword) {
      return "Please re-enter the password. Passwords do not match.";
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorLocal(null);

    const validationError = validateForm();
    if (validationError) {
      setErrorLocal(validationError);
      return;
    }

    setLoading(true);
    try {
      await register({
        emailId,
        name,
        phoneNumber,
        address,
        password
      });
    } catch (err: any) {
      setErrorLocal(err.message || 'Registration failed. The email id is already in use.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-zinc-50">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-4xl bg-white rounded-sm shadow-lg overflow-hidden border border-zinc-200 grid md:grid-cols-12"
      >
        {/* Left Side: Graphic / Branding summary */}
        <div className="hidden md:flex md:col-span-4 bg-zinc-950 p-8 flex-col justify-between relative overflow-hidden text-white">
          <div className="absolute inset-0 z-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&q=80&w=600')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-zinc-950/95 to-transparent z-10" />

          <button 
            type="button"
            onClick={() => setView('login')}
            className="self-start flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-zinc-400 hover:text-white transition-colors z-20 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to login
          </button>

          <div className="relative z-20 my-12">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">EKART REGISTRATION</span>
            <h2 className="text-2xl font-black uppercase tracking-tight mt-2 font-sans">JOIN THE CIRCLE</h2>
            <p className="text-zinc-400 text-xs mt-3 leading-relaxed">
              Verify your information in real-time according to system-wide microservices rules. Set a robust security phrase to begin checking out.
            </p>
          </div>

          <div className="relative z-20 text-[11px] text-zinc-500 font-mono">
            EKART CLIENT V2.0.4 — DESIGN BY MINIMAL-NIKE
          </div>
        </div>

        {/* Right Side: Registration Form */}
        <form onSubmit={handleSubmit} className="p-8 sm:p-10 md:col-span-8 flex flex-col justify-center space-y-6">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tight text-zinc-900 font-sans">CREATE AN ACCOUNT</h1>
            <p className="text-zinc-400 text-xs mt-1">Please enter your personal particulars. Fields are checked for strict formatting.</p>
          </div>

          {errorLocal && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3.5 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2.5"
            >
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div className="text-xs leading-4">
                <p className="font-bold text-red-900 uppercase tracking-wide">Validation error</p>
                <p className="text-red-700 font-medium">{errorLocal}</p>
              </div>
            </motion.div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="e.g. Pramod Mudugulla"
                  value={name}
                  onChange={(e) => { setName(e.target.value); setErrorLocal(null); }}
                  className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-sm text-xs text-zinc-900 focus:outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                />
              </div>
              <p className="text-[9px] text-zinc-400 mt-1">Only letters and single spaces between words.</p>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Email ID</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="name@domain.com"
                  value={emailId}
                  onChange={(e) => { setEmailId(e.target.value); setErrorLocal(null); }}
                  className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-sm text-xs text-zinc-900 focus:outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                />
              </div>
              <p className="text-[9px] text-zinc-400 mt-1">Valid format with domain extension.</p>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="e.g. 9876543210"
                  value={phoneNumber}
                  onChange={(e) => { setPhoneNumber(e.target.value); setErrorLocal(null); }}
                  className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-sm text-xs text-zinc-900 focus:outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                />
              </div>
              <p className="text-[9px] text-zinc-400 mt-1">10-digit mobile number.</p>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Permanent Address</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
                <input
                  type="text"
                  placeholder="e.g. 123, Civil Lines, Delhi"
                  value={address}
                  onChange={(e) => { setAddress(e.target.value); setErrorLocal(null); }}
                  className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-sm text-xs text-zinc-900 focus:outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                />
              </div>
              <p className="text-[9px] text-zinc-400 mt-1">Delivery destination for items.</p>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Passphrase</label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setErrorLocal(null); }}
                  className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-sm text-xs text-zinc-900 focus:outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                />
              </div>
              <p className="text-[9px] text-zinc-400 mt-1">Min 1 upper, 1 lower, 1 digit, 1 special character.</p>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-zinc-500 mb-1">Confirm Passphrase</label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-3 w-4 h-4 text-zinc-400" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => { setConfirmPassword(e.target.value); setErrorLocal(null); }}
                  className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-sm text-xs text-zinc-900 focus:outline-none focus:border-zinc-950 focus:bg-white transition-all font-medium"
                />
              </div>
              <p className="text-[9px] text-zinc-400 mt-1">Re-enter your password to lock and confirm.</p>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-zinc-950 hover:bg-zinc-800 text-white rounded-sm font-bold text-xs uppercase tracking-widest transition-all cursor-pointer disabled:bg-zinc-300"
            >
              {loading ? 'Creating Account...' : 'Register Account'}
            </button>
          </div>

          <div className="text-center pt-2 border-t border-zinc-100 flex items-center justify-center gap-1.5 text-xs text-zinc-500">
            <span>Are you a registered user?</span>
            <button
              type="button"
              onClick={() => setView('login')}
              className="font-bold text-zinc-950 hover:text-zinc-650 underline transition-colors cursor-pointer uppercase tracking-wider text-[11px]"
            >
              Login here
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
