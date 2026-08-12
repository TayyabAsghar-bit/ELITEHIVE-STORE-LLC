import React, { useState } from 'react';
import { ShieldCheck, Lock, ArrowRight, Store, KeyRound, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const AdminLoginPage: React.FC = () => {
  const { adminLogin, navigate, storeSettings } = useStore();
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    const res = await adminLogin(passcode);
    if (!res.success) {
      setErrorMsg(res.message);
      setLoading(false);
    }
  };

  const handleQuickDemoAccess = async () => {
    setPasscode('admin123');
    setLoading(true);
    const res = await adminLogin('admin123');
    if (!res.success) {
      setErrorMsg(res.message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans">
      {/* Subtle Background Accent Orbs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-8 relative z-10 backdrop-blur-xl">
        
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 mb-4 shadow-inner">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight">
            {storeSettings.storeName}
          </h1>
          <p className="text-xs text-amber-400 uppercase font-semibold tracking-wider mt-1">
            Store Operations & Admin Portal
          </p>
        </div>

        {/* Security Notice */}
        <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-3.5 mb-6 flex items-start gap-3">
          <Lock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs text-slate-300 leading-relaxed">
            Restricted access portal for authorized store managers. All administrative actions are session-monitored.
          </p>
        </div>

        {errorMsg && (
          <div className="bg-rose-950/60 border border-rose-800 text-rose-300 rounded-xl p-3 mb-6 flex items-center gap-2 text-xs">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
              Admin Passcode Key
            </label>
            <div className="relative">
              <input
                type={showPasscode ? 'text' : 'password'}
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter admin passcode (e.g. admin123)"
                required
                className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-10 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
              />
              <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
              <button
                type="button"
                onClick={() => setShowPasscode(!showPasscode)}
                className="absolute right-3.5 top-3.5 text-slate-400 hover:text-white"
              >
                {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="text-[11px] text-slate-400 mt-1.5">
              Default demo key: <code className="text-amber-400 bg-slate-800 px-1 py-0.5 rounded font-mono">admin123</code>
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-3 px-4 rounded-xl text-sm transition-colors flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 disabled:opacity-50"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Authenticate Admin Access</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Quick Demo Button & Store Return */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col gap-3">
          <button
            type="button"
            onClick={handleQuickDemoAccess}
            className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold py-2.5 px-3 rounded-xl border border-slate-700 transition-colors"
          >
            One-Click Demo Admin Login
          </button>

          <button
            type="button"
            onClick={() => navigate('/home')}
            className="flex items-center justify-center gap-2 text-xs text-slate-400 hover:text-white py-1 transition-colors"
          >
            <Store className="w-3.5 h-3.5 text-amber-400" />
            <span>Return to Store Website</span>
          </button>
        </div>
      </div>
    </div>
  );
};
