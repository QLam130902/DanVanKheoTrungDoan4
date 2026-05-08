import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import PostService from '../services/post.service';
import AuthService from '../services/auth.service';
import Layout from '../components/Layout';

const EditPost = () => {
  const { id } = useParams();
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Quân sự');
  const [image, setImage] = useState('');
  const [published, setPublished] = useState(true);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const user = AuthService.getCurrentUser();
    if (!user || (!user.roles.includes('ROLE_OFFICER') && !user.roles.includes('ROLE_ADMIN'))) {
      navigate('/');
      return;
    }

    PostService.getPostById(id).then(
      (response) => {
        const post = response.data;
        setTitle(post.title);
        setSummary(post.summary);
        setContent(post.content);
        setCategory(post.category?.name || 'Quân sự');
        setImage(post.thumbnailUrl);
        setPublished(post.published);
        setLoading(false);
      },
      (error) => {
        alert("Không thể tải thông tin bài viết.");
        navigate("/admin");
      }
    );
  }, [id, navigate]);

  const handleSubmit = (e, isPublished = published) => {
    if (e) e.preventDefault();
    setSubmitting(true);

    PostService.updatePost(id, title, content, summary, category, image, isPublished).then(
      () => {
        alert("Cập nhật bài viết thành công!");
        navigate("/admin");
      },
      (error) => {
        alert("Có lỗi xảy ra: " + error.message);
        setSubmitting(false);
      }
    );
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center font-black uppercase text-gray-400">Đang tải dữ liệu bài viết...</div>;

  return (
    <Layout>
      <div className="bg-gray-50 min-h-screen py-12 px-4 relative">
        {/* Preview Modal */}
        {showPreview && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10 bg-black/80 backdrop-blur-sm">
            <div className="bg-white w-full max-w-4xl max-h-full rounded-3xl overflow-y-auto shadow-2xl relative">
              <button 
                onClick={() => setShowPreview(false)}
                className="absolute top-6 right-6 w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-all z-10"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
              
              <div className="p-8 md:p-12">
                <span className="bg-red-700 text-white px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest mb-6 inline-block">
                  {category} • CHẾ ĐỘ XEM TRƯỚC (SỬA)
                </span>
                <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-8 uppercase tracking-tighter">
                  {title || "Tiêu đề bài viết"}
                </h1>
                
                {image && (
                  <div className="rounded-3xl overflow-hidden mb-10 shadow-2xl border-8 border-white">
                    <img src={image} alt="Preview" className="w-full h-auto" />
                  </div>
                )}
                
                <div className="prose prose-red max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: content }} />
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="bg-red-700 px-8 py-6 flex justify-between items-center text-white">
            <div>
              <h2 className="text-3xl font-black uppercase tracking-tighter">Chỉnh sửa bài viết</h2>
              <p className="text-red-100 text-xs font-bold uppercase tracking-widest mt-1 opacity-80">ID Bài viết: #{id}</p>
            </div>
          </div>
          
          <form onSubmit={(e) => handleSubmit(e, true)} className="p-8 md:p-12 space-y-8">
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Tiêu đề bài viết</label>
                <input
                  type="text"
                  className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-red-700 transition-all bg-gray-50 font-bold text-xl placeholder:text-gray-300"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Chuyên mục</label>
                  <select 
                    className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-red-700 transition-all bg-gray-50 font-bold text-gray-700"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="Quân sự">Quân sự</option>
                    <option value="Chính trị">Chính trị</option>
                    <option value="Dân vận">Dân vận</option>
                    <option value="Hậu cần">Hậu cần</option>
                    <option value="Hoạt động phong trào">Hoạt động phong trào</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Ảnh bìa (URL)</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-red-700 transition-all bg-gray-50 font-medium"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Tóm tắt ngắn</label>
                <textarea
                  className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-red-700 transition-all bg-gray-50 font-medium min-h-[100px]"
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  required
                ></textarea>
              </div>

              <div>
                <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Nội dung chi tiết</label>
                <div className="rounded-xl overflow-hidden border-2 border-gray-100 min-h-[400px]">
                  <ReactQuill 
                    theme="snow" 
                    value={content} 
                    onChange={setContent}
                    className="h-full"
                  />
                </div>
              </div>
            </div>

            <div className="pt-10 border-t-2 border-gray-50 grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                type="submit"
                className="bg-red-700 text-white px-8 py-5 rounded-xl font-black uppercase tracking-tighter hover:bg-red-800 transition-all shadow-xl shadow-red-100 disabled:opacity-50"
                disabled={submitting}
              >
                {submitting ? "Đang lưu..." : "Lưu thay đổi"}
              </button>
              <button
                type="button"
                onClick={() => setShowPreview(true)}
                className="bg-gray-800 text-white px-8 py-5 rounded-xl font-black uppercase tracking-tighter hover:bg-gray-900 transition-all"
              >
                Xem trước
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="bg-gray-100 text-gray-600 px-8 py-5 rounded-xl font-black uppercase tracking-tighter hover:bg-gray-200 transition-all"
              >
                Hủy bỏ
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default EditPost;
