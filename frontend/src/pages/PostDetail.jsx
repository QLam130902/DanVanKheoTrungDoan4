import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Calendar, User, Tag, ArrowLeft } from 'lucide-react';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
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
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-700"></div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-800">{error}</h2>
        <Link to="/" className="mt-4 inline-flex items-center text-red-700 hover:underline">
          <ArrowLeft size={20} className="mr-2" /> Quay lại trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header Image / Hero Section */}
      <div className="w-full h-[400px] relative overflow-hidden">
        <img 
          src={post.thumbnailUrl || "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0"} 
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
          <div className="container mx-auto px-4 pb-10">
            <Link to="/" className="text-white/80 hover:text-white mb-6 inline-flex items-center text-sm transition-colors">
              <ArrowLeft size={16} className="mr-2" /> Quay lại trang chủ
            </Link>
            <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight mb-6 max-w-4xl">
              {post.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-white/90 text-sm">
              <div className="flex items-center">
                <User size={16} className="mr-2 text-red-400" />
                <span>{post.author?.fullName || 'Ban Biên Tập'}</span>
              </div>
              <div className="flex items-center">
                <Calendar size={16} className="mr-2 text-red-400" />
                <span>{new Date(post.createdAt).toLocaleDateString('vi-VN')}</span>
              </div>
              <div className="flex items-center">
                <Tag size={16} className="mr-2 text-red-400" />
                <span>{post.category?.name || 'Tin tức'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 -mt-10 relative z-10">
        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden p-8 md:p-12">
          {/* Summary */}
          {post.summary && (
            <div className="border-l-4 border-red-700 pl-6 mb-10 italic text-xl text-gray-700 leading-relaxed font-medium">
              {post.summary}
            </div>
          )}

          {/* HTML Content */}
          <div 
            className="prose prose-lg prose-red max-w-none text-gray-800 leading-relaxed space-y-6"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          <div className="mt-16 pt-8 border-t border-gray-100 flex justify-between items-center text-sm text-gray-500">
            <div>
              Thẻ: <span className="bg-gray-100 px-3 py-1 rounded-full ml-2">{post.category?.name}</span>
            </div>
            <div>
              ID bài viết: {post.id}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
