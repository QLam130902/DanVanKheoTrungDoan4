import React from 'react';
import Layout from '../components/Layout';
import { Clock, CheckCircle, XCircle } from 'lucide-react';

const LocalityHistory = () => {
  const mockMyRequests = [
    { id: 1, title: "Hỗ trợ dọn dẹp vệ sinh môi trường sau bão", type: "Vệ sinh môi trường", status: "PENDING", date: "8/5/2026" },
    { id: 3, title: "Tập huấn kiến thức quân sự cơ bản cho dân quân", type: "Tập huấn, giáo dục", status: "REJECTED", date: "5/5/2026", feedback: "Đơn vị đang thực hiện diễn tập, không đủ quân số tập huấn." },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case 'PENDING': return <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold uppercase flex items-center gap-1"><Clock size={12}/> Chờ duyệt</span>;
      case 'APPROVED': return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase flex items-center gap-1"><CheckCircle size={12}/> Đã duyệt</span>;
      case 'REJECTED': return <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-bold uppercase flex items-center gap-1"><XCircle size={12}/> Từ chối</span>;
      default: return null;
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-army-dark uppercase border-b-4 border-army-red pb-2 mb-10">
          Lịch sử gửi yêu cầu hỗ trợ
        </h1>

        <div className="space-y-6">
          {mockMyRequests.map((req) => (
            <div key={req.id} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[10px] text-army-red font-bold uppercase tracking-wider">{req.type}</span>
                  <h3 className="text-xl font-bold text-army-dark mt-1">{req.title}</h3>
                  <p className="text-xs text-gray-400 mt-1">Gửi ngày: {req.date}</p>
                </div>
                {getStatusBadge(req.status)}
              </div>
              
              {req.feedback && (
                <div className="bg-gray-50 p-4 rounded-md border-l-4 border-gray-300 mt-4">
                  <p className="text-sm font-bold text-gray-700">Phản hồi từ đơn vị:</p>
                  <p className="text-sm text-gray-600 mt-1 italic">"{req.feedback}"</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default LocalityHistory;
