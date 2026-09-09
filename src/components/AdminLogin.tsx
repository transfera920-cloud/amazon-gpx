import React, { useState } from 'react';
import { Lock, User, Eye, EyeOff, ArrowLeft, ShieldCheck, AlertCircle } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onBack: () => void;
}

export const ADMIN_AUTH_KEY = 'amazon_gpx_admin_auth_v1';

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onBack }) => {
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    const trimmedAccount = account.trim();
    const trimmedPassword = password.trim();

    // Verification against yy661003 / yy661003
    if (trimmedAccount === 'yy661003' && trimmedPassword === 'yy661003') {
      try {
        sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
        localStorage.setItem(ADMIN_AUTH_KEY, 'true');
      } catch (err) {
        console.warn('Storage error:', err);
      }
      setIsLoading(false);
      onLoginSuccess();
    } else {
      setTimeout(() => {
        setIsLoading(false);
        setErrorMessage('帳號或密碼輸入錯誤，請確認後重試。');
      }, 300);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 relative antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Background Subtle Mountain Map Topo Texture */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 30%, #10b981 0%, transparent 60%)`,
        }}
      />

      {/* Return to Home button */}
      <div className="absolute top-6 left-6 z-10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-sm font-medium transition-colors min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>返回首頁</span>
        </button>
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-3.5">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            GPX 教學匯整｜管理後台
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
            請輸入管理員專屬帳號與密碼進行驗證
          </p>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div
            role="alert"
            className="mb-5 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-rose-950/40 border border-rose-800/60 text-rose-300 text-xs sm:text-sm animate-in fade-in duration-150"
          >
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Account */}
          <div>
            <label
              htmlFor="admin-account"
              className="block text-xs font-medium text-slate-300 mb-1.5"
            >
              管理員帳號
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <User className="w-4 h-4" />
              </div>
              <input
                id="admin-account"
                type="text"
                value={account}
                onChange={(e) => {
                  setAccount(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                required
                autoComplete="username"
                placeholder="請輸入後台帳號"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-colors min-h-[44px]"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-medium text-slate-300 mb-1.5"
            >
              登入密碼
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
                <Lock className="w-4 h-4" />
              </div>
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                required
                autoComplete="current-password"
                placeholder="請輸入後台密碼"
                className="w-full pl-10 pr-11 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-white placeholder:text-slate-600 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-colors min-h-[44px]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors min-h-[44px] min-w-[44px] justify-center"
                aria-label={showPassword ? '隱藏密碼' : '顯示密碼'}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-sm font-semibold shadow-lg shadow-emerald-950/50 transition-colors min-h-[44px] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span>驗證中...</span>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>登入管理後台</span>
                </>
              )}
            </button>
          </div>
        </form>

        {/* Footer info */}
        <div className="mt-6 pt-5 border-t border-slate-800 text-center">
          <p className="text-[11px] text-slate-500">
            亞馬遜國家山岳協會｜系統管理中心
          </p>
        </div>
      </div>
    </div>
  );
};
