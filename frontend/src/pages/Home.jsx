import React from 'react';
import Layout from '../components/Layout';
import NewsCard from '../components/NewsCard';

const Home = () => {
  const mockFeatured = {
    title: "Trung đoàn 4 hoàn thành xuất sắc nhiệm vụ diễn tập vòng tổng hợp năm 2026",
    summary: "Trong những ngày qua, cán bộ chiến sĩ Trung đoàn 4, Sư đoàn 5 đã nỗ lực vượt nắng thắng mưa, hoàn thành các nội dung diễn tập với kết quả giỏi, bảo đảm an toàn tuyệt đối về người và vũ khí trang bị.",
    category: "Quân sự",
    date: "8/5/2026",
    image: null
  };

  const mockLatest = [
    { title: "Đẩy mạnh phong trào 'Dân vận khéo' tại các địa bàn đóng quân", category: "Dân vận", date: "7/5/2026" },
    { title: "Khai mạc lớp tập huấn cán bộ đại đội, trung đội quý II", category: "Chính trị", date: "7/5/2026" },
    { title: "Trung đoàn 4 hỗ trợ nhân dân khắc phục hậu quả thiên tai", category: "Dân vận", date: "6/5/2026" },
    { title: "Nâng cao chất lượng bữa ăn cho bộ đội trong mùa huấn luyện", category: "Hậu cần", date: "6/5/2026" },
  ];

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Featured & Latest List */}
        <div className="lg:col-span-2">
          <NewsCard size="large" {...mockFeatured} />
          
          <div className="mt-10">
            <h2 className="text-xl font-bold border-l-4 border-army-red pl-3 mb-6 uppercase">Tin mới nhất</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
              {mockLatest.map((news, index) => (
                <NewsCard key={index} {...news} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Sidebar */}
        <div className="bg-white p-4 border border-gray-100 shadow-sm h-fit">
          <h2 className="text-lg font-bold text-army-red border-b-2 border-army-red pb-2 mb-4 uppercase">Dân vận khéo</h2>
          <div className="space-y-4">
            <div className="p-3 bg-red-50 border-l-4 border-army-red">
              <h3 className="font-bold text-sm">Gửi yêu cầu hỗ trợ dân vận</h3>
              <p className="text-xs text-gray-600 mt-1">Dành cho đại diện địa phương và các đơn vị phối hợp.</p>
              <button className="mt-3 bg-army-red text-white text-xs px-4 py-2 uppercase font-bold hover:bg-army-dark transition-colors">
                Gửi ngay
              </button>
            </div>
            <div className="border-b pb-4 last:border-0 pt-2">
              <h3 className="font-bold text-sm hover:text-army-red cursor-pointer line-clamp-2">Mô hình 'Tay kéo biên phòng' lan tỏa rộng khắp tại Trung đoàn 4</h3>
              <span className="text-gray-400 text-[10px]">5/5/2026</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;
