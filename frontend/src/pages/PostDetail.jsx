import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Calendar, User, Tag, ArrowLeft, Share2, Printer } from 'lucide-react';
import Layout from '../components/Layout';
import CommentSection from '../components/CommentSection';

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
        {/* Breadcrumb / Navigation */}
        <div className="bg-white border-b border-gray-100 py-3">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
              <Link to="/" className="hover:text-red-700">Trang chủ</Link>
              <span>/</span>
              <span className="text-red-700">{post.category?.name || 'Tin tức'}</span>
            </div>
          </div>
        </div>

        {/* Hero Section */}
        <div className="w-full bg-white pt-8 pb-12">
          <div className="container mx-auto px-4 max-w-5xl">
            <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-[1.1] mb-8 tracking-tighter">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-between gap-6 border-y border-gray-100 py-6">
              <div className="flex flex-wrap gap-8 text-gray-600 text-xs font-black uppercase tracking-tighter">
                <div className="flex items-center">
                  <User size={14} className="mr-2 text-red-700" />
                  <span>{post.author?.fullName || 'Ban Biên Tập'}</span>
                </div>
                <div className="flex items-center border-l pl-8 border-gray-200">
                  <Calendar size={14} className="mr-2 text-red-700" />
                  <span>{post.createdAt ? new Date(post.createdAt).toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }) : "Đang cập nhật"}</span>
                </div>
                <div className="flex items-center border-l pl-8 border-gray-200">
                  <Tag size={14} className="mr-2 text-red-700" />
                  <span className="text-red-700">{post.category?.name || 'Tin tức'}</span>
                </div>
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

        {/* Main Content Area */}
        <div className="container mx-auto px-4 max-w-5xl -mt-6">
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
            {/* Featured Image */}
            <div className="w-full aspect-video overflow-hidden">
              <img 
                src={post.thumbnailUrl || "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0"} 
                alt={post.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="p-8 md:p-16">
              {/* Summary */}
              {post.summary && (
                <div className="bg-red-50/50 rounded-xl p-8 mb-12 border-l-8 border-red-700 shadow-inner">
                  <p className="italic text-xl md:text-2xl text-gray-800 leading-relaxed font-bold font-serif">
                    "{post.summary}"
                  </p>
                </div>
              )}

              {/* HTML Content */}
              <div 
                className="article-content prose prose-xl prose-red max-w-none text-gray-800 leading-[1.8] font-medium"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              <div className="mt-20 pt-10 border-t-2 border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-black text-gray-400 uppercase tracking-widest">Từ khóa:</span>
                  <span className="bg-red-700 text-white text-[10px] font-black px-4 py-1.5 rounded uppercase tracking-tighter">{post.category?.name}</span>
                  <span className="bg-gray-800 text-white text-[10px] font-black px-4 py-1.5 rounded uppercase tracking-tighter">Dân vận khéo</span>
                </div>
                <div className="text-[10px] font-black text-gray-300 uppercase tracking-widest">
                  Bản quyền © {new Date().getFullYear()} Trung đoàn 4
                </div>
              </div>
            </div>
          </div>

          {/* Comment Section */}
          <CommentSection postId={id} />

          {/* Related News Placeholder */}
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
