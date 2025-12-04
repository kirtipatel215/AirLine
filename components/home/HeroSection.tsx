
'use client';
import React, { useState } from 'react';
import { Calendar, Users, MapPin, ArrowRight, Plane, Search, ArrowLeftRight, Clock } from 'lucide-react';
import { AircraftType } from '@/lib/types';
import { store } from '@/lib/store';
import { useAuth } from '@/context/AuthContext';

export default function HeroSection() {
  const { user, openAuth } = useAuth();
  const [activeTab, setActiveTab] = useState<'charter' | 'search'>('search');
  const [formData, setFormData] = useState({
    fromLocation: '', toLocation: '', date: '', time: '10:00', tripType: 'One-Way', returnDate: '', passengers: 1, aircraftType: AircraftType.LIGHT_JET
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'charter') {
        if (!user) openAuth();
        else {
            store.createApplication({ ...formData, customerId: user.id } as any);
            alert('Charter Request Submitted!');
            window.location.href = '/dashboard/customer';
        }
    } else {
        alert("Search functionality would navigate to results page here.");
    }
  };

  return (
    <div id="home" className="relative w-full min-h-[100dvh] flex items-center justify-center pt-28 pb-12 bg-navy-900">
      <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1540962351504-03099e0a754b")' }}>
        <div className="absolute inset-0 bg-navy-900/80"></div>
      </div>
      <div className="container mx-auto px-6 z-10 grid lg:grid-cols-12 gap-16 items-center text-white">
        <div className="lg:col-span-7 space-y-8">
          <h1 className="text-5xl lg:text-6xl font-serif font-bold leading-tight">Fly on Your <br /><span className="text-gold-500">Own Terms.</span></h1>
          <p className="text-xl text-gray-300 max-w-xl">Access 100+ empty leg flights instantly or request a custom charter.</p>
        </div>
        <div className="lg:col-span-5 bg-white rounded-xl shadow-2xl overflow-hidden text-navy-900">
            <div className="flex text-sm font-bold bg-gray-50 border-b">
              <button onClick={() => setActiveTab('search')} className={`flex-1 py-4 flex justify-center gap-2 ${activeTab === 'search' ? 'bg-white text-navy-900 border-t-4 border-t-gold-500' : 'text-gray-400'}`}><Search className="w-4 h-4"/> Search</button>
              <button onClick={() => setActiveTab('charter')} className={`flex-1 py-4 flex justify-center gap-2 ${activeTab === 'charter' ? 'bg-white text-navy-900 border-t-4 border-t-gold-500' : 'text-gray-400'}`}><Plane className="w-4 h-4"/> Charter</button>
            </div>
            <form onSubmit={handleSubmit} className="p-8 space-y-5">
                <div className="flex bg-gray-100 p-1 rounded-lg w-fit">
                    <button type="button" onClick={() => setFormData({...formData, tripType: 'One-Way'})} className={`px-4 py-1.5 rounded text-xs font-bold ${formData.tripType === 'One-Way' ? 'bg-white shadow' : 'text-gray-500'}`}>One Way</button>
                    <button type="button" onClick={() => setFormData({...formData, tripType: 'Round-Trip' as any})} className={`px-4 py-1.5 rounded text-xs font-bold flex gap-1 ${formData.tripType === 'Round-Trip' ? 'bg-white shadow' : 'text-gray-500'}`}>Round Trip <ArrowLeftRight className="w-3 h-3"/></button>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-xs font-bold text-gray-500 uppercase">From</label><input className="w-full border p-2 rounded text-sm bg-gray-50" placeholder="Mumbai" onChange={e => setFormData({...formData, fromLocation: e.target.value})} /></div>
                    <div><label className="text-xs font-bold text-gray-500 uppercase">To</label><input className="w-full border p-2 rounded text-sm bg-gray-50" placeholder="Delhi" onChange={e => setFormData({...formData, toLocation: e.target.value})} /></div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div><label className="text-xs font-bold text-gray-500 uppercase">Date</label><input type="date" className="w-full border p-2 rounded text-sm bg-gray-50" onChange={e => setFormData({...formData, date: e.target.value})} /></div>
                    <div><label className="text-xs font-bold text-gray-500 uppercase">Pax</label><input type="number" className="w-full border p-2 rounded text-sm bg-gray-50" min="1" onChange={e => setFormData({...formData, passengers: parseInt(e.target.value)})} /></div>
                </div>
                <button className="w-full bg-navy-900 text-white py-4 rounded-xl font-bold flex justify-center gap-2 hover:bg-navy-800 transition-colors">{activeTab === 'search' ? 'Search Flights' : 'Request Quote'} <ArrowRight className="w-5 h-5" /></button>
            </form>
        </div>
      </div>
    </div>
  );
}
