import React from 'react';
import { Link } from 'react-router-dom';
import AuthService from '../services/auth.service';
import { LayoutDashboard, PlusCircle, Users, LogOut, Home, Settings } from 'lucide-react';

const AdminSidebar = () => {
  const currentUser = AuthService.getCurrentUser();
  const isAdmin = currentUser?.roles.includes('ROLE_ADMIN');

  return (
    <div className="w-72 bg-gray-900 h-screen sticky top-0 text-white p-8 flex flex-col shadow-2xl shrink-0">
      <div className="flex items-center gap-4 mb-12">
        <div className="w-12 h-12 bg-red-700 rounded-xl flex items-center justify-center font-black text-xl shadow-lg shadow-red-900/50 transform -rotate-6 border border-red-500">TĐ4</div>
        <div>
          <h2 className="font-black text-base uppercase tracking-tighter">Bản tin</h2>
          <p className="text-[10px] text-yellow-500 uppercase font-black tracking-widest opacity-80">
            {isAdmin ? "Quản trị viên" : "Cán bộ tác nghiệp"}
          </p>
        </div>
      </div>
      
      <nav className="flex-grow space-y-2">
        <Link to="/" className="flex items-center gap-4 text-gray-400 hover:text-white hover:bg-white/5 p-4 rounded-xl transition-all">
          <Home size={20} />
          <span className="font-black text-xs uppercase tracking-tighter">Về trang chủ</span>
        </Link>

        <Link to="/admin" className="flex items-center gap-4 text-white bg-red-700 p-4 rounded-xl shadow-lg shadow-red-900/20 transition-all">
          <LayoutDashboard size={20} />
          <span className="font-black text-xs uppercase tracking-tighter">Bản tin của tôi</span>
        </Link>

        <Link to="/create-post" className="flex items-center gap-4 text-gray-400 hover:text-white hover:bg-white/5 p-4 rounded-xl transition-all">
          <PlusCircle size={20} />
          <span className="font-black text-xs uppercase tracking-tighter">Viết bài mới</span>
        </Link>

        {isAdmin && (
          <Link to="/admin-dashboard" className="flex items-center gap-4 text-yellow-500 hover:text-yellow-400 hover:bg-white/5 p-4 rounded-xl transition-all border border-yellow-500/20">
            <Settings size={20} />
            <span className="font-black text-xs uppercase tracking-tighter">Quản trị hệ thống</span>
          </Link>
        )}

        <div className="flex items-center gap-4 text-gray-500 hover:text-white hover:bg-white/5 p-4 rounded-xl cursor-pointer transition-all opacity-50">
          <Users size={20} />
          <span className="font-black text-xs uppercase tracking-tighter">Yêu cầu dân vận</span>
        </div>
      </nav>

      <div className="mt-auto pt-8 border-t border-white/5">
        <button 
          onClick={() => { AuthService.logout(); window.location.href = "/"; }}
          className="w-full flex items-center gap-4 text-red-500 hover:text-red-400 cursor-pointer p-4 rounded-xl hover:bg-red-500/5 transition-all group"
        >
          <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span className="font-black text-xs uppercase tracking-tighter">Đăng xuất</span>
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
