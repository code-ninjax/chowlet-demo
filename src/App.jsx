import React, { useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, Bike, Wallet, MapPin, CheckCircle2, ShieldCheck, Menu, X, Star, Heart, Send } from 'lucide-react';

import CustomerApp from './pages/CustomerApp';
import RiderApp from './pages/RiderApp';
import RestaurantApp from './pages/RestaurantApp';
import AdminApp from './pages/AdminApp';
import AuthApp from './pages/AuthApp';
import ProtectedRoute from './components/ProtectedRoute';

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.5, delay }}
  >
    {children}
  </motion.div>
);

function LandingPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-brand-500 p-2 rounded-lg">
              <Utensils className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight">Chowlet</span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 font-medium text-gray-600">
            <a href="#features" className="hover:text-brand-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-brand-600 transition-colors">How it Works</a>
            <Link to="/rider" className="hover:text-brand-600 transition-colors">Riders</Link>
            <Link to="/vendor" className="hover:text-brand-600 transition-colors">Vendors</Link>
            <Link to="/admin" className="hover:text-brand-600 transition-colors">Admin</Link>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <Link to="/auth" className="text-gray-600 font-medium hover:text-gray-900 transition-colors">Log in</Link>
            <Link to="/auth" className="bg-gray-900 hover:bg-black text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-md hover:shadow-xl hover:-translate-y-0.5">Order Now</Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-gray-100 bg-white overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4 font-medium text-lg">
                <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600 hover:text-brand-600">Features</a>
                <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600 hover:text-brand-600">How it Works</a>
                <Link to="/rider" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600 hover:text-brand-600">Riders</Link>
                <Link to="/vendor" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600 hover:text-brand-600">Vendors</Link>
                <Link to="/admin" onClick={() => setIsMobileMenuOpen(false)} className="text-gray-600 hover:text-brand-600">Admin</Link>
                <div className="h-px bg-gray-100 my-2"></div>
                <Link to="/auth" onClick={() => setIsMobileMenuOpen(false)} className="bg-gray-900 text-white text-center py-3 rounded-xl">Order Food Now</Link>
                <Link to="/auth" onClick={() => setIsMobileMenuOpen(false)} className="bg-brand-50 text-brand-700 text-center py-3 rounded-xl border border-brand-100">Become a Rider</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center min-h-[90vh]">
        <div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-brand-50 text-brand-700 px-4 py-2 rounded-full font-medium text-sm mb-6 border border-brand-100"
          >
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
            Now live in Rivers State, Nigeria
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold leading-tight mb-6 tracking-tight text-gray-900"
          >
            Food delivery that's <span className="text-brand-600">fair</span> for everyone.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed max-w-lg"
          >
            Chowlet empowers riders with 100% pay transparency and guaranteed minimums, while bringing you the best local meals, hot and fast.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/auth" className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-2 shadow-lg shadow-brand-500/25 transition-all hover:shadow-brand-500/40 hover:-translate-y-1">
              <Utensils className="w-5 h-5" /> Get Food
            </Link>
            <Link to="/auth" className="bg-white border-2 border-gray-200 hover:border-gray-900 text-gray-900 px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-2 transition-all">
              <Bike className="w-5 h-5" /> Become a Rider
            </Link>
          </motion.div>
        </div>
        <div className="relative hidden md:block h-full min-h-[500px]">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="absolute inset-0 bg-gradient-to-br from-brand-100 to-emerald-50 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center"
          >
            <img src="https://images.unsplash.com/photo-1526367790999-0150786686a2?q=80&w=800&auto=format&fit=crop" alt="Delivery" className="w-full h-full object-cover opacity-90" />
            
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-10 right-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <Wallet className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium">Earned this trip</p>
                <p className="text-lg font-bold text-gray-900">₦2,900</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute bottom-10 left-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4"
            >
              <img src="https://images.unsplash.com/photo-1594222045664-5264871e8886?q=80&w=100&auto=format&fit=crop" className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <p className="text-sm font-bold text-gray-900">Iya Eba</p>
                <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Preparing Order
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How it Works Section */}
      <section id="how-it-works" className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">How Chowlet Works</h2>
            <p className="text-lg text-gray-600">A seamless process that puts fairness and efficiency first.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gray-200 border-t-2 border-dashed border-gray-200 -z-10"></div>
            
            <FadeIn delay={0.1}>
              <div className="text-center relative bg-white">
                <div className="w-24 h-24 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border-8 border-white">
                  <span className="text-3xl font-black text-brand-600">1</span>
                </div>
                <h3 className="text-2xl font-bold mb-3">You Order</h3>
                <p className="text-gray-600">Browse top local restaurants and place your order. The delivery fee you pay is locked in.</p>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="text-center relative bg-white">
                <div className="w-24 h-24 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border-8 border-white">
                  <span className="text-3xl font-black text-white">2</span>
                </div>
                <h3 className="text-2xl font-bold mb-3">Rider Accepts</h3>
                <p className="text-gray-600">Riders see the full payout (100% of your fee + surge) before accepting. No hidden tricks.</p>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.3}>
              <div className="text-center relative bg-white">
                <div className="w-24 h-24 bg-brand-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm border-8 border-white">
                  <span className="text-3xl font-black text-white">3</span>
                </div>
                <h3 className="text-2xl font-bold mb-3">Fast Delivery</h3>
                <p className="text-gray-600">Hot food arrives safely. The rider keeps what they earned, and local businesses thrive.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Why Chowlet is different</h2>
            <p className="text-lg text-gray-600">Most gig apps hide the math. We show our work, ensuring riders are paid fairly and your food arrives safely.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 h-full">
                <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center mb-6">
                  <Wallet className="w-7 h-7 text-brand-600" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">100% Pay Transparency</h3>
                <p className="text-gray-600 leading-relaxed">Riders see the exact breakdown of base fare, distance, time, and surge before accepting any job.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 h-full">
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                  <ShieldCheck className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Guaranteed Minimums</h3>
                <p className="text-gray-600 leading-relaxed">We provide a safety net. If a rider doesn't hit their daily target after set hours, we make up the difference.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100 h-full">
                <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center mb-6">
                  <MapPin className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Verified Safe Zones</h3>
                <p className="text-gray-600 leading-relaxed">Real-time mapping marks delivery areas with safety status, and every app features an SOS check-in button.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Community Impact / Testimonials */}
      <section className="py-24 bg-brand-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-brand-700/20 rounded-full blur-3xl"></div>
        
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Real Impact in Rivers State</h2>
          <p className="text-xl text-brand-100 mb-16 max-w-3xl mx-auto leading-relaxed">
            By cutting out predatory commission structures, we allow riders to earn a living wage and restaurants to keep their margins.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <FadeIn delay={0.1}>
              <div className="bg-white/10 border border-white/20 p-10 rounded-3xl backdrop-blur-md h-full hover:bg-white/15 transition-colors shadow-2xl shadow-black/20">
                <Star className="w-8 h-8 text-yellow-400 fill-yellow-400 mb-6" />
                <p className="text-xl italic font-medium mb-8 leading-relaxed text-brand-50">"Finally an app that doesn't hide my tips or drop my pay arbitrarily. I can actually plan my finances now."</p>
                <div className="flex items-center gap-4 mt-auto border-t border-white/10 pt-6">
                  <div className="w-12 h-12 bg-brand-800 rounded-full flex items-center justify-center font-bold text-lg text-brand-200">S</div>
                  <div>
                    <p className="font-bold text-lg text-white">Samuel</p>
                    <p className="text-brand-300 text-sm font-medium">Chowlet Rider</p>
                  </div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-white/10 border border-white/20 p-10 rounded-3xl backdrop-blur-md h-full hover:bg-white/15 transition-colors shadow-2xl shadow-black/20">
                <Heart className="w-8 h-8 text-white fill-white mb-6" />
                <p className="text-xl italic font-medium mb-8 leading-relaxed text-brand-50">"I order from Chowlet because I know the person delivering in the rain is actually getting the delivery fee I paid."</p>
                <div className="flex items-center gap-4 mt-auto border-t border-white/10 pt-6">
                  <div className="w-12 h-12 bg-brand-800 rounded-full flex items-center justify-center font-bold text-lg text-brand-200">A</div>
                  <div>
                    <p className="font-bold text-lg text-white">Amaka</p>
                    <p className="text-brand-300 text-sm font-medium">Customer</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-500/20 rounded-full blur-3xl"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Stay in the loop</h2>
          <p className="text-xl text-gray-400 mb-10">Join our newsletter to hear about new restaurant drops, feature updates, and platform growth.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-4 text-white placeholder:text-gray-400 focus:outline-none focus:border-brand-500 transition-colors"
            />
            <button type="button" className="bg-brand-500 hover:bg-brand-600 px-8 py-4 rounded-full font-bold transition-colors flex items-center justify-center gap-2">
              Subscribe <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-brand-500 p-2 rounded-lg">
                <Utensils className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight">Chowlet</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-6">
              Building a fairer gig economy in Nigeria, one delivery at a time. Empowering riders, satisfying cravings.
            </p>
            <div className="flex gap-4">
              <Link to="/admin" className="text-xs text-gray-500 hover:text-white transition">Platform Login (Admin)</Link>
            </div>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Apps</h4>
            <ul className="space-y-3 text-gray-400">
              <li><Link to="/customer" className="hover:text-brand-400 transition">Customer App</Link></li>
              <li><Link to="/rider" className="hover:text-brand-400 transition">Rider App</Link></li>
              <li><Link to="/vendor" className="hover:text-brand-400 transition">Vendor Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4">Legal</h4>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-brand-400 transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-400 transition">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-400 transition">Rider Agreement</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Chowlet Inc. Rivers State, Nigeria. RSU
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/auth/*" element={<AuthApp />} />
      <Route path="/customer/*" element={<CustomerApp />} />
      <Route
        path="/rider/*"
        element={
          <ProtectedRoute role="rider">
            <RiderApp />
          </ProtectedRoute>
        }
      />
      <Route
        path="/vendor/*"
        element={
          <ProtectedRoute role="vendor">
            <RestaurantApp />
          </ProtectedRoute>
        }
      />
      <Route path="/admin/*" element={<AdminApp />} />
    </Routes>
  );
}

export default App;
