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
                            {/* Headset Icon replacing abstract logo to match login screen */}
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                                <path d="M12 1a9 9 0 0 0-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h3c1.66 0 3-1.34 3-3v-7a9 9 0 0 0-9-9z"></path>
                            </svg>
                            <span>NIHONGO</span>
                        </a>
                    </div>
                    <div className={`hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide transition-colors duration-300 ${textClasses}`}>
                        <a href="#about" className="hover:opacity-70 transition-opacity">VỀ CHÚNG TÔI</a>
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
                <div className="absolute inset-0 bg-cover bg-center z-0 bg-zoom-anim" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1920&q=80')" }}></div>
                <div className="absolute inset-0 bg-black/40 z-0"></div>

                <div className="relative z-10 flex flex-col items-center mt-16 px-4 text-center">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-24 h-24 md:w-32 md:h-32 mb-6 drop-shadow-lg opacity-90">
                        <path d="M12 1a9 9 0 0 0-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h3c1.66 0 3-1.34 3-3v-7a9 9 0 0 0-9-9z"></path>
                    </svg>
                    <h2 className="text-xl md:text-2xl font-light mb-4 tracking-[0.2em] drop-shadow-md">日本語を聴く</h2>
                    <h1 className="text-4xl md:text-6xl tracking-[0.1em] font-bold drop-shadow-lg mb-12">Luyện Nghe Tiếng Nhật</h1>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button onClick={() => navigate('/login')} className="bg-white text-gray-800 px-8 py-3 font-bold tracking-wider hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
                            <span className="text-xl">🎧</span> Bắt đầu hành trình
                        </button>
                        <button onClick={() => navigate('/register')} className="border border-white text-white px-8 py-3 tracking-wider hover:bg-white/10 transition-colors">
                            Đăng ký tài khoản
                        </button>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="py-24 px-6 max-w-4xl mx-auto flex flex-col items-center text-center">
                <h2 className="text-3xl md:text-4xl font-serif mb-4 tracking-wider text-gray-900">Về NIHONGO</h2>
                <span className="text-gray-400 text-sm tracking-widest mb-10 uppercase">About Us</span>

                <p className="text-sm md:text-base leading-loose text-gray-700 text-left md:text-center mb-10">
                    <strong>NIHONGO</strong> là nền tảng trực tuyến chuyên sâu giúp bạn cải thiện và làm chủ kỹ năng nghe hiểu tiếng Nhật (Choukai). <br /><br />
                    Cho dù bạn đang chuẩn bị cho kỳ thi năng lực tiếng Nhật (JLPT N5 - N1), luyện nghe giao tiếp trong công việc, hay chỉ đơn giản là muốn mở rộng vốn từ vựng song song với việc cải thiện khả năng nghe. Chúng tôi cung cấp lộ trình học đa dạng theo chủ đề, hệ thống đề thi thử tích hợp, cùng công cụ theo dõi tiến độ chi tiết, giúp việc học nghe không còn là rào cản.
                </p>
                <button onClick={() => navigate('/login')} className="border border-gray-800 text-gray-800 px-12 py-2 text-xs tracking-widest hover:bg-gray-100 transition-colors">
                    Bắt đầu hành trình
                </button>
            </section>

            {/* Features/News Section */}
            <section className="py-24 px-6 bg-[#fafafa]">
                <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16">
                    <div className="lg:w-1/3 flex flex-col gap-6">
                        <div>
                            <h2 className="text-3xl font-serif mb-2 tracking-wider">Hệ Thống Học</h2>
                            <p className="text-gray-400 text-sm tracking-widest uppercase">Key Features</p>
                        </div>
                        <div className="w-full aspect-square bg-gray-200 overflow-hidden relative shadow-sm">
                            <img src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=600&q=80" alt="Features Overview" className="w-full h-full object-cover" />
                        </div>
                    </div>

                    <div className="lg:w-2/3 flex flex-col justify-center border-t border-gray-200 mt-6 lg:mt-0">
                        <div className="py-6 border-b border-gray-200">
                            <div className="text-sm md:text-base text-gray-700 font-medium">Cung cấp bài nghe phân theo cấp độ chuẩn JLPT (N5-N1).</div>
                        </div>
                        <div className="py-6 border-b border-gray-200">
                            <div className="text-sm md:text-base text-gray-700 font-medium">100+ bài nghe đời sống, văn phòng, nhà hàng, du lịch,...</div>
                        </div>
                        <div className="py-6 border-b border-gray-200">
                            <div className="text-sm md:text-base text-gray-700 font-medium">Tích hợp từ vựng song song với bài luyện nghe Choukai.</div>
                        </div>
                        <div className="py-6 border-b border-gray-200">
                            <div className="text-sm md:text-base text-gray-700 font-medium">Kho đề thi thử phong phú với đáp án và giải thích chi tiết.</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Methodology Section */}
            <section id="method" className="py-24 px-6 max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2 w-full flex justify-center">
                        <img src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=600&q=80" alt="Learning Method" className="w-full max-w-md grayscale opacity-90 hover:grayscale-0 transition-all duration-700 object-cover aspect-square" />
                    </div>
                    <div className="md:w-1/2">
                        <h2 className="text-3xl md:text-4xl font-serif mb-2 tracking-wider text-gray-900">Phương Pháp</h2>
                        <p className="text-gray-400 text-sm tracking-widest mb-8 uppercase">Our Methodology</p>
                        <p className="text-sm md:text-base leading-loose text-gray-700 mb-8">
                            Thay vì nghe một cách thụ động, <strong>NIHONGO</strong> hướng dẫn bạn kết hợp giữa học <strong>Từ vựng</strong> và thực hành nghe qua các bài tập theo chủ đề.
                            Hệ thống kiểm tra trắc nghiệm được biên soạn bài bản để đo lường số điểm, tiến độ, giúp bạn bứt phá và kiểm soát quá trình ôn thi hiệu quả.
                        </p>
                        <ul className="mb-8 space-y-3 text-sm text-gray-600">
                            <li className="flex items-center gap-2">✔️ Bài giảng kết nối giữa Từ vựng và Nghe hiểu</li>
                            <li className="flex items-center gap-2">✔️ Ngân hàng câu hỏi trắc nghiệm liên tục cập nhật</li>
                            <li className="flex items-center gap-2">✔️ Hệ thống tự động phân tích và lưu kết quả bài làm</li>
                        </ul>
                        <button onClick={() => navigate('/login')} className="border border-gray-800 text-gray-800 px-12 py-2 text-xs tracking-widest hover:bg-gray-100 transition-colors">
                            Bắt đầu hành trình
                        </button>
                    </div>
                </div>
            </section>

            {/* Decorative Break */}
            <section className="h-[40vh] md:h-[50vh] w-full bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=1920&q=80')" }}>
            </section>

            {/* Gallery / Study Corner */}
            <section className="py-24 px-4 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
                        {[
                            "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80",
                            "https://images.unsplash.com/photo-1492571350019-22de08371fd3?auto=format&fit=crop&w=400&q=80",
                            "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=400&q=80",
                            "/japan_bridge.jpg",

                        ].map((src, idx) => (
                            <div key={idx} className="aspect-square bg-gray-200 overflow-hidden relative group">
                                <img src={src} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={`gallery-${idx}`} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-[#1a1a1a] text-[#a0a0a0] py-16 px-6 text-sm tracking-wider">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-12">
                    <div className="flex flex-col gap-6 md:w-1/3">
                        <div>
                            <div className="flex items-center gap-2 mb-6 text-white">
                                <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                                    <path d="M12 1a9 9 0 0 0-9 9v7c0 1.66 1.34 3 3 3h3v-8H5v-2c0-3.87 3.13-7 7-7s7 3.13 7 7v2h-4v8h3c1.66 0 3-1.34 3-3v-7a9 9 0 0 0-9-9z"></path>
                                </svg>
                                <span className="font-bold text-lg tracking-widest">NIHONGO</span>
                            </div>
                            <p className="mb-4 leading-relaxed text-xs">
                                Nền tảng luyện nghe và tự học tiếng Nhật số 1.<br />
                                Hệ thống toàn diện từ N5 đến N1.
                            </p>
                            <div className="grid grid-cols-[50px_1fr] gap-2 text-xs">
                                <span>Email</span><span className="text-white">support@nihongo.edu.vn</span>
                                <span>Hotline</span><span className="text-white">1900 8888</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 md:w-1/3 items-start md:items-center">
                        <a href="#about" className="hover:text-white transition-colors">VỀ CHÚNG TÔI</a>
                    </div>

                    <div className="flex flex-col items-start md:items-end gap-8 md:w-1/3">
                        <div className="flex gap-4 items-center">
                            <button className="border border-[#404040] rounded-full px-3 py-1 hover:text-white hover:border-white transition-colors text-xs font-medium">VN</button>
                            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 border border-[#404040] rounded-full px-4 py-1 hover:text-white hover:border-white transition-colors text-xs font-medium">
                                LÊN ĐẦU TRANG ⬆
                            </button>
                        </div>
                        <p className="text-xs mt-auto text-[#606060]">© 2026 NIHONGO APP. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
