import React from 'react';
import { LayoutDashboard, FileText, PlusCircle, Users, LogOut } from 'lucide-react';

const AdminSidebar = () => {
  return (
    <div className="w-64 bg-army-dark h-screen sticky top-0 text-white p-6">
      <div className="flex items-center gap-3 mb-10 border-b border-gray-700 pb-6">
        <div className="w-10 h-10 bg-army-red rounded-lg flex items-center justify-center font-bold">TĐ4</div>
        <div>
          <h2 className="font-bold text-sm uppercase">Quản trị viên</h2>
          <p className="text-[10px] text-army-gold uppercase italic">Trung đoàn 4</p>
        </div>
      </div>
      
      <nav className="space-y-4">
        <div className="flex items-center gap-3 text-army-gold p-2 rounded cursor-pointer">
          <LayoutDashboard size={20} />
          <span className="font-bold text-sm">Tổng quan</span>
        </div>
        <div className="flex items-center gap-3 text-gray-400 hover:text-white p-2 rounded cursor-pointer transition-colors">
          <FileText size={20} />
          <span className="font-bold text-sm">Quản lý tin bài</span>
        </div>
        <div className="flex items-center gap-3 text-gray-400 hover:text-white p-2 rounded cursor-pointer transition-colors">
          <PlusCircle size={20} />
          <span className="font-bold text-sm">Đăng tin mới</span>
        </div>
        <div className="flex items-center gap-3 text-gray-400 hover:text-white p-2 rounded cursor-pointer transition-colors">
          <Users size={20} />
          <span className="font-bold text-sm">Dân vận khéo</span>
        </div>
      </nav>

      <div className="absolute bottom-10 left-6 right-6 pt-6 border-t border-gray-700">
        <div className="flex items-center gap-3 text-red-400 hover:text-red-300 cursor-pointer">
          <LogOut size={20} />
          <span className="font-bold text-sm">Đăng xuất</span>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;
