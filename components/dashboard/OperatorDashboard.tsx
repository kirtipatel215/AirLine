
'use client';
import React, { useState } from 'react';
import { User, AircraftType, AircraftStatus, BookingStatus } from '@/lib/types';
import { store } from '@/lib/store';
import { useAuth } from '@/context/AuthContext';
import { 
    LayoutDashboard, Plane, FileText, Check, Clock, MapPin, Calendar, Briefcase, Plus, X, 
    MoreVertical, DollarSign, Users, ArrowRight, AlertTriangle, User as UserIcon, Settings, 
    HelpCircle, Wallet, Send, Menu, Search, Bell, LogOut, Home, UploadCloud, ChevronLeft, ChevronRight, Phone, Shield
} from 'lucide-react';

export default function OperatorDashboard() {
    const { user: currentUser, logout } = useAuth();
    if (!currentUser) return null;

    // --- STATE ---
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [activeTab, setActiveTab] = useState<'overview' | 'profile' | 'marketplace' | 'fleet' | 'bookings' | 'finance' | 'support'>('overview');
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [expandedBookingId, setExpandedBookingId] = useState<string | null>(null);

    // --- PAGINATION ---
    const ITEMS_PER_PAGE = 20;
    const [page, setPage] = useState(1);

    // --- MODALS ---
    const [showQuoteModal, setShowQuoteModal] = useState<string | null>(null);
    const [showListingModal, setShowListingModal] = useState(false);
    const [showFleetModal, setShowFleetModal] = useState(false);
    const [showTicketModal, setShowTicketModal] = useState(false);

    // --- DATA ---
    const bookings = store.getOperatorBookings(currentUser.id);
    const fleet = store.getOperatorFleet(currentUser.id);
    const requests = store.getOpenApplications();
    const listings = store.getFlightListingsByOperator(currentUser.id);

    // --- HELPERS ---
    const getPaginatedData = (data: any[]) => {
        const start = (page - 1) * ITEMS_PER_PAGE;
        return data.slice(start, start + ITEMS_PER_PAGE);
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
        if (e.target.files?.[0]) alert(`${type}: File "${e.target.files[0].name}" Ready to Upload.`);
    };

    const SidebarItem = ({ id, label, icon: Icon }: any) => (
        <button onClick={() => { setActiveTab(id); setPage(1); setIsSidebarOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all font-medium text-sm mb-1 ${activeTab === id ? 'bg-white/10 text-white shadow-sm' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
            <Icon className={`w-5 h-5 ${activeTab === id ? 'text-gold-500' : 'text-gray-400'}`} />
            {label}
        </button>
    );

    const Pagination = ({ total }: { total: number }) => {
        const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
        if (totalPages <= 1) return null;
        return (
            <div className="flex items-center justify-between border-t border-gray-200 px-4 py-3 bg-white rounded-b-xl">
                <div className="text-sm text-gray-700">Page {page} of {totalPages}</div>
                <div className="flex gap-2">
                    <button onClick={() => setPage(Math.max(1, page - 1))} disabled={page===1} className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"><ChevronLeft className="w-4 h-4"/></button>
                    <button onClick={() => setPage(Math.min(totalPages, page + 1))} disabled={page===totalPages} className="p-2 border rounded hover:bg-gray-50 disabled:opacity-50"><ChevronRight className="w-4 h-4"/></button>
                </div>
            </div>
        );
    };

    // --- MAIN RENDER ---
    const renderContent = () => {
        switch(activeTab) {
            case 'overview':
                return (
                    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
                        <h2 className="text-2xl font-serif font-bold text-navy-900">Operator Dashboard</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-blue-600 text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
                                <Plane className="w-8 h-8 mb-4 text-blue-200" />
                                <h3 className="text-3xl font-bold">{fleet.length}</h3>
                                <p className="text-sm opacity-80 uppercase font-bold">Fleet Size</p>
                            </div>
                            <div className="bg-green-600 text-white p-6 rounded-xl shadow-lg relative overflow-hidden">
                                <Check className="w-8 h-8 mb-4 text-green-200" />
                                <h3 className="text-3xl font-bold">{bookings.length}</h3>
                                <p className="text-sm opacity-80 uppercase font-bold">Total Trips</p>
                            </div>
                            <div className="bg-gold-500 text-navy-900 p-6 rounded-xl shadow-lg relative overflow-hidden">
                                <DollarSign className="w-8 h-8 mb-4 text-navy-800" />
                                <h3 className="text-3xl font-bold">₹{(bookings.reduce((acc, b) => acc + b.totalAmount, 0) / 100000).toFixed(1)}L</h3>
                                <p className="text-sm opacity-80 uppercase font-bold">Revenue</p>
                            </div>
                        </div>
                    </div>
                );

            case 'bookings':
                const visibleBookings = getPaginatedData(bookings);
                return (
                    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
                        <h2 className="text-2xl font-serif font-bold text-navy-900">Bookings & Operations</h2>
                        {visibleBookings.map(b => {
                            const customer = store.getUserById(b.customerId);
                            const isExpanded = expandedBookingId === b.id;
                            return (
                                <div key={b.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                    <div onClick={() => setExpandedBookingId(isExpanded ? null : b.id)} className="p-6 cursor-pointer hover:bg-gray-50 flex justify-between items-center">
                                        <div>
                                            <p className="font-bold text-lg text-navy-900 flex items-center gap-2">{b.fromLocation} <ArrowRight className="w-4 h-4 text-gray-400"/> {b.toLocation}</p>
                                            <p className="text-sm text-gray-500">{b.date} at {b.time} • {b.status}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-navy-900">₹{b.totalAmount.toLocaleString()}</p>
                                            <p className="text-xs text-gray-400">Click for details</p>
                                        </div>
                                    </div>
                                    {isExpanded && (
                                        <div className="p-6 bg-gray-50 border-t border-gray-100 flex flex-col md:flex-row gap-8">
                                            <div className="flex-1 space-y-4">
                                                <h4 className="font-bold text-navy-900 text-sm uppercase">Customer Details</h4>
                                                <div className="bg-white p-4 rounded-lg border border-gray-200">
                                                    <p className="font-bold text-navy-900 text-lg">{customer?.name || 'Unknown'}</p>
                                                    <div className="flex items-center gap-2 mt-1 text-gold-600 font-bold">
                                                        <Phone className="w-4 h-4" /> 
                                                        <a href={`tel:${customer?.phone}`}>{customer?.phone || 'No Contact'}</a>
                                                    </div>
                                                    <p className="text-xs text-gray-400 mt-2">{customer?.email}</p>
                                                </div>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="bg-white p-3 rounded border"><p className="text-xs text-gray-500">Pax</p><p className="font-bold">{b.passengers}</p></div>
                                                    <div className="bg-white p-3 rounded border"><p className="text-xs text-gray-500">Aircraft</p><p className="font-bold">{b.confirmedAircraft}</p></div>
                                                </div>
                                            </div>
                                            <div className="w-full md:w-64 space-y-2">
                                                <button className="w-full bg-navy-900 text-white py-3 rounded-lg font-bold text-sm">View Manifest</button>
                                                {b.status === BookingStatus.CONFIRMED && <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-sm">Dispatch Aircraft</button>}
                                                {b.status === BookingStatus.CANCEL_REQUESTED && <button className="w-full bg-red-600 text-white py-3 rounded-lg font-bold text-sm">Approve Refund</button>}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                        <Pagination total={bookings.length} />
                    </div>
                );

            case 'fleet':
                return (
                    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
                        <div className="flex justify-between items-center">
                            <h2 className="text-2xl font-serif font-bold text-navy-900">Fleet Management</h2>
                            <button onClick={() => setShowFleetModal(true)} className="bg-navy-900 text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2"><Plus className="w-4 h-4"/> Add Aircraft</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {getPaginatedData(fleet).map(jet => (
                                <div key={jet.id} className="bg-white border rounded-xl overflow-hidden hover:shadow-lg transition-all">
                                    <div className="h-48 bg-gray-200 relative">
                                        <img src={jet.photos[0] || 'https://via.placeholder.com/400'} className="w-full h-full object-cover"/>
                                        <span className="absolute top-2 right-2 bg-white px-2 py-1 text-xs font-bold rounded">{jet.status}</span>
                                    </div>
                                    <div className="p-4">
                                        <h4 className="font-bold text-lg text-navy-900">{jet.modelName}</h4>
                                        <p className="text-sm text-gray-500">{jet.registrationNumber} • {jet.seatingCapacity} Seats</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Pagination total={fleet.length} />
                    </div>
                );

            case 'profile':
                return (
                    <div className="max-w-3xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-200 animate-fade-in">
                        <h3 className="text-2xl font-bold text-navy-900 mb-6">Company Profile</h3>
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-4">
                                <input defaultValue={currentUser.companyName} className="border p-3 rounded-lg w-full bg-white" placeholder="Company Name" />
                                <input defaultValue={currentUser.gstNumber} className="border p-3 rounded-lg w-full bg-white" placeholder="GST Number" />
                            </div>
                            
                            {/* Document Uploads */}
                            <div className="border-t pt-6">
                                <h4 className="font-bold text-navy-900 mb-4 flex items-center gap-2"><UploadCloud className="w-4 h-4 text-gold-500"/> Documents</h4>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 cursor-pointer relative">
                                        <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleFileUpload(e, 'AOP License')} />
                                        <FileText className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                        <p className="text-sm font-bold text-navy-900">AOP License</p>
                                        <p className="text-xs text-gray-500">Click to upload</p>
                                    </div>
                                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 cursor-pointer relative">
                                        <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleFileUpload(e, 'Insurance')} />
                                        <Shield className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                                        <p className="text-sm font-bold text-navy-900">Insurance</p>
                                        <p className="text-xs text-gray-500">Click to upload</p>
                                    </div>
                                </div>
                            </div>
                            <button className="w-full bg-navy-900 text-white py-3 rounded-lg font-bold">Save Changes</button>
                        </div>
                    </div>
                );

            default: return null;
        }
    };

    return (
        <div className="flex h-screen w-screen bg-gray-50 overflow-hidden font-sans text-navy-900">
            {/* Modal Components would go here (FleetModal, QuoteModal, etc - simplified for length) */}
            
            {/* Sidebar Overlay */}
            {isSidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)}></div>}

            {/* Sidebar */}
            <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-navy-900 text-white transform transition-transform duration-300 flex flex-col shadow-2xl ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                <div className="h-16 flex items-center px-6 border-b border-white/10">
                    <span className="text-xl font-serif font-bold tracking-wide">VEDANCO<span className="text-gold-500">AIR</span></span>
                </div>
                <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
                    <div className="px-4 mb-6 flex items-center gap-3">
                        <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center text-navy-900 font-bold">{currentUser.companyName?.charAt(0)}</div>
                        <div><p className="font-bold text-sm truncate w-32">{currentUser.companyName}</p><p className="text-[10px] text-green-400 font-bold">Verified Operator</p></div>
                    </div>
                    <SidebarItem id="overview" label="Dashboard" icon={LayoutDashboard} />
                    <SidebarItem id="bookings" label="Bookings" icon={FileText} />
                    <SidebarItem id="fleet" label="Fleet Mgmt" icon={Plane} />
                    <SidebarItem id="profile" label="Profile & Docs" icon={Settings} />
                </div>
                <div className="p-4 border-t border-white/10">
                    <button onClick={() => window.location.href = '/'} className="w-full flex items-center gap-2 text-gray-400 hover:text-white mb-3 text-xs font-bold"><Home className="w-3 h-3"/> Back to Home</button>
                    <button onClick={logout} className="w-full flex items-center gap-2 text-red-400 hover:text-red-300 text-xs font-bold"><LogOut className="w-3 h-3"/> Sign Out</button>
                </div>
            </aside>

            {/* Content */}
            <main className="flex-1 flex flex-col min-w-0 bg-gray-50">
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:hidden">
                    <button onClick={() => setIsSidebarOpen(true)}><Menu className="w-6 h-6 text-navy-900" /></button>
                    <span className="font-bold text-navy-900">Operator Portal</span>
                    <div className="w-6"></div>
                </header>
                <div className="flex-1 overflow-y-auto p-4 lg:p-8">
                    {renderContent()}
                    {/* Fleet Modal simplified for context */}
                    {showFleetModal && (
                        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                            <div className="bg-white p-6 rounded-xl w-full max-w-md">
                                <h3 className="font-bold text-lg mb-4">Add Aircraft</h3>
                                <div className="space-y-4">
                                    <input placeholder="Model Name" className="w-full border p-2 rounded" />
                                    <div className="border-2 border-dashed p-4 text-center rounded relative">
                                        <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" onChange={(e) => handleFileUpload(e, 'Photo')} />
                                        <p className="text-sm">Upload Photo</p>
                                    </div>
                                    <button onClick={() => setShowFleetModal(false)} className="w-full bg-navy-900 text-white py-2 rounded font-bold">Add</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
