import React from 'react';
import AdminSidebar from '../components/AdminSidebar';

const OfficerDashboard = () => {
  const mockPosts = [
    { id: 1, title: "Trung đoàn 4 hoàn thành xuất sắc nhiệm vụ diễn tập...", category: "Quân sự", status: "Đã xuất bản", date: "8/5/2026" },
    { id: 2, title: "Đẩy mạnh phong trào 'Dân vận khéo' tại các địa bàn...", category: "Dân vận", status: "Nháp", date: "7/5/2026" },
  ];

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <AdminSidebar />
      <div className="flex-grow p-10">
        <div className="flex justify-between items-center mb-10">
          <h1 className="text-2xl font-bold text-army-dark uppercase border-b-4 border-army-red pb-2">
            Quản lý tin bài
          </h1>
          <button className="bg-army-red text-white px-6 py-2 rounded-md font-bold hover:bg-army-dark transition-colors flex items-center gap-2">
            + Đăng tin mới
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-army-dark uppercase text-xs font-bold border-b">
              <tr>
                <th className="px-6 py-4">STT</th>
                <th className="px-6 py-4">Tiêu đề</th>
                <th className="px-6 py-4">Chuyên mục</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4">Ngày tạo</th>
                <th className="px-6 py-4">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              {mockPosts.map((post, index) => (
                <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-gray-500">{index + 1}</td>
                  <td className="px-6 py-4 font-bold text-army-dark">{post.title}</td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-[10px] font-bold uppercase">{post.category}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${post.status === 'Đã xuất bản' ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                      {post.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-gray-500">{post.date}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3 text-army-red font-bold text-xs">
                      <button className="hover:underline">Sửa</button>
                      <button className="text-gray-400 hover:text-red-600 hover:underline">Xóa</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default OfficerDashboard;
