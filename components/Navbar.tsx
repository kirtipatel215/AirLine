
import React, { useState, useEffect } from 'react';
import { Plane, Menu, X, User as UserIcon, LogOut, LayoutDashboard, Briefcase, UserCheck } from 'lucide-react';
import { User, UserRole } from '../types';

interface NavbarProps {
  onNavigate: (view: string) => void;
  currentUser: User | null;
  onLogout: () => void;
  onOpenAuth: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentUser, onLogout, onOpenAuth }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const isAdmin = currentUser?.role === UserRole.ADMIN;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [currentUser]);

  // Updated links to use Section IDs
  const navLinks = [
    { name: 'Home', sectionId: 'home' },
    { name: 'Services', sectionId: 'services' },
    { name: 'Fleet', sectionId: 'fleet' },
    { name: 'About', sectionId: 'about' },
  ];

  const handleNavClick = (view: string) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
    setShowProfileMenu(false);
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
        // Element exists (we are on landing page)
        element.scrollIntoView({ behavior: 'smooth' });
    } else {
        // We are on a dashboard or other view
        onNavigate('landing');
        // Wait for render then scroll
        setTimeout(() => {
            const el = document.getElementById(sectionId);
            el?.scrollIntoView({ behavior: 'smooth' });
        }, 300);
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled || isAdmin
        ? 'bg-navy-900 shadow-lg py-4' 
        : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
            className="flex items-center space-x-2 cursor-pointer" 
            onClick={() => isAdmin ? handleNavClick('admin-dashboard') : scrollToSection('home')}
        >
          <div className="bg-gold-500 p-2 rounded-lg">
            <Plane className="text-navy-900 w-6 h-6 transform -rotate-12" />
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-serif font-bold tracking-wide text-white leading-none">
                VEDANCO<span className="text-gold-500">AIR</span>
            </span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {!isAdmin && navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.sectionId)}
              className="text-gray-300 hover:text-white font-medium transition-colors text-sm uppercase tracking-wide"
            >
              {link.name}
            </button>
          ))}

          {currentUser ? (
            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-3 text-white hover:text-gold-400 transition-colors border border-white/10 px-3 py-1.5 rounded-full hover:bg-white/5"
              >
                <div className="w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center text-navy-900 font-bold">
                  {currentUser.name.charAt(0)}
                </div>
                <span className="text-sm font-medium pr-1">{currentUser.name.split(' ')[0]}</span>
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-3 w-60 bg-white rounded-xl shadow-xl py-2 text-navy-900 animate-fade-in border border-gray-100 overflow-hidden">
                  <div className="px-5 py-3 border-b border-gray-100 bg-gray-50">
                      <p className="font-bold text-sm truncate text-navy-900">
                          {currentUser.phone ? `+91 ${currentUser.phone}` : currentUser.email}
                      </p>
                  </div>
                  
                  {currentUser.role === UserRole.OPERATOR && (
                      <button 
                        onClick={() => handleNavClick('operator-dashboard')}
                        className="w-full text-left px-5 py-3 hover:bg-gray-50 flex items-center gap-3 text-navy-700 font-medium transition-colors"
                      >
                        <Briefcase className="w-4 h-4 text-gold-500" /> Operator Portal
                      </button>
                  )}

                  {!isAdmin && (
                    <button 
                        onClick={() => handleNavClick('customer-dashboard')}
                        className="w-full text-left px-5 py-3 hover:bg-gray-50 flex items-center gap-3 text-navy-700 font-medium transition-colors"
                    >
                        <UserIcon className="w-4 h-4 text-gold-500" /> Traveler Dashboard
                    </button>
                  )}

                   {currentUser.role === UserRole.ADMIN && (
                      <button 
                        onClick={() => handleNavClick('admin-dashboard')}
                        className="w-full text-left px-5 py-3 hover:bg-gray-50 flex items-center gap-3 text-purple-600 font-medium transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4" /> Admin Panel
                      </button>
                  )}

                  <div className="border-t border-gray-100 mt-2">
                    <button 
                        onClick={() => {
                            onLogout();
                            setShowProfileMenu(false);
                            onNavigate('landing');
                        }}
                        className="w-full text-left px-5 py-3 hover:bg-red-50 text-red-600 flex items-center gap-3 font-medium transition-colors"
                    >
                        <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-4 pl-4 border-l border-white/10">
                 <button
                    onClick={() => { onOpenAuth(); }}
                    className="text-white hover:text-gold-400 font-bold text-sm uppercase tracking-wide transition-colors"
                >
                    Log In / Register
                </button>
            </div>
           
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white p-2">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-navy-900 border-t border-white/10 animate-fade-in shadow-xl">
          <div className="flex flex-col p-6 space-y-4 pb-12">
            {!isAdmin && navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.sectionId)}
                className="text-left text-gray-300 hover:text-white font-medium py-3 border-b border-white/5 text-sm uppercase tracking-wider"
              >
                {link.name}
              </button>
            ))}
            
            {currentUser ? (
                 <div className="pt-6 space-y-4">
                    <p className="text-gold-500 text-xs uppercase font-bold tracking-widest mb-2">My Account</p>
                    
                    {currentUser.role === UserRole.OPERATOR && (
                         <button onClick={() => handleNavClick('operator-dashboard')} className="w-full text-left text-white font-bold py-4 bg-white/5 px-4 rounded-xl flex items-center gap-3">
                             <Briefcase className="w-4 h-4 text-gold-500" /> Operator Dashboard
                         </button>
                    )}

                    {!isAdmin && (
                        <button onClick={() => handleNavClick('customer-dashboard')} className="w-full text-left text-white font-bold py-4 bg-white/5 px-4 rounded-xl flex items-center gap-3">
                            <UserIcon className="w-4 h-4 text-gold-500" /> Traveler Dashboard
                        </button>
                    )}

                    {isAdmin && (
                        <button onClick={() => handleNavClick('admin-dashboard')} className="w-full text-left text-white font-bold py-4 bg-white/5 px-4 rounded-xl flex items-center gap-3">
                            <LayoutDashboard className="w-4 h-4 text-gold-500" /> Admin Panel
                        </button>
                    )}
                    
                    <button onClick={onLogout} className="text-left text-red-400 py-4 flex items-center gap-3 px-4">
                        <LogOut className="w-4 h-4" /> Logout
                    </button>
                 </div>
            ) : (
                <div className="grid grid-cols-2 gap-4 mt-6">
                    <button onClick={() => { onOpenAuth(); setIsMobileMenuOpen(false); }} className="text-white border border-white/20 font-bold py-3 rounded-lg hover:bg-white/10">
                        LOGIN
                    </button>
                    <button onClick={() => { onOpenAuth(); setIsMobileMenuOpen(false); }} className="bg-gold-500 text-white font-bold py-3 rounded-lg hover:bg-gold-600">
                        REGISTER
                    </button>
                </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
