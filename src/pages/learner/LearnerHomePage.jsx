import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LearnerHomePage() {
    const navigate = useNavigate();
    const [username, setUsername] = useState('Học viên');

    useEffect(() => {
        const userStr = localStorage.getItem("user");
        if (userStr) {
            try {
                const userObj = JSON.parse(userStr);
                if (userObj.username) setUsername(userObj.username);
            } catch (e) {
                // ignore
            }
        }
    }, []);

    return (
        <div className="w-full" style={{ backgroundImage: 'linear-gradient(to right bottom, oklch(0.932 0.032 255.585) 0%, oklch(0.946 0.033 307.174) 100%)' }}>
            {/* Top Header Section */}
            <section className="bg-white border-b border-gray-200 py-12 px-6">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-serif mb-2 tracking-wider text-gray-900">
                            Chào mừng, {username}
                        </h1>
                        <p className="text-gray-400 text-sm tracking-widest uppercase">
                            Hãy tiếp tục hành trình chinh phục tiếng Nhật của bạn
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <div className="text-center bg-gray-50 px-6 py-4 border border-gray-100 rounded">
                            <div className="text-2xl font-bold font-mono text-gray-800">12</div>
                            <div className="text-xs text-gray-400 tracking-wider">NGÀY HỌC</div>
                        </div>
                        <div className="text-center bg-gray-50 px-6 py-4 border border-gray-100 rounded">
                            <div className="text-2xl font-bold font-mono text-gray-800">4.5<span className="text-sm font-sans tracking-normal font-medium">h</span></div>
                            <div className="text-xs text-gray-400 tracking-wider">THỜI GIAN</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Progress & Current Lesson */}
            <section className="py-16 px-6 max-w-6xl mx-auto">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left: Current Continue Lesson */}
                    <div className="lg:w-2/3">
                        <h2 className="text-2xl font-serif mb-2 tracking-wider text-gray-900">Bài Học Hiện Tại</h2>
                        <p className="text-gray-400 text-sm tracking-widest mb-8 uppercase">Continue Learning</p>

                        <div className="bg-white border border-gray-200 p-8 shadow-sm group hover:shadow-md transition-shadow relative overflow-hidden">
                            <div className="flex items-center gap-3 mb-4 relative z-10">
                                <span className="text-xs border border-gray-300 px-3 py-1 text-gray-600 tracking-wider">JLPT N4</span>
                                <span className="text-gray-500 font-mono text-sm">Bài Số 14</span>
                            </div>

                            <h3 className="text-2xl font-medium text-gray-800 mb-6 relative z-10">
                                Hỏi đường tại nhà ga Shinjuku
                            </h3>

                            <div className="mt-4 mb-8">
                                <div className="flex justify-between text-xs tracking-wider mb-2 text-gray-500 font-medium font-mono">
                                    <span>TIẾN ĐỘ</span>
                                    <span>65%</span>
                                </div>
                                <div className="w-full h-1 bg-gray-200">
                                    <div className="h-1 bg-blue-600" style={{ width: '65%' }}></div>
                                </div>
                            </div>

                            <button className="bg-[#262626] text-white px-8 py-3 text-xs tracking-widest font-bold hover:bg-black transition-colors relative z-10">
                                TIẾP TỤC HỌC
                            </button>

                            {/* Decorative muted background logo */}
                            <svg viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" className="absolute -right-10 -bottom-10 w-64 h-64 text-gray-50 opacity-50 pointer-events-none">
                                <line x1="15" y1="30" x2="15" y2="30" />
                                <line x1="25" y1="22" x2="25" y2="38" />
                                <line x1="35" y1="15" x2="35" y2="45" />
                                <line x1="45" y1="5" x2="45" y2="55" />
                                <line x1="55" y1="10" x2="55" y2="50" />
                                <line x1="65" y1="20" x2="65" y2="40" />
                                <line x1="75" y1="28" x2="75" y2="32" />
                            </svg>
                        </div>
                    </div>

                    {/* Right: Overall Progress Overview */}
                    <div className="lg:w-1/3">
                        <h2 className="text-2xl font-serif mb-2 tracking-wider text-gray-900">Tổng Quan</h2>
                        <p className="text-gray-400 text-sm tracking-widest mb-8 uppercase">Your Progress</p>

                        <div className="bg-white border border-gray-200 p-8 shadow-sm h-auto flex flex-col justify-center">
                            <div className="mb-8">
                                <p className="text-xs text-gray-500 tracking-wider mb-2">MỤC TIÊU HIỆN TẠI</p>
                                <div className="text-3xl font-bold font-serif text-blue-600">JLPT N4</div>
                            </div>

                            <div className="mb-6">
                                <div className="flex justify-between text-sm font-mono text-gray-700 mb-1">
                                    <span>Hoàn thành lộ trình</span>
                                    <span>45%</span>
                                </div>
                                <div className="w-full h-2 bg-gray-100 rounded-full">
                                    <div className="h-2 bg-blue-500 rounded-full" style={{ width: '45%' }}></div>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-100">
                                <div>
                                    <p className="text-xs text-gray-400 tracking-wider mb-1">BÀI HỌC</p>
                                    <p className="font-mono text-xl font-bold text-gray-800">28</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-400 tracking-wider mb-1">TỪ VỰNG</p>
                                    <p className="font-mono text-xl font-bold text-gray-800">145</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Daily Practice / Recommended List */}
            <section className="py-16 px-6 bg-white border-t border-b border-gray-100">
                <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16">
                    <div className="lg:w-1/3">
                        <h2 className="text-3xl font-serif mb-2 tracking-wider text-gray-900">Gợi Ý Hôm Nay</h2>
                        <p className="text-gray-400 text-sm tracking-widest mb-8 uppercase">Daily Practice</p>
                        <p className="text-sm md:text-base leading-loose text-gray-700 mb-8">
                            Duy trì thói quen nghe mỗi ngày. Dưới đây là các chủ đề hội thoại giao tiếp được gợi ý riêng cho bạn để luyện tập Shadowing.
                        </p>
                        <button className="border border-gray-800 text-gray-800 px-8 py-2 text-xs tracking-widest hover:bg-gray-100 transition-colors">
                            XEM TOÀN BỘ CHỦ ĐỀ
                        </button>
                    </div>

                    <div className="lg:w-2/3 flex flex-col justify-center">
                        <div className="flex flex-col md:flex-row md:items-center py-5 border-b border-gray-200 gap-4 md:gap-8 group cursor-pointer hover:bg-gray-100/50 transition-colors">
                            <div className="text-sm text-gray-500 w-20 shrink-0 font-mono hidden md:block">08 MINS</div>
                            <div className="w-24 shrink-0"><span className="text-xs border border-gray-300 px-3 py-1 text-gray-600 tracking-wider inline-block text-center w-full">Sơ cấp N5</span></div>
                            <div className="text-sm md:text-base text-gray-800 font-medium group-hover:text-blue-600 transition-colors flex-1">Gọi món cơ bản tại nhà hàng</div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity"><span className="text-2xl">▶</span></div>
                        </div>

                        <div className="flex flex-col md:flex-row md:items-center py-5 border-b border-gray-200 gap-4 md:gap-8 group cursor-pointer hover:bg-gray-100/50 transition-colors">
                            <div className="text-sm text-gray-500 w-20 shrink-0 font-mono hidden md:block">12 MINS</div>
                            <div className="w-24 shrink-0"><span className="text-xs border border-gray-300 px-3 py-1 text-gray-600 tracking-wider inline-block text-center w-full">Sơ cấp N4</span></div>
                            <div className="text-sm md:text-base text-gray-800 font-medium group-hover:text-blue-600 transition-colors flex-1">Hỏi về kế hoạch cuối tuần</div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity"><span className="text-2xl">▶</span></div>
                        </div>

                        <div className="flex flex-col md:flex-row md:items-center py-5 border-b border-gray-200 gap-4 md:gap-8 group cursor-pointer hover:bg-gray-100/50 transition-colors">
                            <div className="text-sm text-gray-500 w-20 shrink-0 font-mono hidden md:block">15 MINS</div>
                            <div className="w-24 shrink-0"><span className="text-xs border border-gray-300 px-3 py-1 text-gray-600 tracking-wider inline-block text-center w-full">Trung cấp N3</span></div>
                            <div className="text-sm md:text-base text-gray-800 font-medium group-hover:text-blue-600 transition-colors flex-1">Phỏng vấn xin việc (Keigo)</div>
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity"><span className="text-2xl">▶</span></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Gallery Grid */}
            <section className="py-24 px-4 max-w-6xl mx-auto">
                <div className="flex justify-between items-end mb-10 border-b pb-6">
                    <div>
                        <h2 className="text-2xl font-serif tracking-wider text-gray-900 mb-1">Khám Phá Phân Loại</h2>
                        <p className="text-gray-400 text-xs tracking-widest uppercase">Explore Categories</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {/* Category 1 */}
                    <div className="aspect-square bg-gray-200 overflow-hidden relative group cursor-pointer">
                        <img src="https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale hover:grayscale-0" alt="Giao Tiếp" />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 p-6 flex flex-col justify-end">
                            <h3 className="text-white font-bold tracking-widest text-lg">Đời Sống</h3>
                            <p className="text-gray-300 text-xs font-mono mt-1">24 Podcasts</p>
                        </div>
                    </div>
                    {/* Category 2 */}
                    <div className="aspect-square bg-gray-200 overflow-hidden relative group cursor-pointer">
                        <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale hover:grayscale-0" alt="Du Lịch" />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 p-6 flex flex-col justify-end">
                            <h3 className="text-white font-bold tracking-widest text-lg">Du Lịch</h3>
                            <p className="text-gray-300 text-xs font-mono mt-1">18 Podcasts</p>
                        </div>
                    </div>
                    {/* Category 3 */}
                    <div className="aspect-square bg-gray-200 overflow-hidden relative group cursor-pointer">
                        <img src="https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale hover:grayscale-0" alt="Công Sở" />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300 p-6 flex flex-col justify-end">
                            <h3 className="text-white font-bold tracking-widest text-lg">Công Sở</h3>
                            <p className="text-gray-300 text-xs font-mono mt-1">32 Podcasts</p>
                        </div>
                    </div>

                    {/* Dark Minimalist Promo Tile matching template style */}
                    <div className="aspect-square bg-[#1a1a1a] text-white p-6 flex flex-col justify-center items-center text-center cursor-pointer hover:bg-black transition-colors border border-gray-800">
                        <svg viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-12 h-12 mb-6 opacity-80">
                            <line x1="15" y1="30" x2="15" y2="30" />
                            <line x1="25" y1="22" x2="25" y2="38" />
                            <line x1="35" y1="15" x2="35" y2="45" />
                            <line x1="45" y1="5" x2="45" y2="55" />
                            <line x1="55" y1="10" x2="55" y2="50" />
                            <line x1="65" y1="20" x2="65" y2="40" />
                            <line x1="75" y1="28" x2="75" y2="32" />
                        </svg>
                        <p className="text-xs leading-loose font-medium tracking-widest text-gray-400">
                            Hơn 100+<br />
                            Chủ Đề Ẩn<br />
                            #ChoukaiMaster
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
