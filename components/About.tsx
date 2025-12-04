import React from 'react';
import { Target, TrendingUp, ShieldCheck, Banknote } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-navy-900 text-white relative overflow-hidden">
      {/* Decorative BG */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 0L100 100H0L50 0Z" fill="currentColor" />
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-gold-500 font-bold tracking-widest uppercase text-sm mb-3">About Vedanco Air</h2>
            <h3 className="text-4xl font-serif font-bold mb-6">Redefining Indian Skies with an Asset-Light Model</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Founded by <strong>Patel Nachikett</strong>, Vedanco Air is India's next-generation air mobility aggregator. We operate like the "Uber for Private Jets," connecting vetted aircraft owners with discerning travelers.
            </p>
            <p className="text-gray-300 leading-relaxed mb-8">
              Our zero-investment, high-efficiency model ensures you get the most competitive rates without compromising on safety or luxury. We aim to launch Vedanco Airlines by 2030.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg">
                    <Target className="w-6 h-6 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Our Mission</h4>
                  <p className="text-sm text-gray-400 mt-1">Make private flying simple, fast, and accessible through technology.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-lg">
                    <TrendingUp className="w-6 h-6 text-gold-400" />
                </div>
                <div>
                  <h4 className="font-bold text-lg">Our Vision</h4>
                  <p className="text-sm text-gray-400 mt-1">Become India's No.1 air mobility company.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 translate-y-8">
                    <div className="bg-navy-800 p-6 rounded-2xl border border-navy-700">
                        <Banknote className="w-8 h-8 text-gold-500 mb-4" />
                        <h4 className="font-bold text-xl">Best Rates</h4>
                        <p className="text-sm text-gray-400 mt-2">Direct owner connection means lower commissions and better prices.</p>
                    </div>
                    <div className="bg-navy-800 p-6 rounded-2xl border border-navy-700">
                        <ShieldCheck className="w-8 h-8 text-gold-500 mb-4" />
                        <h4 className="font-bold text-xl">Verified Safety</h4>
                        <p className="text-sm text-gray-400 mt-2">Every aircraft meets DGCA rigorous safety standards.</p>
                    </div>
                </div>
                <div className="space-y-4">
                     <div className="bg-gradient-to-br from-gold-500 to-amber-600 p-6 rounded-2xl shadow-xl text-navy-900">
                        <h4 className="font-bold text-3xl font-serif">100+</h4>
                        <p className="font-medium mt-1">Partner Aircraft</p>
                        <p className="text-xs mt-4 opacity-80">Access to Jets, Turboprops, and Helicopters across India.</p>
                    </div>
                    <img 
                        src="https://images.unsplash.com/photo-1583417319070-4a69db38a482?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                        alt="Private Jet Interior" 
                        className="rounded-2xl object-cover h-48 w-full border border-navy-700 opacity-80 hover:opacity-100 transition-opacity"
                    />
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;