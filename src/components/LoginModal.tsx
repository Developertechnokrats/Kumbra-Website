import { useState } from 'react';
import { X, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useTranslation } from '../hooks/useTranslation';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  onNavigateToSignup?: () => void;
}

export default function LoginModal({ isOpen, onClose, onSuccess, onNavigateToSignup }: LoginModalProps) {
  const { t } = useTranslation();
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isSignUp) {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) throw signUpError;
        setError('Please check your email for verification link');
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        onSuccess();
        onClose();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-900 transition-colors"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {isSignUp ? t('login.createAccount') : t('login.clientLogin')}
          </h2>
          <p className="text-slate-600">
            {isSignUp
              ? t('login.signupAccess')
              : t('login.accessPortfolio')}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              <Mail className="h-4 w-4 inline mr-2" />
              {t('login.emailAddress')}
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              <Lock className="h-4 w-4 inline mr-2" />
              {t('login.password')}
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-12"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                title={showPassword ? t('login.hidePassword') : t('login.showPassword')}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-4 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all"
          >
            {loading ? t('login.signingIn') : isSignUp ? t('login.signUp') : t('login.signIn')}
          </button>

          {!isSignUp && (
            <button
              type="button"
              className="w-full text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              {t('login.forgotPassword')}
            </button>
          )}

          <div className="text-center">
            {!isSignUp ? (
              <button
                type="button"
                onClick={() => {
                  if (onNavigateToSignup) {
                    onNavigateToSignup();
                  }
                }}
                className="text-sm text-slate-600 hover:text-slate-900"
              >
                {t('login.dontHaveAccount')}{' '}
                <span className="font-semibold text-blue-600">{t('login.applyForAccount')}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(false);
                  setError('');
                }}
                className="text-sm text-slate-600 hover:text-slate-900"
              >
                {t('login.alreadyHaveAccount')}{' '}
                <span className="font-semibold text-blue-600">{t('login.signIn')}</span>
              </button>
            )}
          </div>
        </form>

        <p className="text-xs text-slate-500 mt-6 text-center">
          {t('login.agreeTerms')}
        </p>
      </div>
    </div>
  );
}
