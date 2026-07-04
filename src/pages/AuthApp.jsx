import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Store, Bike, ChevronRight, User, Mail, Lock, Phone, AlertCircle, CheckCircle, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const roles = [
  {
    key: 'customer',
    label: 'Order Food',
    sub: "I'm a hungry customer",
    icon: Utensils,
    color: 'bg-brand-500',
    hoverBorder: 'hover:border-brand-500 hover:bg-brand-50',
    iconHover: 'group-hover:bg-brand-500 group-hover:text-white',
    iconBg: 'bg-brand-100 text-brand-600',
    chevronHover: 'group-hover:text-brand-600',
    dashboard: '/customer',
  },
  {
    key: 'rider',
    label: 'Deliver Orders',
    sub: 'I want to earn as a rider',
    icon: Bike,
    color: 'bg-gray-900',
    hoverBorder: 'hover:border-gray-900 hover:bg-gray-50',
    iconHover: 'group-hover:bg-gray-900 group-hover:text-white',
    iconBg: 'bg-gray-100 text-gray-600',
    chevronHover: 'group-hover:text-gray-900',
    dashboard: '/rider',
  },
  {
    key: 'vendor',
    label: 'Sell Food',
    sub: "I'm a restaurant partner",
    icon: Store,
    color: 'bg-blue-600',
    hoverBorder: 'hover:border-blue-600 hover:bg-blue-50',
    iconHover: 'group-hover:bg-blue-600 group-hover:text-white',
    iconBg: 'bg-blue-100 text-blue-600',
    chevronHover: 'group-hover:text-blue-600',
    dashboard: '/vendor',
  },
];

