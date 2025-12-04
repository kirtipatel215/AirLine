
import React, { useState } from 'react';
import { User, Booking, BookingStatus, UserRole, OperatorApplication, AircraftStatus, FleetAircraft } from '../types';
import { store } from '../services/store';
import { 
    LayoutDashboard, 
    Users, 
    Plane, 
    FileText, 
    Wallet, 
    CheckSquare, 
    Settings, 
    MoreVertical, 
    Search,
    Filter,
    ArrowRight,
    Building2,
    Shield,
    CheckCircle,
    XCircle,
    RefreshCcw,
    DollarSign,
    Headphones,
    MessageSquare,
    Trash2,
    Edit3,
    X,
    Save,
    TrendingUp,
    Calendar,
    User as UserIcon,
    Menu,
    LogOut,
    Bell
} from 'lucide-react';

interface AdminDashboardProps {
    currentUser: User;
    onNavigate: (view: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ currentUser, onNavigate }) => {
    const [activeTab, setActiveTab] = useState<'overview' | 'bookings' | 'users' | 'fleet' | 'approvals' | 'finance' | 'support'>('overview');
    const [refreshTrigger, setRefreshTrigger] = useState(0);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Editing State
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editType, setEditType] = useState<'USER' | 'BOOKING' | 'FLEET' | null>(null);
    const [editData, setEditData] = useState<any>(null);

    // Fetch Global Data
    const allUsers = store.getAllUsers();
    const allBookings = store.getAllBookings();
    const allFleet = store.getAllFleet();
    const pendingApps = store.getPendingOperatorApplications();
    const refundRequests = store.getRefundRequests();
    const supportTickets = store.getAllSupportTickets();

    // Derived Stats
    const totalRevenue = allBookings.reduce((sum, b) => b.status === BookingStatus.CONFIRMED || b.status === BookingStatus.COMPLETED ? sum + b.totalAmount : sum, 0);
    const activeFlights = allBookings.filter(b => b.status === BookingStatus.CONFIRMED || b.status === BookingStatus.DISPATCHED).length;
    
    // Sort bookings by date descending
    const sortedBookings = [...allBookings].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    const openEditModal = (type: 'USER' | 'BOOKING' | 'FLEET', data: any) => {
        setEditType(type);
        setEditData({ ...data }); 
        setEditModalOpen(true);
    };

    const handleSaveEdit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editType || !editData) return;

        if (editType === 'USER') {
            store.updateUser(editData.id, editData);
        } else if (editType === 'BOOKING') {
            store.updateBooking(editData.id, editData);
        } else if (editType === 'FLEET') {
            store.updateFleet(editData.id, editData);
        }

        setEditModalOpen(false);
        setRefreshTrigger(prev => prev + 1);
        alert('Changes saved successfully.');
    };

    const handleLogout = () => {
        store.logout();
        onNavigate('landing');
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

    const StatCard = ({ label, value, subtext, icon: Icon, colorClass }: any) => (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between h-full relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-24 h-24 transform translate-x-8 -translate-y-8 rounded-full opacity-10 group-hover:opacity-20 transition-opacity ${colorClass}`}></div>
            <div className="flex justify-between items-start mb-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClass} bg-opacity-10 text-white`}>
                    <Icon className={`w-5 h-5 ${colorClass.replace('bg-', 'text-')}`} />
                </div>
                {subtext && (
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${subtext.includes('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {subtext}
                    </span>
                )}
            </div>
            <div>
                <h4 className="text-2xl font-bold text-navy-900 mb-1">{value}</h4>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">{label}</p>
            </div>
        </div>
    );

    const ChartPlaceholder = () => (
        <div className="h-48 flex items-end justify-between gap-1 pt-8 px-2">
            {[40, 70, 45, 90, 60, 80, 50, 65, 85, 95, 75, 55].map((h, i) => (
                <div key={i} className="flex-1 bg-navy-900/10 hover:bg-navy-900/80 transition-all rounded-t-sm relative group" style={{ height: `${h}%` }}>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-navy-900 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                        Day {i+1}
                    </div>
                </div>
            ))}
        </div>
    );

    // --- EDIT MODAL ---
    const EditModal = () => {
        if (!editModalOpen || !editData) return null;
        const inputClasses = "w-full border border-gray-300 bg-white text-navy-900 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-gold-500/20 focus:border-gold-500 outline-none transition-all";
        const labelClasses = "block text-xs font-bold text-gray-500 uppercase mb-1.5";

        return (
            <div className="fixed inset-0 bg-navy-900/60 z-[90] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
                <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden">
                    <div className="bg-navy-900 px-6 py-4 flex justify-between items-center">
                         <h3 className="text-base font-bold text-white flex items-center gap-2">
                            <Edit3 className="w-4 h-4 text-gold-500" /> Edit {editType === 'USER' ? 'User' : editType === 'BOOKING' ? 'Booking' : 'Fleet'}
                        </h3>
                        <button onClick={() => setEditModalOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                    
                    <form onSubmit={handleSaveEdit} className="p-6 space-y-4 bg-gray-50">
                        {editType === 'USER' && (
                            <>
                                <div><label className={labelClasses}>Full Name</label><input className={inputClasses} value={editData.name} onChange={e => setEditData({...editData, name: e.target.value})} /></div>
                                <div><label className={labelClasses}>Email</label><input className={inputClasses} value={editData.email} onChange={e => setEditData({...editData, email: e.target.value})} /></div>
                                <div><label className={labelClasses}>Role</label><select className={inputClasses} value={editData.role} onChange={e => setEditData({...editData, role: e.target.value})}>{Object.values(UserRole).map(r => <option key={r} value={r}>{r}</option>)}</select></div>
                            </>
                        )}
                        {editType === 'BOOKING' && (
                            <>
                                <div className="grid grid-cols-2 gap-4">
                                    <div><label className={labelClasses}>From</label><input className={inputClasses} value={editData.fromLocation} onChange={e => setEditData({...editData, fromLocation: e.target.value})} /></div>
                                    <div><label className={labelClasses}>To</label><input className={inputClasses} value={editData.toLocation} onChange={e => setEditData({...editData, toLocation: e.target.value})} /></div>
                                </div>
                                <div><label className={labelClasses}>Status</label><select className={inputClasses} value={editData.status} onChange={e => setEditData({...editData, status: e.target.value})}>{Object.values(BookingStatus).map(s => <option key={s} value={s}>{s}</option>)}</select></div>
                            </>
                        )}
                         {editType === 'FLEET' && (
                            <>
                                <div><label className={labelClasses}>Model</label><input className={inputClasses} value={editData.modelName} onChange={e => setEditData({...editData, modelName: e.target.value})} /></div>
                                <div><label className={labelClasses}>Status</label><select className={inputClasses} value={editData.status} onChange={e => setEditData({...editData, status: e.target.value})}>{Object.values(AircraftStatus).map(s => <option key={s} value={s}>{s}</option>)}</select></div>
                            </>
                        )}
                        <div className="pt-4 flex gap-3 border-t border-gray-200">
                            <button type="button" onClick={() => setEditModalOpen(false)} className="flex-1 py-2.5 border border-gray-300 rounded-lg font-bold text-gray-600 text-sm hover:bg-white">Cancel</button>
                            <button type="submit" className="flex-1 py-2.5 bg-navy-900 text-white rounded-lg font-bold text-sm hover:bg-gold-600 shadow-md">Save Changes</button>
                        </div>
                    </form>
                </div>
            </div>
        );
    };

    // --- MAIN RENDERER ---
    return (
        <div className="flex h-screen w-screen bg-gray-50 overflow-hidden font-sans">
            <EditModal />
            
            {/* OVERLAY for Mobile Sidebar */}
            {isSidebarOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm transition-opacity"
                    onClick={() => setIsSidebarOpen(false)}
                ></div>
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
                    <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2">Main Menu</p>
                    <SidebarItem id="overview" label="Dashboard" icon={LayoutDashboard} />
                    <SidebarItem id="bookings" label="Bookings" icon={FileText} />
                    <SidebarItem id="users" label="Users" icon={Users} />
                    <SidebarItem id="fleet" label="Global Fleet" icon={Plane} />
                    
                    <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-6 mb-2">Management</p>
                    <SidebarItem id="approvals" label="Approvals" icon={CheckSquare} />
                    <SidebarItem id="finance" label="Financials" icon={DollarSign} />
                    <SidebarItem id="support" label="Support" icon={Headphones} />
                </div>

                <div className="p-4 border-t border-white/10 bg-navy-950">
                    <div className="flex items-center gap-3 mb-3 px-2">
                        <div className="w-8 h-8 rounded-full bg-gold-500 flex items-center justify-center text-navy-900 font-bold text-xs">
                            {currentUser.name.charAt(0)}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-bold truncate">{currentUser.name}</p>
                            <p className="text-[10px] text-gray-400">Super Admin</p>
                        </div>
                    </div>
                    <button onClick={handleLogout} className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 text-xs font-bold transition-colors">
                        <LogOut className="w-3 h-3" /> Sign Out
                    </button>
                </div>
            </aside>

            {/* MAIN CONTENT WRAPPER */}
            <main className="flex-1 flex flex-col min-w-0 bg-gray-50">
                {/* HEADER */}
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 lg:px-8 shadow-sm z-30 flex-shrink-0">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-lg">
                            <Menu className="w-6 h-6" />
                        </button>
                        <h2 className="text-lg font-bold text-navy-900 hidden sm:block">
                            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                        </h2>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center bg-gray-100 px-3 py-2 rounded-lg border border-transparent focus-within:border-gold-500 focus-within:bg-white transition-all w-64">
                            <Search className="w-4 h-4 text-gray-400 mr-2" />
                            <input placeholder="Search bookings, users..." className="bg-transparent outline-none text-sm w-full text-navy-900" />
                        </div>
                        <button className="relative p-2 text-gray-400 hover:bg-gray-100 rounded-full transition-colors">
                            <Bell className="w-5 h-5" />
                            {pendingApps.length > 0 && <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>}
                        </button>
                    </div>
                </header>

                {/* SCROLLABLE BODY */}
                <div className="flex-1 overflow-y-auto p-4 lg:p-8">
                    <div className="max-w-7xl mx-auto space-y-6">
                        
                        {activeTab === 'overview' && (
                            <>
                                {/* Stats Grid */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                    <StatCard label="Total Revenue" value={`₹${(totalRevenue/10000000).toFixed(2)} Cr`} icon={Wallet} colorClass="bg-green-600 text-green-600" subtext="+12% vs last mo" />
                                    <StatCard label="Active Flights" value={activeFlights} icon={Plane} colorClass="bg-blue-600 text-blue-600" />
                                    <StatCard label="Total Users" value={allUsers.length} icon={Users} colorClass="bg-navy-900 text-navy-900" subtext="+5 new today" />
                                    <StatCard label="Pending Apps" value={pendingApps.length} icon={CheckSquare} colorClass="bg-gold-500 text-gold-500" subtext={pendingApps.length > 0 ? "Action Needed" : "All Clear"} />
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                    {/* Chart Section */}
                                    <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                        <div className="flex justify-between items-center mb-6">
                                            <h3 className="font-bold text-navy-900 text-lg">Revenue Analytics</h3>
                                            <select className="text-xs border rounded p-1 bg-gray-50 text-gray-600 outline-none"><option>Last 30 Days</option></select>
                                        </div>
                                        <ChartPlaceholder />
                                        <div className="flex justify-between text-xs text-gray-400 mt-2 px-2 font-mono">
                                            <span>01</span><span>05</span><span>10</span><span>15</span><span>20</span><span>25</span><span>30</span>
                                        </div>
                                    </div>

                                    {/* Activity Feed */}
                                    <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col">
                                        <h3 className="font-bold text-navy-900 text-lg mb-4">Recent Activity</h3>
                                        <div className="flex-1 overflow-y-auto pr-2 space-y-4 max-h-[300px]">
                                            {allBookings.slice(0, 5).map(b => (
                                                <div key={b.id} className="flex gap-3 items-start pb-3 border-b border-gray-50 last:border-0 last:pb-0">
                                                    <div className={`mt-1 w-2 h-2 rounded-full flex-shrink-0 ${b.status === BookingStatus.CONFIRMED ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                                    <div>
                                                        <p className="text-sm font-bold text-navy-900">New Booking #{b.id.slice(-4)}</p>
                                                        <p className="text-xs text-gray-500">{b.fromLocation} to {b.toLocation}</p>
                                                        <p className="text-[10px] text-gray-400 mt-1">{new Date(b.createdAt).toLocaleTimeString()}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <button onClick={() => setActiveTab('bookings')} className="mt-4 w-full py-2 text-xs font-bold text-navy-900 border border-navy-100 rounded-lg hover:bg-gray-50">View All Bookings</button>
                                    </div>
                                </div>

                                {/* Recent Bookings Table */}
                                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                    <div className="p-5 border-b border-gray-100 flex justify-between items-center">
                                        <h3 className="font-bold text-navy-900 text-lg">Recent Bookings</h3>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left min-w-[800px]">
                                            <thead className="bg-gray-50 border-b border-gray-100">
                                                <tr>
                                                    <th className="p-4 text-xs font-bold text-gray-500 uppercase">ID</th>
                                                    <th className="p-4 text-xs font-bold text-gray-500 uppercase">Route</th>
                                                    <th className="p-4 text-xs font-bold text-gray-500 uppercase">Customer</th>
                                                    <th className="p-4 text-xs font-bold text-gray-500 uppercase">Amount</th>
                                                    <th className="p-4 text-xs font-bold text-gray-500 uppercase">Status</th>
                                                    <th className="p-4 text-xs font-bold text-gray-500 uppercase text-right">Action</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-50">
                                                {sortedBookings.slice(0, 5).map(b => (
                                                    <tr key={b.id} className="hover:bg-gray-50 group transition-colors">
                                                        <td className="p-4 font-mono text-xs font-bold text-gold-600">{b.id}</td>
                                                        <td className="p-4 text-sm font-bold text-navy-900">{b.fromLocation} → {b.toLocation}</td>
                                                        <td className="p-4 text-sm text-gray-600">{b.customerId}</td>
                                                        <td className="p-4 text-sm font-bold">₹{b.totalAmount.toLocaleString()}</td>
                                                        <td className="p-4">
                                                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${b.status === BookingStatus.CONFIRMED ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                                                                {b.status}
                                                            </span>
                                                        </td>
                                                        <td className="p-4 text-right">
                                                            <button onClick={() => openEditModal('BOOKING', b)} className="text-navy-900 hover:text-gold-500 font-bold text-xs">Edit</button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </>
                        )}

                        {activeTab === 'bookings' && (
                            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                <div className="p-5 border-b border-gray-100 flex justify-between items-center">
                                    <h3 className="font-bold text-navy-900 text-lg">All Bookings</h3>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left min-w-[900px]">
                                        <thead className="bg-gray-50 border-b border-gray-100">
                                            <tr>
                                                <th className="p-4 text-xs font-bold text-navy-700 uppercase">Ref ID</th>
                                                <th className="p-4 text-xs font-bold text-navy-700 uppercase">Route Info</th>
                                                <th className="p-4 text-xs font-bold text-navy-700 uppercase">Operator</th>
                                                <th className="p-4 text-xs font-bold text-navy-700 uppercase">Date</th>
                                                <th className="p-4 text-xs font-bold text-navy-700 uppercase">Status</th>
                                                <th className="p-4 text-xs font-bold text-navy-700 uppercase text-right">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {sortedBookings.map(b => (
                                                <tr key={b.id} className="hover:bg-blue-50/50 cursor-pointer transition-colors" onClick={() => openEditModal('BOOKING', b)}>
                                                    <td className="p-4 font-mono text-xs font-bold text-gold-600">{b.id}</td>
                                                    <td className="p-4">
                                                        <div className="text-sm font-bold text-navy-900 flex items-center gap-2">
                                                            {b.fromLocation} <ArrowRight className="w-3 h-3 text-gray-400" /> {b.toLocation}
                                                        </div>
                                                    </td>
                                                    <td className="p-4 text-sm text-gray-600 font-medium">{b.confirmedOperator || 'N/A'}</td>
                                                    <td className="p-4 text-sm text-gray-600">{b.date}</td>
                                                    <td className="p-4">
                                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${
                                                            b.status === BookingStatus.CONFIRMED ? 'bg-green-100 text-green-700 border-green-200' :
                                                            b.status === BookingStatus.CANCELLED ? 'bg-red-100 text-red-700 border-red-200' :
                                                            b.status === BookingStatus.CANCEL_REQUESTED ? 'bg-orange-100 text-orange-700 border-orange-200' :
                                                            'bg-gray-100 text-gray-600 border-gray-200'
                                                        }`}>
                                                            {b.status}
                                                        </span>
                                                    </td>
                                                    <td className="p-4 text-right flex justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                                                        <button onClick={() => openEditModal('BOOKING', b)} className="p-2 hover:bg-gray-100 rounded text-navy-900"><Edit3 className="w-4 h-4" /></button>
                                                        <button onClick={() => { if(window.confirm('Delete?')) store.deleteBooking(b.id); setRefreshTrigger(p => p+1); }} className="p-2 hover:bg-red-50 rounded text-red-500"><Trash2 className="w-4 h-4" /></button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {activeTab === 'users' && (
                             <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left min-w-[800px]">
                                        <thead className="bg-gray-50 border-b border-gray-100">
                                            <tr>
                                                <th className="p-4 text-xs font-bold text-navy-700 uppercase">User</th>
                                                <th className="p-4 text-xs font-bold text-navy-700 uppercase">Contact</th>
                                                <th className="p-4 text-xs font-bold text-navy-700 uppercase">Role</th>
                                                <th className="p-4 text-xs font-bold text-navy-700 uppercase text-right">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-gray-100">
                                            {allUsers.map(u => (
                                                <tr key={u.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => openEditModal('USER', u)}>
                                                    <td className="p-4 flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-navy-900 flex items-center justify-center text-gold-500 font-bold text-xs">{u.name.charAt(0)}</div>
                                                        <div>
                                                            <p className="font-bold text-sm text-navy-900">{u.name}</p>
                                                            {u.companyName && <p className="text-[10px] text-gray-500 font-bold uppercase">{u.companyName}</p>}
                                                        </div>
                                                    </td>
                                                    <td className="p-4 text-sm text-gray-600">{u.email}<br/><span className="text-xs text-gray-400">{u.phone}</span></td>
                                                    <td className="p-4"><span className="bg-gray-100 px-2 py-1 rounded text-xs font-bold">{u.role}</span></td>
                                                    <td className="p-4 text-right"><button onClick={(e) => { e.stopPropagation(); openEditModal('USER', u); }} className="text-blue-600 text-xs font-bold">Edit</button></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                             </div>
                        )}

                        {activeTab === 'fleet' && (
                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {allFleet.map(jet => (
                                    <div key={jet.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all group">
                                         <div className="h-48 bg-gray-200 relative">
                                            <img src={jet.photos[0] || 'https://via.placeholder.com/400x200'} alt={jet.modelName} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                            <div className="absolute top-3 right-3"><span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase backdrop-blur-md ${jet.status === AircraftStatus.AVAILABLE ? 'bg-green-500/80 text-white' : 'bg-red-500/80 text-white'}`}>{jet.status}</span></div>
                                            <div className="absolute bottom-3 left-4 text-white"><h4 className="font-bold text-lg">{jet.modelName}</h4></div>
                                        </div>
                                        <div className="p-5">
                                            <div className="flex justify-between items-center mb-3">
                                                <div className="bg-gray-100 px-2 py-1 rounded text-xs font-mono font-bold text-navy-900">{jet.registrationNumber}</div>
                                            </div>
                                            <button onClick={() => openEditModal('FLEET', jet)} className="w-full border border-navy-200 text-navy-900 rounded-lg py-2.5 text-xs font-bold hover:bg-navy-900 hover:text-white transition-all shadow-sm">Edit Details</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeTab === 'approvals' && (
                            <div className="grid gap-4">
                                {pendingApps.length === 0 ? <p className="text-gray-500 text-center py-10">No pending approvals.</p> : pendingApps.map(app => (
                                    <div key={app.id} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
                                        <div>
                                            <h4 className="font-bold text-xl text-navy-900">{app.companyName}</h4>
                                            <p className="text-sm text-gray-600 mt-1">{app.contactName} • {app.contactPhone}</p>
                                            <p className="text-xs text-gray-400 mt-2">DGCA: {app.dgcaLicenseNumber}</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <button onClick={() => { store.rejectOperatorApplication(app.id); setRefreshTrigger(p => p+1); }} className="px-4 py-2 border border-red-200 text-red-600 rounded-lg font-bold text-xs hover:bg-red-50">Reject</button>
                                            <button onClick={() => { store.approveOperatorApplication(app.id); setRefreshTrigger(p => p+1); }} className="px-4 py-2 bg-green-600 text-white rounded-lg font-bold text-xs hover:bg-green-700 shadow-md">Approve</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                    </div>
                    {/* Bottom Spacer */}
                    <div className="h-12"></div>
                </div>
            </main>
        </div>
    );
};

export default AdminDashboard;
