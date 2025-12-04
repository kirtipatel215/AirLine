
import React, { useState, useEffect } from 'react';
import { Calendar, Users, MapPin, ArrowRight, Loader2, Sparkles, Plane, Search, Globe, ShieldCheck, FileText, Clock, ArrowLeftRight } from 'lucide-react';
import { AircraftType } from '../types';
import { generateDestinationInsight } from '../services/geminiService';

interface HeroSectionProps {
  onRequestQuote: (criteria: any) => void;
  onSearchFlights: (criteria: any) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onRequestQuote, onSearchFlights }) => {
  const [activeTab, setActiveTab] = useState<'charter' | 'search'>('search');
  
  const [formData, setFormData] = useState({
    fromLocation: '',
    toLocation: '',
    date: '',
    time: '10:00',
    tripType: 'One-Way', // 'One-Way' | 'Round-Trip'
    returnDate: '',
    returnTime: '16:00',
    passengers: 1,
    aircraftType: AircraftType.LIGHT_JET,
    notes: '' 
  });

  const [aiInsight, setAiInsight] = useState<string>('');
  const [loading, setLoading] = useState(false);

  // Debounce for AI Insight
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (formData.toLocation.length > 3) {
        setLoading(true);
        const insight = await generateDestinationInsight(formData.toLocation);
        setAiInsight(insight);
        setLoading(false);
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [formData.toLocation]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'charter') {
        onRequestQuote(formData);
    } else {
        onSearchFlights(formData);
    }
  };

  return (
    <div id="home" className="relative w-full min-h-[100dvh] flex items-start lg:items-center justify-center pt-28 pb-12 lg:py-0 bg-navy-900">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-[center_right] lg:bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1540962351504-03099e0a754b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")',
        }}
      >
        <div className="absolute inset-0 bg-navy-900/80"></div>
      </div>

      <div className="container mx-auto px-6 z-10 grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
        
        {/* Text Content */}
        <div className="lg:col-span-7 text-white space-y-6 lg:space-y-8 animate-fade-in-up text-center lg:text-left">
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight">
            Fly on Your <br />
            <span className="text-gold-500">
              Own Terms.
            </span>
          </h1>
          <p className="text-base lg:text-xl text-gray-300 max-w-xl mx-auto lg:mx-0 font-sans">
            Access 100+ empty leg flights instantly or request a custom charter. Experience the pinnacle of Indian aviation.
          </p>
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full border border-white/10">
                  <Globe className="w-4 h-4 text-gold-500" />
                  <span className="text-xs lg:text-sm font-medium">Pan-India Coverage</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-full border border-white/10">
                  <ShieldCheck className="w-4 h-4 text-gold-500" />
                  <span className="text-xs lg:text-sm font-medium">DGCA Verified</span>
              </div>
          </div>
        </div>

        {/* Application Form Card */}
        <div className="lg:col-span-5 bg-white rounded-xl shadow-2xl overflow-hidden animate-fade-in-up delay-100">
            {/* TABS */}
          <div className="flex text-sm font-bold bg-gray-50 border-b border-gray-200">
              <button 
                onClick={() => setActiveTab('search')}
                className={`flex-1 py-4 flex items-center justify-center gap-2 transition-all duration-300 ${activeTab === 'search' ? 'bg-white text-navy-900 border-t-4 border-t-gold-500 shadow-sm' : 'text-gray-400 hover:text-navy-700 hover:bg-gray-100'}`}
              >
                  <Search className="w-4 h-4" /> Search Flights
              </button>
              <button 
                onClick={() => setActiveTab('charter')}
                className={`flex-1 py-4 flex items-center justify-center gap-2 transition-all duration-300 ${activeTab === 'charter' ? 'bg-white text-navy-900 border-t-4 border-t-gold-500 shadow-sm' : 'text-gray-400 hover:text-navy-700 hover:bg-gray-100'}`}
              >
                  <Plane className="w-4 h-4" /> Request Charter
              </button>
          </div>

          <div className="p-6 lg:p-8 relative">
            <div className="mb-6">
                 {activeTab === 'search' ? (
                     <div>
                        <h3 className="text-xl lg:text-2xl font-serif font-bold text-navy-900">Find Available Flights</h3>
                        <p className="text-xs lg:text-sm text-gray-500 mt-1">Book empty legs and scheduled shuttles instantly.</p>
                     </div>
                 ) : (
                     <div>
                        <h3 className="text-xl lg:text-2xl font-serif font-bold text-navy-900">Custom Charter Request</h3>
                        <p className="text-xs lg:text-sm text-gray-500 mt-1">For remote locations, political meetings & special events.</p>
                     </div>
                 )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 lg:space-y-5">
                
                {/* Trip Type Toggle */}
                <div className="flex bg-gray-100 p-1 rounded-lg w-fit mb-2">
                    <button 
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, tripType: 'One-Way' }))}
                        className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${formData.tripType === 'One-Way' ? 'bg-white shadow-sm text-navy-900' : 'text-gray-500 hover:text-navy-700'}`}
                    >
                        One Way
                    </button>
                    <button 
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, tripType: 'Round-Trip' }))}
                        className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all flex items-center gap-1 ${formData.tripType === 'Round-Trip' ? 'bg-white shadow-sm text-navy-900' : 'text-gray-500 hover:text-navy-700'}`}
                    >
                        Round Trip <ArrowLeftRight className="w-3 h-3" />
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                        <label className="text-[10px] lg:text-xs font-bold text-navy-700 uppercase tracking-wider">From</label>
                        <div className="relative group">
                        <MapPin className="absolute left-3 top-3 lg:top-3.5 text-gold-500 w-4 h-4 pointer-events-none" />
                        <input
                            type="text"
                            name="fromLocation"
                            required={activeTab === 'charter'}
                            placeholder="Mumbai"
                            className="w-full pl-10 pr-3 py-2.5 lg:py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none transition-all text-sm font-semibold text-navy-900 placeholder-gray-400 hover:bg-white"
                            value={formData.fromLocation}
                            onChange={handleChange}
                        />
                        </div>
                    </div>
                    <div className="space-y-1.5">
                        <label className="text-[10px] lg:text-xs font-bold text-navy-700 uppercase tracking-wider">To</label>
                        <div className="relative group">
                        <MapPin className="absolute left-3 top-3 lg:top-3.5 text-gold-500 w-4 h-4 pointer-events-none" />
                        <input
                            type="text"
                            name="toLocation"
                            required
                            placeholder="Delhi"
                            className="w-full pl-10 pr-3 py-2.5 lg:py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none transition-all text-sm font-semibold text-navy-900 placeholder-gray-400 hover:bg-white"
                            value={formData.toLocation}
                            onChange={handleChange}
                        />
                        </div>
                    </div>
                </div>

                {/* Date Selection Grid */}
                <div className={`grid gap-4 ${formData.tripType === 'Round-Trip' ? 'grid-cols-2' : 'grid-cols-2'}`}>
                    <div className="space-y-1.5">
                        <label className="text-[10px] lg:text-xs font-bold text-navy-700 uppercase tracking-wider">Departure</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-3 lg:top-3.5 text-gray-400 w-4 h-4" />
                            <input
                                type="date"
                                name="date"
                                required={activeTab === 'charter'}
                                className="w-full pl-10 pr-3 py-2.5 lg:py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none text-sm font-semibold text-navy-900"
                                value={formData.date}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    {formData.tripType === 'Round-Trip' ? (
                        <div className="space-y-1.5 animate-fade-in">
                             <label className="text-[10px] lg:text-xs font-bold text-navy-700 uppercase tracking-wider">Return</label>
                             <div className="relative">
                                <Calendar className="absolute left-3 top-3 lg:top-3.5 text-gray-400 w-4 h-4" />
                                <input
                                    type="date"
                                    name="returnDate"
                                    required={activeTab === 'charter' && formData.tripType === 'Round-Trip'}
                                    className="w-full pl-10 pr-3 py-2.5 lg:py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none text-sm font-semibold text-navy-900"
                                    value={formData.returnDate}
                                    onChange={handleChange}
                                />
                             </div>
                        </div>
                    ) : (
                         <div className="space-y-1.5">
                            <label className="text-[10px] lg:text-xs font-bold text-navy-700 uppercase tracking-wider">Passengers</label>
                            <div className="relative">
                                <Users className="absolute left-3 top-3 lg:top-3.5 text-gray-400 w-4 h-4" />
                                <input
                                    type="number"
                                    name="passengers"
                                    min="1"
                                    required
                                    className="w-full pl-10 pr-3 py-2.5 lg:py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none text-sm font-semibold text-navy-900"
                                    value={formData.passengers}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    )}
                </div>

                {/* Additional Row for Round Trip Passengers or Charter Fields */}
                <div className={`grid grid-cols-2 gap-4 animate-fade-in`}>
                     
                     {/* If Round Trip, we need Passengers input here since it was pushed out of row 2 */}
                     {formData.tripType === 'Round-Trip' && (
                         <div className="space-y-1.5">
                            <label className="text-[10px] lg:text-xs font-bold text-navy-700 uppercase tracking-wider">Passengers</label>
                            <div className="relative">
                                <Users className="absolute left-3 top-3 lg:top-3.5 text-gray-400 w-4 h-4" />
                                <input
                                    type="number"
                                    name="passengers"
                                    min="1"
                                    required
                                    className="w-full pl-10 pr-3 py-2.5 lg:py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none text-sm font-semibold text-navy-900"
                                    value={formData.passengers}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                     )}

                     {activeTab === 'charter' && (
                         <>
                            <div className="space-y-1.5">
                                <label className="text-[10px] lg:text-xs font-bold text-navy-700 uppercase tracking-wider">Time</label>
                                <div className="relative">
                                    <Clock className="absolute left-3 top-3 lg:top-3.5 text-gray-400 w-4 h-4" />
                                    <input
                                        type="time"
                                        name="time"
                                        className="w-full pl-10 pr-3 py-2.5 lg:py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none text-sm font-semibold text-navy-900"
                                        value={formData.time}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>
                            
                            {/* If one-way, aircraft takes a whole slot. If RT, it shares row with time */}
                            <div className={`space-y-1.5 ${formData.tripType === 'Round-Trip' ? 'col-span-2' : ''}`}>
                                 <label className="text-[10px] lg:text-xs font-bold text-navy-700 uppercase tracking-wider">Aircraft</label>
                                 <div className="relative">
                                    <Plane className="absolute left-3 top-3 lg:top-3.5 text-gray-400 w-4 h-4" />
                                    <select 
                                        name="aircraftType"
                                        className="w-full pl-10 pr-3 py-2.5 lg:py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 outline-none text-sm font-semibold text-navy-900 appearance-none"
                                        value={formData.aircraftType}
                                        onChange={handleChange}
                                    >
                                        {Object.values(AircraftType).map(type => (
                                            <option key={type} value={type}>{type.split('(')[0]}</option>
                                        ))}
                                    </select>
                                 </div>
                            </div>
                         </>
                     )}
                </div>
                
                {/* AI Insight */}
                {loading ? (
                    <div className="flex items-center gap-2 text-xs text-gold-600 animate-pulse">
                        <Loader2 className="w-3 h-3 animate-spin" /> Generating destination insights...
                    </div>
                ) : aiInsight && (
                    <div className="flex items-start gap-2 text-xs text-navy-600 bg-gold-50/50 p-2 rounded border border-gold-100 animate-fade-in">
                        <Sparkles className="w-3 h-3 text-gold-500 mt-0.5 flex-shrink-0" />
                        <p>{aiInsight}</p>
                    </div>
                )}

                <button 
                    type="submit"
                    className="w-full bg-navy-900 hover:bg-navy-800 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-navy-900/20 transition-all flex items-center justify-center gap-2 group"
                >
                    {activeTab === 'search' ? 'Search Flights' : 'Request Quote'}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
