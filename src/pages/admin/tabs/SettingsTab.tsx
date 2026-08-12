import React, { useState } from 'react';
import { Settings, Save, Shield, Lock, KeyRound, Mail, Phone, MapPin, DollarSign, Users, AlertCircle, Database, Server, CheckCircle2 } from 'lucide-react';
import { useStore } from '../../../context/StoreContext';
import { AdminUser } from '../../../types';

export const SettingsTab: React.FC = () => {
  const { storeSettings, updateStoreSettings, adminUser, showToast, backendStatus } = useStore();

  const [storeName, setStoreName] = useState(storeSettings.storeName);
  const [contactEmail, setContactEmail] = useState(storeSettings.contactEmail);
  const [contactPhone, setContactPhone] = useState(storeSettings.contactPhone);
  const [address, setAddress] = useState(storeSettings.address);
  const [currencySymbol, setCurrencySymbol] = useState(storeSettings.currencySymbol);
  const [freeShippingThreshold, setFreeShippingThreshold] = useState(storeSettings.freeShippingThreshold);
  const [defaultTaxRate, setDefaultTaxRate] = useState(storeSettings.defaultTaxRate);

  // Passcode change
  const [newPasscode, setNewPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');

  // Admin Team list simulation
  const [adminUsersList] = useState<AdminUser[]>([
    {
      id: 'admin-01',
      name: 'Master Administrator',
      email: 'admin@elitehivestore.com',
      role: 'Super Admin',
      lastActive: 'Just now'
    },
    {
      id: 'admin-02',
      name: 'Fulfillment Lead',
      email: 'orders@elitehivestore.com',
      role: 'Store Manager',
      lastActive: '2 hours ago'
    },
    {
      id: 'admin-03',
      name: 'Inventory Controller',
      email: 'stock@elitehivestore.com',
      role: 'Inventory Lead',
      lastActive: '1 day ago'
    }
  ]);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateStoreSettings({
      storeName,
      contactEmail,
      contactPhone,
      address,
      currencySymbol,
      freeShippingThreshold: Number(freeShippingThreshold),
      defaultTaxRate: Number(defaultTaxRate)
    });
  };

  const handleChangePasscode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPasscode.trim() || newPasscode.length < 6) {
      showToast('Admin passcode must be at least 6 characters long.', 'error');
      return;
    }
    if (newPasscode !== confirmPasscode) {
      showToast('Passcodes do not match.', 'error');
      return;
    }

    localStorage.setItem('eh_admin_master_pass', newPasscode.trim());
    setNewPasscode('');
    setConfirmPasscode('');
    showToast('Admin Master Passcode updated successfully!', 'success');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-2xl">
        <div>
          <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
            <Settings className="w-6 h-6 text-amber-400" />
            <span>Store Configuration & Security Settings</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Configure global store identity, customer support details, tax/shipping thresholds, team admin roles, and access credentials.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: General Store Settings (2 cols) */}
        <form onSubmit={handleSaveSettings} className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
              <Mail className="w-4 h-4 text-amber-400" />
              <span>Store Identity & Contact Details</span>
            </h3>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Store Legal / Operating Name</label>
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Support Email Address</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Support Customer Care Phone</label>
                <input
                  type="text"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">Corporate Physical Office Address</label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          {/* Currency, Taxes & Shipping */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
              <DollarSign className="w-4 h-4 text-amber-400" />
              <span>Currency, Shipping & Tax Defaults</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Currency Symbol</label>
                <input
                  type="text"
                  value={currencySymbol}
                  onChange={(e) => setCurrencySymbol(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Free Shipping Min ($)</label>
                <input
                  type="number"
                  value={freeShippingThreshold}
                  onChange={(e) => setFreeShippingThreshold(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Default Sales Tax Rate (%)</label>
                <input
                  type="number"
                  step="0.01"
                  value={defaultTaxRate}
                  onChange={(e) => setDefaultTaxRate(Number(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-white"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-colors shadow-lg shadow-amber-500/10"
            >
              <Save className="w-4 h-4" />
              <span>Save General Settings</span>
            </button>
          </div>
        </form>

        {/* Right Column: Passcode Security & Team Admin Accounts (1 col) */}
        <div className="space-y-6">
          
          {/* Security & Passcode Manager */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
              <Lock className="w-4 h-4 text-amber-400" />
              <span>Admin Passcode Security</span>
            </h3>

            <p className="text-xs text-slate-400 leading-relaxed">
              Update your master administrator security key. Secure passcode protection prevents unauthorized modifications.
            </p>

            <form onSubmit={handleChangePasscode} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">New Master Passcode</label>
                <input
                  type="password"
                  value={newPasscode}
                  onChange={(e) => setNewPasscode(e.target.value)}
                  placeholder="At least 6 characters..."
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Confirm New Passcode</label>
                <input
                  type="password"
                  value={confirmPasscode}
                  onChange={(e) => setConfirmPasscode(e.target.value)}
                  placeholder="Re-enter passcode..."
                  required
                  className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold py-2.5 rounded-xl text-xs border border-slate-700 transition-colors flex items-center justify-center gap-2"
              >
                <KeyRound className="w-4 h-4" />
                <span>Update Admin Passcode</span>
              </button>
            </form>
          </div>

          {/* Team Roles Directory */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
              <Users className="w-4 h-4 text-amber-400" />
              <span>Admin Personnel Roles</span>
            </h3>

            <div className="space-y-3">
              {adminUsersList.map((u) => (
                <div key={u.id} className="p-3 rounded-xl bg-slate-800/60 border border-slate-800 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{u.name}</span>
                    <span className="px-2 py-0.5 bg-amber-500/10 text-amber-400 text-[10px] font-bold rounded">
                      {u.role}
                    </span>
                  </div>
                  <p className="text-slate-400 text-[11px] mt-0.5">{u.email}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Backend Architecture & Database Security Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-3">
              <Database className="w-4 h-4 text-amber-400" />
              <span>Production Backend & Database</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/70 border border-slate-800">
                <span className="text-slate-300 font-medium">Express API Server</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Active (Port 3000)</span>
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/70 border border-slate-800">
                <span className="text-slate-300 font-medium">Store State Engine</span>
                <span className="text-amber-400 font-bold">
                  {backendStatus?.mode || 'In-Memory Store Active'}
                </span>
              </div>

              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  <strong className="text-slate-200">Security Isolation:</strong> Sensitive credentials (like <code className="text-amber-300 font-mono">GEMINI_API_KEY</code>) are strictly encapsulated inside server-side environment variables and never exposed to the client browser.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
