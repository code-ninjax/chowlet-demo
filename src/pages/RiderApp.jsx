import React from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Clock, ShieldAlert, Wallet, CheckCircle, ChevronRight, Activity, TrendingUp, Navigation, AlertTriangle, Phone, Hourglass, LogOut } from 'lucide-react';
import { riderJobs, riderEarnings } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const FadeIn = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay }}
  >
    {children}
  </motion.div>
);

const Navbar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
  <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 px-4 sm:px-6 py-4">
    <div className="max-w-7xl mx-auto flex items-center justify-between">
      <Link to="/" className="text-2xl font-bold text-gray-900 flex items-center gap-2 tracking-tight" title="Back to Landing Page">
        <span className="bg-gray-900 text-white w-8 h-8 flex items-center justify-center rounded-lg text-sm">R</span> Chowlet
      </Link>
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-2 text-sm font-semibold text-green-700 bg-green-50 border border-green-200 px-4 py-2 rounded-full shadow-sm">
          <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></div>
          Online & Looking for Orders
        </div>
        {currentUser && (
          <span className="hidden md:block text-sm font-bold text-gray-700">{currentUser.name}</span>
        )}
        <button
          onClick={handleLogout}
          title="Logout"
          className="flex items-center gap-2 text-sm font-bold text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 px-3 py-2 rounded-full transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </div>
  </nav>
  );
};

