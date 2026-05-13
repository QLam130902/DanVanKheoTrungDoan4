import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AdminSidebar from '../components/AdminSidebar';
import PostService from '../services/post.service';
import AuthService from '../services/auth.service';
import { Plus, Edit, Trash2, ExternalLink, Search } from 'lucide-react';
import { formatDateTimeVN } from '../utils/dateFormatter';

const OfficerDashboard = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const fetchPosts = () => {
    setLoading(true);
    PostService.getMyPosts().then(
      (response) => {
        setPosts(response.data);
        setLoading(false);
      },
      (error) => {
        console.error("Lỗi khi tải bài viết cá nhân:", error);
        setLoading(false);
      }
    );
  };

  useEffect(() => {
    const user = AuthService.getCurrentUser();
    if (!user) {
      navigate('/login');
      return;
    }
    fetchPosts();
  }, [navigate]);

  const handleDelete = (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa bài viết này không? Hành động này không thể hoàn tác.")) {
      PostService.deletePost(id).then(
        () => {
          alert("Xóa bài viết thành công!");
          fetchPosts();
        },
        (error) => {
          alert("Có lỗi xảy ra khi xóa: " + error.message);
        }
      );
    }
  };

  const filteredPosts = posts.filter(post => 
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex bg-gray-100 min-h-screen font-sans">
      <AdminSidebar />
      <div className="flex-grow p-6 md:p-10 overflow-x-hidden">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black text-gray-800 uppercase tracking-tighter">
              Quản lý tin bài của tôi
            </h1>
            <p className="text-gray-500 font-bold text-xs uppercase tracking-widest mt-1">Hệ thống quản lý nội dung số TĐ4</p>
          </div>
          <Link to="/create-post" className="bg-red-700 text-white px-8 py-4 rounded-xl font-black uppercase tracking-tighter hover:bg-red-800 transition-all shadow-xl shadow-red-200 flex items-center gap-3 active:scale-95">
            <Plus size={20} /> Đăng bài mới
          </Link>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-gray-400 font-black text-[10px] uppercase tracking-widest mb-1">Tổng số bài viết</p>
                <p className="text-3xl font-black text-gray-800">{posts.length}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-gray-400 font-black text-[10px] uppercase tracking-widest mb-1">Đã xuất bản</p>
                <p className="text-3xl font-black text-green-600">{posts.filter(p => p.published).length}</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <p className="text-gray-400 font-black text-[10px] uppercase tracking-widest mb-1">Đang chờ/Nháp</p>
                <p className="text-3xl font-black text-yellow-500">{posts.filter(p => !p.published).length}</p>
            </div>
        </div>

        {/* Search & Filter */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 flex items-center gap-4">
            <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Tìm kiếm bài viết của bạn..." 
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border-2 border-gray-50 rounded-xl focus:border-red-700 outline-none font-medium transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
        </div>

        {/* Table Section */}
        <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 overflow-hidden border border-gray-100">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-400 uppercase text-[10px] font-black tracking-widest border-b border-gray-100">
                  <th className="px-8 py-5">Bài viết</th>
                  <th className="px-8 py-5">Chuyên mục</th>
                  <th className="px-8 py-5 text-center">Trạng thái</th>
                  <th className="px-8 py-5">Ngày tạo</th>
                  <th className="px-8 py-5 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                    <tr><td colSpan="5" className="px-8 py-20 text-center text-gray-400 font-bold uppercase tracking-widest animate-pulse">Đang tải dữ liệu...</td></tr>
                ) : filteredPosts.length > 0 ? (
                  filteredPosts.map((post) => (
                    <tr key={post.id} className="hover:bg-red-50/30 transition-colors group">
                      <td className="px-8 py-6 max-w-md">
                        <div className="flex flex-col">
                            <span className="font-black text-gray-800 text-base line-clamp-1 group-hover:text-red-700 transition-colors">{post.title}</span>
                            <span className="text-[10px] font-bold text-gray-400 uppercase mt-1">ID: #{post.id}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-tighter border border-gray-200">
                            {post.category?.name || "Chưa phân loại"}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter ${post.published ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${post.published ? 'bg-green-500' : 'bg-yellow-500'} animate-pulse`}></span>
                          {post.published ? 'Đã xuất bản' : 'Bản nháp'}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-xs font-bold text-gray-500 uppercase tracking-tighter">
                        {post.createdAt ? formatDateTimeVN(post.createdAt) : "N/A"}
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex justify-end gap-2">
                          <Link to={`/posts/${post.id}`} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="Xem bài viết">
                            <ExternalLink size={18} />
                          </Link>
                          <Link to={`/edit-post/${post.id}`} className="p-2 text-gray-400 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all" title="Sửa">
                            <Edit size={18} />
                          </Link>
                          <button 
                            onClick={() => handleDelete(post.id)}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all" 
                            title="Xóa"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="5" className="px-8 py-20 text-center text-gray-400 italic">Không tìm thấy bài viết nào.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfficerDashboard;
