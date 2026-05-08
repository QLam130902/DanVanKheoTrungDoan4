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

  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-white text-army-dark py-1 px-4 text-xs md:text-sm flex justify-between items-center border-b border-gray-100">
        <span>{new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        <div className="flex gap-4">
          {currentUser ? (
            <div className="flex gap-4 items-center">
              <span className="font-bold border-r pr-4 border-gray-200">Chào, {currentUser.fullName || currentUser.username}</span>
              <button onClick={logOut} className="hover:text-army-red transition-colors cursor-pointer">Đăng xuất</button>
            </div>
          ) : (
            <Link to="/login" className="hover:text-army-red transition-colors">Đăng nhập</Link>
          )}
          <a href="#" className="hover:text-army-red transition-colors">Liên hệ</a>
        </div>
      </div>



      {/* Main Banner */}
      <div className="bg-army-red text-white py-6 px-4 md:px-8 flex flex-col md:flex-row items-center justify-between border-b-4 border-army-gold">
        <div className="flex items-center gap-4 mb-4 md:mb-0">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-army-red font-bold text-2xl">
            TĐ4
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">Dân vận khéo điện tử</h1>
            <p className="text-army-gold font-medium italic">Trung đoàn bộ binh 4 - Sư đoàn bộ binh 5</p>
          </div>
        </div>
        <div className="text-center md:text-right">
          <p className="text-lg md:text-xl font-serif italic font-bold">"Kiên cường bám trụ, lẫy lừng chiến công"</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex flex-wrap gap-6 py-3 font-bold text-army-dark uppercase text-sm">
            <li className="hover:text-army-red cursor-pointer border-b-2 border-army-red">Trang chủ</li>
            <li className="hover:text-army-red cursor-pointer">Chính trị</li>
            <li className="hover:text-army-red cursor-pointer">Quân sự</li>
            <li className="hover:text-army-red cursor-pointer">Dân vận khéo</li>
            <li className="hover:text-army-red cursor-pointer">Hỗ trợ địa phương</li>
            <li className="hover:text-army-red cursor-pointer">Video</li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
