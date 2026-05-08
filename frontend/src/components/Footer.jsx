import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 px-4 mt-auto border-t-4 border-red-700">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 bg-red-700 rounded-lg flex items-center justify-center font-black text-white shadow-lg shadow-red-900/50">TĐ4</div>
            <h3 className="text-xl font-black uppercase tracking-tighter">Dân vận khéo điện tử</h3>
          </div>
          <p className="text-gray-400 text-xs font-medium leading-relaxed max-w-md uppercase tracking-wider opacity-70">
            Hệ thống thông tin chính thống của Trung đoàn bộ binh 4, Sư đoàn bộ binh 5. 
            Nơi kết nối, chia sẻ và lan tỏa những giá trị tốt đẹp của mô hình "Dân vận khéo" trong thời đại số.
          </p>
        </div>
        <div>
          <h3 className="text-red-700 text-xs font-black mb-6 uppercase tracking-widest border-l-4 border-red-700 pl-4">Liên kết hữu ích</h3>
          <ul className="text-gray-400 text-xs font-bold space-y-4 uppercase tracking-tighter">
            <li><a href="#" className="hover:text-red-500 transition-colors flex items-center gap-2">○ Báo Quân đội nhân dân</a></li>
            <li><a href="#" className="hover:text-red-500 transition-colors flex items-center gap-2">○ Cổng TTĐT Bộ Quốc phòng</a></li>
            <li><a href="#" className="hover:text-red-500 transition-colors flex items-center gap-2">○ Quân khu 7 Online</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-red-700 text-xs font-black mb-6 uppercase tracking-widest border-l-4 border-red-700 pl-4">Thông tin liên hệ</h3>
          <div className="text-gray-400 text-[10px] font-bold space-y-4 uppercase tracking-widest leading-loose">
            <p className="flex items-start gap-3">
              <span className="text-red-700">●</span> Địa chỉ: Xã Suối Đá, Huyện Dương Minh Châu, Tỉnh Tây Ninh
            </p>
            <p className="flex items-start gap-3">
              <span className="text-red-700">●</span> Email: lienhe@trungdoan4.online
            </p>
            <p className="flex items-start gap-3">
              <span className="text-red-700">●</span> Hotline: 0276.xxxx.xxx
            </p>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto border-t border-white/5 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">
          © {new Date().getFullYear()} Bản quyền thuộc về Trung đoàn bộ binh 4
        </div>
        <div className="flex gap-6 text-[10px] font-black text-gray-500 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Chính sách bảo mật</a>
            <a href="#" className="hover:text-white transition-colors">Điều khoản sử dụng</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
