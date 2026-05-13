import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Calendar, User, ArrowLeft, Share2, Printer } from 'lucide-react';
import Layout from '../components/Layout';
import CommentSection from '../components/CommentSection';
import '../components/TiptapEditor.css';
import { formatDateTimeVN } from '../utils/dateFormatter';



const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);

    // Fetch chi tiết bài báo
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

    // Fetch danh sách bài mới cho Sidebar
    axios.get(`http://localhost:8080/api/posts`)
      .then(response => {
        const postsList = Array.isArray(response.data) ? response.data : (response.data?.content || []);
        // Lọc bỏ bài hiện tại và lấy 5 bài
        const filtered = postsList.filter(p => p.id !== Number(id));
        setRecentPosts(filtered.slice(0, 5));
      })
      .catch(err => console.error("Error fetching recent posts:", err));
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

        {/* Layout Chính (Grid 4 cột) */}
        <div className="container mx-auto px-4 max-w-7xl pt-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

            {/* Cột Nội dung bài viết (3/4) */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 mb-8">

                {/* Ảnh bìa + Tiêu đề đè lên */}
                <div className="w-full relative aspect-[21/9] overflow-hidden bg-gray-900 group">
                  <img
                    src={post.thumbnailUrl || "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                  {/* Overlay chỉ để layout text */}
                  <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10">
                    <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl max-w-[90%] w-fit border border-white/10 shadow-2xl">
                      <h1 className="text-3xl md:text-5xl font-black text-white leading-[1.2] tracking-tight drop-shadow-lg">
                        {post.title}
                      </h1>
                    </div>
                  </div>
                </div>

                {/* Metadata */}
                <div className="px-6 md:px-12 py-4 bg-gray-50 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-6 text-gray-600 text-xs font-black uppercase tracking-tighter">
                    <div className="flex items-center">
                      <User size={14} className="mr-2 text-red-700" />
                      <span>{post.author?.fullName || 'Ban Biên Tập'}</span>
                    </div>
                    <div className="flex items-center border-l border-gray-200">
                      <Calendar size={14} className="mr-2 text-red-700" />
                      <span>{formatDateTimeVN(post.createdAt, true)}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 rounded-full bg-white text-gray-400 hover:text-red-700 hover:bg-red-50 border border-gray-200 transition-all shadow-sm">
                      <Share2 size={16} />
                    </button>
                    <button className="p-2 rounded-full bg-white text-gray-400 hover:text-red-700 hover:bg-red-50 border border-gray-200 transition-all shadow-sm" onClick={() => window.print()}>
                      <Printer size={16} />
                    </button>
                  </div>
                </div>

                {/* Phần nội dung */}
                <div className="p-6 md:p-12">

                  {/* Đoạn tóm tắt (Summary) */}
                  {post.summary && (
                    <div className="mb-6 pb-6 border-b border-gray-100">
                      <p className="text-gray-800 text-lg md:text-xl leading-relaxed font-bold text-justify">
                        <span className="text-red-700 uppercase">(TRUNG ĐOÀN 4 ONLINE)</span> - {post.summary}
                      </p>
                    </div>
                  )}

                  {/* Nội dung HTML từ Tiptap */}
                  <div
                    className="article-content"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  />

                  {/* Byline — Tên tác giả thực tế */}
                  {post.byline && (
                    <div className="mt-10 text-right">
                      <span className="font-bold text-[1.15rem] text-gray-800 tracking-wide">
                        {post.byline}
                      </span>
                    </div>
                  )}

                  {/* Footer bài báo */}
                  <div className="mt-12 pt-8 border-t-2 border-gray-100 flex justify-end">
                    <div className="text-[10px] font-black text-gray-300 uppercase tracking-widest">
                      Bản quyền © {new Date().getFullYear()} Trung đoàn 4
                    </div>
                  </div>
                </div>
              </div>

              {/* Bình luận */}
              <CommentSection postId={id} />
            </div>

            {/* Cột Sidebar (1/4) */}
            <div className="lg:col-span-1 space-y-8">

              {/* Box Tin mới nhất */}
              <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden top-20">
                <div className="bg-red-700 text-white p-4">
                  <h3 className="font-black uppercase tracking-tighter text-lg flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span> Tin mới nhất
                  </h3>
                </div>
                <div className="divide-y divide-gray-100 p-2">
                  {recentPosts.length > 0 ? recentPosts.map((rp) => (
                    <Link key={rp.id} to={`/posts/${rp.id}`} className="flex gap-3 p-3 hover:bg-gray-50 transition-colors group">
                      <div className="w-20 h-16 rounded overflow-hidden flex-shrink-0">
                        <img
                          src={rp.thumbnailUrl || "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0"}
                          alt={rp.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <h4 className="text-sm font-bold text-gray-800 group-hover:text-red-700 line-clamp-2 overflow-hidden leading-5 max-h-[40px] transition-colors">
                        {rp.title}
                      </h4>
                    </Link>
                  )) : (
                    <p className="p-4 text-center text-sm text-gray-500">Chưa có bài viết nào.</p>
                  )}
                </div>
              </div>

              {/* Box Tin xem nhiều (Tạm thời lấy cùng dữ liệu) */}
              <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="bg-gray-800 text-white p-4">
                  <h3 className="font-black uppercase tracking-tighter text-lg flex items-center gap-2">
                    <span className="text-red-500">★</span> Tin xem nhiều
                  </h3>
                </div>
                <div className="divide-y divide-gray-100 p-2">
                  {recentPosts.length > 0 ? recentPosts.map((rp) => (
                    <Link key={rp.id} to={`/posts/${rp.id}`} className="flex gap-3 p-3 hover:bg-gray-50 transition-colors group">
                      <div className="w-20 h-16 rounded overflow-hidden flex-shrink-0">
                        <img
                          src={rp.thumbnailUrl || "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0"}
                          alt={rp.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 group-hover:grayscale-0 group-hover:opacity-100"
                        />
                      </div>
                      <h4 className="text-sm font-bold text-gray-800 group-hover:text-red-700 line-clamp-2 overflow-hidden leading-5 max-h-[40px] transition-colors">
                        {rp.title}
                      </h4>
                    </Link>
                  )) : (
                    <p className="p-4 text-center text-sm text-gray-500">Chưa có bài viết nào.</p>
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PostDetail;
