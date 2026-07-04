import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, ChevronLeft, MapPin, Star, Clock, ArrowRight, CheckCircle2, Search, Filter, ShieldCheck, X } from 'lucide-react';
import { restaurants } from '../data/mockData';

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
  >
    {children}
  </motion.div>
);

const Navbar = ({ cartCount }) => (
  <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm px-4 py-4 sm:px-6">
    <div className="max-w-7xl mx-auto flex items-center justify-between">
      <div className="flex items-center gap-8">
        <Link to="/" className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2" title="Back to Landing Page">
          <span className="bg-brand-500 text-white w-8 h-8 rounded-lg flex items-center justify-center text-lg">C</span>
          Chowlet
        </Link>
        <div className="hidden lg:flex items-center gap-2 text-sm font-medium text-gray-600 bg-gray-50 px-4 py-2 rounded-full border border-gray-200">
          <MapPin className="w-4 h-4 text-brand-500" />
          <span>Delivering to: GRA Phase 2, Port Harcourt</span>
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="hidden md:flex relative w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search food or restaurants..." 
            className="w-full bg-gray-50 border border-gray-200 rounded-full pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
          />
        </div>
        <Link to="/customer/cart" className="relative p-2 text-gray-700 hover:text-brand-600 transition-colors bg-brand-50 rounded-full">
          <ShoppingBag className="w-6 h-6" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-brand-600 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
              {cartCount}
            </span>
          )}
        </Link>
        <div className="w-10 h-10 bg-gray-200 rounded-full border-2 border-white shadow-sm overflow-hidden hidden sm:block">
          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  </nav>
);

