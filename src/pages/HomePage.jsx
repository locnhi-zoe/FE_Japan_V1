import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
    const navigate = useNavigate();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Helper classes based on scroll state
    const navClasses = scrolled
        ? 'bg-white shadow-sm py-3 text-black'
        : 'bg-transparent py-6 text-white';

    const textClasses = scrolled ? 'text-gray-800' : 'text-white';

    const loginBtnClasses = scrolled
        ? 'bg-[#2d2d2d] text-white border-[#2d2d2d]'
        : 'border-white text-white hover:bg-white/10';

    return (
        <div className="text-gray-800 antialiased bg-white font-sans">
            {/* Global Styles injected contextually or via a global CSS file */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700&family=Noto+Serif+JP:wght@400;700&display=swap');
                .font-serif { font-family: 'Noto Serif JP', serif; }
                .font-sans { font-family: 'Noto Sans JP', sans-serif; }
                @keyframes zoomInOut {
                    0% { transform: scale(1.02); }
                    100% { transform: scale(1.1); }
                }
                .bg-zoom-anim { animation: zoomInOut 20s ease-in-out infinite alternate; }
            `}</style>

            {/* Navigation Bar */}
            <nav className={`fixed w-full z-50 transition-all duration-300 ${navClasses}`}>
                <div className="container mx-auto px-6 flex justify-between items-center">
                    <div className={`text-xl font-bold tracking-widest transition-colors duration-300 ${scrolled ? 'text-black' : 'text-white'}`}>
                        <a href="#" className="flex items-center gap-2">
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
                        </a>
                    </div>
                    <div className={`hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide transition-colors duration-300 ${textClasses}`}>
                        <a href="#about" className="hover:opacity-70 transition-opacity">GIỚI THIỆU</a>
                        <a href="#levels" className="hover:opacity-70 transition-opacity">TRÌNH ĐỘ ▾</a>
                        <a href="#podcast" className="hover:opacity-70 transition-opacity">PODCAST</a>
                        <a href="#test" className="hover:opacity-70 transition-opacity">THI THỬ JLPT</a>
                        <a href="#blog" className="hover:opacity-70 transition-opacity">GÓC HỌC TẬP</a>
                        <button
                            onClick={() => navigate('/login')}
                            className={`border rounded-full px-5 py-1.5 transition-colors duration-300 ${loginBtnClasses}`}
                        >
                            Đăng Nhập
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="relative h-screen w-full flex flex-col items-center justify-center text-white overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center z-0 bg-zoom-anim" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1920&q=80')" }}></div>
                <div className="absolute inset-0 bg-black/40 z-0"></div>

                <div className="relative z-10 flex flex-col items-center mt-16 px-4 text-center">
                    <svg viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-24 h-24 md:w-32 md:h-32 mb-6 drop-shadow-lg">
                        <line x1="15" y1="30" x2="15" y2="30" />
                        <line x1="25" y1="22" x2="25" y2="38" />
                        <line x1="35" y1="15" x2="35" y2="45" />
                        <line x1="45" y1="5" x2="45" y2="55" />
                        <line x1="55" y1="10" x2="55" y2="50" />
                        <line x1="65" y1="20" x2="65" y2="40" />
                        <line x1="75" y1="28" x2="75" y2="32" />
                        <line x1="85" y1="30" x2="85" y2="30" />
                    </svg>
                    <h2 className="text-xl md:text-2xl font-light mb-4 tracking-[0.2em] drop-shadow-md">日本語を聴く</h2>
                    <h1 className="text-4xl md:text-6xl tracking-[0.1em] font-bold drop-shadow-lg mb-12">Luyện Nghe Tiếng Nhật</h1>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="bg-white text-gray-800 px-8 py-3 font-bold tracking-wider hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                            <span className="text-xl">🎧</span> HỌC NGAY MIỄN PHÍ
                        </button>
                        <button className="border border-white text-white px-8 py-3 tracking-wider hover:bg-white/10 transition-colors">
                            KIỂM TRA TRÌNH ĐỘ
                        </button>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-24 px-6 max-w-4xl mx-auto flex flex-col items-center text-center">
                <h2 className="text-3xl md:text-4xl font-serif mb-4 tracking-wider text-gray-900">Về KIKU</h2>
                <span className="text-gray-400 text-sm tracking-widest mb-10 uppercase">About Us</span>

                <p className="text-sm md:text-base leading-loose text-gray-700 text-left md:text-center mb-10">
                    <strong>KIKU</strong> là nền tảng trực tuyến chuyên sâu giúp bạn cải thiện và làm chủ kỹ năng nghe hiểu tiếng Nhật (Choukai). <br /><br />
                    Cho dù bạn đang chuẩn bị cho kỳ thi năng lực tiếng Nhật (JLPT N5 - N1), luyện nghe giao tiếp trong công việc, hay chỉ đơn giản là muốn nghe hiểu Anime/Drama mà không cần phụ đề. Chúng tôi cung cấp kho dữ liệu âm thanh khổng lồ được thu âm bởi 100% người bản xứ, đi kèm Transcript song ngữ thông minh, tính năng lặp câu và điều chỉnh tốc độ, giúp việc học nghe trở nên dễ dàng và hiệu quả hơn bao giờ hết.
                </p>
                <button className="border border-gray-800 text-gray-800 px-12 py-2 text-xs tracking-widest hover:bg-gray-100 transition-colors">
                    TÌM HIỂU LỘ TRÌNH
                </button>
            </section>

            {/* Notice/News Section */}
            <section className="py-24 px-6 bg-[#fafafa]">
                <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-16">
                    <div className="lg:w-1/3">
                        <h2 className="text-3xl font-serif mb-2 tracking-wider">Cập Nhật</h2>
                        <p className="text-gray-400 text-sm tracking-widest mb-8 uppercase">Latest News</p>
                        <div className="w-full aspect-[4/3] bg-gray-200 overflow-hidden relative">
                            <img src="https://images.unsplash.com/photo-1589903308904-1010c2294145?auto=format&fit=crop&w=600&q=80" alt="Listening" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/10"></div>
                        </div>
                    </div>

                    <div className="lg:w-2/3 flex flex-col justify-center">
                        <div className="flex flex-col md:flex-row md:items-center py-5 border-b border-gray-200 gap-4 md:gap-8 group cursor-pointer hover:bg-gray-100/50 transition-colors">
                            <div className="text-sm text-gray-500 w-24 shrink-0 font-mono">2024.03.09</div>
                            <div className="w-24 shrink-0"><span className="text-xs border border-gray-300 px-3 py-1 text-gray-600 tracking-wider inline-block text-center w-full">Podcast</span></div>
                            <div className="text-sm md:text-base text-gray-800 font-medium group-hover:text-blue-600 transition-colors">Tập 45: Văn hóa làm việc tại công ty Nhật Bản (N3)</div>
                        </div>
                        <div className="flex flex-col md:flex-row md:items-center py-5 border-b border-gray-200 gap-4 md:gap-8 group cursor-pointer hover:bg-gray-100/50 transition-colors">
                            <div className="text-sm text-gray-500 w-24 shrink-0 font-mono">2024.03.05</div>
                            <div className="w-24 shrink-0"><span className="text-xs border border-gray-300 px-3 py-1 text-gray-600 tracking-wider inline-block text-center w-full">Bài học mới</span></div>
                            <div className="text-sm md:text-base text-gray-800 font-medium group-hover:text-blue-600 transition-colors">Cập nhật 50 đoạn hội thoại giao tiếp sơ cấp N5 - N4</div>
                        </div>
                        <div className="flex flex-col md:flex-row md:items-center py-5 border-b border-gray-200 gap-4 md:gap-8 group cursor-pointer hover:bg-gray-100/50 transition-colors">
                            <div className="text-sm text-gray-500 w-24 shrink-0 font-mono">2024.02.28</div>
                            <div className="w-24 shrink-0"><span className="text-xs border border-gray-300 px-3 py-1 text-gray-600 tracking-wider inline-block text-center w-full">Sự kiện</span></div>
                            <div className="text-sm md:text-base text-gray-800 font-medium group-hover:text-blue-600 transition-colors">Khai giảng thử thách luyện nghe 30 ngày (Miễn phí)</div>
                        </div>
                        <div className="flex flex-col md:flex-row md:items-center py-5 border-b border-gray-200 gap-4 md:gap-8 group cursor-pointer hover:bg-gray-100/50 transition-colors">
                            <div className="text-sm text-gray-500 w-24 shrink-0 font-mono">2024.02.15</div>
                            <div className="w-24 shrink-0"><span className="text-xs border border-gray-300 px-3 py-1 text-gray-600 tracking-wider inline-block text-center w-full">JLPT</span></div>
                            <div className="text-sm md:text-base text-gray-800 font-medium group-hover:text-blue-600 transition-colors">Tổng hợp đề thi thử nghe hiểu Choukai tháng 12/2023</div>
                        </div>

                        <div className="mt-8">
                            <a href="#" className="text-sm border-b border-gray-800 pb-1 hover:text-gray-500 hover:border-gray-500 transition-colors">Xem tất cả thông báo</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Methodology Section */}
            <section id="method" className="py-24 px-6 max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2 w-full flex justify-center">
                        <img src="https://images.unsplash.com/photo-1543269664-56d74c622cc4?auto=format&fit=crop&w=600&q=80" alt="Learning Method" className="w-full max-w-md grayscale opacity-90 hover:grayscale-0 transition-all duration-700 object-cover aspect-square" />
                    </div>
                    <div className="md:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-serif mb-2 tracking-wider text-gray-900">Phương Pháp</h2>
                        <p className="text-gray-400 text-sm tracking-widest mb-8 uppercase">Our Methodology</p>
                        <p className="text-sm md:text-base leading-loose text-gray-700 mb-8">
                            Thay vì nghe một cách thụ động, KIKU áp dụng phương pháp <strong>Shadowing (Nói đuổi)</strong> và <strong>Dictation (Nghe chép chính tả)</strong>.
                            Mỗi bài nghe đều được tích hợp công cụ ẩn/hiện Furigana, dịch nghĩa từng câu và từ vựng trọng tâm.
                            Bạn có thể lặp lại một câu thoại với chỉ 1 click chuột cho đến khi hoàn toàn nắm bắt được ngữ điệu.
                        </p>
                        <ul className="mb-8 space-y-3 text-sm text-gray-600">
                            <li className="flex items-center gap-2">✔️ Audio chuẩn giọng Tokyo bản xứ</li>
                            <li className="flex items-center gap-2">✔️ Transcript song ngữ Nhật - Việt chi tiết</li>
                            <li className="flex items-center gap-2">✔️ Hệ thống theo dõi tiến độ học tập mỗi ngày</li>
                        </ul>
                        <button className="border border-gray-800 text-gray-800 px-12 py-2 text-xs tracking-widest hover:bg-gray-100 transition-colors">
                            HỌC THỬ MIỄN PHÍ
                        </button>
                    </div>
                </div>
            </section>

            {/* Decorative Break */}
            <section className="h-[40vh] md:h-[50vh] w-full bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1490730141103-6cac27aaab94?auto=format&fit=crop&w=1920&q=80')" }}>
            </section>

            {/* Gallery / Study Corner */}
            <section className="py-24 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="flex justify-between items-center mb-10 border-b pb-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-800">
                                🎧
                            </div>
                            <div>
                                <h3 className="font-bold text-sm tracking-widest uppercase">Góc Học Tập KIKU</h3>
                                <p className="text-xs text-gray-500">@kiku.nihongo</p>
                            </div>
                        </div>
                        <button className="bg-[#262626] text-white px-6 py-2 text-xs font-bold hover:bg-black transition-colors flex items-center gap-2">
                            📸 FOLLOW US
                        </button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
                        {[
                            "https://images.unsplash.com/photo-1528164344705-47542687000d?auto=format&fit=crop&w=400&q=80",
                            "https://images.unsplash.com/photo-1516383274235-5f42d6c6426d?auto=format&fit=crop&w=400&q=80",
                            "https://images.unsplash.com/photo-1473186578172-c141e6798cf4?auto=format&fit=crop&w=400&q=80",
                            "https://images.unsplash.com/photo-1557053964-937650ddbfce?auto=format&fit=crop&w=400&q=80",
                            "https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?auto=format&fit=crop&w=400&q=80",
                            "https://images.unsplash.com/photo-1493997181344-711f5970dcb3?auto=format&fit=crop&w=400&q=80",
                            "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=400&q=80"
                        ].map((src, idx) => (
                            <div key={idx} className="aspect-square bg-gray-200 overflow-hidden relative group cursor-pointer">
                                <img src={src} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={`gallery-${idx}`} />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                                    <span className="text-white text-3xl opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-300">▶</span>
                                </div>
                            </div>
                        ))}
                        {/* Promo Tile */}
                        <div className="aspect-square bg-[#1e2a33] text-white p-6 flex flex-col justify-center items-center text-center cursor-pointer hover:bg-[#151f26] transition-colors">
                            <span className="text-4xl mb-4 opacity-80">🎧</span>
                            <p className="text-sm leading-loose font-medium">
                                Podcast Đời Sống<br />
                                #LuyenNgheN3<br />
                                #Shadowing<br />
                                #KikuNihongo
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-[#1a1a1a] text-[#a0a0a0] py-16 px-6 text-sm tracking-wider">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-12">
                    <div className="flex flex-col gap-6 md:w-1/3">
                        <div>
                            <div className="flex items-center gap-2 mb-6 text-white">
                                <svg viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-6 h-6">
                                    <line x1="15" y1="30" x2="15" y2="30" />
                                    <line x1="25" y1="22" x2="25" y2="38" />
                                    <line x1="35" y1="15" x2="35" y2="45" />
                                    <line x1="45" y1="5" x2="45" y2="55" />
                                    <line x1="55" y1="10" x2="55" y2="50" />
                                    <line x1="65" y1="20" x2="65" y2="40" />
                                    <line x1="75" y1="28" x2="75" y2="32" />
                                    <line x1="85" y1="30" x2="85" y2="30" />
                                </svg>
                                <span className="font-bold text-lg tracking-widest">KIKU</span>
                            </div>
                            <p className="mb-4 leading-relaxed text-xs">
                                Nền tảng luyện nghe tiếng Nhật trực tuyến hàng đầu.<br />
                                Giúp bạn chinh phục JLPT và tự tin giao tiếp thực tế.
                            </p>
                            <div className="grid grid-cols-[50px_1fr] gap-2 text-xs">
                                <span>Email</span><span className="text-white">support@kiku.edu.vn</span>
                                <span>Hotline</span><span className="text-white">1900 8888</span>
                            </div>
                        </div>
                        <button className="border border-[#404040] text-[#a0a0a0] px-8 py-2 w-fit text-xs hover:border-white hover:text-white hover:bg-white/5 transition-colors">
                            HỖ TRỢ HỌC VIÊN
                        </button>
                    </div>

                    <div className="flex flex-col gap-4 md:w-1/3 items-start md:items-center">
                        <a href="#about" className="hover:text-white transition-colors">GIỚI THIỆU</a>
                        <div className="flex flex-col items-start md:items-center gap-2">
                            <span className="text-white cursor-default">TRÌNH ĐỘ JLPT</span>
                            <div className="flex gap-4 text-xs text-[#707070]">
                                <a href="#" className="hover:text-white transition-colors">N5-N4</a>
                                <a href="#" className="hover:text-white transition-colors">N3</a>
                                <a href="#" className="hover:text-white transition-colors">N2-N1</a>
                            </div>
                        </div>
                        <a href="#podcast" className="hover:text-white transition-colors">PODCAST TIẾNG NHẬT</a>
                        <a href="#test" className="hover:text-white transition-colors">ĐỀ THI THỬ CHOUKAI</a>
                        <a href="#blog" className="hover:text-white transition-colors">GÓC CHIA SẺ</a>
                    </div>

                    <div className="flex flex-col items-start md:items-end gap-8 md:w-1/3">
                        <div className="flex gap-4 items-center">
                            <button className="border border-[#404040] rounded-full px-3 py-1 hover:text-white hover:border-white transition-colors text-xs font-medium">VN</button>
                            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 border border-[#404040] rounded-full px-4 py-1 hover:text-white hover:border-white transition-colors text-xs font-medium">
                                LÊN ĐẦU TRANG ⬆
                            </button>
                        </div>
                        <p className="text-xs mt-auto text-[#606060]">© 2024 KIKU NIHONGO. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
