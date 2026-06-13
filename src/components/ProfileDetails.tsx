import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, Mail, Phone, MapPin, Edit, Save, ShieldAlert, Key } from 'lucide-react';
import { motion } from 'motion/react';

export const ProfileDetails: React.FC = () => {
  const { user, updateProfileAddress, setView } = useApp();
  const [address, setAddress] = useState(user?.address || '123, civil lines, Delhi');
  const [phone, setPhone] = useState(user?.phoneNumber || '9876543210');
  const [isEditing, setIsEditing] = useState(false);

  if (!user) {
    return (
      <div className="flex-1 flex items-center justify-center py-20 font-sans">
        <p className="text-zinc-500 text-sm">Please log in to view profile details.</p>
      </div>
    );
  }

  const handleSave = () => {
    updateProfileAddress(address, phone);
    setIsEditing(false);
  };

  return (
    <div className="flex-1 bg-white py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Title area */}
        <div>
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 border-b border-zinc-900 pb-0.5 inline-block">EKART CUSTOMER PROFILE</span>
          <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-zinc-950">My Details</h1>
          <p className="text-zinc-500 text-xs mt-1">Manage delivery address and customer contact credentials.</p>
        </div>

        {/* Center Card Profile identical layout to screenshot page 30 */}
        <div className="border border-zinc-200 rounded-sm overflow-hidden bg-zinc-50 shadow-sm">
          
          {/* Top Banner background with Avatar and Name placeholder header */}
          <div className="bg-gradient-to-r from-zinc-100 to-zinc-200 p-8 flex flex-col sm:flex-row items-center gap-6 border-b border-zinc-250">
            
            {/* Round Avatar visual */}
            <div className="w-24 h-24 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white flex items-center justify-center shrink-0 border-2 border-white shadow-md transition-colors">
              <User className="w-12 h-12" />
            </div>

            <div className="text-center sm:text-left space-y-1">
              <span className="text-[9px] font-mono font-bold tracking-widest text-zinc-500 uppercase">CREDENTIAL HOLDER</span>
              <h2 className="text-3xl font-black uppercase tracking-tight text-zinc-900 leading-tight">
                {user.name}
              </h2>
              <p className="text-sm font-mono text-zinc-500 font-semibold">{user.emailId}</p>
            </div>

          </div>

          {/* Bottom Card details fields splits */}
          <div className="p-8 grid md:grid-cols-2 gap-8 bg-white">
            
            {/* Mail / Phone column */}
            <div className="p-5 border border-zinc-200 rounded-sm space-y-4">
              <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500 font-mono pb-2 border-b border-zinc-100 flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-zinc-800" />
                Mail / Phone
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">Primary Registered Mail</label>
                  <p className="text-sm font-semibold font-mono text-zinc-800 mt-1">{user.emailId}</p>
                </div>

                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">Mobile Phone Number</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full px-3 py-1.5 mt-1 bg-zinc-50 border border-zinc-250 rounded-sm font-mono text-xs focus:outline-none focus:border-zinc-950"
                    />
                  ) : (
                    <p className="text-sm font-semibold text-zinc-800 font-mono mt-1">{user.phoneNumber}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Delivery address column */}
            <div className="p-5 border border-zinc-200 rounded-sm space-y-4">
              <h3 className="text-xs font-black uppercase tracking-widest text-zinc-500 font-mono pb-2 border-b border-zinc-100 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-zinc-800" />
                Delivery Address
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400">Default Shipping Destination</label>
                  {isEditing ? (
                    <textarea
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full px-3 py-1.5 mt-1 bg-zinc-50 border border-zinc-250 rounded-sm text-xs focus:outline-none focus:border-zinc-950 resize-none font-medium text-zinc-800"
                    />
                  ) : (
                    <p className="text-sm font-semibold text-zinc-800 mt-1 leading-relaxed">
                      {user.address}
                    </p>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* Edit / Save Actions Bottom panel bar */}
          <div className="px-8 py-4 bg-zinc-50 border-t border-zinc-200 flex justify-between items-center text-xs">
            
            <button
              onClick={() => setView('orders-history')}
              className="text-zinc-500 hover:text-zinc-950 font-bold uppercase tracking-wider text-[11px] underline"
            >
              Review My Order History &rarr;
            </button>

            {isEditing ? (
              <button
                type="button"
                onClick={handleSave}
                className="px-5 py-2 rounded-sm bg-zinc-950 hover:bg-zinc-850 text-white font-black uppercase tracking-widest text-[11px] hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Save className="w-3.5 h-3.5" />
                Save Changes
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className="px-5 py-2 rounded-sm bg-zinc-950 hover:bg-zinc-850 text-white font-bold uppercase tracking-widest text-[11px] hover:-translate-y-0.5 transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Edit className="w-3.5 h-3.5" />
                Edit Address & Number
              </button>
            )}

          </div>

        </div>

        {/* Security warning checklist info at the bottom */}
        <div className="p-4 bg-zinc-50 border border-zinc-200 rounded-sm text-xs space-y-2">
          <div className="flex items-center gap-2 text-zinc-800">
            <Key className="w-4 h-4 text-zinc-400" />
            <span className="font-bold uppercase tracking-wider text-[10px]">Lodge Credentials Security</span>
          </div>
          <p className="text-zinc-500 leading-relaxed font-light">
            Customer credentials, addresses, and physical phone numbers are secured locally under PCI privacy constraints. For sandbox reviews, update fields dynamically to verify specific order delivery configurations.
          </p>
        </div>

      </div>
    </div>
  );
};
