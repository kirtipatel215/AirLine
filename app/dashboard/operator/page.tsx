
'use client';
import OperatorDashboard from '@/components/dashboard/OperatorDashboard';
import { useAuth } from '@/context/AuthContext';
import { useEffect } from 'react';

export default function OperatorPage() {
    const { user } = useAuth();
    
    useEffect(() => {
        if (user && user.role !== 'operator') window.location.href = '/';
    }, [user]);

    if (!user || user.role !== 'operator') return null;
    return <OperatorDashboard />;
}
