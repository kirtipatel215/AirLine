
import React, { useState } from 'react';
import { User, AircraftType, AircraftStatus, BookingStatus } from '../types';
import { store } from '../services/store';
import { 
    LayoutDashboard, 
    Plane, 
    FileText, 
    Check, 
    Clock, 
    MapPin, 
    Calendar,
    Briefcase,
    Plus,
    X,
    MoreVertical,
    DollarSign,
    Users,
    ArrowRight,
    AlertTriangle,
    XCircle,
    User as UserIcon,
    Settings,
    HelpCircle,
    Wallet,
    Send,
    Edit3,
    Power,
    Shield,
    FileCheck,
    ArrowLeftRight,
    Menu,
    Search,
    Bell,
    LogOut,
    Home,
    UploadCloud,
    ChevronLeft,
    ChevronRight,
    Download
} from 'lucide-react';

interface OperatorDashboardProps {
    currentUser: User;
    onNavigate: (view: string) => void;
}

const OperatorDashboard: React.FC<OperatorDashboardProps> = ({ currentUser, onNavigate }) => {
    // --- LAYOUT & STATE ---
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'overview' | 'profile' | 'marketplace' | 'fleet' | 'bookings' | 'finance' | 'support'>('overview');
    const [refreshTrigger, setRefreshTrigger] = useState(0);

    // --- PAGINATION STATE ---
    const ITEMS_PER_PAGE = 20;
    const [bookingsPage, setBookingsPage] = useState(1);
    const [fleetPage, setFleetPage] = useState(1);
    const [listingsPage, setListingsPage] = useState(1);

    // --- MODAL STATES ---
    const [showQuoteModal, setShowQuoteModal] = useState<string | null>(null);
    const [showListingModal, setShowListingModal] = useState(false);
    const [showFleetModal, setShowFleetModal] = useState(false);
    const [showTicketModal, setShowTicketModal] = useState(false);

    // --- DATA FETCHING ---
    const activeListings = store.getFlightListingsByOperator(currentUser.id);
    const openApplications = store.getOpenApplications();
    const myOffers = store.getOperatorOffers(currentUser.id);
    const confirmedBookings = store.getOperatorBookings(currentUser.id);
    const cancellationRequests = store.getOperatorCancellationRequests(currentUser.id);
    const fleet = store.getOperatorFleet(currentUser.id);

    // Derived Data
    const pendingApps = openApplications.filter(app => !myOffers.some(offer => offer.applicationId === app.id));
    const totalRevenue = confirmedBookings.reduce((sum, b) => b.status === BookingStatus.COMPLETED || b.status === BookingStatus.CONFIRMED ? sum + b.totalAmount : sum, 0);
    const platformCommission = totalRevenue * 0.10; // 10%
    const netPayout = totalRevenue - platformCommission;

    // --- HELPER FUNCTIONS ---

    // 1. Pagination Helper
    const getPaginatedData = (data: any[], page: number) => {
        const startIndex = (page - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        return data.slice(startIndex, endIndex);
    };

    // 2. File Upload Simulator
    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, label: string) => {
        const file = e.target.files?.[0];
        if (file) {
            // In a real app, this would be an API call.
            // Here we simulate a successful upload for UI feedback.
            alert(`${label}: "${file.name}" selected ready for upload.`);
        }
    };

    // --- SUB-COMPONENTS ---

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

    const PaginationControls = ({ totalItems, currentPage, setPage }: { totalItems: number, currentPage: number, setPage: (p: number) => void }) => {
        const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
        if (totalPages <= 1) return null;

        return (
            <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3 sm:px-6 bg-white rounded-b-xl">
                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm text-gray-700">
                            Showing <span className="font-medium">{(currentPage - 1) * ITEMS_PER_PAGE + 1}</span> to <span className="font-medium">{Math.min(currentPage * ITEMS_PER_PAGE, totalItems)}</span> of <span className="font-medium">{totalItems}</span> results
                        </p>
                    </div>
                    <div>
                        <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                            <button
                                onClick={() => setPage(Math.max(1, currentPage - 1))}
                                disabled={currentPage === 1}
                                className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                            >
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
                                <ChevronRight className="h-5 w-5" />
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
        );
    };

    // --- MODALS ---

    const FleetModal = () => {
        if (!showFleetModal) return null;
        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget as HTMLFormElement);
            store.addAircraftToFleet({
                operatorId: currentUser.id,
                modelName: fd.get('modelName') as string,
                registrationNumber: fd.get('registration') as string,
                type: fd.get('type') as AircraftType,
                seatingCapacity: parseInt(fd.get('seats') as string),
                range: fd.get('range') as string,
                amenities: (fd.get('amenities') as string).split(',').map(s => s.trim()),
                photos: [], // Simulator handles file logic separately
                status: AircraftStatus.AVAILABLE,
                baseLocation: fd.get('base') as string
            });
            setShowFleetModal(false);
            setRefreshTrigger(prev => prev + 1);
        };
        return (
            <div className="fixed inset-0 bg-navy-900/80 z-[80] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
                <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto">
                    <button onClick={() => setShowFleetModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-navy-900"><X className="w-6 h-6" /></button>
                    <h3 className="text-xl font-bold text-navy-900 mb-6">Add New Aircraft</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Form Inputs (Same as before, ensuring bg-white) */}
                        <div className="grid grid-cols-2 gap-4">
                             <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Model</label><input name="modelName" required className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" /></div>
                             <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Tail No</label><input name="registration" required className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" /></div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Type</label><select name="type" className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm">{Object.values(AircraftType).map(t => <option key={t} value={t}>{t.split('(')[0]}</option>)}</select></div>
                            <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Seats</label><input name="seats" type="number" required className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" /></div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Range</label><input name="range" required className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" /></div>
                            <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Base</label><input name="base" required className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" /></div>
                        </div>
                        <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Amenities</label><input name="amenities" className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" /></div>
                        
                        {/* FIX: Working File Input */}
                        <div>
                            <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Aircraft Photos</label>
                            <div className="border border-dashed border-gray-300 rounded-lg p-4 bg-gray-50 text-center hover:bg-gray-100 transition-colors relative">
                                <UploadCloud className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                <p className="text-xs text-gray-500">Click to upload images</p>
                                <input 
                                    type="file" 
                                    multiple 
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
                                    onChange={(e) => handleFileUpload(e, "Aircraft Photos")}
                                />
                            </div>
                        </div>

                        <button type="submit" className="w-full bg-navy-900 text-white py-3 rounded-xl font-bold hover:bg-gold-500 hover:text-navy-900 transition-colors shadow-lg">Add to Fleet</button>
                    </form>
                </div>
            </div>
        );
    };

    // Reusing other modals (Quote, Listing, Ticket) with bg-white fixes...
    const QuoteModal = () => {
        if (!showQuoteModal) return null;
        const app = openApplications.find(a => a.id === showQuoteModal);
        if (!app) return null;
        return (
            <div className="fixed inset-0 bg-navy-900/80 z-[80] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
                <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-6 relative">
                    <button onClick={() => setShowQuoteModal(null)} className="absolute top-4 right-4"><X className="w-6 h-6 text-gray-400" /></button>
                    <h3 className="text-xl font-bold text-navy-900">Send Quote</h3>
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        const fd = new FormData(e.currentTarget as HTMLFormElement);
                        store.createOffer({
                            applicationId: app.id,
                            operatorId: currentUser.id,
                            operatorName: currentUser.companyName || 'Operator',
                            aircraftName: fd.get('aircraftName') as string,
                            aircraftType: fd.get('aircraftType') as AircraftType,
                            seats: parseInt(fd.get('seats') as string),
                            departureTime: fd.get('departureTime') as string,
                            baseCost: parseInt(fd.get('price') as string),
                            finalPrice: parseInt(fd.get('price') as string),
                        });
                        setShowQuoteModal(null);
                        setRefreshTrigger(p => p+1);
                    }} className="space-y-4 mt-4">
                        <div className="grid grid-cols-2 gap-4">
                            <input name="aircraftName" required placeholder="Aircraft Model" className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" />
                            <select name="aircraftType" className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" defaultValue={app.aircraftType}>{Object.values(AircraftType).map(t=><option key={t} value={t}>{t.split('(')[0]}</option>)}</select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <input name="seats" type="number" required defaultValue={app.passengers} className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" />
                            <input name="departureTime" type="time" required defaultValue={app.time} className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" />
                        </div>
                        <input name="price" type="number" required placeholder="Price (INR)" className="w-full border border-gray-300 bg-white p-3 rounded-lg text-lg font-bold" />
                        <button type="submit" className="w-full bg-navy-900 text-white py-3 rounded-xl font-bold">Send Quote</button>
                    </form>
                </div>
            </div>
        );
    };

    const TicketModal = () => {
        if (!showTicketModal) return null;
        return (
            <div className="fixed inset-0 bg-navy-900/80 z-[80] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
                <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 relative">
                    <button onClick={() => setShowTicketModal(false)} className="absolute top-4 right-4"><X className="w-6 h-6 text-gray-400" /></button>
                    <h3 className="text-xl font-bold text-navy-900 mb-4">Raise Support Ticket</h3>
                    <form onSubmit={(e) => { e.preventDefault(); setShowTicketModal(false); alert("Ticket Submitted"); }} className="space-y-4">
                        <input name="subject" required placeholder="Subject" className="w-full border border-gray-300 bg-white p-3 rounded-lg text-sm" />
                        <textarea name="message" required placeholder="Description..." rows={4} className="w-full border border-gray-300 bg-white p-3 rounded-lg text-sm" />
                        {/* Fix File Input */}
                        <input type="file" className="w-full text-sm text-gray-500" onChange={(e) => handleFileUpload(e, "Screenshot")} />
                        <button type="submit" className="w-full bg-navy-900 text-white py-3 rounded-xl font-bold">Submit</button>
                    </form>
                </div>
            </div>
        );
    };

    const ListingModal = () => {
        if (!showListingModal) return null;
        return (
            <div className="fixed inset-0 bg-navy-900/80 z-[80] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
                <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto">
                    <button onClick={() => setShowListingModal(false)} className="absolute top-4 right-4"><X className="w-6 h-6 text-gray-400" /></button>
                    <h3 className="text-xl font-bold text-navy-900 mb-6">List Flight</h3>
                    <form onSubmit={(e) => { 
                        e.preventDefault(); 
                        const fd = new FormData(e.currentTarget as HTMLFormElement);
                        store.addFlightListing({
                            operatorId: currentUser.id,
                            operatorName: currentUser.companyName || 'Operator',
                            fromLocation: fd.get('from') as string,
                            toLocation: fd.get('to') as string,
                            date: fd.get('date') as string,
                            departureTime: fd.get('departureTime') as string,
                            arrivalTime: fd.get('arrivalTime') as string,
                            aircraftType: fd.get('aircraftType') as AircraftType,
                            aircraftName: fd.get('aircraftName') as string,
                            totalSeats: parseInt(fd.get('totalSeats') as string),
                            availableSeats: parseInt(fd.get('availableSeats') as string),
                            pricePerSeat: parseInt(fd.get('price') as string),
                            isCharter: fd.get('isCharter') === 'on'
                        });
                        setShowListingModal(false); 
                        setRefreshTrigger(p=>p+1); 
                    }} className="space-y-4">
                        {/* Inputs with bg-white */}
                        <div className="grid grid-cols-2 gap-4">
                             <input name="from" required placeholder="From" className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" />
                             <input name="to" required placeholder="To" className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <input name="date" type="date" required className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" />
                            <input name="departureTime" type="time" required className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" />
                            <input name="arrivalTime" type="time" required className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <input name="aircraftName" required placeholder="Aircraft" className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" />
                             <select name="aircraftType" className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm">{Object.values(AircraftType).map(t=><option key={t} value={t}>{t.split('(')[0]}</option>)}</select>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <input name="totalSeats" type="number" placeholder="Total" className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" />
                            <input name="availableSeats" type="number" placeholder="Avail" className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" />
                            <input name="price" type="number" placeholder="Price" className="w-full border border-gray-300 bg-white p-2 rounded-lg text-sm" />
                        </div>
                        <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg"><input type="checkbox" name="isCharter" className="w-4 h-4" /><label>Full Charter</label></div>
                        <button type="submit" className="w-full bg-navy-900 text-white py-3 rounded-xl font-bold">List Flight</button>
                    </form>
                </div>
            </div>
        );
    };

    // --- MAIN CONTENT ---
    const renderContent = () => {
        switch(activeTab) {
            case 'overview':
                return (
                    <div className="space-y-8 animate-fade-in max-w-7xl mx-auto">
                        <div className="flex justify-between items-end">
                             <div>
                                 <h2 className="text-3xl font-serif font-bold text-navy-900">Operator Dashboard</h2>
                                 <p className="text-gray-500 mt-1">{currentUser.companyName || 'Welcome back'}</p>
                             </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <StatCard label="Fleet Size" value={fleet.length} icon={Plane} colorClass="bg-blue-600 text-blue-600" />
                            <StatCard label="Confirmed Trips" value={confirmedBookings.length} icon={Check} colorClass="bg-green-600 text-green-600" />
                            <StatCard label="Net Earnings" value={`₹${(netPayout/100000).toFixed(1)}L`} icon={DollarSign} colorClass="bg-gold-500 text-gold-500" />
                        </div>
                        
                        {/* Cancellation Alert */}
                        {cancellationRequests.length > 0 && (
                            <div className="bg-red-50 border border-red-200 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                                <div className="flex items-start gap-4">
                                    <div className="bg-red-100 p-3 rounded-full"><AlertTriangle className="w-6 h-6 text-red-600" /></div>
                                    <div><h3 className="text-lg font-bold text-navy-900">Cancellation Requests</h3><p className="text-sm text-gray-600 mt-1">{cancellationRequests.length} pending.</p></div>
                                </div>
                                <button onClick={() => setActiveTab('bookings')} className="bg-red-600 text-white px-6 py-2 rounded-lg font-bold w-full md:w-auto">Review</button>
                            </div>
                        )}
                    </div>
                );

            case 'bookings':
                const paginatedBookings = getPaginatedData(confirmedBookings, bookingsPage);
                return (
                    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
                        <h3 className="text-2xl font-serif font-bold text-navy-900">Bookings & Operations</h3>
                        <div className="grid gap-6">
                            {paginatedBookings.map(b => (
                                <div key={b.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row gap-6">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-2"><span className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-[10px] font-bold uppercase">{b.status}</span><span className="text-xs text-gray-400 font-mono">Ref: {b.id}</span></div>
                                        <h4 className="font-bold text-navy-900 text-xl mb-1 flex items-center gap-2">{b.fromLocation} <ArrowRight className="w-4 h-4 text-gray-400" /> {b.toLocation}</h4>
                                        <p className="text-sm text-gray-600 font-medium flex items-center gap-2"><Calendar className="w-4 h-4"/> {b.date} • <Clock className="w-4 h-4"/> {b.time} {b.flightType === 'Round-Trip' && <span className="text-purple-600 ml-2 font-bold">(Round Trip)</span>}</p>
                                        <p className="text-xs text-gray-500 mt-2">Pax: {b.passengers} • Aircraft: {b.confirmedAircraft}</p>
                                    </div>
                                    <div className="w-full md:w-64 border-t md:border-t-0 md:border-l border-gray-100 md:pl-6 flex flex-col justify-center gap-2">
                                        <div className="mb-2"><p className="text-xs text-gray-400 uppercase font-bold">Total Revenue</p><p className="text-2xl font-bold text-navy-900">₹{b.totalAmount.toLocaleString()}</p></div>
                                        {b.status === BookingStatus.CANCEL_REQUESTED ? (
                                            <button onClick={() => {store.approveBookingCancellation(b.id); setRefreshTrigger(p=>p+1);}} className="w-full bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-xs hover:bg-red-700">Approve Refund</button>
                                        ) : (
                                            <button className="bg-gray-100 text-gray-700 py-2 rounded-lg text-xs font-bold hover:bg-gray-200">View Manifest</button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <PaginationControls totalItems={confirmedBookings.length} currentPage={bookingsPage} setPage={setBookingsPage} />
                    </div>
                );

            case 'fleet':
                const paginatedFleet = getPaginatedData(fleet, fleetPage);
                return (
                    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
                         <div className="flex justify-between items-center">
                             <h3 className="text-2xl font-serif font-bold text-navy-900">Fleet Management</h3>
                             <button onClick={() => setShowFleetModal(true)} className="bg-navy-900 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 shadow-md hover:bg-navy-800 transition-colors">
                                <Plus className="w-4 h-4" /> Add Aircraft
                             </button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {paginatedFleet.map(jet => (
                                <div key={jet.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all group">
                                    <div className="h-48 bg-gray-200 relative">
                                        <img src={jet.photos[0] || 'https://via.placeholder.com/400x200'} className="w-full h-full object-cover" />
                                        <span className={`absolute top-2 right-2 px-2 py-1 rounded-lg text-[10px] font-bold uppercase backdrop-blur-md ${jet.status === AircraftStatus.AVAILABLE ? 'bg-green-500/90 text-white' : 'bg-red-500/90 text-white'}`}>{jet.status}</span>
                                    </div>
                                    <div className="p-5">
                                        <h4 className="font-bold text-navy-900 text-lg mb-1">{jet.modelName}</h4>
                                        <p className="text-xs text-gray-500">{jet.registrationNumber} • {jet.seatingCapacity} Seats</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <PaginationControls totalItems={fleet.length} currentPage={fleetPage} setPage={setFleetPage} />
                    </div>
                );

            case 'profile':
                return (
                    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
                        <h3 className="text-2xl font-serif font-bold text-navy-900">Company Profile</h3>
                        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
                            <form onSubmit={(e) => { e.preventDefault(); alert("Saved"); }} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">Company</label><input defaultValue={currentUser.companyName} className="w-full border border-gray-300 bg-white p-3 rounded-lg text-sm" /></div>
                                    <div><label className="block text-xs font-bold text-gray-500 uppercase mb-1">GST</label><input defaultValue={currentUser.gstNumber} className="w-full border border-gray-300 bg-white p-3 rounded-lg text-sm" /></div>
                                </div>
                                {/* Document Upload Section */}
                                <div className="border-t border-gray-100 pt-6">
                                     <h4 className="font-bold text-navy-900 mb-4 flex items-center gap-2"><FileCheck className="w-4 h-4 text-gold-500"/> Compliance Docs</h4>
                                     <div className="grid md:grid-cols-2 gap-4">
                                         <div className="border border-gray-300 p-4 rounded-xl">
                                             <p className="text-sm font-bold text-navy-900 mb-2">AOP License</p>
                                             <input type="file" className="w-full text-xs text-gray-500" onChange={(e) => handleFileUpload(e, 'AOP License')} />
                                         </div>
                                         <div className="border border-gray-300 p-4 rounded-xl">
                                             <p className="text-sm font-bold text-navy-900 mb-2">Insurance</p>
                                             <input type="file" className="w-full text-xs text-gray-500" onChange={(e) => handleFileUpload(e, 'Insurance')} />
                                         </div>
                                     </div>
                                </div>
                                <button className="w-full bg-navy-900 text-white px-8 py-4 rounded-xl font-bold">Save Changes</button>
                            </form>
                        </div>
                    </div>
                );

            case 'marketplace':
                return (
                    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto">
                        <div className="flex justify-between items-center">
                             <h3 className="text-2xl font-serif font-bold text-navy-900">Marketplace</h3>
                             <div className="flex gap-2">
                                <button onClick={() => setShowListingModal(true)} className="bg-gold-500 text-navy-900 px-4 py-2 rounded-lg font-bold flex items-center gap-2 text-sm hover:bg-gold-600 transition-colors">
                                    <Plus className="w-4 h-4" /> List Empty Leg
                                </button>
                             </div>
                        </div>
                        {pendingApps.length === 0 ? <p className="text-center text-gray-500 py-12">No open requests.</p> : (
                            <div className="grid gap-4">
                                {getPaginatedData(pendingApps, listingsPage).map(app => (
                                    <div key={app.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2"><span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-bold border border-blue-100">New Request</span><span className="text-gray-400 text-xs font-mono">#{app.id}</span></div>
                                            <div className="flex items-center gap-3 text-xl font-bold text-navy-900 mb-2">{app.fromLocation} <ArrowRight className="w-5 h-5 text-gray-400" /> {app.toLocation}</div>
                                            <div className="flex flex-wrap gap-4 text-sm text-gray-600"><span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded"><Calendar className="w-3.5 h-3.5"/> {app.date}</span><span className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded"><Users className="w-3.5 h-3.5"/> {app.passengers} Pax</span></div>
                                        </div>
                                        <button onClick={() => setShowQuoteModal(app.id)} className="w-full md:w-auto bg-navy-900 text-white px-8 py-3 rounded-xl font-bold shadow-lg">Send Quote</button>
                                    </div>
                                ))}
                            </div>
                        )}
                        <PaginationControls totalItems={pendingApps.length} currentPage={listingsPage} setPage={setListingsPage} />
                    </div>
                );

            default: return null;
        }
    };

    // --- RENDER LAYOUT ---
    return (
        <div className="flex h-screen w-screen bg-gray-50 overflow-hidden font-sans text-navy-900">
            <QuoteModal />
            <ListingModal />
            <FleetModal />
            <TicketModal />
            
            {isSidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>}

            {/* SIDEBAR (Identical to Traveler) */}
            <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-navy-900 text-white transform transition-transform duration-300 ease-in-out flex flex-col shadow-2xl ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                <div className="h-16 flex items-center px-6 border-b border-white/10">
                    <div className="flex items-center gap-2">
                        <div className="bg-gold-500 p-1.5 rounded-lg"><Plane className="text-navy-900 w-4 h-4 transform -rotate-12" /></div>
                        <span className="text-xl font-serif font-bold tracking-wide">VEDANCO<span className="text-gold-500">AIR</span></span>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                    <div className="px-4 mb-6">
                        <div className="bg-white/10 p-3 rounded-xl border border-white/10 flex items-center gap-3">
                            <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center text-navy-900 font-bold text-lg">{currentUser.companyName?.charAt(0) || 'O'}</div>
                            <div className="overflow-hidden"><p className="font-bold text-sm truncate">{currentUser.companyName}</p><p className="text-[10px] text-green-400 font-bold flex items-center gap-1"><Check className="w-3 h-3" /> Verified</p></div>
                        </div>
                    </div>
                    <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Operations</p>
                    <SidebarItem id="overview" label="Dashboard" icon={LayoutDashboard} />
                    <SidebarItem id="marketplace" label="Marketplace" icon={Briefcase} />
                    <SidebarItem id="bookings" label="Bookings" icon={FileText} />
                    <SidebarItem id="fleet" label="Fleet Mgmt" icon={Plane} />
                    <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-6 mb-2">Business</p>
                    <SidebarItem id="finance" label="Financials" icon={Wallet} />
                    <SidebarItem id="profile" label="Company Profile" icon={Settings} />
                    <SidebarItem id="support" label="Support" icon={HelpCircle} />
                </div>

                <div className="p-4 border-t border-white/10 bg-navy-950 space-y-2">
                    <button onClick={() => onNavigate('customer-dashboard')} className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors shadow-lg"><UserIcon className="w-3 h-3" /> Switch to Traveler</button>
                    <button onClick={() => onNavigate('landing')} className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-navy-800 text-gray-300 hover:bg-navy-700 hover:text-white text-xs font-bold transition-colors"><Home className="w-3 h-3" /> Back to Home</button>
                    <button onClick={() => { store.logout(); onNavigate('landing'); }} className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 text-xs font-bold transition-colors"><LogOut className="w-3 h-3" /> Sign Out</button>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 flex flex-col min-w-0 bg-gray-50">
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 shadow-sm z-30 flex-shrink-0">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg"><Menu className="w-6 h-6" /></button>
                        <h2 className="text-lg font-bold text-navy-900 hidden sm:block">{activeTab === 'marketplace' ? 'RFQ Marketplace' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center bg-gray-100 px-3 py-2 rounded-lg border border-transparent focus-within:border-gold-500 focus-within:bg-white transition-all w-64"><Search className="w-4 h-4 text-gray-400 mr-2" /><input placeholder="Search requests..." className="bg-transparent outline-none text-sm w-full text-navy-900 placeholder-gray-400" /></div>
                        <button className="relative p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors"><Bell className="w-5 h-5" />{pendingApps.length > 0 && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>}</button>
                    </div>
                </header>
                <div className="flex-1 overflow-y-auto p-4 lg:p-8">
                    {renderContent()}
                    <div className="h-12"></div>
                </div>
            </main>
        </div>
    );
};

export default OperatorDashboard;
