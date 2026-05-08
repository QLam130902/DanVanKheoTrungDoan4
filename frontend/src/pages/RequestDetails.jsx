import React from 'react';
import Layout from '../components/Layout';
import { Calendar, User, MapPin, ClipboardList, MessageSquare } from 'lucide-react';

const RequestDetails = () => {
  // Mock data for a single request
  const request = {
    id: 1,
    title: "Hỗ trợ dọn dẹp vệ sinh môi trường sau bão",
    type: "Vệ sinh môi trường",
    status: "APPROVED",
    date: "8/5/2026",
    description: "Cơn bão số 2 vừa qua đã gây đổ gãy nhiều cây cối và rác thải trên các trục đường chính của xã Tân Lập. Địa phương thiếu nhân lực và máy móc để dọn dẹp kịp thời, kính mong đơn vị hỗ trợ quân số giúp nhân dân khắc phục hậu quả.",
    requester: "UBND Xã Tân Lập",
    officer: "Thiếu tá Nguyễn Văn A",
    responseMessage: "Đơn vị đã tiếp nhận và sẽ cử 30 cán bộ chiến sĩ phối hợp cùng địa phương vào sáng ngày 10/5/2026."
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-army-dark uppercase">Chi tiết yêu cầu</h1>
          <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-xs font-bold uppercase">Đã phê duyệt</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-lg border border-gray-200 shadow-sm">
              <h2 className="text-2xl font-bold text-army-dark mb-4">{request.title}</h2>
              
              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-8 border-b pb-6">
                <div className="flex items-center gap-1"><Calendar size={16}/> {request.date}</div>
                <div className="flex items-center gap-1"><MapPin size={16}/> {request.requester}</div>
                <div className="flex items-center gap-1"><ClipboardList size={16}/> {request.type}</div>
              </div>

              <div className="prose max-w-none text-gray-700 leading-relaxed">
                <h3 className="text-lg font-bold text-army-dark flex items-center gap-2 mb-3">
                  <MessageSquare size={20} className="text-army-red"/> Nội dung đề xuất
                </h3>
                <p>{request.description}</p>
              </div>
            </div>

            {request.responseMessage && (
              <div className="bg-army-dark text-white p-8 rounded-lg shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <CheckCircle size={80} />
                </div>
                <h3 className="text-lg font-bold text-army-gold flex items-center gap-2 mb-4">
                  Phản hồi từ Đơn vị
                </h3>
                <p className="text-gray-300 italic mb-6">"{request.responseMessage}"</p>
                <div className="flex items-center gap-3 text-sm pt-4 border-t border-gray-700">
                  <div className="w-8 h-8 bg-army-red rounded-full flex items-center justify-center font-bold">A</div>
                  <div>
                    <p className="font-bold">{request.officer}</p>
                    <p className="text-xs text-gray-400 italic">Cán bộ phụ trách dân vận</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm">
              <h3 className="font-bold text-army-dark border-b pb-2 mb-4 uppercase text-sm">Tiến độ thực hiện</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="w-1 h-auto bg-green-500 rounded"></div>
                  <div>
                    <p className="text-xs font-bold">Gửi yêu cầu</p>
                    <p className="text-[10px] text-gray-400">8/5/2026 - 08:30</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-1 h-auto bg-green-500 rounded"></div>
                  <div>
                    <p className="text-xs font-bold">Phê duyệt</p>
                    <p className="text-[10px] text-gray-400">8/5/2026 - 10:45</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="w-1 h-auto bg-gray-200 rounded"></div>
                  <div>
                    <p className="text-xs font-bold text-gray-400">Đang triển khai</p>
                    <p className="text-[10px] text-gray-400">Dự kiến 10/5/2026</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

const CheckCircle = ({ size, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
);

export default RequestDetails;