const Home = () => (
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
    <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
      <FadeIn>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3 tracking-tight">What are you craving?</h1>
        <p className="text-gray-500 text-lg">Get local favorites delivered fast, fair, and fresh.</p>
      </FadeIn>
      <FadeIn delay={0.1}>
        <button className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2.5 rounded-xl font-medium text-gray-700 hover:bg-gray-50 transition-colors shadow-sm">
          <Filter className="w-4 h-4" /> Filter & Sort
        </button>
      </FadeIn>
    </div>

    {/* Categories */}
    <div className="flex overflow-x-auto pb-6 gap-4 hide-scrollbar mb-8">
      {['All', 'Local Cuisine', 'Fast Food', 'Healthy', 'Continental', 'Snacks'].map((cat, i) => (
        <button key={i} className={`whitespace-nowrap px-6 py-2.5 rounded-full font-medium text-sm transition-all ${i === 0 ? 'bg-gray-900 text-white shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-900 hover:text-gray-900'}`}>
          {cat}
        </button>
      ))}
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {restaurants.map((rest, idx) => (
        <FadeIn key={rest.id} delay={idx * 0.1}>
          <Link to={`/customer/restaurant/${rest.id}`} className="group block bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full">
            <div className="h-56 overflow-hidden relative">
              <img src={rest.image} alt={rest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
              <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5 text-sm font-bold shadow-md">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                {rest.rating}
              </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-gray-900 mb-1 line-clamp-1">{rest.name}</h3>
              <p className="text-brand-600 font-medium mb-4">{rest.category}</p>
              <div className="mt-auto flex items-center gap-4 text-sm text-gray-500 bg-gray-50 p-3 rounded-2xl">
                <span className="flex items-center gap-1.5 font-medium"><Clock className="w-4 h-4" /> {rest.deliveryTime}</span>
                <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                <span className="font-medium">₦{rest.deliveryFee} delivery</span>
              </div>
            </div>
          </Link>
        </FadeIn>
      ))}
    </div>
  </div>
);

const RestaurantMenu = ({ addToCart }) => {
  const { id } = useParams();
  const restaurant = restaurants.find(r => r.id === parseInt(id));
  const navigate = useNavigate();

  if (!restaurant) return <div>Restaurant not found</div>;

  return (
    <div className="pb-24">
      <div className="h-80 lg:h-[400px] relative">
        <img src={restaurant.image} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <button onClick={() => navigate(-1)} className="absolute top-6 left-6 bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/40 transition">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <div className="absolute bottom-8 left-6 right-6 max-w-7xl mx-auto text-white">
          <span className="bg-brand-500 text-white px-3 py-1 rounded-lg text-sm font-bold tracking-wide mb-4 inline-block">{restaurant.category}</span>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">{restaurant.name}</h1>
          <div className="flex flex-wrap items-center gap-4 text-sm md:text-base font-medium text-white/90">
            <span className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full"><Star className="w-5 h-5 fill-yellow-400 text-yellow-400" /> {restaurant.rating} Rating</span>
            <span className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full"><Clock className="w-5 h-5" /> {restaurant.deliveryTime}</span>
            <span className="bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full">₦{restaurant.deliveryFee} Delivery</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold mb-8 text-gray-900 tracking-tight">Menu Highlights</h2>
            <div className="space-y-6">
              {restaurant.menu.map((item, idx) => (
                <FadeIn key={item.id} delay={idx * 0.1}>
                  <div className="bg-white p-6 rounded-3xl border border-gray-100 flex justify-between items-center shadow-sm hover:shadow-xl transition-all duration-300">
                    <div className="pr-6 max-w-lg">
                      <h3 className="font-bold text-gray-900 text-xl">{item.name}</h3>
                      <p className="text-gray-500 mt-2 mb-4 leading-relaxed">{item.description}</p>
                      <span className="font-bold text-lg text-gray-900">₦{item.price.toLocaleString()}</span>
                    </div>
                    <button 
                      onClick={() => addToCart({ ...item, restaurantId: restaurant.id, restaurantName: restaurant.name })}
                      className="bg-gray-900 hover:bg-brand-600 text-white p-4 rounded-2xl transition-colors shadow-md group flex-shrink-0"
                    >
                      <span className="font-bold text-2xl leading-none group-hover:scale-110 transition-transform inline-block">+</span>
                    </button>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="bg-brand-50 p-8 rounded-3xl border border-brand-100 sticky top-32">
              <h3 className="font-bold text-xl mb-4">Why order here?</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex gap-3"><CheckCircle2 className="w-6 h-6 text-brand-600 flex-shrink-0" /> Chowlet riders get 100% of the delivery fee.</li>
                <li className="flex gap-3"><CheckCircle2 className="w-6 h-6 text-brand-600 flex-shrink-0" /> Verified safe zones ensure secure drop-offs.</li>
                <li className="flex gap-3"><CheckCircle2 className="w-6 h-6 text-brand-600 flex-shrink-0" /> Support local businesses fairly.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Cart = ({ cart, clearCart }) => {
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-32 text-center">
        <div className="bg-gray-50 w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-8 border border-gray-100 shadow-inner">
          <ShoppingBag className="w-12 h-12 text-gray-300" />
        </div>
        <h2 className="text-3xl font-bold mb-4 text-gray-900 tracking-tight">Your cart is empty</h2>
        <p className="text-gray-500 mb-10 text-lg">Looks like you haven't added any delicious meals yet.</p>
        <Link to="/customer" className="bg-gray-900 hover:bg-black text-white px-8 py-4 rounded-full font-semibold shadow-lg transition-all hover:-translate-y-1">
          Browse Restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <h2 className="text-3xl font-bold mb-8 flex items-center gap-4 text-gray-900 tracking-tight">
        <button onClick={() => navigate(-1)} className="bg-white border border-gray-200 p-2 rounded-full hover:bg-gray-50 transition"><ChevronLeft className="w-6 h-6" /></button>
        Checkout
      </h2>
      
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8">
        <h3 className="font-bold text-xl text-gray-900 mb-6 pb-6 border-b border-gray-100 flex items-center justify-between">
          <span>Order from <span className="text-brand-600">{cart[0].restaurantName}</span></span>
        </h3>
        <div className="space-y-6 mb-8">
          {cart.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <span className="bg-gray-100 text-gray-600 font-bold px-3 py-1 rounded-lg">1x</span>
                <span className="font-medium text-lg text-gray-900">{item.name}</span>
              </div>
              <span className="font-bold text-lg text-gray-900">₦{item.price.toLocaleString()}</span>
            </div>
          ))}
        </div>
        <div className="bg-gray-50 p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-2 text-gray-600">
            <span>Subtotal</span>
            <span className="font-medium">₦{total.toLocaleString()}</span>
          </div>
          <div className="flex justify-between items-center mb-4 text-gray-600">
            <span>Delivery Fee (Goes entirely to rider)</span>
            <span className="font-medium">₦1,500</span>
          </div>
          <div className="border-t border-gray-200 pt-4 flex justify-between items-center font-bold text-2xl text-gray-900">
            <span>Total</span>
            <span className="text-brand-600">₦{(total + 1500).toLocaleString()}</span>
          </div>
        </div>
      </div>
      
      <button 
        onClick={() => { clearCart(); navigate('/customer/tracking'); }}
        className="w-full bg-brand-600 hover:bg-brand-700 text-white py-5 rounded-full font-bold text-xl flex items-center justify-center gap-3 shadow-xl shadow-brand-500/30 transition-all hover:-translate-y-1"
      >
        Place Order <ArrowRight className="w-6 h-6" />
      </button>
    </div>
  );
};

const Tracking = () => (
  <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 min-h-[80vh] flex flex-col justify-center items-center">
    <FadeIn>
      <div className="text-center w-full">
        <motion.div 
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="bg-brand-50 w-40 h-40 rounded-full flex items-center justify-center mx-auto mb-10 shadow-inner border border-brand-100"
        >
          <CheckCircle2 className="w-20 h-20 text-brand-600" />
        </motion.div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight text-gray-900">Order Confirmed!</h2>
        <p className="text-xl text-gray-500 mb-12 max-w-lg mx-auto">The restaurant is preparing your food. A rider will be assigned shortly.</p>
        
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50 text-left max-w-xl mx-auto transform transition-all hover:scale-[1.02]">
          <div className="flex items-center gap-6 mb-6 pb-6 border-b border-gray-100">
            <div className="w-16 h-16 bg-gray-200 rounded-full overflow-hidden shadow-sm">
              <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" />
            </div>
            <div>
              <h4 className="font-bold text-xl text-gray-900 mb-1">Samuel (Your Rider)</h4>
              <div className="flex items-center text-sm text-yellow-500 bg-yellow-50 px-3 py-1 rounded-full font-medium inline-flex">
                <Star className="w-4 h-4 fill-current mr-1" /> 4.9 Rating
              </div>
            </div>
          </div>
          <div className="bg-brand-50 p-5 rounded-2xl flex items-start gap-4">
            <ShieldCheck className="w-6 h-6 text-brand-600 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-700 leading-relaxed font-medium">
              Because of your order, Samuel receives 100% of the delivery fee with complete pay transparency. Thank you for supporting fair gig work!
            </p>
          </div>
        </div>

        <Link to="/customer" className="inline-block mt-12 text-gray-500 font-semibold hover:text-gray-900 transition-colors">
          &larr; Back to Home
        </Link>
      </div>
    </FadeIn>
  </div>
);

export default function CustomerApp() {
  const [cart, setCart] = useState([]);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const addToCart = (item) => {
    setCart([...cart, item]);
    showToast(`Added ${item.name} to cart`);
  };

  const clearCart = () => setCart([]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar cartCount={cart.length} />
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-3 font-medium border border-gray-800"
          >
            <CheckCircle2 className="w-5 h-5 text-green-400" />
            {toastMessage}
            <button onClick={() => setToastMessage(null)} className="ml-2 text-gray-400 hover:text-white transition">
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/restaurant/:id" element={<RestaurantMenu addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart} clearCart={clearCart} />} />
        <Route path="/tracking" element={<Tracking />} />
      </Routes>
    </div>
  );
}
