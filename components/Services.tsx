
import React from 'react';
import { Plane, Crown, HeartPulse, Building2, Package, Vote, ArrowRight } from 'lucide-react';
import { ServiceFeature, ServiceCategory } from '../types';

const services: ServiceFeature[] = [
  {
    icon: Crown,
    title: "Private Jet Charter",
    category: ServiceCategory.PRIVATE_CHARTER,
    description: "Experience the epitome of luxury with our fleet of light, midsize, and heavy jets tailored for your schedule.",
    image: "https://images.unsplash.com/photo-1540962351504-03099e0a754b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    icon: Building2,
    title: "Corporate Travel",
    category: ServiceCategory.BUSINESS_TRAVEL,
    description: "Efficient, private, and secure travel solutions for executives and business teams. Maximize productivity in the air.",
    image: "https://images.unsplash.com/photo-1483450389192-3e15b9ee0b22?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    icon: HeartPulse,
    title: "Air Ambulance",
    category: ServiceCategory.AIR_AMBULANCE,
    description: "24/7 emergency medical evacuations with ICU-equipped aircraft and specialized medical staff.",
    image: "https://images.unsplash.com/photo-1583069653198-4775d04cc634?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    icon: Plane,
    title: "Helicopter Services",
    category: ServiceCategory.PRIVATE_CHARTER,
    description: "Short-hop city transfers, religious pilgrimages (Chardham Yatra), and aerial surveys.",
    image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    icon: Vote,
    title: "Political Campaigning",
    category: ServiceCategory.GOVT_POLITICAL,
    description: "Reliable logistics for election campaigns, ensuring leaders reach remote constituencies on time.",
    image: "https://images.unsplash.com/photo-1529108190281-9a4f7200b652?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    icon: Package,
    title: "Cargo & Logistics",
    category: ServiceCategory.CARGO,
    description: "Urgent delivery of high-value goods, machinery parts, or sensitive documents via air charter.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-gold-500 font-bold tracking-widest uppercase text-sm mb-3">Our Services</h2>
          <h3 className="text-4xl font-serif font-bold text-navy-900">Elite Aviation Solutions</h3>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Vedanco Air provides a comprehensive suite of aviation services, ensuring that whether you travel for business, leisure, or emergency, you do so with unmatched speed and comfort.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group relative rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 min-h-[20rem] h-auto md:h-80"
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-navy-900/80 group-hover:bg-navy-900/70 transition-colors"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/50 to-transparent opacity-90"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 md:p-8 h-full flex flex-col items-start justify-end">
                  <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mb-4 group-hover:bg-gold-500 transition-colors border border-white/20">
                    <service.icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h4 className="text-2xl font-bold text-white mb-2 font-serif">{service.title}</h4>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4 opacity-100 md:opacity-0 md:group-hover:opacity-100 transform md:translate-y-4 md:group-hover:translate-y-0 transition-all duration-300">
                    {service.description}
                  </p>
                  
                  <a href="#contact" className="text-gold-400 font-bold text-sm flex items-center gap-2 group-hover:text-white transition-colors">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
