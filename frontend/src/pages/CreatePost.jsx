import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PostService from '../services/post.service';
import Layout from '../components/Layout';
import MediaService from '../services/media.service';
import TiptapEditor from '../components/TiptapEditor';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Quân sự');
  const [image, setImage] = useState('');
  const [byline, setByline] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const navigate = useNavigate();

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    MediaService.uploadImage(file).then(
      (response) => {
        setImage(response.data.url);
        setUploading(false);
      },
      (error) => {
        alert("Lỗi khi tải ảnh lên: " + error.message);
        setUploading(false);
      }
    );
  };

  const handleSubmit = (e, published = true) => {
    if (e) e.preventDefault();
    setLoading(true);

    PostService.createPost(title, content, summary, category, image, published, byline).then(
      () => {
        alert(published ? "Đăng bài thành công!" : "Đã lưu bản nháp!");
        navigate("/admin");
      },
      (error) => {
        const resMessage =
          (error.response &&
            error.response.data &&
            error.response.data.message) ||
          error.message ||
          error.toString();
        alert("Có lỗi xảy ra: " + resMessage);
        setLoading(false);
      }
    );
  };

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
                  {category} • CHẾ ĐỘ XEM TRƯỚC
                </span>
                <h1 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-8 uppercase tracking-tighter">
                  {title || "Tiêu đề bài viết của bạn sẽ hiển thị tại đây"}
                </h1>
                
                {image && (
                  <div className="rounded-3xl overflow-hidden mb-10 shadow-2xl border-8 border-white">
                    <img src={image} alt="Preview" className="w-full h-auto" />
                  </div>
                )}
                
                <div
                  className="article-content prose prose-red max-w-none"
                  dangerouslySetInnerHTML={{ __html: content || "<p class='text-gray-400 italic'>Nội dung bài viết chưa được nhập...</p>" }}
                />

                {byline && (
                  <div className="mt-8 pt-6 border-t border-gray-100 text-right">
                    <span className="font-bold text-lg text-gray-800">{byline}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="bg-red-700 px-8 py-6 flex justify-between items-center text-white">
            <div>
              <h2 className="text-3xl font-black uppercase tracking-tighter">Biên tập bài viết</h2>
              <p className="text-red-100 text-xs font-bold uppercase tracking-widest mt-1 opacity-80">Hệ thống quản lý nội dung TĐ4</p>
            </div>
            <div className="hidden md:block">
               <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md border border-white/30">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
               </div>
            </div>
          </div>
          
          <form onSubmit={(e) => handleSubmit(e, true)} className="p-8 md:p-12 space-y-8">
            <div className="space-y-6">
              {/* Tiêu đề */}
              <div>
                <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Tiêu đề bài viết</label>
                <input
                  type="text"
                  className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-red-700 transition-all bg-gray-50 font-bold text-xl placeholder:text-gray-300"
                  placeholder="Nhập tiêu đề ấn tượng..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Chuyên mục */}
                <div>
                  <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Chuyên mục</label>
                  <select 
                    className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-red-700 transition-all bg-gray-50 font-bold text-gray-700 appearance-none"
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

                {/* Ảnh bìa */}
                <div>
                  <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Ảnh bìa bài viết</label>
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                      disabled={uploading}
                    />
                    <label 
                      htmlFor="image-upload"
                      className="flex items-center justify-center gap-3 w-full px-5 py-4 border-2 border-dashed border-gray-200 rounded-xl hover:border-red-700 hover:bg-red-50 transition-all cursor-pointer bg-gray-50 font-bold text-gray-500"
                    >
                      {uploading ? (
                        <span className="flex items-center gap-2 animate-pulse text-red-700">
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                          Đang tải lên Cloudinary...
                        </span>
                      ) : (
                        <>
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                          {image ? "Thay đổi ảnh bìa" : "Chọn ảnh từ máy tính"}
                        </>
                      )}
                    </label>
                  </div>
                  {image && (
                    <div className="mt-2 flex items-center gap-2">
                        <span className="text-[10px] text-green-600 font-bold uppercase tracking-widest">✓ Đã tải lên Cloudinary</span>
                        <button onClick={() => setImage('')} type="button" className="text-[10px] text-red-600 font-bold uppercase tracking-widest hover:underline">Xóa ảnh</button>
                    </div>
                  )}
                </div>
              </div>

              {/* Preview ảnh bìa */}
              {image && (
                <div className="w-full h-64 rounded-xl overflow-hidden border-2 border-gray-100 shadow-xl">
                  <img src={image} alt="preview" className="w-full h-full object-cover" />
                </div>
              )}

              {/* Tóm tắt */}
              <div>
                <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">Tóm tắt ngắn</label>
                <textarea
                  className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-red-700 transition-all bg-gray-50 font-medium min-h-[100px] leading-relaxed"
                  placeholder="Viết một đoạn tóm tắt ngắn gọn để thu hút người đọc..."
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  required
                ></textarea>
              </div>

              {/* Nội dung - Tiptap Editor */}
              <div>
                <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">
                  Nội dung chi tiết
                </label>
                <TiptapEditor value={content} onChange={setContent} />
              </div>

              {/* Tên tác giả thực tế (Byline) */}
              <div>
                <label className="block text-xs font-black text-gray-700 mb-2 uppercase tracking-widest">
                  Tác giả bài viết <span className="text-gray-400 font-normal normal-case">(tùy chọn — hiển thị cuối bài, VD: Bạch Thiết, Hiệp Hào)</span>
                </label>
                <input
                  type="text"
                  className="w-full px-5 py-4 border-2 border-gray-100 rounded-xl focus:outline-none focus:border-red-700 transition-all bg-gray-50 font-medium placeholder:text-gray-300"
                  placeholder="VD: Bạch Thiết, Hiệp Hào"
                  value={byline}
                  onChange={(e) => setByline(e.target.value)}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-10 border-t-2 border-gray-50 grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                type="submit"
                className="bg-red-700 text-white px-8 py-5 rounded-xl font-black uppercase tracking-tighter hover:bg-red-800 transition-all shadow-xl shadow-red-100 active:scale-[0.98] disabled:opacity-50"
                disabled={loading}
              >
                {loading ? "Đang xử lý..." : "Xuất bản bài viết"}
              </button>
              <button
                type="button"
                onClick={() => setShowPreview(true)}
                className="bg-gray-800 text-white px-8 py-5 rounded-xl font-black uppercase tracking-tighter hover:bg-gray-900 transition-all shadow-xl shadow-gray-200 active:scale-[0.98]"
              >
                Xem trước
              </button>
              <button
                type="button"
                onClick={() => handleSubmit(null, false)}
                className="bg-gray-100 text-gray-600 px-8 py-5 rounded-xl font-black uppercase tracking-tighter hover:bg-gray-200 transition-all"
                disabled={loading}
              >
                Lưu bản nháp
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
};

export default CreatePost;
