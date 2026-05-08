import React, { useState } from 'react';
import axios from 'axios';
import AuthService from '../services/auth.service';
import Layout from '../components/Layout';
import { Send, AlertCircle } from 'lucide-react';

const SubmitRequest = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const currentUser = AuthService.getCurrentUser();
    
    try {
      await axios.post('http://localhost:8080/api/requests', formData, {
        headers: { Authorization: `Bearer ${currentUser.token}` }
      });
      setStatus('success');
      setFormData({ title: '', description: '' });
    } catch (error) {
      console.error('Lỗi khi gửi yêu cầu:', error);
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto py-12 px-4">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="bg-red-700 px-8 py-10 text-white relative overflow-hidden">
             {/* Subtle pattern overlay */}
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
            
            <div className="relative z-10">
              <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter mb-2">
                Gửi yêu cầu hỗ trợ dân vận
              </h1>
              <p className="text-red-100 font-bold text-xs uppercase tracking-widest opacity-80">Kết nối Quân - Dân • Trung đoàn bộ binh 4</p>
            </div>
          </div>

          <div className="p-8 md:p-12">
            {status === 'success' && (
              <div className="bg-green-50 border-l-8 border-green-500 p-6 rounded-xl mb-10 animate-bounce">
                <div className="flex items-center gap-4 text-green-800 font-black uppercase tracking-tighter">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white">✓</div>
                  <span>Gửi yêu cầu thành công! Đơn vị sẽ sớm phản hồi cho địa phương.</span>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div className="bg-red-50 border-l-8 border-red-500 p-6 rounded-xl mb-10">
                <div className="flex items-center gap-4 text-red-800 font-black uppercase tracking-tighter">
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white">!</div>
                  <span>Có lỗi xảy ra khi gửi yêu cầu. Vui lòng thử lại sau.</span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="flex items-start gap-4 p-6 bg-red-50 text-red-800 text-sm rounded-2xl border-2 border-red-100 shadow-inner">
                <AlertCircle size={24} className="shrink-0 text-red-700" />
                <p className="font-medium leading-relaxed italic">
                  Vui lòng điền đầy đủ thông tin đề xuất. Đội ngũ cán bộ Trung đoàn 4 sẽ xem xét dựa trên khả năng của đơn vị và kế hoạch huấn luyện để phản hồi sớm nhất cho địa phương.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Tiêu đề yêu cầu</label>
                  <input 
                    type="text" 
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-red-700 transition-all bg-gray-50 font-bold text-lg"
                    placeholder="VD: Hỗ trợ dọn dẹp vệ sinh môi trường sau bão..."
                    disabled={loading}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Loại hình hỗ trợ</label>
                    <select 
                      className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-red-700 transition-all bg-gray-50 font-bold text-gray-700 appearance-none"
                      disabled={loading}
                    >
                      <option>Vệ sinh môi trường</option>
                      <option>Xây dựng, sửa chữa</option>
                      <option>Tập huấn, giáo dục</option>
                      <option>Hỗ trợ nhân đạo</option>
                      <option>Khác</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                      <div className="w-full p-4 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 text-center">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Thời gian dự kiến: Sớm nhất có thể</p>
                      </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Nội dung chi tiết & Địa điểm</label>
                  <textarea 
                    required
                    rows={6}
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-red-700 transition-all bg-gray-50 font-medium min-h-[150px]"
                    placeholder="Mô tả chi tiết nhu cầu hỗ trợ, thời gian và địa điểm cụ thể để đơn vị khảo sát..."
                    disabled={loading}
                  ></textarea>
                </div>
              </div>

              <div className="pt-6 border-t border-gray-50 flex justify-end">
                <button 
                  type="submit"
                  disabled={loading}
                  className="bg-red-700 text-white px-12 py-5 rounded-2xl font-black uppercase tracking-tighter hover:bg-red-800 shadow-xl shadow-red-100 transition-all flex items-center gap-3 active:scale-95 disabled:opacity-50"
                >
                  <Send size={20} />
                  {loading ? "Đang gửi..." : "Gửi yêu cầu ngay"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SubmitRequest;
