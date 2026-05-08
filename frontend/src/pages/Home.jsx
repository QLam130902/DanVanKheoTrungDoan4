import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import NewsCard from '../components/NewsCard';
import PostService from '../services/post.service';

const Home = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    PostService.getAllPosts().then(
      (response) => {
        setPosts(response.data);
        setLoading(false);
      },
      (error) => {
        console.error("Lỗi khi tải bài viết:", error);
        setLoading(false);
      }
    );
  }, []);

  const featuredPost = posts.length > 0 ? posts[0] : {
    title: "Chưa có bài viết tiêu điểm",
    summary: "Hệ thống đang được cập nhật dữ liệu...",
    category: "Thông báo",
    date: "",
    image: "/featured-banner.png"
  };

  const latestPosts = posts.slice(1);


  return (
    <Layout>
      <div className="max-w-7xl mx-auto py-8 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main News Section */}
          <div className="lg:col-span-3 space-y-12">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-red-700"></div>
              </div>
            ) : (
              <>
                {/* Featured Content */}
                <section>
                  <NewsCard 
                    id={featuredPost.id}
                    title={featuredPost.title}
                    summary={featuredPost.summary}
                    category={featuredPost.category?.name || featuredPost.category}
                    date={featuredPost.createdAt ? new Date(featuredPost.createdAt).toLocaleDateString('vi-VN') : ""}
                    image={featuredPost.thumbnailUrl || featuredPost.image}
                    size="large" 
                  />
                </section>
                
                {/* News Grid */}
                <section>
                  <div className="flex items-center gap-4 mb-8">
                    <h2 className="text-2xl font-black text-gray-800 uppercase tracking-tighter shrink-0">Tin mới cập nhật</h2>
                    <div className="h-[2px] bg-gray-100 w-full"></div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {latestPosts.map((news) => (
                      <NewsCard 
                        key={news.id} 
                        id={news.id}
                        title={news.title}
                        summary={news.summary}
                        category={news.category?.name}
                        date={news.createdAt ? new Date(news.createdAt).toLocaleDateString('vi-VN') : ""}
                        image={news.thumbnailUrl}
                      />
                    ))}
                  </div>
                </section>
              </>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            {/* Quick Action Card */}
            <div className="bg-red-700 rounded-2xl p-6 text-white shadow-xl shadow-red-200 relative overflow-hidden group">
              <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              <h3 className="text-xl font-black uppercase tracking-tighter mb-2 relative z-10">Hỗ trợ địa phương</h3>
              <p className="text-red-100 text-xs font-medium mb-6 leading-relaxed relative z-10 opacity-90">
                Gửi yêu cầu phối hợp thực hiện công tác dân vận tại địa bàn đóng quân.
              </p>
              <Link 
                to="/submit-request" 
                className="block w-full bg-white text-red-700 text-center py-3 rounded-lg font-black uppercase tracking-tighter text-xs hover:bg-yellow-400 hover:text-gray-900 transition-all shadow-lg relative z-10"
              >
                Gửi yêu cầu ngay
              </Link>
            </div>

            {/* Multimedia Sidebar Section */}
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
              <h3 className="text-lg font-black text-gray-800 uppercase tracking-tighter mb-4 pb-2 border-b-2 border-red-700 inline-block">Đa phương tiện</h3>
              <div className="space-y-4">
                <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden relative group cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1590402444811-bfee29d1df90" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="video thumb" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-all">
                        <div className="w-10 h-10 bg-white/90 rounded-full flex items-center justify-center text-red-700">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                        </div>
                    </div>
                </div>
                <p className="text-xs font-bold text-gray-700 hover:text-red-700 cursor-pointer transition-colors line-clamp-2">Phóng sự: Hành trình 'Vì Nhân dân quên mình' của cán bộ chiến sĩ Trung đoàn 4</p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-gray-900 rounded-2xl p-6 text-white shadow-xl">
              <h3 className="text-xs font-black text-yellow-400 uppercase tracking-widest mb-4">Thông tin liên hệ</h3>
              <div className="space-y-3 text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                <p>Hotline: 0276.xxxx.xxx</p>
                <p>Email: trungdoan4.qdnd@gmail.com</p>
                <p>Địa chỉ: Xã Suối Đá, Huyện Dương Minh Châu, Tây Ninh</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </Layout>
  );
};

export default Home;
