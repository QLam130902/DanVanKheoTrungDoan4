import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-army-dark text-white pt-10 pb-6 px-4 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-army-gold text-lg font-bold mb-4 uppercase">Về chúng tôi</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Hệ thống Dân vận khéo điện tử - Trung đoàn bộ binh 4, Sư đoàn bộ binh 5. 
            Nơi kết nối, chia sẻ và lan tỏa những giá trị tốt đẹp của mô hình "Dân vận khéo".
          </p>
        </div>
        <div>
          <h3 className="text-army-gold text-lg font-bold mb-4 uppercase">Liên kết nhanh</h3>
          <ul className="text-gray-400 text-sm space-y-2">
            <li><a href="#" className="hover:text-white">Trang chủ Báo QDND</a></li>
            <li><a href="#" className="hover:text-white">Cổng thông tin Bộ Quốc phòng</a></li>
            <li><a href="#" className="hover:text-white">Mô hình Dân vận khéo</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-army-gold text-lg font-bold mb-4 uppercase">Liên hệ</h3>
          <p className="text-gray-400 text-sm">
            Địa chỉ: Trung đoàn bộ binh 4, Sư đoàn bộ binh 5<br />
            Email: lienhe@danvankheo-td4.vn<br />
            Điện thoại: 0123.456.789
          </p>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Dân vận khéo điện tử - Trung đoàn 4. Bảo lưu mọi quyền.
      </div>
    </footer>
  );
};

export default Footer;
