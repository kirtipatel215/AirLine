
'use client';
import React, { useState, useEffect } from 'react';
import { Plane, Menu, X, User as UserIcon, LogOut, LayoutDashboard, Briefcase } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const { user, logout, openAuth } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Hide Navbar on Dashboards
  if (pathname?.startsWith('/dashboard')) return null;

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-navy-900 shadow-lg py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.location.href = '/'}>
          <div className="bg-gold-500 p-2 rounded-lg"><Plane className="text-navy-900 w-6 h-6 transform -rotate-12" /></div>
          <span className="text-2xl font-serif font-bold tracking-wide text-white leading-none">VEDANCO<span className="text-gold-500">AIR</span></span>
        </div>

        <div className="hidden md:flex items-center space-x-8">
          {['Home', 'Services', 'Fleet', 'About'].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-gray-300 hover:text-white font-medium transition-colors text-sm uppercase tracking-wide">{link}</a>
          ))}
          {user ? (
            <div className="flex items-center gap-4">
               <button onClick={() => window.location.href = user.role === 'admin' ? '/dashboard/admin' : user.role === 'operator' ? '/dashboard/operator' : '/dashboard/customer'} className="text-white hover:text-gold-500 font-bold text-sm">Dashboard</button>
               <button onClick={logout} className="text-red-400 hover:text-red-300 font-bold text-sm">Logout</button>
            </div>
          ) : (
            <button onClick={openAuth} className="text-white hover:text-gold-400 font-bold text-sm uppercase tracking-wide transition-colors border-l border-white/20 pl-6">Log In / Register</button>
          )}
        </div>

        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-white p-2">
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-navy-900 border-t border-white/10 p-6 space-y-4">
            {['Home', 'Services', 'Fleet', 'About'].map((link) => (
                <a key={link} href={`#${link.toLowerCase()}`} className="block text-gray-300 hover:text-white font-medium py-2">{link}</a>
            ))}
            {user ? (
                <button onClick={logout} className="block text-red-400 font-bold py-2">Logout</button>
            ) : (
                <button onClick={openAuth} className="block text-gold-500 font-bold py-2">Login</button>
            )}
        </div>
      )}
    </nav>
  );
}
