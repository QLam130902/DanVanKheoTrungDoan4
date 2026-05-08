import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthService from '../services/auth.service';

const Header = () => {
  const [currentUser, setCurrentUser] = useState(undefined);
  const navigate = useNavigate();

  useEffect(() => {
    const user = AuthService.getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const logOut = () => {
    AuthService.logout();
    setCurrentUser(undefined);
    navigate("/login");
    window.location.reload();
  };

  const showLocalBoard = currentUser?.roles?.includes("ROLE_LOCAL");
  const showOfficerBoard = currentUser?.roles?.includes("ROLE_OFFICER");
  const showAdminBoard = currentUser?.roles?.includes("ROLE_ADMIN");

  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-white text-gray-800 py-2 px-4 text-xs md:text-sm flex justify-between items-center border-b border-gray-100 shadow-sm">
        <span className="font-medium text-gray-500">{new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        <div className="flex gap-4">
          {currentUser ? (
            <div className="flex gap-4 items-center">
              <span className="font-bold text-red-700 border-r pr-4 border-gray-200 uppercase tracking-tighter">Chào, {currentUser.fullName || currentUser.username}</span>
              <button onClick={logOut} className="hover:text-red-800 transition-colors cursor-pointer font-medium text-gray-600">Đăng xuất</button>
            </div>
          ) : (
            <Link to="/login" className="hover:text-red-700 transition-colors font-medium text-gray-600">Đăng nhập</Link>
          )}
          <a href="#" className="hover:text-red-700 transition-colors font-medium text-gray-600">Liên hệ</a>
        </div>
      </div>

      {/* Main Banner */}
      <div className="bg-red-700 text-white py-8 px-4 md:px-8 flex flex-col md:flex-row items-center justify-between border-b-4 border-yellow-500 relative overflow-hidden">
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        
        <div className="flex items-center gap-6 mb-6 md:mb-0 relative z-10">
          <div className="w-20 h-20 bg-white rounded-xl shadow-lg flex items-center justify-center text-red-700 font-black text-3xl transform -rotate-3 border-2 border-yellow-500">
            TĐ4
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-none mb-1">Dân vận khéo điện tử</h1>
            <p className="text-yellow-400 font-bold italic text-sm md:text-base tracking-wide">Trung đoàn bộ binh 4 - Sư đoàn bộ binh 5</p>
          </div>
        </div>
        <div className="text-center md:text-right relative z-10">
          <p className="text-xl md:text-2xl font-serif italic font-bold text-yellow-100 leading-tight">"Kiên cường bám trụ,<br className="hidden md:block" /> lẫy lừng chiến công"</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white shadow-xl sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-14">
          <ul className="flex gap-8 font-bold text-gray-800 uppercase text-xs md:text-sm h-full items-center">
            <li className="h-full flex items-center border-b-4 border-red-700 text-red-700 hover:text-red-700 cursor-pointer transition-all">
              <Link to="/">Trang chủ</Link>
            </li>
            <li className="hover:text-red-700 cursor-pointer transition-colors">Dân vận khéo</li>
            <li className="hover:text-red-700 cursor-pointer transition-colors">Tin tức</li>
            
            {(showOfficerBoard || showAdminBoard) && (
              <li className="hover:text-red-700 cursor-pointer transition-colors">
                <Link to="/create-post">Tạo bài viết</Link>
              </li>
            )}
          </ul>

          <div className="flex items-center gap-3">
            {showLocalBoard && (
              <Link to="/submit-request" className="bg-red-700 text-white text-[10px] md:text-xs px-5 py-2.5 rounded shadow-lg hover:bg-red-800 transition-all font-black uppercase tracking-tighter">
                Gửi yêu cầu hỗ trợ
              </Link>
            )}
            {showOfficerBoard && !showAdminBoard && (
              <Link to="/admin" className="bg-gray-800 text-white text-[10px] md:text-xs px-5 py-2.5 rounded shadow-lg hover:bg-black transition-all font-black uppercase tracking-tighter">
                Bản tin của tôi
              </Link>
            )}
            {showAdminBoard && (
              <Link to="/admin" className="bg-red-700 text-white text-[10px] md:text-xs px-5 py-2.5 rounded shadow-lg hover:bg-red-800 transition-all font-black uppercase tracking-tighter">
                Quản trị CMS
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
