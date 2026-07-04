import React, { useState } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Store, Bell, CheckCircle, Clock, CheckCircle2, ChevronRight, Menu, X, Activity, BarChart3, Settings, Edit, Power, Calendar, BellRing, Lock, TrendingUp, LogOut } from 'lucide-react';
import { restaurantOrders, restaurants } from '../data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAuth } from '../context/AuthContext';

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay }}
  >
    {children}
  </motion.div>
);

const Navbar = ({ toggleMobileMenu, isMobileMenuOpen }) => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
  <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 sm:px-6 py-4">
    <div className="max-w-7xl mx-auto flex items-center justify-between">
      <Link to="/" className="text-2xl font-bold text-gray-900 flex items-center gap-2 tracking-tight" title="Back to Landing Page">
        <span className="bg-brand-600 text-white w-8 h-8 flex items-center justify-center rounded-lg text-sm">V</span> Chowlet
      </Link>
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-200 px-4 py-2 rounded-full shadow-sm">
          <Store className="w-4 h-4 text-brand-600" />
          {currentUser?.name || 'Iya Eba (Port Harcourt)'}
        </div>
        <button className="relative p-2 text-gray-400 hover:bg-gray-100 rounded-full transition">
          <Bell className="w-6 h-6 text-gray-600" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-brand-500 rounded-full border-2 border-white animate-pulse"></span>
        </button>
        <button
          onClick={handleLogout}
          title="Logout"
          className="flex items-center gap-2 text-sm font-bold text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 px-3 py-2 rounded-full transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Logout</span>
        </button>
        <button className="lg:hidden p-2 text-gray-600" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
    </div>
  </nav>
  );
};

