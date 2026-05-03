import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Lock, Mail, Loader, Eye, EyeOff } from 'lucide-react';

export default function Login({ onLogin }) {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // Auto-Login Function
  useEffect(() => {
    const autoEmail = import.meta.env.VITE_ADMIN_EMAIL;
    const autoPass = import.meta.env.VITE_ADMIN_PASSWORD;

    // If credentials exist in .env, try to login automatically
    if (autoEmail && autoPass) {
      setEmail(autoEmail);
      setPassword(autoPass);
      performAutoLogin(autoEmail, autoPass);
    }
  }, []);

  const performAutoLogin = async (e, p) => {
    setLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email: e, password: p });
    
    if (error) {
      setError(error.message);
      setLoading(false); // Important: Stop loading so user can try manually
    } else {
      onLogin(data.user);
    }
  };

  const handleManualLogin = async (e) => {
    e.preventDefault(); // Prevent page reload
    performAutoLogin(email, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0f] p-4">
      <div className="w-full max-w-md bg-surface border border-surface-border rounded-2xl p-8 shadow-2xl relative">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="font-display text-3xl font-bold text-white mb-2">Admin Panel</h1>
          <p className="text-text-secondary text-sm">
            {loading ? 'Signing in...' : 'Enter your credentials'}
          </p>
        </div>
        
        {/* Error Message */}
        {error && !loading && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500 text-red-500 text-sm rounded-lg">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Loading Overlay */}
        {loading && (
          <div className="absolute inset-0 bg-surface/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center rounded-2xl">
            <Loader className="w-10 h-10 text-accent animate-spin mb-2" />
            <span className="text-sm text-accent font-medium">Authenticating...</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleManualLogin} className="space-y-6">
          
          {/* Email Field */}
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1 uppercase tracking-wider">Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-text-muted" />
              <input
                type="email"
                className="w-full bg-bg-secondary border border-surface-border rounded-xl py-3 pl-10 pr-4 text-sm focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@example.com"
                disabled={loading}
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1 uppercase tracking-wider">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-text-muted" />
              <input
                type={showPassword ? "text" : "password"}
                className="w-full bg-bg-secondary border border-surface-border rounded-xl py-3 pl-10 pr-12 text-sm focus:border-accent focus:ring-1 focus:ring-accent outline-none transition-colors"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••"
                disabled={loading}
              />
              {/* Eye Icon Toggle */}
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-text-muted hover:text-text-primary transition-colors"
                disabled={loading}
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-accent hover:bg-accent-light text-bg-primary font-semibold py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-accent/20"
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>

        </form>
      </div>
    </div>
  );
}