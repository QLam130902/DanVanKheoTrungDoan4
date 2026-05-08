import React, { useState } from 'react';
import Layout from '../components/Layout';
import { Send, AlertCircle } from 'lucide-react';

const SubmitRequest = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'Vệ sinh môi trường'
  });
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call
    console.log('Submitting:', formData);
    setStatus('success');
  };

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-army-dark uppercase border-b-4 border-army-red pb-2 mb-8">
          Gửi yêu cầu hỗ trợ dân vận
        </h1>

        {status === 'success' && (
          <div className="bg-green-50 border-l-4 border-green-500 p-4 mb-8">
            <div className="flex items-center gap-3 text-green-700 font-bold">
              <span>Gửi yêu cầu thành công! Đơn vị sẽ sớm phản hồi cho địa phương.</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-sm border space-y-6">
          <div className="flex items-start gap-4 p-4 bg-blue-50 text-blue-800 text-sm rounded-md mb-4">
            <AlertCircle size={20} className="shrink-0" />
            <p>
              Vui lòng điền đầy đủ thông tin đề xuất. Đội ngũ cán bộ Trung đoàn 4 sẽ xem xét dựa trên khả năng của đơn vị và kế hoạch huấn luyện để phản hồi sớm nhất.
            </p>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Tiêu đề yêu cầu</label>
            <input 
              type="text" 
              required
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-army-red focus:border-transparent outline-none"
              placeholder="VD: Hỗ trợ dọn dẹp vệ sinh môi trường sau bão"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Loại hình hỗ trợ</label>
            <select 
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
              className="w-full border border-gray-300 rounded-md p-3 outline-none"
            >
              <option>Vệ sinh môi trường</option>
              <option>Xây dựng, sửa chữa</option>
              <option>Tập huấn, giáo dục</option>
              <option>Hỗ trợ nhân đạo</option>
              <option>Khác</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Nội dung chi tiết & Địa điểm</label>
            <textarea 
              required
              rows={6}
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-army-red focus:border-transparent outline-none"
              placeholder="Mô tả chi tiết nhu cầu hỗ trợ, thời gian và địa điểm cụ thể..."
            ></textarea>
          </div>

          <div className="flex justify-end">
            <button 
              type="submit"
              className="bg-army-red text-white px-8 py-3 rounded-md font-bold hover:bg-army-dark shadow-md transition-all flex items-center gap-2 uppercase text-sm"
            >
              <Send size={18} />
              Gửi yêu cầu
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default SubmitRequest;
