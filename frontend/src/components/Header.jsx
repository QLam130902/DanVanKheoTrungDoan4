import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import AuthService from '../services/auth.service';
import { formatDateTimeVN } from '../utils/dateFormatter';

const Header = () => {
  const [currentUser, setCurrentUser] = useState(undefined);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
      {/* Khối Logo ở trên cùng */}
      <div className="bg-white py-2 px-4 md:px-8 max-w-7xl mx-auto flex flex-col items-end relative">
        <div className="w-full flex justify-center">
          <Link to="/" className="w-[50%] md:w-[50%] flex justify-center">
            <img src="/logo-header.png" alt="Dân vận khéo điện tử Trung đoàn 4" className="w-full h-auto object-contain drop-shadow-sm" />
          </Link>
        </div>

        {/* Ngày tháng */}
        <div className="font-medium text-gray-500 text-xs md:text-sm">
          {formatDateTimeVN(undefined, true)}
        </div>
      </div>

      {/* Thanh Top-bar (Navigation + User Menu) */}
      <nav className="bg-red-700 shadow-xl sticky top-0 z-50 border-b-4 border-yellow-500">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-10">

          {/* Trái: Menu chính */}
          <ul className="flex gap-6 md:gap-8 font-bold text-white uppercase text-xs md:text-sm h-full items-center">
            <li className="h-full flex items-center border-b-4 border-yellow-400 text-yellow-400 cursor-pointer transition-all">
              <Link to="/">Trang chủ</Link>
            </li>
            <li className="hover:text-yellow-400 cursor-pointer transition-colors">Dân vận khéo</li>
            <li className="hover:text-yellow-400 cursor-pointer transition-colors">Tin tức</li>
          </ul>

          {/* Phải: Chào Admin + Menu */}
          <div className="flex items-center gap-4">
            {currentUser ? (
              <div className="flex gap-3 items-center relative">
                <span className="font-bold text-white pr-2 uppercase tracking-tighter hidden md:block">Chào, {currentUser.fullName || currentUser.username}</span>
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="p-1.5 hover:bg-red-800 rounded transition-colors border border-red-600/50"
                  title="Menu chức năng"
                >
                  <Menu size={18} className="text-white" />
                </button>

                {/* Dropdown Menu */}
                {isMenuOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-100 rounded-lg shadow-xl py-2 z-50 overflow-hidden text-gray-800">
                    {(showOfficerBoard || showAdminBoard) && (
                      <>
                        <Link to="/create-post" className="block px-4 py-2.5 text-sm font-medium hover:bg-gray-50 hover:text-red-700 transition-colors">Thêm bài viết</Link>
                        <Link to="/admin" className="block px-4 py-2.5 text-sm font-medium hover:bg-gray-50 hover:text-red-700 transition-colors">Trang quản trị</Link>
                        <div className="border-t border-gray-100 my-1"></div>
                      </>
                    )}
                    <button onClick={logOut} className="w-full text-left px-4 py-2.5 text-sm font-medium hover:bg-gray-50 hover:text-red-700 transition-colors">Đăng xuất</button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex gap-4">
                <Link to="/login" className="text-white hover:text-yellow-400 transition-colors font-bold uppercase tracking-wider text-xs md:text-sm">Đăng nhập</Link>
                <a href="#" className="text-white hover:text-yellow-400 transition-colors font-bold uppercase tracking-wider text-xs md:text-sm hidden md:block">Liên hệ</a>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
