import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Users, Bike, DollarSign, AlertCircle, TrendingUp, Search, Bell, Activity, Store, Scale, PieChart, Menu, X, MoreVertical } from 'lucide-react';
import { adminStats, adminRiders, adminRecentActivity, adminVendors, adminDisputes, restaurantOrders, adminCustomers } from '../data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
  >
    {children}
  </motion.div>
);

const Sidebar = ({ isMobileMenuOpen, closeMobileMenu }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path || (path !== '/admin' && location.pathname.startsWith(path));

  const links = [
    { name: "Overview", path: "/admin", icon: LayoutDashboard, exact: true },
    { name: "Analytics", path: "/admin/analytics", icon: PieChart },
    { name: "Orders", path: "/admin/orders", icon: Activity },
    { name: "Disputes", path: "/admin/disputes", icon: Scale },
    { name: "Riders", path: "/admin/riders", icon: Bike },
    { name: "Vendors", path: "/admin/vendors", icon: Store },
    { name: "Customers", path: "/admin/users", icon: Users },
  ];

  const NavContent = () => (
    <>
      <div className="p-8 border-b border-gray-800 lg:border-b-0 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white flex items-center gap-2 tracking-tight" title="Back to Landing Page">
          <span className="bg-brand-500 text-white w-8 h-8 flex items-center justify-center rounded-lg text-sm">A</span> Chowlet
        </Link>
        <button onClick={closeMobileMenu} className="lg:hidden p-2 text-gray-400 hover:text-white rounded-full">
          <X className="w-6 h-6" />
        </button>
      </div>
      <div className="flex-1 py-4 lg:py-8 px-4 space-y-2 overflow-y-auto">
        <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 px-4">Dashboard</div>
        {links.map(link => {
          const active = link.exact ? location.pathname === link.path : isActive(link.path);
          return (
            <Link 
              key={link.name}
              to={link.path} 
              onClick={closeMobileMenu}
              className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition font-medium ${active ? 'bg-brand-600 text-white shadow-md' : 'hover:bg-gray-800 hover:text-white text-gray-400'}`}
            >
              <link.icon className="w-5 h-5" /> {link.name}
            </Link>
          )
        })}
      </div>
    </>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-gray-900 text-gray-300 min-h-screen fixed left-0 top-0 flex-col shadow-2xl z-20">
        <NavContent />
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/60 z-[60]"
            onClick={closeMobileMenu}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="absolute top-0 left-0 bottom-0 w-72 bg-gray-900 text-gray-300 flex flex-col shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <NavContent />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Topbar = ({ toggleMobileMenu }) => (
  <header className="bg-white h-20 border-b border-gray-100 flex items-center justify-between px-4 sm:px-10 sticky top-0 z-10 shadow-sm">
    <div className="flex items-center gap-4">
      <button className="lg:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-full" onClick={toggleMobileMenu}>
        <Menu className="w-6 h-6" />
      </button>
      <div className="relative hidden md:block w-96">
        <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input 
          type="text" 
          placeholder="Search platform..." 
          className="w-full bg-gray-50 border border-gray-200 rounded-full pl-12 pr-4 py-2 text-sm focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all font-medium"
        />
      </div>
    </div>
    <div className="flex items-center gap-4 sm:gap-6">
      <button className="relative p-2 text-gray-400 hover:bg-gray-100 rounded-full transition">
        <Bell className="w-6 h-6" />
        <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
      </button>
      <div className="flex items-center gap-3 sm:border-l border-gray-200 sm:pl-6">
        <div className="w-10 h-10 bg-brand-100 text-brand-700 font-bold flex items-center justify-center rounded-full">
          A
        </div>
        <div className="hidden sm:block">
          <p className="text-sm font-bold text-gray-900">Admin User</p>
          <p className="text-xs text-gray-500 font-medium">Platform Operator</p>
        </div>
      </div>
    </div>
  </header>
);

const StatCard = ({ title, value, sub, icon: Icon, colorClass, delay }) => (
  <FadeIn delay={delay}>
    <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 h-full">
      <div className="flex justify-between items-start mb-6">
        <div className={`p-4 rounded-2xl ${colorClass}`}><Icon className="w-6 h-6" /></div>
      </div>
      <p className="text-gray-500 font-medium mb-1">{title}</p>
      <h3 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight">{value}</h3>
      <p className="text-sm text-gray-400 mt-3 font-medium">{sub}</p>
    </div>
  </FadeIn>
);

const Overview = () => (
  <div className="p-4 sm:p-10 max-w-7xl mx-auto">
    <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Platform Overview</h1>
        <p className="text-gray-500 text-lg">Real-time metrics and system health.</p>
      </div>
      <button 
        onClick={() => {
          if (window.confirm("Are you sure you want to wipe the database? This will clear all local storage and log out all users.")) {
            localStorage.clear();
            window.location.href = '/';
          }
        }}
        className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2 rounded-xl font-bold transition-colors text-sm"
      >
        Wipe Database (Reset All)
      </button>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 mb-8 sm:mb-10">
      <StatCard title="Platform Revenue" value={`₦${(adminStats.platformRevenue/1000).toFixed(0)}k`} sub={`from ₦${(adminStats.totalGMV/1000).toFixed(0)}k GMV`} icon={DollarSign} colorClass="bg-green-50 text-green-600" delay={0.1} />
      <StatCard title="Active Riders" value={adminStats.activeRiders} sub="Online right now" icon={Bike} colorClass="bg-blue-50 text-blue-600" delay={0.2} />
      <StatCard title="Active Customers" value={adminStats.activeCustomers} sub="Placed orders this week" icon={Users} colorClass="bg-purple-50 text-purple-600" delay={0.3} />
      <StatCard title="Live Orders" value={adminStats.liveOrders} sub="Currently processing" icon={Activity} colorClass="bg-orange-50 text-orange-600" delay={0.4} />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <h3 className="font-bold text-xl text-gray-900 tracking-tight">Delivery Volume (Weekly)</h3>
          <span className="text-green-500 font-bold flex items-center gap-1 bg-green-50 px-3 py-1 rounded-full text-sm self-start sm:self-auto"><TrendingUp className="w-4 h-4" /> {adminStats.weeklyGrowth}</span>
        </div>
        <div className="h-64 sm:h-72 w-full -ml-4 sm:ml-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={[
              { name: 'Mon', volume: 400 }, { name: 'Tue', volume: 550 },
              { name: 'Wed', volume: 350 }, { name: 'Thu', volume: 700 },
              { name: 'Fri', volume: 850 }, { name: 'Sat', volume: 1000 },
              { name: 'Sun', volume: 600 },
            ]}>
              <defs>
                <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} width={40} />
              <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
              <Area type="monotone" dataKey="volume" stroke="#22c55e" strokeWidth={3} fillOpacity={1} fill="url(#colorVolume)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm">
        <h3 className="font-bold text-xl text-gray-900 tracking-tight mb-8">Recent Activity</h3>
        <div className="space-y-6">
          {adminRecentActivity.map(activity => (
            <div key={activity.id} className="flex gap-4">
              <div className={`w-3 h-3 rounded-full mt-1.5 flex-shrink-0 ${activity.type === 'alert' ? 'bg-red-500' : activity.type === 'financial' ? 'bg-green-500' : 'bg-blue-500'}`}></div>
              <div>
                <p className="font-bold text-gray-900 leading-tight">{activity.action}</p>
                <p className="text-sm text-gray-500 mt-1">{activity.detail}</p>
                <p className="text-xs text-gray-400 mt-2 font-medium">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const Analytics = () => (
  <div className="p-4 sm:p-10 max-w-7xl mx-auto">
    <div className="mb-8 sm:mb-10">
      <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Analytics Deep Dive</h1>
    </div>
    <div className="bg-white p-4 sm:p-8 rounded-3xl border border-gray-100 shadow-sm mb-8 overflow-hidden">
      <h3 className="font-bold text-xl text-gray-900 tracking-tight mb-8">Revenue Breakdown (GMV vs Platform Cut)</h3>
      <div className="h-72 sm:h-96 w-full -ml-4 sm:ml-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={[
            { name: 'Week 1', gmv: 4000, revenue: 600 },
            { name: 'Week 2', gmv: 3000, revenue: 450 },
            { name: 'Week 3', gmv: 5000, revenue: 750 },
            { name: 'Week 4', gmv: 4500, revenue: 675 },
          ]}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} width={40} />
            <Tooltip cursor={{fill: '#f9fafb'}} contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }} />
            <Legend wrapperStyle={{ paddingTop: '20px' }} />
            <Bar dataKey="gmv" name="Total GMV" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
            <Bar dataKey="revenue" name="Platform Revenue" fill="#16a34a" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

const Orders = () => (
  <div className="p-4 sm:p-10 max-w-7xl mx-auto">
    <div className="mb-8 sm:mb-10">
      <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Active Orders</h1>
    </div>
    <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-100">
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Order ID</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Customer</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Amount</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Status</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {restaurantOrders.map((order) => (
              <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="p-4 sm:p-6 font-bold text-gray-900 whitespace-nowrap">{order.id}</td>
                <td className="p-4 sm:p-6 font-medium text-gray-600 whitespace-nowrap">{order.customerName}</td>
                <td className="p-4 sm:p-6 font-bold text-gray-900 whitespace-nowrap">₦{order.total.toLocaleString()}</td>
                <td className="p-4 sm:p-6 whitespace-nowrap">
                  <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700">{order.status}</span>
                </td>
                <td className="p-4 sm:p-6 text-right whitespace-nowrap">
                  <button className="text-brand-600 font-bold hover:text-brand-800 transition">Details</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const Disputes = () => (
  <div className="p-4 sm:p-10 max-w-7xl mx-auto">
    <div className="mb-8 sm:mb-10">
      <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Dispute System</h1>
      <p className="text-gray-500 text-lg">Manage conflicts between riders and customers.</p>
    </div>
    <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-100">
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Dispute ID</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Reason</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Customer & Rider</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Status</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider text-right">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {adminDisputes.map((d) => (
              <tr key={d.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="p-4 sm:p-6 whitespace-nowrap">
                  <div className="font-bold text-gray-900">{d.id}</div>
                  <div className="text-xs text-gray-500 mt-1">{d.date}</div>
                </td>
                <td className="p-4 sm:p-6 font-bold text-red-600 whitespace-nowrap">{d.reason}</td>
                <td className="p-4 sm:p-6 text-gray-600 font-medium whitespace-nowrap">C: {d.customer}<br/>R: {d.rider}</td>
                <td className="p-4 sm:p-6 whitespace-nowrap">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${d.status === 'Open' ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
                    {d.status}
                  </span>
                </td>
                <td className="p-4 sm:p-6 text-right whitespace-nowrap">
                  <button className="text-brand-600 font-bold hover:text-brand-800 transition">Resolve</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const Vendors = () => (
  <div className="p-4 sm:p-10 max-w-7xl mx-auto">
    <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Restaurant Partners</h1>
      <button className="bg-brand-600 text-white font-bold px-6 py-3 rounded-full hover:bg-brand-700 transition w-full sm:w-auto">Onboard Vendor</button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
      {adminVendors.map(v => (
        <div key={v.id} className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 bg-gray-100 rounded-2xl flex items-center justify-center text-xl font-bold text-gray-400">{v.name.charAt(0)}</div>
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${v.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
              {v.status}
            </span>
          </div>
          <h3 className="font-bold text-xl text-gray-900 mb-2">{v.name}</h3>
          <div className="flex justify-between items-center text-sm font-medium text-gray-500 mt-6 pt-6 border-t border-gray-50">
            <span>Comm: <span className="font-bold text-gray-900">{v.commission}</span></span>
            <span>Orders: <span className="font-bold text-gray-900">{v.totalOrders}</span></span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const RidersManagement = () => (
  <div className="p-4 sm:p-10 max-w-7xl mx-auto">
    <div className="mb-8 sm:mb-10">
      <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Rider Management</h1>
    </div>
    <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-100">
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Rider ID & Name</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Status</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Rating</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Earnings (Week)</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {adminRiders.map((rider) => (
              <tr key={rider.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="p-4 sm:p-6 whitespace-nowrap">
                  <div className="font-bold text-gray-900 text-base sm:text-lg">{rider.name}</div>
                  <div className="text-xs text-gray-500 font-medium mt-1">{rider.id}</div>
                </td>
                <td className="p-4 sm:p-6 whitespace-nowrap">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                    rider.status === 'Active' ? 'bg-green-50 text-green-700' : 
                    rider.status === 'Pending' ? 'bg-yellow-50 text-yellow-700' : 
                    'bg-red-50 text-red-700'
                  }`}>
                    {rider.status}
                  </span>
                </td>
                <td className="p-4 sm:p-6 font-bold text-gray-900 flex items-center gap-1.5 mt-2 whitespace-nowrap">
                  {rider.rating > 0 ? rider.rating : '-'}
                </td>
                <td className="p-4 sm:p-6 font-bold text-gray-900 text-base whitespace-nowrap">₦{rider.earnings.toLocaleString()}</td>
                <td className="p-4 sm:p-6 text-right whitespace-nowrap">
                  <button className="text-brand-600 hover:text-brand-800 font-bold bg-brand-50 px-4 py-2 rounded-xl transition">
                    {rider.status === 'Pending' ? 'Review App' : 'View Profile'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const CustomersManagement = () => (
  <div className="p-4 sm:p-10 max-w-7xl mx-auto">
    <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Customer Management</h1>
        <p className="text-gray-500 text-lg">View user profiles and lifetime value metrics.</p>
      </div>
      <div className="relative w-full sm:w-64">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input 
          type="text" 
          placeholder="Search customers..." 
          className="w-full border border-gray-200 rounded-full pl-10 pr-4 py-2 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500"
        />
      </div>
    </div>
    <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-100">
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Customer</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Status</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Total Orders</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider">Lifetime Value</th>
              <th className="p-4 sm:p-6 font-bold uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {adminCustomers.map((customer) => (
              <tr key={customer.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="p-4 sm:p-6 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-brand-100 text-brand-600 font-bold flex items-center justify-center">
                      {customer.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-gray-900 text-base">{customer.name}</div>
                      <div className="text-xs text-gray-500 font-medium">{customer.email}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 sm:p-6 whitespace-nowrap">
                  <span className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                    customer.status === 'Active' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                  }`}>
                    {customer.status}
                  </span>
                </td>
                <td className="p-4 sm:p-6 font-bold text-gray-900 whitespace-nowrap">{customer.totalOrders}</td>
                <td className="p-4 sm:p-6 font-bold text-gray-900 whitespace-nowrap">₦{customer.ltv.toLocaleString()}</td>
                <td className="p-4 sm:p-6 text-right whitespace-nowrap">
                  <button className="text-gray-400 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-100 transition">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

export default function AdminApp() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex overflow-hidden">
      <Sidebar isMobileMenuOpen={isMobileMenuOpen} closeMobileMenu={closeMobileMenu} />
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen overflow-hidden w-full">
        <Topbar toggleMobileMenu={toggleMobileMenu} />
        <div className="flex-1 overflow-auto pb-20">
          <Routes>
            <Route path="/" element={<Overview />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/disputes" element={<Disputes />} />
            <Route path="/vendors" element={<Vendors />} />
            <Route path="/riders" element={<RidersManagement />} />
            <Route path="/users" element={<CustomersManagement />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}
