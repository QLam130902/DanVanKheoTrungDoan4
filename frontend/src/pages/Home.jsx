import React, { useState, useEffect } from 'react';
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
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Featured & Latest List */}
        <div className="lg:col-span-2">
          {loading ? (
            <div className="text-center py-10">Đang tải tin tức...</div>
          ) : (
            <>
              <NewsCard 
                id={featuredPost.id}
                title={featuredPost.title}
                summary={featuredPost.summary}
                category={featuredPost.category?.name || featuredPost.category}
                date={new Date(featuredPost.createdAt).toLocaleDateString('vi-VN')}
                image={featuredPost.thumbnailUrl || featuredPost.image}
                size="large" 
              />
              
              <div className="mt-10">
                <h2 className="text-xl font-bold border-l-4 border-red-700 pl-3 mb-6 uppercase">Tin mới nhất</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                  {latestPosts.map((news) => (
                    <NewsCard 
                      key={news.id} 
                      id={news.id}
                      title={news.title}
                      summary={news.summary}
                      category={news.category?.name}
                      date={new Date(news.createdAt).toLocaleDateString('vi-VN')}
                      image={news.thumbnailUrl}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>


        {/* Right Column: Sidebar */}
        <div className="bg-white p-4 border border-gray-100 shadow-sm h-fit rounded-lg">
          <h2 className="text-lg font-bold text-red-700 border-b-2 border-red-700 pb-2 mb-4 uppercase">Dân vận khéo</h2>
          <div className="space-y-4">
            <div className="p-4 bg-red-50 border-l-4 border-red-700 rounded-r-md">
              <h3 className="font-bold text-sm">Gửi yêu cầu hỗ trợ dân vận</h3>
              <p className="text-xs text-gray-600 mt-1 leading-relaxed">Dành cho đại diện địa phương và các đơn vị phối hợp.</p>
              <button className="mt-3 w-full bg-red-700 text-white text-xs px-4 py-2.5 uppercase font-bold hover:bg-red-800 transition-colors rounded">
                Gửi ngay
              </button>
            </div>
            <div className="border-b pb-4 last:border-0 pt-2">
              <h3 className="font-bold text-sm hover:text-army-red cursor-pointer line-clamp-2">Mô hình 'Tay kéo biên phòng' lan tỏa rộng khắp tại Trung đoàn 4</h3>
              <span className="text-gray-400 text-[10px]">5/5/2026</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;
