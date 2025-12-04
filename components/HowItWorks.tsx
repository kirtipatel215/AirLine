import React from 'react';
import { Search, CreditCard, Plane } from 'lucide-react';

const HowItWorks: React.FC = () => {
    return (
        <section className="py-20 bg-white border-b border-gray-100">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-gold-500 font-bold tracking-widest uppercase text-sm mb-3">Simple Process</h2>
                    <h3 className="text-3xl md:text-4xl font-serif font-bold text-navy-900">How to Fly Private</h3>
                </div>

                <div className="grid md:grid-cols-3 gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 bg-gray-100 -z-10"></div>

                    <div className="text-center bg-white p-6">
                        <div className="w-24 h-24 bg-navy-50 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-lg">
                            <Search className="w-10 h-10 text-navy-900" />
                        </div>
                        <h4 className="text-xl font-bold text-navy-900 mb-3">1. Search & Select</h4>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
                            Enter your route, date, and passenger count. Choose from our verified fleet of jets, turboprops, or helicopters.
                        </p>
                    </div>

                    <div className="text-center bg-white p-6">
                        <div className="w-24 h-24 bg-navy-50 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-lg">
                            <CreditCard className="w-10 h-10 text-navy-900" />
                        </div>
                        <h4 className="text-xl font-bold text-navy-900 mb-3">2. Pay & Confirm</h4>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
                            Complete the passenger manifest and pay securely via Card, UPI or Bank Transfer. Receive instant confirmation.
                        </p>
                    </div>

                    <div className="text-center bg-white p-6">
                        <div className="w-24 h-24 bg-navy-50 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-lg">
                            <Plane className="w-10 h-10 text-navy-900" />
                        </div>
                        <h4 className="text-xl font-bold text-navy-900 mb-3">3. Fly Private</h4>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
                            Arrive at the private terminal just 15 minutes before departure. Enjoy a seamless, luxury travel experience.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;