const SidebarNav = ({ isMobileMenuOpen, closeMobileMenu }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path || (path !== '/vendor' && location.pathname.startsWith(path));

  const NavLinks = () => (
    <>
      <div className="space-y-2">
        <Link to="/vendor" onClick={closeMobileMenu} className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition font-medium ${location.pathname === '/vendor' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}>
          <Activity className="w-5 h-5" /> Live Orders
          <span className="ml-auto bg-brand-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">3</span>
        </Link>
        <Link to="/vendor/menu" onClick={closeMobileMenu} className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition font-medium ${isActive('/vendor/menu') ? 'bg-gray-900 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}>
          <Store className="w-5 h-5" /> Menu Management
        </Link>
        <Link to="/vendor/analytics" onClick={closeMobileMenu} className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition font-medium ${isActive('/vendor/analytics') ? 'bg-gray-900 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}>
          <BarChart3 className="w-5 h-5" /> Analytics
        </Link>
        <Link to="/vendor/settings" onClick={closeMobileMenu} className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition font-medium ${isActive('/vendor/settings') ? 'bg-gray-900 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}>
          <Settings className="w-5 h-5" /> Store Settings
        </Link>
      </div>
      <div className="mt-auto pt-8">
        <div className="bg-green-50 rounded-2xl p-4 border border-green-100 flex items-center gap-3">
          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          <div>
            <p className="text-sm font-bold text-green-800">Store is Open</p>
            <p className="text-xs text-green-600">Accepting new orders</p>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex flex-col w-64 border-r border-gray-100 min-h-[calc(100vh-73px)] p-6 bg-white">
        <NavLinks />
      </div>

      {/* Mobile Drawer Overlay - high z-index to cover everything */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/50 z-[60]"
            onClick={closeMobileMenu}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="absolute top-0 left-0 bottom-0 w-64 bg-white p-6 flex flex-col shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-8">
                <Link to="/" className="text-xl font-bold text-gray-900 flex items-center gap-2 tracking-tight">
                  <span className="bg-brand-600 text-white w-8 h-8 flex items-center justify-center rounded-lg text-sm">V</span> Chowlet
                </Link>
                <button onClick={closeMobileMenu} className="p-2 text-gray-500 hover:text-gray-900 rounded-full hover:bg-gray-100">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <NavLinks />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const OrderCard = ({ order, onAction }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'New': return 'bg-brand-50 border-brand-200 text-brand-700';
      case 'Preparing': return 'bg-blue-50 border-blue-200 text-blue-700';
      case 'Ready': return 'bg-green-50 border-green-200 text-green-700';
      default: return 'bg-gray-50 border-gray-200 text-gray-700';
    }
  };

  const getButtonProps = (status) => {
    switch (status) {
      case 'New': return { label: 'Accept & Prepare', style: 'bg-brand-600 hover:bg-brand-700 text-white' };
      case 'Preparing': return { label: 'Mark Ready for Rider', style: 'bg-blue-600 hover:bg-blue-700 text-white' };
      case 'Ready': return { label: 'Handed to Rider', style: 'bg-green-600 hover:bg-green-700 text-white' };
      default: return null;
    }
  };

  const buttonProps = getButtonProps(order.status);

  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className={`inline-flex px-3 py-1 rounded-full text-xs font-bold border mb-3 ${getStatusColor(order.status)}`}>
            {order.status}
          </div>
          <h3 className="font-bold text-xl text-gray-900">{order.customerName}</h3>
          <p className="text-sm text-gray-500 font-medium mt-0.5">Order #{order.id}</p>
        </div>
        <div className="text-right">
          <div className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Time Elapsed</div>
          <div className="flex items-center gap-1.5 text-gray-700 font-bold bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
            <Clock className="w-4 h-4 text-gray-500" /> {order.timeElapsed}
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100 mb-6">
        <ul className="space-y-3">
          {order.items.map((item, idx) => (
            <li key={idx} className="flex gap-3 text-sm text-gray-700">
              <span className="font-bold bg-white w-6 h-6 rounded flex items-center justify-center border border-gray-200 flex-shrink-0">{item.qty}x</span>
              <span className="font-medium mt-0.5">{item.name}</span>
            </li>
          ))}
        </ul>
      </div>

      {buttonProps && (
        <button 
          onClick={() => onAction(order.id)}
          className={`w-full py-4 rounded-full font-bold transition-all shadow-md flex items-center justify-center gap-2 ${buttonProps.style} hover:-translate-y-0.5`}
        >
          {buttonProps.label} <ChevronRight className="w-5 h-5" />
        </button>
      )}
    </div>
  );
};

const OrderQueue = () => {
  const [orders, setOrders] = useState(restaurantOrders);
  const [activeTab, setActiveTab] = useState('All');

  const handleAction = (id) => {
    setOrders(orders.map(order => {
      if (order.id === id) {
        if (order.status === 'New') return { ...order, status: 'Preparing' };
        if (order.status === 'Preparing') return { ...order, status: 'Ready' };
        if (order.status === 'Ready') return { ...order, status: 'Completed' };
      }
      return order;
    }));
  };

  const tabs = ['All', 'New', 'Preparing', 'Ready'];
  const filteredOrders = activeTab === 'All' ? orders.filter(o => o.status !== 'Completed') : orders.filter(o => o.status === activeTab);

  return (
    <div className="flex-1 p-4 lg:p-10 max-w-7xl mx-auto w-full">
      <div className="mb-8 md:mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-2">Live Order Queue</h1>
        <p className="text-gray-500 text-lg">Manage incoming orders and prep times.</p>
      </div>

      <div className="flex overflow-x-auto pb-4 gap-3 hide-scrollbar mb-6">
        {tabs.map((tab) => {
          const count = tab === 'All' ? orders.filter(o => o.status !== 'Completed').length : orders.filter(o => o.status === tab).length;
          return (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              className={`whitespace-nowrap px-6 py-3 rounded-full font-bold text-sm transition-all flex items-center gap-2 border ${
                activeTab === tab 
                  ? 'bg-gray-900 border-gray-900 text-white shadow-md' 
                  : 'bg-white border-gray-200 text-gray-600 hover:border-gray-900'
              }`}
            >
              {tab} 
              <span className={`px-2 py-0.5 rounded-full text-xs ${activeTab === tab ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
                {count}
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredOrders.length === 0 ? (
          <div className="col-span-full py-20 text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-100">
              <CheckCircle2 className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No orders in this view</h3>
            <p className="text-gray-500">You're all caught up for now!</p>
          </div>
        ) : (
          filteredOrders.map((order, idx) => (
            <FadeIn key={order.id} delay={idx * 0.1}>
              <OrderCard order={order} onAction={handleAction} />
            </FadeIn>
          ))
        )}
      </div>
    </div>
  );
};

const MenuManagement = () => {
  const restaurant = restaurants[0]; // using first mock restaurant for demo
  
  return (
    <div className="p-4 lg:p-10 max-w-5xl mx-auto">
      <div className="mb-10 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">Menu Management</h1>
          <p className="text-gray-500 text-lg">Update availability and prices instantly.</p>
        </div>
        <button className="bg-brand-600 hover:bg-brand-700 text-white px-6 py-3 rounded-full font-bold shadow-md transition-colors hidden sm:block">
          + Add New Item
        </button>
      </div>

      <div className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 bg-gray-50/50 flex items-center justify-between">
          <h3 className="font-bold text-gray-900 text-lg">Active Items ({restaurant.menu.length})</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {restaurant.menu.map(item => (
            <div key={item.id} className="p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center justify-between hover:bg-gray-50 transition-colors">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <h4 className="font-bold text-gray-900 text-lg">{item.name}</h4>
                  <span className="px-2 py-0.5 bg-green-50 text-green-700 border border-green-200 rounded text-xs font-bold uppercase tracking-wider">In Stock</span>
                </div>
                <p className="text-gray-500 text-sm max-w-lg">{item.description}</p>
                <div className="mt-2 font-bold text-gray-900">₦{item.price.toLocaleString()}</div>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-auto border-t sm:border-0 border-gray-100 pt-4 sm:pt-0">
                <button className="flex-1 sm:flex-none px-4 py-2 bg-white border border-gray-200 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors flex justify-center items-center gap-2">
                  <Edit className="w-4 h-4" /> Edit
                </button>
                <button className="flex-1 sm:flex-none px-4 py-2 bg-red-50 border border-red-100 text-red-600 font-medium rounded-xl hover:bg-red-100 transition-colors flex justify-center items-center gap-2">
                  <Power className="w-4 h-4" /> Disable
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const VendorAnalytics = () => (
  <div className="p-4 lg:p-10 max-w-5xl mx-auto">
    <div className="mb-10">
      <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">Store Analytics</h1>
      <p className="text-gray-500 text-lg">Track your sales and performance.</p>
    </div>

    <div className="grid sm:grid-cols-3 gap-6 mb-10">
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <p className="text-gray-500 font-medium mb-1">Weekly Sales</p>
        <h3 className="text-3xl font-bold text-gray-900">₦142,500</h3>
        <p className="text-sm font-bold text-green-500 flex items-center mt-2"><TrendingUp className="w-4 h-4 mr-1" /> +12%</p>
      </div>
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <p className="text-gray-500 font-medium mb-1">Orders Completed</p>
        <h3 className="text-3xl font-bold text-gray-900">128</h3>
        <p className="text-sm font-bold text-green-500 flex items-center mt-2"><TrendingUp className="w-4 h-4 mr-1" /> +5%</p>
      </div>
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
        <p className="text-gray-500 font-medium mb-1">Avg Prep Time</p>
        <h3 className="text-3xl font-bold text-gray-900">14m</h3>
        <p className="text-sm font-bold text-green-500 flex items-center mt-2">Improved by 2m</p>
      </div>
    </div>

    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
      <h3 className="font-bold text-xl text-gray-900 tracking-tight mb-8">Sales Overview (7 Days)</h3>
      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={[
            { name: 'Mon', sales: 15000 }, { name: 'Tue', sales: 18000 },
            { name: 'Wed', sales: 12000 }, { name: 'Thu', sales: 22000 },
            { name: 'Fri', sales: 35000 }, { name: 'Sat', sales: 45000 },
            { name: 'Sun', sales: 30000 },
          ]}>
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
            <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
            <Area type="monotone" dataKey="sales" stroke="#16a34a" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

const StoreSettings = () => {
  const [storeOpen, setStoreOpen] = useState(true);

  return (
  <div className="p-4 lg:p-10 max-w-3xl mx-auto">
    <div className="mb-10">
      <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-2">Store Settings</h1>
      <p className="text-gray-500 text-lg">Manage your operating hours and preferences.</p>
    </div>

    <div className="space-y-6">
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center justify-between">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-brand-50 text-brand-600 rounded-xl hidden sm:block"><Power className="w-6 h-6" /></div>
          <div>
            <h3 className="font-bold text-gray-900 text-xl mb-1">Store Status</h3>
            <p className="text-gray-500 text-sm">Temporarily pause incoming orders if you are too busy.</p>
          </div>
        </div>
        <button 
          onClick={() => setStoreOpen(!storeOpen)}
          className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors duration-300 focus:outline-none ${storeOpen ? 'bg-green-500' : 'bg-gray-300'}`}
        >
          <span 
            className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${storeOpen ? 'translate-x-7' : 'translate-x-1'}`}
          />
        </button>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex items-start gap-4 mb-6 pb-6 border-b border-gray-100">
          <div className="p-3 bg-gray-50 text-gray-600 rounded-xl hidden sm:block"><Calendar className="w-6 h-6" /></div>
          <div>
            <h3 className="font-bold text-gray-900 text-xl mb-1">Operating Hours</h3>
            <p className="text-gray-500 text-sm">When do you want to accept orders?</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Opening Time</label>
            <input type="time" defaultValue="09:00" className="w-full border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900 focus:outline-none focus:border-brand-500" />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Closing Time</label>
            <input type="time" defaultValue="22:00" className="w-full border border-gray-200 rounded-xl px-4 py-3 font-medium text-gray-900 focus:outline-none focus:border-brand-500" />
          </div>
        </div>
        <button className="mt-6 w-full bg-gray-900 text-white font-bold py-3 rounded-xl hover:bg-black transition-colors">Save Hours</button>
      </div>
      
      <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
        <div className="flex items-start gap-4 mb-4">
          <div className="p-3 bg-gray-50 text-gray-600 rounded-xl hidden sm:block"><Lock className="w-6 h-6" /></div>
          <div>
            <h3 className="font-bold text-gray-900 text-xl mb-1">Security & Payouts</h3>
            <p className="text-gray-500 text-sm mb-4">Manage bank details and login credentials.</p>
            <button className="text-brand-600 font-bold bg-brand-50 px-4 py-2 rounded-lg hover:bg-brand-100 transition-colors">Manage Bank Account</button>
          </div>
        </div>
      </div>
    </div>
  </div>
  );
};

export default function RestaurantApp() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-gray-50/50 font-sans flex flex-col">
      <Navbar toggleMobileMenu={toggleMobileMenu} isMobileMenuOpen={isMobileMenuOpen} />
      <div className="flex flex-1 overflow-hidden relative">
        <SidebarNav isMobileMenuOpen={isMobileMenuOpen} closeMobileMenu={closeMobileMenu} />
        <div className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<OrderQueue />} />
            <Route path="/menu" element={<MenuManagement />} />
            <Route path="/analytics" element={<VendorAnalytics />} />
            <Route path="/settings" element={<StoreSettings />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
