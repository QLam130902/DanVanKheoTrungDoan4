import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Calendar, User, ArrowLeft, Share2, Printer } from 'lucide-react';
import Layout from '../components/Layout';
import CommentSection from '../components/CommentSection';
import '../components/TiptapEditor.css';

// Hàm định dạng ngày tiếng Việt: "Thứ bảy, 02/05/2026, 07:19"
const formatDateVN = (dateStr) => {
  if (!dateStr) return 'Đang cập nhật';
  const date = new Date(dateStr);
  const dayNames = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
  const dayName = dayNames[date.getDay()];
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  const hh = String(date.getHours()).padStart(2, '0');
  const min = String(date.getMinutes()).padStart(2, '0');
  return `${dayName}, ${dd}/${mm}/${yyyy}, ${hh}:${min}`;
};

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    axios.get(`http://localhost:8080/api/posts/${id}`)
      .then(response => {
        setPost(response.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching post:", err);
        setError("Không tìm thấy bài viết hoặc có lỗi xảy ra.");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <Layout>
        <div className="flex justify-center items-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-700"></div>
        </div>
      </Layout>
    );
  }

  if (error || !post) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold text-gray-800">{error}</h2>
          <Link to="/" className="mt-4 inline-flex items-center text-red-700 hover:underline">
            <ArrowLeft size={20} className="mr-2" /> Quay lại trang chủ
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-gray-50 min-h-screen pb-20">
        {/* Breadcrumb */}
        <div className="bg-white border-b border-gray-100 py-3">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
              <Link to="/" className="hover:text-red-700">Trang chủ</Link>
              <span>/</span>
              <span className="text-red-700">{post.category?.name || 'Tin tức'}</span>
            </div>
          </div>
        </div>

        {/* Hero: Tiêu đề & Metadata */}
        <div className="w-full bg-white pt-8 pb-12">
          <div className="container mx-auto px-4 max-w-5xl">
            <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-[1.1] mb-8 tracking-tighter">
              {post.title}
            </h1>
            
            {/* Metadata — chỉ hiển thị người đăng và ngày tháng, ẨN Tag */}
            <div className="flex flex-wrap items-center justify-between gap-6 border-y border-gray-100 py-6">
              <div className="flex flex-wrap gap-8 text-gray-600 text-xs font-black uppercase tracking-tighter">
                <div className="flex items-center">
                  <User size={14} className="mr-2 text-red-700" />
                  <span>{post.author?.fullName || 'Ban Biên Tập'}</span>
                </div>
                <div className="flex items-center border-l pl-8 border-gray-200">
                  <Calendar size={14} className="mr-2 text-red-700" />
                  <span>{formatDateVN(post.createdAt)}</span>
                </div>
                {/* Tag đã bị ẩn — đã hiển thị qua Breadcrumb phía trên */}
              </div>
              
              <div className="flex gap-3">
                <button className="p-2.5 rounded-full bg-gray-50 text-gray-400 hover:text-red-700 hover:bg-red-50 transition-all shadow-sm">
                  <Share2 size={18} />
                </button>
                <button className="p-2.5 rounded-full bg-gray-50 text-gray-400 hover:text-red-700 hover:bg-red-50 transition-all shadow-sm" onClick={() => window.print()}>
                  <Printer size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 max-w-5xl -mt-6">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
            {/* Ảnh bìa */}
            <div className="w-full aspect-video overflow-hidden">
              <img 
                src={post.thumbnailUrl || "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0"} 
                alt={post.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="p-8 md:p-16">
              {/* "Nhấn mạnh bài báo" (Summary block) đã bị ẩn theo yêu cầu */}

              {/* Nội dung HTML từ Tiptap — căn đều 2 bên */}
              <div 
                className="article-content"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Byline — Tên tác giả thực tế, góc phải cuối bài */}
              {post.byline && (
                <div className="mt-10 text-right">
                  <span className="font-bold text-[1.15rem] text-gray-800 tracking-wide">
                    {post.byline}
                  </span>
                </div>
              )}

              {/* Footer */}
              <div className="mt-12 pt-8 border-t-2 border-gray-100 flex justify-end">
                <div className="text-[10px] font-black text-gray-300 uppercase tracking-widest">
                  Bản quyền © {new Date().getFullYear()} Trung đoàn 4
                </div>
              </div>
            </div>
          </div>

          {/* Bình luận */}
          <CommentSection postId={id} />

          {/* Tin liên quan */}
          <div className="mt-16">
            <h4 className="text-xl font-black text-gray-800 uppercase tracking-tighter mb-8 border-b-4 border-red-700 inline-block pb-2">Tin liên quan</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-50 grayscale pointer-events-none">
                <div className="bg-white p-4 rounded-xl shadow h-40 flex items-center justify-center font-bold text-gray-300">Đang cập nhật...</div>
                <div className="bg-white p-4 rounded-xl shadow h-40 flex items-center justify-center font-bold text-gray-300">Đang cập nhật...</div>
                <div className="bg-white p-4 rounded-xl shadow h-40 flex items-center justify-center font-bold text-gray-300">Đang cập nhật...</div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PostDetail;
