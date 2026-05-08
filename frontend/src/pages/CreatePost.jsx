import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import PostService from '../services/post.service';
import AuthService from '../services/auth.service';
import Layout from '../components/Layout';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Quân sự');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const user = AuthService.getCurrentUser();
    if (!user || (!user.roles.includes('ROLE_OFFICER') && !user.roles.includes('ROLE_ADMIN'))) {
      navigate('/');
    }
  }, [navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    PostService.createPost(title, content, summary, category, image).then(
      () => {
        alert("Đăng bài thành công!");
        navigate("/");
      },
      (error) => {
        alert("Có lỗi xảy ra: " + error.message);
        setLoading(false);
      }
    );
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto bg-white p-8 shadow-md border-t-4 border-army-red">
        <h2 className="text-2xl font-bold mb-6 text-army-dark uppercase">Biên tập bài viết mới</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Tiêu đề bài viết</label>
            <input
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded focus:border-army-red outline-none"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Chuyên mục</label>
              <select 
                className="w-full px-4 py-2 border border-gray-300 rounded"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Quân sự">Quân sự</option>
                <option value="Chính trị">Chính trị</option>
                <option value="Dân vận">Dân vận</option>
                <option value="Hậu cần">Hậu cần</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Đường dẫn ảnh bìa (URL)</label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded focus:border-army-red outline-none"
                placeholder="https://..."
                value={image}
                onChange={(e) => setImage(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Tóm tắt ngắn</label>
            <textarea
              className="w-full px-4 py-2 border border-gray-300 rounded focus:border-army-red outline-none"
              rows="3"
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              required
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Nội dung chi tiết</label>
            <div className="h-80 mb-12">
              <ReactQuill 
                theme="snow" 
                value={content} 
                onChange={setContent}
                className="h-full"
              />
            </div>
          </div>

          <div className="pt-4 border-t">
            <button
              type="submit"
              className="bg-army-red text-white px-8 py-3 font-bold uppercase hover:bg-red-800 transition-colors"
              disabled={loading}
            >
              {loading ? "Đang xử lý..." : "Xuất bản bài viết"}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
};

export default CreatePost;