const SidebarNav = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path || (path !== '/rider' && location.pathname.startsWith(path));

  return (
    <div className="hidden lg:flex flex-col w-64 border-r border-gray-100 min-h-[calc(100vh-73px)] p-6 bg-white">
      <div className="space-y-2">
        <Link to="/rider" className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition font-medium ${location.pathname === '/rider' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}>
          <Activity className="w-5 h-5" /> Job Feed
        </Link>
        <Link to="/rider/pending" className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition font-medium ${isActive('/rider/pending') ? 'bg-gray-900 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}>
          <Hourglass className="w-5 h-5" /> Pending Jobs
          <span className="ml-auto bg-brand-100 text-brand-700 text-xs px-2 py-0.5 rounded-full font-bold">2</span>
        </Link>
        <Link to="/rider/earnings" className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition font-medium ${isActive('/rider/earnings') ? 'bg-gray-900 text-white shadow-md' : 'text-gray-600 hover:bg-gray-50'}`}>
          <TrendingUp className="w-5 h-5" /> Earnings
        </Link>
      </div>
      <div className="mt-auto pt-8">
        <div className="bg-brand-50 rounded-2xl p-4 border border-brand-100">
          <div className="flex items-center gap-2 mb-2 text-brand-700 font-bold">
            <ShieldAlert className="w-5 h-5" /> Safety First
          </div>
          <p className="text-xs text-brand-600 font-medium">You are currently in a verified Safe Zone. Keep your location sharing active.</p>
        </div>
      </div>
    </div>
  );
};

const JobFeed = () => {
  const navigate = useNavigate();

  return (
    <div className="flex-1 p-4 lg:p-10 max-w-5xl mx-auto w-full">
      <div className="mb-8 md:mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-2">Available Jobs</h1>
        <p className="text-gray-500 text-lg">Full transparency before you accept. No hidden algorithms.</p>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-2 gap-6">
        {riderJobs.map((job, idx) => (
          <FadeIn key={job.id} delay={idx * 0.1}>
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:border-gray-200 group flex flex-col h-full">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="font-bold text-xl text-gray-900 mb-2">{job.restaurantName}</h3>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-50 border border-green-200 px-3 py-1 rounded-full">
                    <ShieldAlert className="w-4 h-4" /> {job.safetyAreaStatus}
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-brand-600 tracking-tight">₦{job.payBreakdown.totalPayout.toLocaleString()}</div>
                  <div className="text-sm font-medium text-gray-400 uppercase tracking-wide mt-1">Guaranteed Payout</div>
                </div>
              </div>

              <div className="space-y-4 mb-8 flex-1">
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-gray-100 p-2 rounded-full"><MapPin className="w-5 h-5 text-gray-500" /></div>
                  <div>
                    <p className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-0.5">Pickup</p>
                    <p className="text-gray-600 font-medium">{job.pickupAddress}</p>
                  </div>
                </div>
                <div className="w-0.5 h-6 bg-gray-200 ml-5 -my-2"></div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-brand-50 p-2 rounded-full"><Navigation className="w-5 h-5 text-brand-600" /></div>
                  <div>
                    <p className="font-bold text-brand-600 text-sm uppercase tracking-wide mb-0.5">Dropoff</p>
                    <p className="text-gray-600 font-medium">{job.dropoffAddress}</p>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-5 mb-6 border border-gray-100">
                <p className="text-xs font-bold text-gray-500 mb-3 uppercase tracking-wider">Exact Pay Breakdown</p>
                <div className="grid grid-cols-2 gap-y-3 text-sm">
                  <div className="text-gray-600 font-medium">Base Fare</div>
                  <div className="font-bold text-right text-gray-900">₦{job.payBreakdown.baseFare}</div>
                  <div className="text-gray-600 font-medium">Distance ({job.distanceStr})</div>
                  <div className="font-bold text-right text-gray-900">₦{job.payBreakdown.distancePay}</div>
                  <div className="text-gray-600 font-medium">Time ({job.estTime})</div>
                  <div className="font-bold text-right text-gray-900">₦{job.payBreakdown.timePay}</div>
                  {job.payBreakdown.surge > 0 && (
                    <>
                      <div className="text-brand-600 font-bold flex items-center gap-1">
                        <TrendingUp className="w-4 h-4" /> Peak Surge
                      </div>
                      <div className="font-bold text-right text-brand-600">+₦{job.payBreakdown.surge}</div>
                    </>
                  )}
                </div>
              </div>

              <button 
                onClick={() => navigate(`/rider/active`)}
                className="w-full bg-gray-900 hover:bg-black text-white font-bold py-4 rounded-full transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-xl hover:-translate-y-1 mt-auto"
              >
                Accept Delivery <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
};

const PendingJobs = () => {
  const navigate = useNavigate();
  // We'll duplicate the first mock job to simulate pending jobs
  const pendingQueue = [riderJobs[0], riderJobs[1]];

  return (
    <div className="flex-1 p-4 lg:p-10 max-w-5xl mx-auto w-full">
      <div className="mb-8 md:mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-2 flex items-center gap-3">
          <Hourglass className="w-8 h-8 text-brand-600" /> Pending Jobs
        </h1>
        <p className="text-gray-500 text-lg">Orders you've accepted that are still being prepared by the restaurant.</p>
      </div>

      <div className="space-y-6">
        {pendingQueue.map((job, idx) => (
          <FadeIn key={job.id + '-pending'} delay={idx * 0.1}>
            <div className="bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row gap-6 items-center">
              <div className="flex-1 w-full">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-bold text-xl text-gray-900">{job.restaurantName}</h3>
                    <p className="text-sm text-gray-500 font-medium">Order #{8042 + idx}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-brand-600">₦{job.payBreakdown.totalPayout.toLocaleString()}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600 font-medium bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-gray-400" /> {job.pickupAddress}</div>
                  <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                  <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-gray-400" /> Est. prep time: <span className="text-brand-600 font-bold ml-1">5 mins</span></div>
                </div>
              </div>
              <div className="w-full md:w-auto">
                <button 
                  onClick={() => navigate(`/rider/active`)}
                  className="w-full md:w-auto bg-brand-50 hover:bg-brand-100 text-brand-700 font-bold py-4 px-8 rounded-full transition-all border border-brand-200"
                >
                  Start Trip
                </button>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  );
};

const ActiveDelivery = () => {
  const navigate = useNavigate();
  return (
    <div className="flex-1 flex flex-col lg:flex-row h-[calc(100vh-73px)] overflow-hidden">
      <div className="flex-1 relative bg-gray-100 min-h-[50vh] lg:min-h-full">
        {/* Map Placeholder */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 bg-gray-200">
          <MapPin className="w-16 h-16 text-gray-300 mb-4" />
          <span className="font-medium text-lg text-gray-500">Live GPS Tracking Simulation</span>
        </div>
        
        <div className="absolute top-6 right-6 lg:top-8 lg:right-8">
          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full font-bold shadow-xl flex items-center gap-2 transition-all hover:scale-105 border-4 border-white">
            <AlertTriangle className="w-6 h-6" /> SOS Check-in
          </button>
        </div>
      </div>
      
      <div className="lg:w-[450px] bg-white lg:border-l border-gray-100 shadow-[0_-20px_40px_rgba(0,0,0,0.05)] lg:shadow-none flex flex-col rounded-t-3xl lg:rounded-none z-10 relative mt-[-20px] lg:mt-0 p-6 lg:p-8 overflow-y-auto">
        <div className="w-16 h-1.5 bg-gray-200 rounded-full mx-auto mb-8 lg:hidden"></div>
        
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2 tracking-tight">1004 Estate, VI</h2>
          <p className="text-gray-500 font-medium flex items-center gap-2 text-lg">
            <Clock className="w-5 h-5 text-brand-500" /> Arriving in 12 mins
          </p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 mb-8">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Customer Details</p>
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
              <div>
                <p className="font-bold text-lg">Toluwani A.</p>
                <p className="text-sm text-gray-500">Order #9021</p>
              </div>
            </div>
            <button className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center hover:bg-green-200 transition">
              <Phone className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex gap-4 mb-8 mt-auto">
          <button className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-full font-bold hover:bg-gray-200 transition">Report Issue</button>
        </div>

        <button 
          onClick={() => navigate('/rider')}
          className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-5 rounded-full shadow-lg shadow-brand-500/30 flex justify-center items-center gap-3 transition-all hover:-translate-y-1 text-lg"
        >
          <CheckCircle className="w-6 h-6" /> Swipe to Complete
        </button>
      </div>
    </div>
  );
};

const Earnings = () => (
  <div className="flex-1 p-4 lg:p-10 max-w-5xl mx-auto w-full">
    <FadeIn>
      <div className="mb-8 md:mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 tracking-tight mb-2">Earnings Dashboard</h1>
        <p className="text-gray-500 text-lg">Track your payouts and guaranteed minimums.</p>
      </div>
      
      <div className="bg-gray-900 text-white rounded-3xl p-8 md:p-10 mb-8 relative overflow-hidden shadow-xl">
        <div className="absolute -top-10 -right-10 opacity-5">
          <Wallet className="w-64 h-64" />
        </div>
        <div className="relative z-10">
          <p className="text-gray-400 font-medium mb-2 text-lg">This Week's Earnings</p>
          <h2 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight">₦{riderEarnings.thisWeek.toLocaleString()}</h2>
          
          <div className="bg-white/10 rounded-2xl p-6 backdrop-blur-md border border-white/10 max-w-lg">
            <div className="flex justify-between items-center mb-3">
              <span className="text-gray-300 font-medium text-lg">Guaranteed Minimum</span>
              <span className="font-bold text-xl">₦{riderEarnings.guaranteedMinimum.toLocaleString()}</span>
            </div>
            <div className="w-full bg-black/40 h-3 rounded-full mt-2 overflow-hidden shadow-inner">
              <div className="bg-brand-400 h-full rounded-full relative" style={{ width: '100%' }}>
                <div className="absolute inset-0 bg-white/20"></div>
              </div>
            </div>
            <p className="text-sm text-brand-300 mt-3 flex items-center gap-2 font-medium">
              <CheckCircle className="w-5 h-5" /> You've surpassed the safety net!
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6" />
          </div>
          <p className="text-gray-500 font-medium mb-1">Today's Payout</p>
          <p className="text-3xl font-bold text-gray-900">₦{riderEarnings.today.toLocaleString()}</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mb-4">
            <Activity className="w-6 h-6" />
          </div>
          <p className="text-gray-500 font-medium mb-1">Trips Completed</p>
          <p className="text-3xl font-bold text-gray-900">{riderEarnings.completedTrips}</p>
        </div>
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition">
          <div className="w-12 h-12 bg-yellow-50 text-yellow-600 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="w-6 h-6" />
          </div>
          <p className="text-gray-500 font-medium mb-1">Rider Rating</p>
          <p className="text-3xl font-bold text-gray-900">{riderEarnings.rating} <span className="text-lg text-gray-400 font-medium">/ 5.0</span></p>
        </div>
      </div>
    </FadeIn>
  </div>
);

const BottomNav = () => (
  <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-gray-200 pb-safe z-50">
    <div className="flex justify-around">
      <Link to="/rider" className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-500 hover:text-gray-900 focus:text-gray-900">
        <Activity className="w-6 h-6" />
        <span className="text-[10px] font-bold tracking-wide">JOBS</span>
      </Link>
      <Link to="/rider/pending" className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-500 hover:text-gray-900 focus:text-gray-900 relative">
        <Hourglass className="w-6 h-6" />
        <span className="text-[10px] font-bold tracking-wide">PENDING</span>
        <span className="absolute top-2 right-4 w-2.5 h-2.5 bg-brand-500 rounded-full border border-white"></span>
      </Link>
      <Link to="/rider/earnings" className="flex-1 py-4 flex flex-col items-center gap-1 text-gray-500 hover:text-gray-900 focus:text-gray-900">
        <TrendingUp className="w-6 h-6" />
        <span className="text-[10px] font-bold tracking-wide">EARNINGS</span>
      </Link>
    </div>
  </div>
);

export default function RiderApp() {
  return (
    <div className="min-h-screen bg-white font-sans flex flex-col">
      <Navbar />
      <div className="flex flex-1 overflow-hidden relative">
        <SidebarNav />
        <div className="flex-1 overflow-y-auto pb-24 lg:pb-0">
          <Routes>
            <Route path="/" element={<JobFeed />} />
            <Route path="/pending" element={<PendingJobs />} />
            <Route path="/active" element={<ActiveDelivery />} />
            <Route path="/earnings" element={<Earnings />} />
          </Routes>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
