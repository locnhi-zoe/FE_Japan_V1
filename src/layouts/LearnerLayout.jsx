import React, { useState, useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';

export default function LearnerLayout({ children }) {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [username, setUsername] = useState('Học viên');
    const [avatarLetters, setAvatarLetters] = useState('HV');

    useEffect(() => {
        const userStr = localStorage.getItem("user");
        if (userStr) {
            try {
                const userObj = JSON.parse(userStr);
                if (userObj.username) {
                    setUsername(userObj.username);
                    setAvatarLetters(userObj.username.substring(0, 2).toUpperCase());
                }
            } catch (e) {
                // ignore
            }
        }
    }, []);

    const handleLogout = () => {
        sessionStorage.removeItem('learnerToken');
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-[#fafafa] text-gray-800 font-sans flex flex-col">
            {/* Global Style overrides relative to the layout */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700&family=Noto+Serif+JP:wght@400;700&display=swap');
                .font-serif { font-family: 'Noto Serif JP', serif; }
                .font-sans { font-family: 'Noto Sans JP', sans-serif; }
            `}</style>

            {/* Topbar matching the template.html navbar when scrolled (white bg) */}
            <nav className="sticky top-0 w-full z-50 bg-white shadow-sm border-b border-gray-100 py-3">
                <div className="container mx-auto px-6 flex justify-between items-center">

                    {/* Logo Area */}
                    <div
                        className="text-xl font-bold tracking-widest text-black cursor-pointer flex items-center gap-2"
                        onClick={() => navigate('/learner/home')}
                    >
                        <svg viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-8 h-8">
                            <line x1="15" y1="30" x2="15" y2="30" />
                            <line x1="25" y1="22" x2="25" y2="38" />
                            <line x1="35" y1="15" x2="35" y2="45" />
                            <line x1="45" y1="5" x2="45" y2="55" />
                            <line x1="55" y1="10" x2="55" y2="50" />
                            <line x1="65" y1="20" x2="65" y2="40" />
                            <line x1="75" y1="28" x2="75" y2="32" />
                            <line x1="85" y1="30" x2="85" y2="30" />
                        </svg>
                        <span>KIKU</span>
                    </div>

                    {/* Nav Links */}
                    <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide text-gray-800">
                        <span onClick={() => navigate('/learner/home')} className="cursor-pointer hover:text-blue-600 transition-colors">TRANG CHỦ</span>
                        <span onClick={() => navigate('/learner/topics')} className="cursor-pointer hover:text-blue-600 transition-colors">BÀI HỌC</span>
                        <span onClick={() => navigate('/learner/vocabulary')} className="cursor-pointer hover:text-blue-600 transition-colors">TỪ VỰNG</span>
                        <span onClick={() => navigate('/learner/tests')} className="cursor-pointer hover:text-blue-600 transition-colors">THI THỬ</span>
                    </div>

                    {/* User Profile / Logout */}
                    <div className="relative">
                        <div
                            className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 px-3 py-1.5 rounded-md transition-colors border border-transparent hover:border-gray-200"
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            <span className="text-sm font-medium text-gray-700 hidden sm:block">{username}</span>
                            <div className="w-8 h-8 rounded-full bg-gray-200 flex flex-col items-center justify-center overflow-hidden border border-gray-300">
                                <span className="text-gray-500 font-bold text-xs uppercase">{avatarLetters}</span>
                            </div>
                        </div>

                        {/* Dropdown Menu */}
                        {menuOpen && (
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-100 z-50">
                                <div className="py-2">
                                    <div
                                        className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 cursor-pointer transition-colors"
                                        onClick={() => { setMenuOpen(false); /* navigate to profile if exists */ }}
                                    >
                                        Hồ sơ cá nhân
                                    </div>
                                    <div
                                        className="px-4 py-2 text-sm text-red-600 hover:bg-gray-50 cursor-pointer transition-colors border-t border-gray-100"
                                        onClick={handleLogout}
                                    >
                                        Đăng xuất
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </nav>

            {/* Main Outlet specific to Learner views */}
            <main className="flex-1 w-full relative">
                {children || <Outlet />}
            </main>

            {/* Simple Minimal Footer appended here to be universally visible in layout */}
            <footer className="bg-white border-t border-gray-200 py-6 text-center text-xs tracking-wider text-gray-400 mt-auto">
                © 2024 KIKU NIHONGO. All rights reserved.
            </footer>
        </div>
    );
}
