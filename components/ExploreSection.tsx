
import React from 'react';
import { ArrowRight, MapPin, Clock } from 'lucide-react';

interface ExploreSectionProps {
    onExploreClick: (route: { from: string, to: string, type: string }) => void;
}

const POPULAR_ROUTES = [
    {
        id: 1,
        from: 'Mumbai',
        to: 'Goa',
        price: '₹ 4.5 L',
        time: '45m',
        image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        type: 'Light Jet (4-6 Pax)'
    },
    {
        id: 2,
        from: 'Delhi',
        to: 'Dubai',
        price: '₹ 22.0 L',
        time: '3h 30m',
        image: 'https://images.unsplash.com/photo-1512453979798-5ea904ac6605?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        type: 'Midsize Jet (7-9 Pax)'
    },
    {
        id: 3,
        from: 'Bangalore',
        to: 'Maldives',
        price: '₹ 18.5 L',
        time: '2h 15m',
        image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        type: 'Midsize Jet (7-9 Pax)'
    },
    {
        id: 4,
        from: 'Chennai',
        to: 'Colombo',
        price: '₹ 8.0 L',
        time: '1h 10m',
        image: 'https://images.unsplash.com/photo-1588258524675-55d6563e414c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        type: 'Turboprop (Short Runways)'
    },
    {
        id: 5,
        from: 'Delhi',
        to: 'Dehradun',
        price: '₹ 3.5 L',
        time: '40m',
        image: 'https://images.unsplash.com/photo-1626621341120-20d0800a2896?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        type: 'Helicopter'
    },
    {
        id: 6,
        from: 'Ahmedabad',
        to: 'Udaipur',
        price: '₹ 4.2 L',
        time: '45m',
        image: 'https://images.unsplash.com/photo-1595240228303-9975b3765e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        type: 'Turboprop (Short Runways)'
    },
    {
        id: 7,
        from: 'Mumbai',
        to: 'London',
        price: '₹ 65.0 L',
        time: '9h 15m',
        image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        type: 'Heavy Jet (10-16 Pax)'
    },
    {
        id: 8,
        from: 'Delhi',
        to: 'Singapore',
        price: '₹ 38.0 L',
        time: '5h 45m',
        image: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        type: 'Heavy Jet (10-16 Pax)'
    }
];

const ExploreSection: React.FC<ExploreSectionProps> = ({ onExploreClick }) => {
    return (
        <section id="fleet" className="py-16 lg:py-20 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
                    <div className="text-center md:text-left w-full md:w-auto">
                        <h2 className="text-gold-500 font-bold tracking-widest uppercase text-sm mb-3">Trending Routes</h2>
                        <h3 className="text-3xl md:text-4xl font-serif font-bold text-navy-900">Popular Charter Destinations</h3>
                    </div>
                    <button className="hidden md:flex items-center text-navy-900 font-bold hover:text-gold-600 transition-colors">
                        View all routes <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {POPULAR_ROUTES.map((route) => (
                        <div 
                            key={route.id} 
                            onClick={() => onExploreClick({ from: route.from, to: route.to, type: route.type })}
                            className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 relative"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 transition-opacity group-hover:opacity-80"></div>
                                <img 
                                    src={route.image} 
                                    alt={`${route.from} to ${route.to}`} 
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-3 right-3 z-20 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-navy-900 shadow-sm border border-white/50">
                                    Est. {route.price}
                                </div>
                                <div className="absolute bottom-4 left-4 z-20 text-white">
                                    <h4 className="font-bold text-xl mb-1">{route.to}</h4>
                                    <p className="text-sm text-gray-200 flex items-center gap-1">
                                        <MapPin className="w-3 h-3" /> From {route.from}
                                    </p>
                                </div>
                            </div>
                            <div className="p-4 bg-white">
                                <div className="flex justify-between items-center text-xs text-gray-500">
                                    <span className="flex items-center gap-1 font-medium text-navy-800"><Clock className="w-3.5 h-3.5 text-gold-500" /> {route.time}</span>
                                    <span className="px-2 py-1 bg-gray-100 rounded text-gray-600">{route.type.split(' ')[0]} {route.type.split(' ')[1]}</span>
                                </div>
                                <div className="mt-3 w-full py-2 rounded-lg border border-navy-900 text-center text-navy-900 font-bold text-sm group-hover:bg-navy-900 group-hover:text-white transition-all">
                                    Check Availability
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                
                <div className="mt-12 text-center md:hidden">
                     <button className="inline-flex items-center text-navy-900 font-bold hover:text-gold-600 transition-colors border-b-2 border-navy-900 pb-1">
                        View all routes <ArrowRight className="w-4 h-4 ml-2" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default ExploreSection;
