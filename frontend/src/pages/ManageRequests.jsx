import React from 'react';
import AdminSidebar from '../components/AdminSidebar';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

const ManageRequests = () => {
  const mockRequests = [
    { id: 1, title: "Hỗ trợ dọn dẹp vệ sinh môi trường sau bão", locality: "Xã Tân Lập", type: "Vệ sinh môi trường", status: "PENDING", date: "8/5/2026" },
    { id: 2, title: "Sửa chữa nhà văn hóa thôn", locality: "Xã Thạnh Tây", type: "Xây dựng, sửa chữa", status: "APPROVED", date: "7/5/2026" },
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case 'PENDING': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'APPROVED': return 'bg-green-50 text-green-700 border-green-200';
      case 'REJECTED': return 'bg-red-50 text-red-700 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <AdminSidebar />
      <div className="flex-grow p-10">
        <h1 className="text-2xl font-bold text-army-dark uppercase border-b-4 border-army-red pb-2 mb-10">
          Xử lý yêu cầu dân vận
        </h1>

        <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-army-dark uppercase text-xs font-bold border-b">
              <tr>
                <th className="px-6 py-4">Ngày gửi</th>
                <th className="px-6 py-4">Địa phương</th>
                <th className="px-6 py-4">Tiêu đề / Loại hình</th>
                <th className="px-6 py-4">Trạng thái</th>
                <th className="px-6 py-4">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y text-sm">
              {mockRequests.map((req) => (
                <tr key={req.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 text-gray-500">{req.date}</td>
                  <td className="px-6 py-4 font-bold text-army-dark">{req.locality}</td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-army-dark">{req.title}</div>
                    <div className="text-[10px] text-gray-400 uppercase">{req.type}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-md border text-[10px] font-bold uppercase flex items-center gap-1 w-fit ${getStatusStyle(req.status)}`}>
                      {req.status === 'PENDING' && <Clock size={12} />}
                      {req.status === 'APPROVED' && <CheckCircle size={12} />}
                      {req.status === 'REJECTED' && <XCircle size={12} />}
                      {req.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="bg-army-red text-white p-2 rounded hover:bg-army-dark transition-colors" title="Phê duyệt">
                        <CheckCircle size={16} />
                      </button>
                      <button className="bg-gray-200 text-gray-600 p-2 rounded hover:bg-red-100 hover:text-red-600 transition-colors" title="Từ chối">
                        <XCircle size={16} />
                      </button>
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

export default ManageRequests;
