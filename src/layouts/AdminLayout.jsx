import React from 'react';
import Sidebar from '../features/admin/components/Sidebar';
import AdminHeader from '../components/admin/AdminHeader';

export default function AdminLayout({ children }) {
    return (
        <div className="flex h-screen w-full bg-[#f8fafc] overflow-hidden">
            {/* Fixed Sidebar Layout */}
            <Sidebar />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                {/* Fixed Header */}
                <AdminHeader />

                {/* Scrollable Main Content */}
                <main className="flex-1 overflow-y-auto p-4 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