export default function AuthApp() {
  const [step, setStep] = useState('role-select'); // 'role-select' | 'form'
  const [selectedRole, setSelectedRole] = useState(null);
  const [isLogin, setIsLogin] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { signup, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // If user was redirected here from a protected route, send them back after login
  const from = location.state?.from || null;

  const roleDetails = roles.find(r => r.key === selectedRole);

  const handleRoleSelect = (roleKey) => {
    setSelectedRole(roleKey);
    setStep('form');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const formData = new FormData(e.target);
    const email = formData.get('email');
    const password = formData.get('password');

    try {
      let session;
      if (isLogin) {
        session = login(email, password);
      } else {
        const name = formData.get('name');
        const phone = formData.get('phone') || '';
        session = signup(name, email, password, selectedRole);
      }
      // Redirect: if they came from a protected page, go back there. Otherwise go to their dashboard.
      const dest = from || roles.find(r => r.key === session.role)?.dashboard || '/';
      navigate(dest, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-200/40 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-blue-200/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-2 mb-10">
          <span className="bg-brand-500 text-white w-10 h-10 rounded-xl flex items-center justify-center text-xl font-bold shadow-lg shadow-brand-500/30">C</span>
          <span className="text-3xl font-bold tracking-tight text-gray-900">Chowlet</span>
        </Link>

        <AnimatePresence mode="wait">
          {/* ─── STEP 1: Role Selection ─── */}
          {step === 'role-select' && (
            <motion.div
              key="role-select"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/60 border border-gray-100"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-1">Join Chowlet</h2>
              <p className="text-gray-500 mb-8 font-medium">How would you like to use the platform?</p>

              <div className="space-y-4">
                {roles.map(r => (
                  <button
                    key={r.key}
                    onClick={() => handleRoleSelect(r.key)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl border-2 border-gray-100 transition-all group ${r.hoverBorder}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${r.iconBg} ${r.iconHover}`}>
                        <r.icon className="w-6 h-6" />
                      </div>
                      <div className="text-left">
                        <p className="font-bold text-gray-900 text-lg">{r.label}</p>
                        <p className="text-sm text-gray-500 font-medium">{r.sub}</p>
                      </div>
                    </div>
                    <ChevronRight className={`w-5 h-5 text-gray-400 transition-colors ${r.chevronHover}`} />
                  </button>
                ))}
              </div>

              <div className="mt-8 text-center">
                <p className="text-gray-500 font-medium text-sm">
                  Already have an account?{' '}
                  <button
                    onClick={() => { setStep('form'); setIsLogin(true); setSelectedRole('customer'); }}
                    className="font-bold text-gray-900 hover:underline"
                  >
                    Log in
                  </button>
                </p>
              </div>
            </motion.div>
          )}

          {/* ─── STEP 2: Auth Form ─── */}
          {step === 'form' && roleDetails && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/60 border border-gray-100"
            >
              {/* Back button */}
              <button
                onClick={() => { setStep('role-select'); setError(''); setIsLogin(false); }}
                className="text-sm font-bold text-gray-400 hover:text-gray-900 mb-6 flex items-center gap-1 transition-colors"
              >
                ← Back
              </button>

              {/* Header */}
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-gray-100">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg ${roleDetails.color}`}>
                  <roleDetails.icon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {isLogin ? 'Welcome back' : 'Create account'}
                  </h2>
                  <p className="text-gray-500 font-medium capitalize">as {roleDetails.label}</p>
                </div>
              </div>

              {/* Role switcher tabs */}
              {isLogin && (
                <div className="flex gap-2 mb-6">
                  {roles.map(r => (
                    <button
                      key={r.key}
                      onClick={() => setSelectedRole(r.key)}
                      className={`flex-1 py-2 rounded-xl text-sm font-bold transition-all border ${selectedRole === r.key ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-400'}`}
                    >
                      {r.label.split(' ')[0]}
                    </button>
                  ))}
                </div>
              )}

              {/* Error message */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 p-4 rounded-2xl mb-6 text-sm font-medium"
                  >
                    <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    {error}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                {!isLogin && (
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">
                      {selectedRole === 'vendor' ? 'Restaurant Name' : 'Full Name'}
                    </label>
                    <div className="relative">
                      <User className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        name="name"
                        type="text"
                        required
                        placeholder={selectedRole === 'vendor' ? 'Iya Eba Restaurant' : 'John Doe'}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-3 font-medium text-gray-900 focus:outline-none focus:border-brand-500 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Email Address</label>
                  <div className="relative">
                    <Mail className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-3 font-medium text-gray-900 focus:outline-none focus:border-brand-500 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                {!isLogin && selectedRole === 'rider' && (
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Phone Number</label>
                    <div className="relative">
                      <Phone className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        name="phone"
                        type="tel"
                        required
                        placeholder="+234 800 000 0000"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-3 font-medium text-gray-900 focus:outline-none focus:border-brand-500 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      name="password"
                      type="password"
                      required
                      minLength={6}
                      placeholder="Min. 6 characters"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-10 pr-4 py-3 font-medium text-gray-900 focus:outline-none focus:border-brand-500 focus:bg-white transition-colors"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className={`w-full text-white font-bold py-4 rounded-xl shadow-lg transition-all hover:-translate-y-0.5 mt-2 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed ${roleDetails.color}`}
                >
                  {loading ? (
                    <span className="animate-spin w-5 h-5 border-2 border-white/40 border-t-white rounded-full" />
                  ) : isLogin ? (
                    <><LogIn className="w-5 h-5" /> Log In</>
                  ) : (
                    <><UserPlus className="w-5 h-5" /> Create Account</>
                  )}
                </button>
              </form>

              <div className="mt-6 text-center">
                <p className="text-gray-500 font-medium text-sm">
                  {isLogin ? "Don't have an account?" : 'Already have an account?'}
                  <button
                    onClick={() => { setIsLogin(!isLogin); setError(''); }}
                    className="ml-2 font-bold text-gray-900 hover:underline"
                  >
                    {isLogin ? 'Sign up' : 'Log in'}
                  </button>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="text-center text-gray-400 text-xs mt-6 font-medium">
          Demo mode — accounts are saved in your browser's local storage.
        </p>
      </div>
    </div>
  );
}
