import React, { useState, useEffect } from 'react';
import { User, Booking, CharterApplication, BookingStatus, ApplicationStatus, AirlineOffer, UserRole } from '../types';
import { store } from '../services/store';
import { 
    LayoutDashboard, 
    Plane, 
    FileText, 
    History, 
    CreditCard, 
    Download, 
    Check, 
    Clock, 
    MapPin, 
    Calendar,
    Building2,
    ArrowRight,
    User as UserIcon,
    Settings,
    Star,
    MoreVertical,
    AlertCircle,
    X,
    ShieldCheck,
    Loader2,
    Lock,
    Smartphone,
    Globe,
    AlertTriangle,
    Briefcase,
    Wifi,
    Coffee,
    Armchair,
    Timer,
    ArrowLeftRight,
    ChevronDown,
    ChevronUp,
    Menu,
    LogOut,
    Search,
    Bell,
    ChevronLeft,
    ChevronRight,
    Home
} from 'lucide-react';

interface CustomerDashboardProps {
    currentUser: User;
    onViewOffers: (appId: string) => void;
    onPay: (appId: string) => void;
    onPartnerForm: () => void;
    onNavigate: (view: string) => void;
}

const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ currentUser, onViewOffers, onPay, onPartnerForm, onNavigate }) => {
    // Layout State
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'requests' | 'history' | 'payments'>('bookings');
    
    // Pagination State
    const [historyPage, setHistoryPage] = useState(1);
    const ITEMS_PER_PAGE = 20;

    // Feature State
    const [viewingOffersAppId, setViewingOffersAppId] = useState<string | null>(null);
    const [paymentAppId, setPaymentAppId] = useState<string | null>(null);
    const [cancellationBookingId, setCancellationBookingId] = useState<string | null>(null);
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [expandedBookingId, setExpandedBookingId] = useState<string | null>(null);
    
    // Fetch data (re-runs when refreshTrigger changes)
    const bookings = store.getUserBookings(currentUser.id);
    const applications = store.getUserApplications(currentUser.id);

    const activeBookings = bookings.filter(b => b.status === BookingStatus.CONFIRMED || b.status === BookingStatus.PENDING || b.status === BookingStatus.CANCEL_REQUESTED || b.status === BookingStatus.DISPATCHED);
    const pastBookings = bookings.filter(b => b.status === BookingStatus.COMPLETED || b.status === BookingStatus.CANCELLED || b.status === BookingStatus.REFUNDED);
    const pendingPaymentApps = applications.filter(a => a.status === ApplicationStatus.AWAITING_PAYMENT);

    // --- SUB-COMPONENTS FOR LAYOUT ---

    const SidebarItem = ({ id, label, icon: Icon }: any) => (
        <button
            onClick={() => { setActiveTab(id); setIsSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium text-sm mb-1 ${
                activeTab === id 
                ? 'bg-white/10 text-white shadow-sm' 
                : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
        >
            <Icon className={`w-5 h-5 ${activeTab === id ? 'text-gold-500' : 'text-gray-400'}`} />
            {label}
        </button>
    );

    const StatCard = ({ label, value, icon: Icon, colorClass, subtext }: any) => (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between h-full relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-24 h-24 transform translate-x-8 -translate-y-8 rounded-full opacity-10 group-hover:opacity-20 transition-opacity ${colorClass}`}></div>
            <div className="flex justify-between items-start mb-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClass} bg-opacity-10 text-white`}>
                    <Icon className={`w-5 h-5 ${colorClass.replace('bg-', 'text-')}`} />
                </div>
                <MoreVertical className="w-5 h-5 text-gray-300 cursor-pointer hover:text-gray-500" />
            </div>
            <div>
                <h4 className="text-2xl font-serif font-bold text-navy-900 mb-1">{value}</h4>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">{label}</p>
                {subtext && <p className="text-xs text-green-600 font-medium mt-2">{subtext}</p>}
            </div>
        </div>
    );

    const handleDownloadReceipt = (bookingId: string) => {
        const booking = bookings.find(b => b.id === bookingId);
        if (!booking) return;
        alert(`Downloading invoice for ${bookingId}`);
    };

    // --- PAGINATION LOGIC ---
    const getPaginatedData = (data: any[], page: number) => {
        const startIndex = (page - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        return data.slice(startIndex, endIndex);
    };

    const PaginationControls = ({ totalItems, currentPage, setPage }: { totalItems: number, currentPage: number, setPage: (p: number) => void }) => {
        const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
        if (totalPages <= 1) return null;

        return (
            <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3 sm:px-6">
                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm text-gray-700">
                            Showing <span className="font-medium">{(currentPage - 1) * ITEMS_PER_PAGE + 1}</span> to <span className="font-medium">{Math.min(currentPage * ITEMS_PER_PAGE, totalItems)}</span> of <span className="font-medium">{totalItems}</span> results
                        </p>
                    </div>
                    <div>
                        <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                            <button
                                onClick={() => setPage(Math.max(1, currentPage - 1))}
                                disabled={currentPage === 1}
                                className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                            >
                                <span className="sr-only">Previous</span>
                                <ChevronLeft className="h-5 w-5" />
                            </button>
                            <span className="relative inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium text-gray-700">
                                {currentPage}
                            </span>
                            <button
                                onClick={() => setPage(Math.min(totalPages, currentPage + 1))}
                                disabled={currentPage === totalPages}
                                className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                            >
                                <span className="sr-only">Next</span>
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
        );
    };

    // --- MODALS (Offer, Payment, Cancel) ---
    const CountdownTimer = ({ targetDate }: { targetDate: string }) => {
        const [timeLeft, setTimeLeft] = useState('');
        useEffect(() => {
            const calculateTimeLeft = () => {
                const diff = new Date(targetDate).getTime() - new Date().getTime();
                if (diff <= 0) return 'Expired';
                const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((diff % (1000 * 60)) / 1000);
                return `${minutes}m ${seconds}s`;
            };
            setTimeLeft(calculateTimeLeft());
            const timer = setInterval(() => { setTimeLeft(calculateTimeLeft()); }, 1000);
            return () => clearInterval(timer);
        }, [targetDate]);
        return <span className={`font-mono font-bold ${timeLeft === 'Expired' ? 'text-red-500' : 'text-red-600'}`}>{timeLeft}</span>;
    };

    const CancelBookingModal = () => {
        const [reason, setReason] = useState('');
        const [step, setStep] = useState(1);
        const [refundData, setRefundData] = useState<{amount: number, percentage: number, message: string, timeToDeparture: string} | null>(null);

        if (!cancellationBookingId) return null;
        const booking = activeBookings.find(b => b.id === cancellationBookingId);
        if (!booking) return null;

        const handleCalculate = () => {
            if (!reason) { alert("Please provide a reason."); return; }
            const data = store.calculateRefundAmount(booking.id);
            setRefundData(data);
            setStep(2);
        };

        const handleConfirm = () => {
            store.requestCancellation(booking.id, reason);
            alert("Cancellation confirmed. Refund will be credited in 5–7 business days.");
            setCancellationBookingId(null);
            setRefreshTrigger(prev => prev + 1);
        };

        const deductionAmount = refundData ? booking.totalAmount - refundData.amount : 0;

        return (
            <div className="fixed inset-0 bg-navy-900/80 z-[80] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
                <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden relative">
                    <button onClick={() => setCancellationBookingId(null)} className="absolute top-4 right-4 text-gray-400 hover:text-navy-900"><X className="w-6 h-6" /></button>
                    <div className="p-6">
                        <h3 className="text-xl font-bold text-navy-900 mb-4 flex items-center gap-2"><AlertTriangle className="text-red-600" /> Cancel Booking?</h3>
                        {step === 1 ? (
                            <div className="space-y-4">
                                <p className="text-sm text-gray-600">Please provide a reason for cancellation.</p>
                                <textarea className="w-full border p-3 rounded-lg text-sm" rows={3} value={reason} onChange={e => setReason(e.target.value)} />
                                <button onClick={handleCalculate} className="w-full bg-red-600 text-white py-3 rounded-lg font-bold">Proceed</button>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 text-sm">
                                    <div className="flex justify-between mb-2"><span>Total</span><span>₹{booking.totalAmount.toLocaleString()}</span></div>
                                    <div className="flex justify-between text-red-600 font-bold mb-2"><span>Fee</span><span>- ₹{deductionAmount.toLocaleString()}</span></div>
                                    <div className="flex justify-between text-lg font-bold border-t pt-2"><span>Refund</span><span>₹{refundData?.amount.toLocaleString()}</span></div>
                                    <p className="text-xs text-gray-500 mt-2 italic">{refundData?.message}</p>
                                </div>
                                <div className="flex gap-3">
                                    <button onClick={() => setStep(1)} className="flex-1 border py-3 rounded-lg">Back</button>
                                    <button onClick={handleConfirm} className="flex-1 bg-red-600 text-white py-3 rounded-lg font-bold">Confirm</button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    const PaymentModal = () => {
        const [processing, setProcessing] = useState(false);
        const [success, setSuccess] = useState(false);
        if (!paymentAppId) return null;
        const app = applications.find(a => a.id === paymentAppId);
        if (!app) return null;
        return (
            <div className="fixed inset-0 bg-navy-900/80 z-[70] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
                <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8 relative">
                    <button onClick={() => setPaymentAppId(null)} className="absolute top-4 right-4"><X className="w-6 h-6 text-gray-400" /></button>
                    {success ? (
                        <div className="text-center py-8">
                            <Check className="w-16 h-16 text-green-500 mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-navy-900">Payment Success</h3>
                        </div>
                    ) : (
                        <div className="text-center">
                            <h3 className="text-xl font-bold text-navy-900 mb-6">Confirm Payment</h3>
                            <p className="text-gray-500 mb-6">Complete your payment for Booking #{app.id}</p>
                            <button 
                                onClick={() => { setProcessing(true); setTimeout(() => { onPay(app.id); setProcessing(false); setSuccess(true); setTimeout(() => { setPaymentAppId(null); setSuccess(false); setRefreshTrigger(p=>p+1); setActiveTab('bookings'); }, 1500); }, 2000); }}
                                disabled={processing}
                                className="w-full bg-gold-500 text-white py-4 rounded-xl font-bold shadow-lg"
                            >
                                {processing ? 'Processing...' : 'Pay Now'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    const OfferListModal = () => {
        if (!viewingOffersAppId) return null;
        const offers = store.getOffersByApplicationId(viewingOffersAppId);
        const app = applications.find(a => a.id === viewingOffersAppId);
        
        return (
            <div className="fixed inset-0 bg-black/60 z-[60] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
                <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                    <div className="bg-navy-900 text-white p-6 flex justify-between items-center">
                        <h3 className="text-xl font-bold">Select Your Jet</h3>
                        <button onClick={() => setViewingOffersAppId(null)}><X className="w-6 h-6" /></button>
                    </div>
                    <div className="p-6 overflow-y-auto bg-gray-50 flex-1 space-y-4">
                        {offers.length === 0 ? <p className="text-center text-gray-500">No offers yet.</p> : offers.map(offer => (
                            <div key={offer.id} className="bg-white border rounded-xl p-4 flex flex-col md:flex-row gap-4">
                                <div className="w-full md:w-1/3 bg-gray-200 h-32 rounded-lg relative overflow-hidden">
                                    <img src={offer.photos?.[0]} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <h4 className="font-bold text-navy-900">{offer.aircraftName}</h4>
                                        <p className="text-xs text-gray-500">{offer.operatorName}</p>
                                    </div>
                                    <div className="flex justify-between items-end mt-4">
                                        <div className="text-xl font-bold text-navy-900">₹{(offer.finalPrice/100000).toFixed(2)}L</div>
                                        <button onClick={() => { store.selectOffer(offer.id); setViewingOffersAppId(null); setPaymentAppId(app?.id || null); setRefreshTrigger(p=>p+1); }} className="bg-navy-900 text-white px-4 py-2 rounded-lg text-sm font-bold">Select</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    };

    // --- MAIN RENDER LOGIC ---
    const renderContent = () => {
        switch(activeTab) {
            case 'overview':
                const nextBooking = activeBookings[0];
                return (
                    <div className="space-y-8 animate-fade-in max-w-7xl mx-auto">
                        <div className="flex justify-between items-end">
                            <div>
                                <h2 className="text-3xl font-serif font-bold text-navy-900">Welcome, {currentUser.name.split(' ')[0]}</h2>
                                <p className="text-gray-500 mt-1">Your travel command center.</p>
                            </div>
                        </div>

                        {/* Action Required */}
                        {pendingPaymentApps.length > 0 && (
                            <div className="bg-amber-50 border border-amber-200 p-6 rounded-xl flex items-center justify-between gap-6">
                                <div className="flex items-center gap-4">
                                    <AlertCircle className="w-8 h-8 text-amber-600" />
                                    <div>
                                        <h3 className="font-bold text-navy-900">Payment Pending</h3>
                                        <p className="text-sm text-gray-600">You have {pendingPaymentApps.length} flight(s) waiting for confirmation.</p>
                                    </div>
                                </div>
                                <button onClick={() => setPaymentAppId(pendingPaymentApps[0].id)} className="bg-amber-500 text-white px-6 py-2 rounded-lg font-bold shadow-md">Pay Now</button>
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard label="Total Flights" value={bookings.length} icon={Plane} colorClass="bg-navy-900 text-navy-900" subtext="+2 this month" />
                            <StatCard label="Active Requests" value={applications.filter(a => a.status === ApplicationStatus.OFFERED).length} icon={FileText} colorClass="bg-gold-500 text-gold-500" />
                            <StatCard label="Total Spend" value={`₹${(bookings.reduce((sum, b) => sum + b.totalAmount, 0) / 100000).toFixed(1)} L`} icon={CreditCard} colorClass="bg-green-600 text-green-600" />
                        </div>

                        {/* NEXT FLIGHT (Boarding Pass) */}
                        {nextBooking ? (
                            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden relative">
                                <div className="h-2 bg-gradient-to-r from-gold-400 to-amber-600"></div>
                                <div className="p-8 flex flex-col lg:flex-row gap-8 items-center">
                                    <div className="bg-navy-50 p-4 rounded-xl text-center min-w-[100px] border border-navy-100">
                                        <span className="block text-xs text-gray-500 font-bold uppercase">{new Date(nextBooking.date).toLocaleDateString('en-US', {month: 'short'})}</span>
                                        <span className="block text-4xl font-serif font-bold text-navy-900">{new Date(nextBooking.date).getDate()}</span>
                                    </div>
                                    <div className="flex-1 w-full">
                                        <div className="flex justify-between mb-2">
                                            <div className="text-left">
                                                <p className="text-2xl font-bold text-navy-900">{nextBooking.fromLocation}</p>
                                                <p className="text-xs text-gold-600 font-bold">{nextBooking.time}</p>
                                            </div>
                                            <Plane className="w-6 h-6 text-gray-300 transform rotate-90" />
                                            <div className="text-right">
                                                <p className="text-2xl font-bold text-navy-900">{nextBooking.toLocation}</p>
                                                <p className="text-xs text-gray-500 font-bold">Arrival</p>
                                            </div>
                                        </div>
                                        <div className="bg-gray-50 rounded-lg p-3 flex justify-between text-sm mt-4">
                                            <div><span className="text-gray-500 text-xs">Operator</span><p className="font-bold">{nextBooking.confirmedOperator}</p></div>
                                            <div><span className="text-gray-500 text-xs">Aircraft</span><p className="font-bold">{nextBooking.confirmedAircraft}</p></div>
                                            <div className="text-right"><span className="text-gray-500 text-xs">Ref</span><p className="font-mono font-bold">{nextBooking.id}</p></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="bg-white p-12 rounded-xl text-center border border-dashed border-gray-300">
                                <Plane className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                <p className="text-gray-500">No upcoming flights.</p>
                            </div>
                        )}
                    </div>
                );

            case 'bookings':
                return (
                    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
                        <h3 className="text-2xl font-serif font-bold text-navy-900">My Trips</h3>
                        {activeBookings.length === 0 ? (
                            <div className="bg-white p-12 rounded-xl text-center border border-dashed border-gray-300"><p className="text-gray-500">No active bookings.</p></div>
                        ) : (
                            <div className="grid gap-6">
                                {activeBookings.map(booking => {
                                    const isExpanded = expandedBookingId === booking.id;
                                    const isConfirmed = booking.status === BookingStatus.CONFIRMED;
                                    // LUXURY CARD STYLE
                                    const cardClasses = isConfirmed 
                                        ? "bg-navy-900 border-navy-800 shadow-xl text-white relative overflow-hidden" 
                                        : "bg-white border-gray-200 shadow-sm text-navy-900 relative";

                                    return (
                                        <div key={booking.id} className={`rounded-2xl border transition-all duration-300 ${cardClasses}`}>
                                             {/* Accent Line for Confirmed */}
                                             {isConfirmed && <div className="h-1.5 bg-gradient-to-r from-gold-400 to-amber-600 absolute top-0 left-0 right-0 z-10"></div>}
                                             
                                             {/* Header: Revised Layout for Mobile to prevent Overlap */}
                                             <div 
                                                onClick={() => setExpandedBookingId(isExpanded ? null : booking.id)} 
                                                className={`p-4 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 cursor-pointer ${isConfirmed ? 'hover:bg-navy-800 pt-6 sm:pt-8' : 'hover:bg-gray-50'}`}
                                             >
                                                 {/* Left Side: Route Info */}
                                                 <div className="flex items-center gap-4 w-full sm:w-auto">
                                                     <div className={`w-10 h-10 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${isConfirmed ? 'bg-gold-500 text-navy-900 shadow-lg shadow-gold-500/20' : 'bg-navy-50 text-navy-900'}`}>
                                                        <Plane className={`w-5 h-5 sm:w-7 sm:h-7 ${isExpanded ? '' : 'transform rotate-90'}`} />
                                                     </div>
                                                     <div className="flex-1 min-w-0">
                                                         <div className={`font-bold text-lg sm:text-2xl flex flex-wrap items-center gap-2 ${isConfirmed ? 'text-white' : 'text-navy-900'}`}>
                                                            <span>{booking.fromLocation}</span>
                                                            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 opacity-60" /> 
                                                            <span>{booking.toLocation}</span>
                                                         </div>
                                                         <div className={`text-xs sm:text-sm font-medium mt-1 flex items-center gap-2 ${isConfirmed ? 'text-gray-400' : 'text-gray-500'}`}>
                                                             <Calendar className="w-3 h-3 sm:w-4 sm:h-4" /> 
                                                             {new Date(booking.date).toLocaleDateString(undefined, {weekday: 'short', month: 'short', day: 'numeric'})} 
                                                             <span className="w-1 h-1 bg-current rounded-full mx-1"></span>
                                                             {booking.flightType}
                                                         </div>
                                                     </div>
                                                 </div>

                                                 {/* Right Side: Status & Chevron */}
                                                 <div className="flex items-center justify-between w-full sm:w-auto gap-4 sm:gap-6 mt-2 sm:mt-0">
                                                     <span className={`px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider whitespace-nowrap ${isConfirmed ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-gray-100 text-gray-600'}`}>
                                                         {booking.status}
                                                     </span>
                                                     {isExpanded ? <ChevronUp className="w-5 h-5 sm:w-6 sm:h-6 opacity-50" /> : <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 opacity-50" />}
                                                 </div>
                                             </div>
                                             
                                             {/* Expanded Details - LUXURY BOARDING PASS STYLE */}
                                             {isExpanded && (
                                                <div className="p-4 sm:p-8 border-t animate-fade-in bg-white border-gray-100 text-navy-900 rounded-b-2xl">
                                                     <div className="flex flex-col md:flex-row justify-between items-start gap-8 md:gap-12">
                                                         <div className="flex-1 w-full space-y-6 sm:space-y-10">
                                                             
                                                             {/* Outbound Leg Visual - Responsive Font Sizes */}
                                                             <div>
                                                                 <div className="flex items-center gap-2 mb-4">
                                                                     <span className="bg-navy-900 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Outbound</span>
                                                                     <span className="text-xs sm:text-sm font-bold text-gray-500">{new Date(booking.date).toLocaleDateString()}</span>
                                                                 </div>
                                                                 
                                                                 <div className="flex items-center justify-between">
                                                                     <div className="text-left">
                                                                         <p className="text-xl sm:text-3xl font-serif font-bold text-navy-900">{booking.fromLocation.substring(0, 3).toUpperCase()}</p>
                                                                         <p className="text-xs sm:text-sm text-gray-500 font-bold">{booking.time}</p>
                                                                     </div>
                                                                     
                                                                     <div className="flex-1 px-3 sm:px-6 flex flex-col items-center">
                                                                         <div className="w-full flex items-center">
                                                                             <div className="h-0.5 w-full border-t-2 border-dotted border-gray-300"></div>
                                                                             <div className="mx-1 sm:mx-2 p-1 sm:p-1.5 bg-white border border-gray-200 rounded-full shadow-sm">
                                                                                 <Plane className="w-3 h-3 sm:w-4 sm:h-4 text-gold-500 transform rotate-90" />
                                                                             </div>
                                                                             <div className="h-0.5 w-full border-t-2 border-dotted border-gray-300"></div>
                                                                         </div>
                                                                         <p className="text-[10px] text-gray-400 font-bold uppercase mt-1 text-center truncate w-full">{booking.confirmedAircraft}</p>
                                                                     </div>

                                                                     <div className="text-right">
                                                                         <p className="text-xl sm:text-3xl font-serif font-bold text-navy-900">{booking.toLocation.substring(0, 3).toUpperCase()}</p>
                                                                         <p className="text-xs sm:text-sm text-gray-500 font-bold">Arrival</p>
                                                                     </div>
                                                                 </div>
                                                             </div>

                                                             {/* Return Leg Visual */}
                                                             {booking.flightType === 'Round-Trip' && (
                                                                 <div className="pt-6 sm:pt-8 border-t border-dashed border-gray-200">
                                                                     <div className="flex items-center gap-2 mb-4">
                                                                         <span className="bg-purple-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Return</span>
                                                                         <span className="text-xs sm:text-sm font-bold text-gray-500">{new Date(booking.returnDate!).toLocaleDateString()}</span>
                                                                     </div>
                                                                     
                                                                     <div className="flex items-center justify-between">
                                                                         <div className="text-left">
                                                                             <p className="text-xl sm:text-3xl font-serif font-bold text-navy-900">{booking.toLocation.substring(0, 3).toUpperCase()}</p>
                                                                             <p className="text-xs sm:text-sm text-gray-500 font-bold">{booking.returnTime}</p>
                                                                         </div>
                                                                         
                                                                         <div className="flex-1 px-3 sm:px-6 flex flex-col items-center">
                                                                             <div className="w-full flex items-center">
                                                                                 <div className="h-0.5 w-full border-t-2 border-dotted border-purple-200"></div>
                                                                                 <div className="mx-1 sm:mx-2 p-1 sm:p-1.5 bg-white border border-purple-100 rounded-full shadow-sm">
                                                                                     <Plane className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500 transform -rotate-90" />
                                                                                 </div>
                                                                                 <div className="h-0.5 w-full border-t-2 border-dotted border-purple-200"></div>
                                                                             </div>
                                                                             <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Return Flight</p>
                                                                         </div>

                                                                         <div className="text-right">
                                                                             <p className="text-xl sm:text-3xl font-serif font-bold text-navy-900">{booking.fromLocation.substring(0, 3).toUpperCase()}</p>
                                                                             <p className="text-xs sm:text-sm text-gray-500 font-bold">Arrival</p>
                                                                         </div>
                                                                     </div>
                                                                 </div>
                                                             )}
                                                         </div>

                                                         {/* Action Sidebar */}
                                                         <div className="w-full md:w-72 flex flex-col gap-3 pt-2 md:border-l border-gray-100 md:pl-8 h-full">
                                                             <div className="mb-2 md:mb-4 bg-gray-50 p-3 rounded-lg md:bg-transparent md:p-0">
                                                                 <div className="flex justify-between md:block">
                                                                    <span className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Paid</span>
                                                                    <span className="text-xl md:text-3xl font-serif font-bold text-gold-600">₹{(booking.totalAmount/100000).toFixed(2)}L</span>
                                                                 </div>
                                                             </div>
                                                             
                                                             <button onClick={() => handleDownloadReceipt(booking.id)} className="w-full bg-navy-900 text-white px-6 py-3 sm:py-4 rounded-xl font-bold text-sm hover:bg-navy-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-navy-900/10">
                                                                 <Download className="w-4 h-4" /> Download Invoice
                                                             </button>
                                                             
                                                             {booking.status === BookingStatus.CONFIRMED && (
                                                                <button onClick={(e) => { e.stopPropagation(); setCancellationBookingId(booking.id); }} className="w-full border-2 border-red-100 text-red-600 px-6 py-3 rounded-xl font-bold text-sm hover:bg-red-50 transition-all">
                                                                    Cancel Booking
                                                                </button>
                                                             )}
                                                         </div>
                                                     </div>
                                                </div>
                                             )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                );

            case 'requests':
                return (
                    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
                        <div className="flex justify-between items-center"><h3 className="text-2xl font-serif font-bold text-navy-900">Charter Requests</h3></div>
                        {applications.length === 0 ? <p className="text-center text-gray-500">No requests.</p> : (
                            <div className="grid gap-4">
                                {applications.map(app => {
                                    const offers = store.getOffersByApplicationId(app.id);
                                    return (
                                        <div key={app.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-2"><span className="bg-gray-100 text-xs px-2 py-1 rounded font-mono">#{app.id}</span><span className="text-xs font-bold uppercase text-blue-600 bg-blue-50 px-2 py-1 rounded">{app.status}</span></div>
                                                    <h4 className="font-bold text-lg">{app.fromLocation} → {app.toLocation}</h4>
                                                    <p className="text-sm text-gray-500">{new Date(app.date).toLocaleDateString()} • {app.passengers} Pax</p>
                                                </div>
                                                <div className="text-center">
                                                    <span className="text-2xl font-bold text-navy-900">{offers.length}</span>
                                                    <p className="text-xs text-gray-400">Offers</p>
                                                </div>
                                            </div>
                                            <div className="mt-4 pt-4 border-t flex justify-between items-center">
                                                <p className="text-sm text-gray-500">{offers.length > 0 ? `${offers.length} operators responded.` : 'Waiting for responses...'}</p>
                                                {app.status === ApplicationStatus.AWAITING_PAYMENT ? (
                                                    <button onClick={() => setPaymentAppId(app.id)} className="bg-gold-500 text-white px-4 py-2 rounded-lg font-bold text-sm">Pay Now</button>
                                                ) : (
                                                    <button onClick={() => setViewingOffersAppId(app.id)} disabled={offers.length===0} className={`px-4 py-2 rounded-lg font-bold text-sm ${offers.length>0?'bg-navy-900 text-white':'bg-gray-100 text-gray-400'}`}>View Offers</button>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                );

            case 'history':
                // Pagination Applied Here
                const paginatedHistory = getPaginatedData(pastBookings, historyPage);
                return (
                    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
                        <h3 className="text-2xl font-serif font-bold text-navy-900">Flight History</h3>
                        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left min-w-[800px]">
                                    <thead className="bg-gray-50 border-b border-gray-100">
                                        <tr>
                                            <th className="p-4 text-xs font-bold text-gray-500 uppercase">Date</th>
                                            <th className="p-4 text-xs font-bold text-gray-500 uppercase">Route</th>
                                            <th className="p-4 text-xs font-bold text-gray-500 uppercase">Aircraft</th>
                                            <th className="p-4 text-xs font-bold text-gray-500 uppercase">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-50">
                                        {paginatedHistory.length === 0 ? (
                                            <tr><td colSpan={4} className="p-8 text-center text-gray-500">No history found.</td></tr>
                                        ) : paginatedHistory.map(b => (
                                            <tr key={b.id} className="hover:bg-gray-50">
                                                <td className="p-4 text-sm font-bold text-navy-900">{b.date}</td>
                                                <td className="p-4 text-sm">{b.fromLocation} → {b.toLocation}</td>
                                                <td className="p-4 text-sm text-gray-600">{b.confirmedAircraft}</td>
                                                <td className="p-4"><span className="bg-gray-100 px-2 py-1 rounded text-xs font-bold text-gray-600">{b.status}</span></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <PaginationControls totalItems={pastBookings.length} currentPage={historyPage} setPage={setHistoryPage} />
                        </div>
                    </div>
                );

            case 'payments':
                return (
                    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
                        <h3 className="text-2xl font-serif font-bold text-navy-900">Payments</h3>
                        
                        {/* Mobile Card View for Payments */}
                        <div className="block lg:hidden space-y-4">
                            {bookings.length === 0 && <p className="text-center text-gray-500 py-8">No payments found.</p>}
                            {bookings.map(b => (
                                <div key={b.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
                                    <div className="flex justify-between items-start mb-3">
                                        <div>
                                            <p className="font-bold text-navy-900">{b.fromLocation} → {b.toLocation}</p>
                                            <p className="text-xs text-gray-500">{b.createdAt.split('T')[0]}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-gold-600">₹{b.totalAmount.toLocaleString()}</p>
                                        </div>
                                    </div>
                                    <div className="pt-3 border-t border-gray-100">
                                        <button 
                                            onClick={() => handleDownloadReceipt(b.id)} 
                                            className="w-full flex items-center justify-center gap-2 py-2 bg-gray-50 text-navy-900 rounded-lg text-sm font-bold hover:bg-gray-100 transition-colors"
                                        >
                                            <Download className="w-4 h-4" /> Download Receipt
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Desktop Table View for Payments */}
                        <div className="hidden lg:block bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                            <table className="w-full text-left min-w-[700px]">
                                <thead className="bg-navy-900 text-white">
                                    <tr>
                                        <th className="p-4 text-xs font-bold uppercase">Date</th>
                                        <th className="p-4 text-xs font-bold uppercase">Booking</th>
                                        <th className="p-4 text-xs font-bold uppercase text-right">Amount</th>
                                        <th className="p-4 text-xs font-bold uppercase text-center">Receipt</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {bookings.map(b => (
                                        <tr key={b.id}>
                                            <td className="p-4 text-sm text-gray-600">{b.createdAt.split('T')[0]}</td>
                                            <td className="p-4 text-sm font-bold text-navy-900">{b.fromLocation} → {b.toLocation}</td>
                                            <td className="p-4 text-sm font-bold text-right">₹{b.totalAmount.toLocaleString()}</td>
                                            <td className="p-4 text-center">
                                                <button onClick={() => handleDownloadReceipt(b.id)} className="text-gold-600 font-bold text-xs hover:underline flex items-center justify-center gap-1 mx-auto">
                                                    <Download className="w-3 h-3" /> Download
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    {bookings.length === 0 && (
                                        <tr><td colSpan={4} className="p-8 text-center text-gray-500">No payment history.</td></tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );
            default: return null;
        }
    };

    // --- FULL SCREEN LAYOUT RENDERER ---
    return (
        <div className="flex h-screen w-screen bg-gray-50 overflow-hidden font-sans">
            <OfferListModal />
            <PaymentModal />
            <CancelBookingModal />

            {/* OVERLAY */}
            {isSidebarOpen && (
                <div className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
            )}

            {/* SIDEBAR */}
            <aside className={`
                fixed lg:static inset-y-0 left-0 z-50 w-64 bg-navy-900 text-white transform transition-transform duration-300 ease-in-out flex flex-col shadow-2xl
                ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
            `}>
                <div className="h-16 flex items-center px-6 border-b border-white/10">
                    <div className="flex items-center gap-2">
                        <div className="bg-gold-500 p-1.5 rounded-lg"><Plane className="text-navy-900 w-4 h-4 transform -rotate-12" /></div>
                        <span className="text-xl font-serif font-bold tracking-wide">VEDANCO<span className="text-gold-500">AIR</span></span>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                    <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">My Account</p>
                    <SidebarItem id="overview" label="Overview" icon={LayoutDashboard} />
                    <SidebarItem id="bookings" label="My Trips" icon={Plane} />
                    <SidebarItem id="requests" label="Charter Requests" icon={FileText} />
                    <SidebarItem id="history" label="Flight History" icon={History} />
                    <SidebarItem id="payments" label="Payments" icon={CreditCard} />
                    
                    {currentUser.role === UserRole.OPERATOR && (
                        <div className="mt-8 mx-3 bg-blue-900/50 p-3 rounded-xl border border-blue-500/30 text-center">
                            <p className="text-xs text-blue-200 mb-2">Switch Context</p>
                            <button onClick={() => onNavigate('operator-dashboard')} className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2 rounded-lg text-xs font-bold transition-all">
                                Go to Operator Portal
                            </button>
                        </div>
                    )}

                    {currentUser.role !== UserRole.OPERATOR && (
                         <div className="mt-8 mx-3 bg-gradient-to-br from-navy-800 to-navy-900 p-4 rounded-xl border border-white/10 text-center relative overflow-hidden">
                             <div className="absolute top-0 right-0 w-20 h-20 bg-gold-500/10 rounded-full transform translate-x-8 -translate-y-8"></div>
                             <Building2 className="w-6 h-6 text-gold-500 mx-auto mb-2" />
                             <h4 className="text-white text-xs font-bold mb-1">Aircraft Owner?</h4>
                             <p className="text-[10px] text-gray-400 mb-3">Partner with Vedanco Air.</p>
                             <button 
                                onClick={onPartnerForm}
                                className="w-full bg-gold-500 hover:bg-gold-600 text-navy-900 py-2 rounded-lg text-xs font-bold transition-all"
                             >
                                 Apply as Operator
                             </button>
                         </div>
                    )}
                </div>

                <div className="p-4 border-t border-white/10 bg-navy-950">
                    <div className="flex items-center gap-3 mb-3 px-2">
                        <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center text-navy-900 font-bold text-xs">
                            {currentUser.name.charAt(0)}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold truncate">{currentUser.name}</p>
                            <p className="text-[10px] text-gray-400">Premium Member</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => onNavigate('landing')}
                        className="w-full flex items-center justify-center gap-2 py-2 mb-2 rounded-lg bg-navy-800 text-gray-300 hover:bg-navy-700 hover:text-white text-xs font-bold transition-colors"
                    >
                        <Home className="w-3 h-3" /> Back to Home
                    </button>
                    <button 
                        onClick={() => { store.logout(); onNavigate('landing'); }}
                        className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 text-xs font-bold transition-colors"
                    >
                        <LogOut className="w-3 h-3" /> Sign Out
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 flex flex-col min-w-0 bg-gray-50">
                {/* HEADER */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 shadow-sm z-30 flex-shrink-0">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                            <Menu className="w-6 h-6" />
                        </button>
                        <h2 className="text-lg font-bold text-navy-900 hidden sm:block">
                            {activeTab === 'bookings' ? 'My Trips' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                        </h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center bg-gray-100 px-3 py-2 rounded-lg border border-transparent focus-within:border-gold-500 w-64">
                            <Search className="w-4 h-4 text-gray-400 mr-2" />
                            <input placeholder="Search bookings..." className="bg-transparent outline-none text-sm w-full text-navy-900" />
                        </div>
                        <button className="relative p-2 text-gray-400 hover:bg-gray-100 rounded-full">
                            <Bell className="w-5 h-5" />
                            {pendingPaymentApps.length > 0 && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>}
                        </button>
                    </div>
                </header>

                {/* SCROLLABLE BODY */}
                <div className="flex-1 overflow-y-auto p-4 lg:p-8">
                    {renderContent()}
                    <div className="h-12"></div>
                </div>
            </main>
        </div>
    );
};

export default CustomerDashboard;