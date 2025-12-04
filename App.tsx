
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Services from './components/Services';
import About from './components/About';
import ExploreSection from './components/ExploreSection';
import HowItWorks from './components/HowItWorks';
import CustomerDashboard from './components/CustomerDashboard';
import OperatorDashboard from './components/OperatorDashboard';
import AdminDashboard from './components/AdminDashboard';
import { Mail, Phone, MapPin, ArrowLeft, Plus, Check, Shield, Info, Banknote, Clock, Plane, CreditCard, Building2, UserCheck, AlertTriangle, SlidersHorizontal, Filter, ArrowUpDown, X, Bell, Loader2, Lock, Smartphone, Globe, RefreshCcw, History, KeyRound, ArrowLeftRight, Calendar } from 'lucide-react';

import { store } from './services/store';
import { User, UserRole, AircraftType, Booking, ApplicationStatus, OfferStatus, FlightListing, OperatorApplication } from './types';

// --- UNIVERSAL AUTH COMPONENT (Mobile + OTP + Email/Pass) ---
interface AuthModalProps {
    onClose: () => void;
    onLoginSuccess: (redirectView: string) => void;
}
const AuthModal: React.FC<AuthModalProps> = ({ onClose, onLoginSuccess }) => {
    const [loginMethod, setLoginMethod] = useState<'MOBILE' | 'EMAIL'>('MOBILE');
    
    // Mobile State
    const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [name, setName] = useState('');
    const [isRegister, setIsRegister] = useState(false);
    
    // Email State
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Mock sending OTP
    const handleSendOtp = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (phone.length < 10) {
            setError('Please enter a valid 10-digit mobile number');
            return;
        }
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            setStep('OTP');
        }, 1000); // Simulate network delay
    };

    const handleVerifyOtp = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        setTimeout(() => {
            // Mock OTP verification - Any 4 digit code works
            if (otp.length === 4) {
                if (isRegister) {
                    // Registration Flow
                    if (!name) {
                        setError('Name is required for registration');
                        setIsLoading(false);
                        return;
                    }
                    // Create user using Phone (mapping email to a mock email for internal storage)
                    const mockEmail = `${phone}@vedanco.com`; 
                    const newUser = store.register({ 
                        name, 
                        email: mockEmail,
                        phone,
                        password: 'otp_user' // Dummy pass
                    });
                    const { redirect } = store.login(mockEmail, 'otp_user');
                    onLoginSuccess(redirect);
                    onClose();
                } else {
                    // Login Flow
                    // Try to find user by phone in store
                    const { user, redirect } = store.loginWithPhone(phone);
                    
                    if (user) {
                        onLoginSuccess(redirect);
                        onClose();
                    } else {
                        // If user not found, prompt to register
                        setIsRegister(true);
                        setIsLoading(false);
                        setError('Account not found. Please enter your name to register.');
                    }
                }
            } else {
                setError('Invalid OTP. Please enter 4 digits.');
                setIsLoading(false);
            }
        }, 1000);
    };

    const handleEmailLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        setTimeout(() => {
            const { user, redirect } = store.login(email, password);
            if (user) {
                onLoginSuccess(redirect);
                onClose();
            } else {
                setError('Invalid email or password.');
                setIsLoading(false);
            }
        }, 800);
    };

    return (
        <div className="fixed inset-0 bg-black/70 z-[100] flex items-center justify-center p-4 backdrop-blur-sm overflow-y-auto">
            <div className="bg-white rounded-2xl w-full max-w-sm p-8 relative animate-fade-in shadow-2xl my-8">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
                
                <div className="text-center mb-6">
                    <h2 className="text-2xl font-serif font-bold text-navy-900">
                        {loginMethod === 'MOBILE' 
                            ? (step === 'PHONE' ? 'Welcome to Vedanco' : 'Verify Mobile') 
                            : 'Admin / Staff Login'}
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                        {loginMethod === 'MOBILE' 
                            ? (step === 'PHONE' ? 'Enter your mobile number to continue' : `OTP sent to +91 ${phone}`)
                            : 'Enter your credentials to access the panel'}
                    </p>
                </div>
                
                {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4 text-center">{error}</div>}

                {loginMethod === 'MOBILE' ? (
                    // --- MOBILE FLOW ---
                    step === 'PHONE' ? (
                        <form onSubmit={handleSendOtp} className="space-y-4">
                            <div className="relative">
                                <Smartphone className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
                                <input 
                                    type="tel" 
                                    placeholder="Mobile Number" 
                                    className="w-full border border-gray-300 bg-white text-navy-900 pl-10 p-3 rounded-lg font-bold text-lg tracking-wide focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none" 
                                    value={phone} 
                                    onChange={e => setPhone(e.target.value.replace(/\D/g,'').slice(0, 10))} 
                                    required 
                                />
                                <span className="absolute right-4 top-4 text-xs font-bold text-gray-400">+91</span>
                            </div>
                            
                            <button 
                                type="submit" 
                                disabled={isLoading}
                                className="w-full bg-navy-900 text-white py-3 rounded-lg font-bold hover:bg-navy-800 shadow-lg flex items-center justify-center"
                            >
                                {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : 'Get OTP'}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyOtp} className="space-y-4">
                            {isRegister && (
                                 <div className="animate-fade-in">
                                    <input 
                                        type="text" 
                                        placeholder="Enter Your Full Name" 
                                        className="w-full border border-gray-300 bg-white text-navy-900 p-3 rounded-lg focus:border-gold-500 outline-none mb-3" 
                                        value={name} 
                                        onChange={e => setName(e.target.value)} 
                                        required 
                                        autoFocus
                                    />
                                 </div>
                            )}
    
                            <div className="flex justify-center gap-2 mb-4">
                                 <input 
                                    type="text" 
                                    placeholder="X X X X" 
                                    className="w-full text-center border border-gray-300 bg-white text-navy-900 p-3 rounded-lg font-bold text-2xl tracking-[1em] focus:border-gold-500 outline-none" 
                                    value={otp} 
                                    onChange={e => setOtp(e.target.value.slice(0,4))} 
                                    required 
                                    maxLength={4}
                                />
                            </div>
    
                            <button 
                                type="submit" 
                                disabled={isLoading}
                                className="w-full bg-gold-500 text-white py-3 rounded-lg font-bold hover:bg-gold-600 shadow-lg flex items-center justify-center"
                            >
                                {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : (isRegister ? 'Create Account' : 'Verify & Login')}
                            </button>
                            
                            <button 
                                type="button" 
                                onClick={() => {setStep('PHONE'); setIsRegister(false); setError('');}}
                                className="w-full text-gray-500 text-sm mt-2 hover:text-navy-900"
                            >
                                Change Mobile Number
                            </button>
                        </form>
                    )
                ) : (
                    // --- EMAIL / PASSWORD FLOW (ADMIN) ---
                    <form onSubmit={handleEmailLogin} className="space-y-4">
                        <div className="relative">
                            <Mail className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
                            <input 
                                type="email" 
                                placeholder="Email Address" 
                                className="w-full border border-gray-300 bg-white text-navy-900 pl-10 p-3 rounded-lg text-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none" 
                                value={email} 
                                onChange={e => setEmail(e.target.value)} 
                                required 
                            />
                        </div>
                        <div className="relative">
                            <KeyRound className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
                            <input 
                                type="password" 
                                placeholder="Password" 
                                className="w-full border border-gray-300 bg-white text-navy-900 pl-10 p-3 rounded-lg text-sm focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none" 
                                value={password} 
                                onChange={e => setPassword(e.target.value)} 
                                required 
                            />
                        </div>
                        
                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className="w-full bg-navy-900 text-white py-3 rounded-lg font-bold hover:bg-navy-800 shadow-lg flex items-center justify-center"
                        >
                            {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : 'Login'}
                        </button>
                    </form>
                )}

                {/* Footer Switcher */}
                <div className="mt-6 text-center pt-4 border-t border-gray-100">
                    {loginMethod === 'MOBILE' ? (
                        <button 
                            onClick={() => { setLoginMethod('EMAIL'); setError(''); }}
                            className="text-xs font-bold text-navy-900 hover:text-gold-600 flex items-center justify-center gap-1 mx-auto"
                        >
                            <KeyRound className="w-3 h-3" /> Login with Password (Admin/Staff)
                        </button>
                    ) : (
                        <button 
                            onClick={() => { setLoginMethod('MOBILE'); setError(''); }}
                            className="text-xs font-bold text-navy-900 hover:text-gold-600 flex items-center justify-center gap-1 mx-auto"
                        >
                            <Smartphone className="w-3 h-3" /> Login with Mobile
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

// --- NOTIFICATION TOAST ---
const NotificationToast: React.FC<{ message: string; onClose: () => void }> = ({ message, onClose }) => (
    <div className="fixed bottom-6 right-6 z-[100] bg-navy-900 text-white p-4 rounded-xl shadow-2xl flex items-start gap-4 animate-slide-in max-w-sm border-l-4 border-gold-500">
        <div className="bg-gold-500/20 p-2 rounded-full">
            <Bell className="w-5 h-5 text-gold-500" />
        </div>
        <div className="flex-1">
            <h4 className="font-bold text-sm mb-1">Notification</h4>
            <p className="text-xs text-gray-300 leading-relaxed">{message}</p>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X className="w-4 h-4" />
        </button>
    </div>
);


const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('landing');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [notifications, setNotifications] = useState<string[]>([]);
  
  // Search/Filter State
  const [searchResults, setSearchResults] = useState<FlightListing[]>([]);
  const [searchParams, setSearchParams] = useState({ passengers: 1 }); // Track searched passengers
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
      priceRange: 1000000,
      aircraftType: '',
      isCharter: 'all', // 'all', 'charter', 'seat'
      sortBy: 'price_asc' // 'price_asc', 'price_desc', 'time'
  });

  // Booking Modal State
  const [selectedFlight, setSelectedFlight] = useState<FlightListing | null>(null);

  // SCROLL TO TOP ON VIEW CHANGE
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  useEffect(() => {
    const currentUser = store.getCurrentUser();
    setUser(currentUser);

    // --- CHECK FOR FLIGHT REMINDERS (24H BEFORE) ---
    const reminders = store.sendFlightReminders();
    if (reminders.length > 0) {
        setNotifications(prev => [...prev, ...reminders]);
    }

  }, [currentView]); // Re-check on view changes

  const handleLoginSuccess = (redirect: string) => {
      const currentUser = store.getCurrentUser();
      setUser(currentUser);
      
      if (currentUser?.role === UserRole.ADMIN) {
        // Redirect Admin immediately to dashboard
        setCurrentView('admin-dashboard');
      } else {
         // Default View Logic for Customers/Operators
         setCurrentView('landing'); 
      }
      
      // Check reminders again on login
      const reminders = store.sendFlightReminders();
      if (reminders.length > 0) {
        setNotifications(prev => [...prev, ...reminders]);
      }
  };

  const handleLogout = () => {
      store.logout();
      setUser(null);
      setCurrentView('landing');
  };

  const handleSearchFlights = (criteria: any) => {
      setSearchParams({ passengers: parseInt(criteria.passengers) || 1 });
      const results = store.searchFlightListings(criteria.fromLocation, criteria.toLocation, criteria.date);
      setSearchResults(results);
      setCurrentView('search-results');
  };

  const openBookingModal = (listingId: string) => {
      if (!user) {
          setIsAuthOpen(true);
          return;
      }
      const listing = store.getFlightListingById(listingId);
      if (listing) {
          setSelectedFlight(listing);
      }
  };

  const processBooking = () => {
      if (selectedFlight && user) {
          store.confirmDirectBooking(selectedFlight.id, user.id, searchParams.passengers);
          setSelectedFlight(null);
          setCurrentView('customer-dashboard');
      }
  };

  // --- FILTER LOGIC ---
  const getFilteredResults = () => {
      let res = [...searchResults];
      
      // 1. Price
      res = res.filter(r => (r.isCharter ? r.pricePerSeat : r.pricePerSeat) <= filters.priceRange);

      // 2. Type
      if (filters.aircraftType) {
          res = res.filter(r => r.aircraftType === filters.aircraftType);
      }

      // 3. Charter vs Seat
      if (filters.isCharter !== 'all') {
          const isCharterBool = filters.isCharter === 'charter';
          res = res.filter(r => r.isCharter === isCharterBool);
      }

      // 4. Sort
      res.sort((a, b) => {
          const priceA = a.pricePerSeat;
          const priceB = b.pricePerSeat;
          if (filters.sortBy === 'price_asc') return priceA - priceB;
          if (filters.sortBy === 'price_desc') return priceB - priceA;
          if (filters.sortBy === 'time') return a.departureTime.localeCompare(b.departureTime);
          return 0;
      });

      return res;
  };

  // --- BOOKING PAYMENT MODAL ---
  const BookingPaymentModal = () => {
      const [processing, setProcessing] = useState(false);
      const [paymentMethod, setPaymentMethod] = useState<'CARD' | 'UPI' | 'BANK'>('CARD');

      if (!selectedFlight) return null;

      const passengers = searchParams.passengers;
      const basePrice = selectedFlight.pricePerSeat;
      // Calculate total: If charter (whole plane), price is fixed. If seat, multiply by pax.
      const totalAmount = selectedFlight.isCharter ? basePrice : (basePrice * passengers);
      const gst = totalAmount * 0.18;
      const finalAmount = totalAmount + gst;

      const handlePay = () => {
          setProcessing(true);
          setTimeout(() => {
              setProcessing(false);
              processBooking();
          }, 2000);
      };

      return (
        // Wrapper: Fixed, inset-0, z-index high, SCROLLABLE (overflow-y-auto)
        // Inner: Min-height full to ensure centering works but expands if content is tall
        <div className="fixed inset-0 bg-navy-900/80 z-[80] overflow-y-auto backdrop-blur-sm animate-fade-in">
            <div className="flex min-h-full items-center justify-center p-4">
                <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden relative my-8">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                        <div>
                            <h3 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                                <Lock className="w-4 h-4 text-green-600" /> Confirm Booking
                            </h3>
                            <p className="text-xs text-gray-500">Flight {selectedFlight.id}</p>
                        </div>
                        <button onClick={() => setSelectedFlight(null)} className="text-gray-400 hover:text-navy-900"><X className="w-6 h-6" /></button>
                    </div>

                    <div className="p-6">
                        {/* Flight Summary */}
                        <div className="flex justify-between items-center mb-6 bg-navy-50 p-4 rounded-xl border border-navy-100">
                            <div>
                                <p className="text-sm font-bold text-navy-900">{selectedFlight.fromLocation} ➝ {selectedFlight.toLocation}</p>
                                <p className="text-xs text-gray-500 mt-1">{new Date(selectedFlight.date).toLocaleDateString()} • {selectedFlight.departureTime}</p>
                                <p className="text-xs text-gray-500">{selectedFlight.aircraftName}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs text-gray-500 font-bold uppercase">{selectedFlight.isCharter ? 'Private Charter' : `${passengers} Passenger(s)`}</p>
                            </div>
                        </div>

                        {/* Cost Breakdown */}
                        <div className="space-y-3 text-sm mb-6">
                            <div className="flex justify-between text-gray-600">
                                <span>Base Fare {selectedFlight.isCharter ? '(Whole Aircraft)' : `(x${passengers} Pax)`}</span>
                                <span>₹{totalAmount.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>GST (18%)</span>
                                <span>₹{gst.toLocaleString()}</span>
                            </div>
                            <div className="border-t border-dashed border-gray-200 my-2"></div>
                            <div className="flex justify-between font-bold text-navy-900 text-lg">
                                <span>Total Payable</span>
                                <span>₹{finalAmount.toLocaleString()}</span>
                            </div>
                        </div>

                        {/* Payment Methods */}
                        <div className="mb-6">
                            <p className="text-xs font-bold text-gray-500 uppercase mb-3">Select Payment Method</p>
                            <div className="grid grid-cols-3 gap-2">
                                <button 
                                    onClick={() => setPaymentMethod('CARD')}
                                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${paymentMethod === 'CARD' ? 'border-gold-500 bg-gold-50 text-navy-900' : 'border-gray-200 hover:border-gray-300 text-gray-500'}`}
                                >
                                    <CreditCard className={`w-5 h-5 mb-1 ${paymentMethod === 'CARD' ? 'text-gold-500' : 'text-gray-400'}`} />
                                    <span className="text-[10px] font-bold">Card</span>
                                </button>
                                <button 
                                    onClick={() => setPaymentMethod('UPI')}
                                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${paymentMethod === 'UPI' ? 'border-gold-500 bg-gold-50 text-navy-900' : 'border-gray-200 hover:border-gray-300 text-gray-500'}`}
                                >
                                    <Smartphone className={`w-5 h-5 mb-1 ${paymentMethod === 'UPI' ? 'text-gold-500' : 'text-gray-400'}`} />
                                    <span className="text-[10px] font-bold">UPI</span>
                                </button>
                                <button 
                                    onClick={() => setPaymentMethod('BANK')}
                                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${paymentMethod === 'BANK' ? 'border-gold-500 bg-gold-50 text-navy-900' : 'border-gray-200 hover:border-gray-300 text-gray-500'}`}
                                >
                                    <Globe className={`w-5 h-5 mb-1 ${paymentMethod === 'BANK' ? 'text-gold-500' : 'text-gray-400'}`} />
                                    <span className="text-[10px] font-bold">Net Banking</span>
                                </button>
                            </div>

                            {/* Dynamic Inputs */}
                            <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                {paymentMethod === 'CARD' && (
                                    <div className="space-y-3">
                                        <input type="text" placeholder="Card Number" className="w-full border border-gray-300 rounded p-2 text-sm outline-none focus:border-gold-500" />
                                        <div className="flex gap-3">
                                            <input type="text" placeholder="MM/YY" className="w-full border border-gray-300 rounded p-2 text-sm outline-none focus:border-gold-500" />
                                            <input type="password" placeholder="CVV" className="w-full border border-gray-300 rounded p-2 text-sm outline-none focus:border-gold-500" />
                                        </div>
                                    </div>
                                )}
                                {paymentMethod === 'UPI' && (
                                    <div>
                                        <input type="text" placeholder="Enter UPI ID (e.g., user@okhdfc)" className="w-full border border-gray-300 rounded p-2 text-sm outline-none focus:border-gold-500" />
                                        <p className="text-[10px] text-gray-500 mt-2">A payment request will be sent to your UPI app.</p>
                                    </div>
                                )}
                                {paymentMethod === 'BANK' && (
                                    <select className="w-full border border-gray-300 rounded p-2 text-sm outline-none focus:border-gold-500 bg-white">
                                        <option>Select Bank</option>
                                        <option>HDFC Bank</option>
                                        <option>ICICI Bank</option>
                                        <option>SBI</option>
                                        <option>Axis Bank</option>
                                    </select>
                                )}
                            </div>
                        </div>

                        <button 
                            onClick={handlePay}
                            disabled={processing}
                            className="w-full bg-navy-900 hover:bg-navy-800 text-white py-4 rounded-xl font-bold shadow-lg transition-all flex items-center justify-center gap-2"
                        >
                            {processing ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" /> Processing...
                                </>
                            ) : (
                                `Secure Pay & Confirm Booking`
                            )}
                        </button>
                        <p className="text-center text-[10px] text-gray-400 mt-3 flex items-center justify-center gap-1">
                            <Lock className="w-3 h-3" /> 256-bit Encrypted Transaction
                        </p>
                    </div>
                </div>
            </div>
        </div>
      );
  };

  // --- VIEW RENDERING ---

  const renderView = () => {
    switch(currentView) {
      case 'landing':
        return (
          <>
            <HeroSection 
                onRequestQuote={(data) => {
                    if (!user) {
                        setIsAuthOpen(true);
                    } else {
                        store.createApplication({ ...data, customerId: user.id });
                        alert('Application Submitted! Check Dashboard.');
                        setCurrentView('customer-dashboard');
                    }
                }} 
                onSearchFlights={handleSearchFlights}
            />
            {/* Reordered: Explore before Services */}
            <ExploreSection onExploreClick={(route) => handleSearchFlights({ fromLocation: route.from, toLocation: route.to, date: '', passengers: 1 })} />
            <Services />
            <About />
            <HowItWorks />
          </>
        );

      case 'search-results':
          const filteredResults = getFilteredResults();
          return (
              <div className="pt-24 pb-32 min-h-screen bg-gray-50">
                  <div className="container mx-auto px-6">
                      <div className="flex items-center gap-4 mb-8">
                          <button onClick={() => setCurrentView('landing')} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
                              <ArrowLeft className="w-5 h-5 text-navy-900" />
                          </button>
                          <div>
                            <h2 className="text-2xl font-serif font-bold text-navy-900">Available Flights</h2>
                            <p className="text-sm text-gray-500">{filteredResults.length} options found • {searchParams.passengers} Passenger(s)</p>
                          </div>
                      </div>

                      <div className="flex flex-col lg:flex-row gap-8">
                          {/* FILTERS SIDEBAR (Desktop) & DRAWER (Mobile) */}
                          <>
                            {/* Mobile Backdrop */}
                            {showFilters && (
                                <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setShowFilters(false)}></div>
                            )}

                            <div className={`
                                fixed lg:static inset-y-0 left-0 w-80 bg-white lg:bg-transparent z-50 transform transition-transform duration-300 ease-in-out lg:transform-none lg:w-1/4
                                ${showFilters ? 'translate-x-0' : '-translate-x-full'}
                                lg:block
                                overflow-y-auto lg:overflow-visible
                            `}>
                              <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm h-full lg:h-auto">
                                  <div className="flex justify-between items-center mb-6 lg:hidden">
                                      <h3 className="font-bold text-lg">Filters</h3>
                                      <button onClick={() => setShowFilters(false)}><X className="w-6 h-6" /></button>
                                  </div>

                                  <div className="space-y-6">
                                      {/* Price Filter */}
                                      <div>
                                          <label className="text-xs font-bold text-navy-900 uppercase mb-2 block">Max Price</label>
                                          <input 
                                              type="range" 
                                              min="10000" 
                                              max="1000000" 
                                              step="10000"
                                              className="w-full accent-gold-500"
                                              value={filters.priceRange}
                                              onChange={(e) => setFilters({...filters, priceRange: parseInt(e.target.value)})}
                                          />
                                          <div className="flex justify-between text-xs font-bold text-gray-500 mt-1">
                                              <span>₹10k</span>
                                              <span className="text-gold-600">₹{(filters.priceRange/1000).toFixed(0)}k</span>
                                          </div>
                                      </div>

                                      {/* Aircraft Type */}
                                      <div>
                                          <label className="text-xs font-bold text-navy-900 uppercase mb-2 block">Aircraft Type</label>
                                          <div className="space-y-2">
                                              {Object.values(AircraftType).map(type => (
                                                  <label key={type} className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                                                      <input 
                                                        type="radio" 
                                                        name="aircraftType"
                                                        checked={filters.aircraftType === type}
                                                        onChange={() => setFilters({...filters, aircraftType: type})}
                                                        className="text-gold-500 focus:ring-gold-500"
                                                      />
                                                      {type.split('(')[0]}
                                                  </label>
                                              ))}
                                              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                                                  <input 
                                                    type="radio" 
                                                    name="aircraftType"
                                                    checked={filters.aircraftType === ''}
                                                    onChange={() => setFilters({...filters, aircraftType: ''})}
                                                    className="text-gold-500 focus:ring-gold-500"
                                                  />
                                                  All Types
                                              </label>
                                          </div>
                                      </div>

                                      {/* Booking Mode */}
                                      <div>
                                          <label className="text-xs font-bold text-navy-900 uppercase mb-2 block">Booking Mode</label>
                                          <div className="flex bg-gray-100 p-1 rounded-lg">
                                              <button 
                                                onClick={() => setFilters({...filters, isCharter: 'all'})}
                                                className={`flex-1 py-1 text-xs font-bold rounded ${filters.isCharter === 'all' ? 'bg-white shadow-sm text-navy-900' : 'text-gray-500'}`}
                                              >
                                                  All
                                              </button>
                                              <button 
                                                onClick={() => setFilters({...filters, isCharter: 'charter'})}
                                                className={`flex-1 py-1 text-xs font-bold rounded ${filters.isCharter === 'charter' ? 'bg-white shadow-sm text-navy-900' : 'text-gray-500'}`}
                                              >
                                                  Charter
                                              </button>
                                              <button 
                                                onClick={() => setFilters({...filters, isCharter: 'seat'})}
                                                className={`flex-1 py-1 text-xs font-bold rounded ${filters.isCharter === 'seat' ? 'bg-white shadow-sm text-navy-900' : 'text-gray-500'}`}
                                              >
                                                  Seat
                                              </button>
                                          </div>
                                      </div>

                                      {/* Sort */}
                                      <div>
                                          <label className="text-xs font-bold text-navy-900 uppercase mb-2 block">Sort By</label>
                                          <select 
                                            className="w-full bg-gray-50 border border-gray-200 rounded p-2 text-sm outline-none"
                                            value={filters.sortBy}
                                            onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                                          >
                                              <option value="price_asc">Price: Low to High</option>
                                              <option value="price_desc">Price: High to Low</option>
                                              <option value="time">Departure Time</option>
                                          </select>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          </>

                          {/* RESULTS LIST */}
                          <div className="flex-1 space-y-4">
                              {filteredResults.length === 0 ? (
                                  <div className="bg-white p-8 rounded-xl text-center border border-gray-200">
                                      <p className="text-gray-500">No flights match your filters.</p>
                                      <button onClick={() => setFilters({priceRange: 1000000, aircraftType: '', isCharter: 'all', sortBy: 'price_asc'})} className="text-gold-600 font-bold text-sm mt-2 hover:underline">
                                          Reset Filters
                                      </button>
                                  </div>
                              ) : (
                                  filteredResults.map(listing => (
                                      <div key={listing.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
                                          {listing.tripType === 'Round-Trip' && (
                                              <div className="absolute top-0 right-0 bg-purple-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-sm z-10 flex items-center gap-1">
                                                  <ArrowLeftRight className="w-3 h-3" /> Round Trip
                                              </div>
                                          )}

                                          <div className="flex-1 w-full md:w-auto">
                                              {/* Flight Info Wrapper */}
                                              <div className="flex items-center gap-6 w-full">
                                                  
                                                  {/* Date Box */}
                                                  <div className="bg-gray-50 p-2 rounded-lg text-center min-w-[70px] border border-gray-100 hidden sm:block">
                                                      <span className="block text-[10px] text-gray-500 font-bold uppercase">{new Date(listing.date).toLocaleDateString('en-US', {month: 'short'})}</span>
                                                      <span className="block text-xl font-bold text-navy-900">{new Date(listing.date).getDate()}</span>
                                                      <span className="block text-[10px] text-gray-500 font-bold uppercase">{new Date(listing.date).toLocaleDateString('en-US', {weekday: 'short'})}</span>
                                                  </div>

                                                  <div className="flex-1">
                                                      {/* Outbound Leg */}
                                                      <div className="flex items-center gap-4 mb-2">
                                                          <div className="flex flex-col items-start min-w-[60px]">
                                                              <span className="text-lg font-bold text-navy-900">{listing.departureTime}</span>
                                                              <span className="text-xs text-gray-400 font-medium">{listing.fromLocation}</span>
                                                          </div>
                                                          <div className="flex flex-col items-center flex-1">
                                                              <span className="text-[10px] text-gray-400 font-medium">Outbound</span>
                                                              <div className="flex items-center w-full">
                                                                  <span className="h-[1px] bg-gray-300 flex-1"></span>
                                                                  <Plane className="w-4 h-4 text-gold-500 mx-2 transform rotate-90" />
                                                                  <span className="h-[1px] bg-gray-300 flex-1"></span>
                                                              </div>
                                                          </div>
                                                          <div className="flex flex-col items-end min-w-[60px]">
                                                              <span className="text-lg font-bold text-navy-900">{listing.arrivalTime}</span>
                                                              <span className="text-xs text-gray-400 font-medium">{listing.toLocation}</span>
                                                          </div>
                                                      </div>

                                                      {/* Return Leg (If Round Trip) */}
                                                      {listing.tripType === 'Round-Trip' && listing.returnDate && (
                                                          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-dashed border-gray-200">
                                                              <div className="flex flex-col items-start min-w-[60px]">
                                                                  <span className="text-lg font-bold text-navy-900">{listing.returnDepartureTime}</span>
                                                                  <span className="text-xs text-gray-400 font-medium">{listing.toLocation}</span>
                                                              </div>
                                                              <div className="flex flex-col items-center flex-1">
                                                                  <span className="text-[10px] text-purple-500 font-medium flex items-center gap-1">
                                                                      <Calendar className="w-3 h-3"/> {new Date(listing.returnDate).toLocaleDateString()}
                                                                  </span>
                                                                  <div className="flex items-center w-full">
                                                                      <span className="h-[1px] bg-gray-300 flex-1"></span>
                                                                      <Plane className="w-4 h-4 text-purple-500 mx-2 transform -rotate-90" />
                                                                      <span className="h-[1px] bg-gray-300 flex-1"></span>
                                                                  </div>
                                                              </div>
                                                              <div className="flex flex-col items-end min-w-[60px]">
                                                                  <span className="text-lg font-bold text-navy-900">{listing.returnArrivalTime}</span>
                                                                  <span className="text-xs text-gray-400 font-medium">{listing.fromLocation}</span>
                                                              </div>
                                                          </div>
                                                      )}
                                                  </div>
                                              </div>

                                              <div className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between md:justify-start gap-4">
                                                  <div>
                                                      <h4 className="font-bold text-navy-900 text-sm">{listing.operatorName}</h4>
                                                      <p className="text-xs text-gray-500">{listing.aircraftName} <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded ml-1">{listing.aircraftType.split('(')[0]}</span></p>
                                                  </div>
                                                  <div className="text-right md:text-left">
                                                      <div className="flex items-center gap-2">
                                                          <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${listing.isCharter ? 'bg-purple-50 text-purple-700 border border-purple-100' : 'bg-blue-50 text-blue-700 border border-blue-100'}`}>
                                                              {listing.isCharter ? 'Private Charter' : 'Per Seat'}
                                                          </span>
                                                          <span className="text-xs text-gray-500 font-medium">{listing.availableSeats} seats left</span>
                                                      </div>
                                                  </div>
                                              </div>
                                          </div>

                                          <div className="w-full md:w-px h-px md:h-24 bg-gray-100"></div>

                                          <div className="text-right w-full md:w-auto flex flex-row md:flex-col justify-between items-center md:items-end">
                                              <div>
                                                  <div className="text-2xl font-bold text-navy-900">₹{(listing.pricePerSeat/1000).toFixed(0)}k</div>
                                                  <p className="text-xs text-gray-400 mb-1">{listing.isCharter ? 'Total Aircraft' : 'Per Person'}</p>
                                              </div>
                                              <button 
                                                onClick={() => openBookingModal(listing.id)}
                                                className="bg-gold-500 hover:bg-gold-600 text-white py-2.5 px-6 rounded-lg font-bold shadow-lg shadow-gold-500/20 transition-all text-sm"
                                              >
                                                  Book Now
                                              </button>
                                          </div>
                                      </div>
                                  ))
                              )}
                          </div>
                      </div>
                  </div>
                   {/* Mobile Floating Filter Button */}
                   <button 
                      onClick={() => setShowFilters(true)}
                      className="lg:hidden fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-navy-900 text-white px-6 py-3 rounded-full shadow-2xl flex items-center gap-2 z-40 animate-bounce-subtle"
                   >
                      <Filter className="w-4 h-4" /> Filters
                   </button>
              </div>
          );

      case 'customer-dashboard':
        return user && (
            <CustomerDashboard 
                currentUser={user}
                onViewOffers={(appId) => console.log('View Offers', appId)}
                onPay={(appId) => {
                    store.confirmApplicationPayment(appId);
                }}
                onPartnerForm={() => setCurrentView('partner-application')}
                onNavigate={(view) => setCurrentView(view)}
            />
        );
      
      case 'partner-application':
          return (
              <div className="pt-24 pb-12 min-h-screen bg-gray-50 flex items-center justify-center px-6">
                  <div className="bg-white max-w-2xl w-full p-8 rounded-2xl shadow-xl">
                      <h2 className="text-3xl font-serif font-bold text-navy-900 mb-2">Join as Operator</h2>
                      <p className="text-gray-500 mb-6">Submit your details to list your aircraft on Vedanco Air.</p>
                      
                      <form onSubmit={(e) => {
                          e.preventDefault();
                          const fd = new FormData(e.currentTarget);
                          if(user) {
                              store.submitOperatorApplication({
                                  userId: user.id,
                                  companyName: fd.get('companyName') as string,
                                  companyAddress: fd.get('companyAddress') as string,
                                  contactName: fd.get('contactName') as string,
                                  contactPhone: fd.get('contactPhone') as string,
                                  dgca: fd.get('dgca') as string
                              });
                              alert('Application Submitted for Admin Approval');
                              setCurrentView('customer-dashboard');
                          }
                      }} className="space-y-4">
                          <div className="grid md:grid-cols-2 gap-4">
                             <input name="companyName" placeholder="Airline / Company Name" className="w-full border p-3 rounded" required />
                             <input name="dgca" placeholder="DGCA License Number" className="w-full border p-3 rounded" required />
                          </div>
                          <input name="companyAddress" placeholder="Headquarters Address" className="w-full border p-3 rounded" required />
                          <div className="grid md:grid-cols-2 gap-4">
                             <input name="contactName" placeholder="Contact Person Name" className="w-full border p-3 rounded" required />
                             <input name="contactPhone" placeholder="Phone Number" className="w-full border p-3 rounded" required />
                          </div>
                          <div className="bg-blue-50 p-4 rounded text-sm text-blue-800 flex items-start gap-2">
                              <Info className="w-4 h-4 mt-0.5" />
                              <p>Our team will verify your DGCA certification and fleet details within 24-48 hours.</p>
                          </div>
                          <div className="flex gap-4 mt-4">
                              <button type="button" onClick={() => setCurrentView('customer-dashboard')} className="flex-1 py-3 border border-gray-300 rounded font-bold">Cancel</button>
                              <button type="submit" className="flex-1 bg-navy-900 text-white py-3 rounded font-bold">Submit Application</button>
                          </div>
                      </form>
                  </div>
              </div>
          );

      case 'admin-dashboard':
          return user && <AdminDashboard currentUser={user} onNavigate={setCurrentView} />;

      case 'operator-dashboard':
        return user && <OperatorDashboard currentUser={user} onNavigate={(view) => setCurrentView(view)} />;

      default: return null;
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navbar - Conditional Rendering */}
      {currentView !== 'admin-dashboard' && currentView !== 'customer-dashboard' && currentView !== 'operator-dashboard' && (
          <Navbar 
            onNavigate={setCurrentView} 
            currentUser={user} 
            onLogout={handleLogout}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
      )}
      
      {renderView()}

      {/* RENDER MODAL IF OPEN */}
      <BookingPaymentModal />

      {/* Footer - HIDE FOR ADMIN, CUSTOMER & OPERATOR DASHBOARDS */}
      {user?.role !== UserRole.ADMIN && currentView !== 'admin-dashboard' && currentView !== 'customer-dashboard' && currentView !== 'operator-dashboard' && (
          <footer className="bg-navy-900 text-white py-12 border-t border-gray-800">
            <div className="container mx-auto px-6 grid md:grid-cols-4 gap-8 text-sm">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="bg-gradient-to-tr from-gold-400 to-gold-600 p-1.5 rounded">
                    <Plane className="text-white w-4 h-4" />
                  </div>
                  <span className="text-xl font-serif font-bold tracking-wide">VEDANCO<span className="text-gold-500">AIR</span></span>
                </div>
                <p className="text-gray-400 max-w-xs leading-relaxed">
                  India's premier private aviation aggregator. We connect you directly with aircraft owners for the best rates and seamless experiences.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-gold-500 uppercase tracking-widest mb-4">Company</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><button onClick={() => setCurrentView('about')} className="hover:text-white">About Us</button></li>
                  <li><button className="hover:text-white">Careers</button></li>
                  <li><button className="hover:text-white">Press</button></li>
                  <li><button className="hover:text-white">Contact</button></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-gold-500 uppercase tracking-widest mb-4">Legal</h4>
                <ul className="space-y-2 text-gray-400">
                  <li><button className="hover:text-white">Privacy Policy</button></li>
                  <li><button className="hover:text-white">Terms of Service</button></li>
                  <li><button className="hover:text-white">Operator Agreement</button></li>
                  <li><button className="hover:text-white">Safety Standards</button></li>
                </ul>
              </div>
            </div>
            <div className="container mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-xs">
              © {new Date().getFullYear()} Vedanco Air Technologies Pvt Ltd. All rights reserved.
            </div>
          </footer>
      )}

      {isAuthOpen && (
          <AuthModal 
            onClose={() => setIsAuthOpen(false)} 
            onLoginSuccess={handleLoginSuccess}
          />
      )}

      {/* RENDER ALERTS/NOTIFICATIONS */}
      {notifications.map((msg, index) => (
          <NotificationToast 
            key={index} 
            message={msg} 
            onClose={() => setNotifications(prev => prev.filter((_, i) => i !== index))} 
          />
      ))}

    </div>
  );
}

export default App;
