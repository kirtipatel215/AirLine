
'use client';
import React, { useState } from 'react';
import { X, Smartphone, Loader2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { store } from '@/lib/store';

export default function AuthModal() {
    const { isAuthModalOpen, closeAuth, login } = useAuth();
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);

    if (!isAuthModalOpen) return null;

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            // Mock Login: Try to find user or create dummy
            let { user } = store.loginWithPhone(phone);
            if (!user) {
                // Auto register for demo simplicity
                user = store.register({ name: 'New User', email: `${phone}@vedanco.com`, phone });
            }
            if (user) login(user);
            setLoading(false);
            closeAuth();
        }, 1000);
    };

    return (
        <div className="fixed inset-0 bg-black/70 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-sm p-8 relative shadow-2xl">
                <button onClick={closeAuth} className="absolute top-4 right-4 text-gray-400 hover:text-navy-900"><X className="w-5 h-5" /></button>
                <h2 className="text-2xl font-serif font-bold text-navy-900 text-center mb-6">Welcome to Vedanco</h2>
                <form onSubmit={handleLogin} className="space-y-4">
                    <div className="relative">
                        <Smartphone className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
                        <input 
                            type="tel" 
                            placeholder="Mobile Number" 
                            className="w-full border border-gray-300 bg-white p-3 pl-10 rounded-lg font-bold text-lg outline-none focus:border-gold-500"
                            value={phone}
                            onChange={e => setPhone(e.target.value)}
                            required
                        />
                    </div>
                    <button disabled={loading} className="w-full bg-navy-900 text-white py-3 rounded-lg font-bold hover:bg-navy-800 flex justify-center">
                        {loading ? <Loader2 className="animate-spin" /> : 'Continue'}
                    </button>
                </form>
            </div>
        </div>
    );
}
