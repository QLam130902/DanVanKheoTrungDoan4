import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthService from '../services/auth.service';
import AdminSidebar from '../components/AdminSidebar';
import { Users, Tag, Trash2, Plus } from 'lucide-react';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeTab, setActiveTab] = useState('users');
  const [loading, setLoading] = useState(true);
  const [newCategory, setNewCategory] = useState("");

  const navigate = useNavigate();
  const currentUser = AuthService.getCurrentUser();

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/admin/users", {
        headers: { Authorization: `Bearer ${currentUser?.token}` }
      });
      setUsers(response.data);
    } catch (error) {
      console.error("Lỗi tải người dùng:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/categories");
      setCategories(response.data);
    } catch (error) {
      console.error("Lỗi tải danh mục:", error);
    }
  };

  useEffect(() => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    if (!currentUser.roles?.includes('ROLE_ADMIN')) {
      navigate('/admin');
      return;
    }
    if (activeTab === 'users') fetchUsers();
    else fetchCategories();
    setLoading(false);
  }, [activeTab]);

  const handleDeleteUser = async (id) => {
    if (window.confirm("Xóa người dùng này?")) {
      try {
        await axios.delete(`http://localhost:8080/api/admin/users/${id}`, {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        });
        fetchUsers();
      } catch (error) {
        alert("Lỗi khi xóa người dùng.");
      }
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    try {
      await axios.post("http://localhost:8080/api/categories", 
        { name: newCategory },
        { headers: { Authorization: `Bearer ${currentUser.token}` } }
      );
      setNewCategory("");
      fetchCategories();
    } catch (error) {
      alert("Lỗi khi thêm danh mục.");
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm("Xóa danh mục này?")) {
      try {
        await axios.delete(`http://localhost:8080/api/categories/${id}`, {
          headers: { Authorization: `Bearer ${currentUser.token}` }
        });
        fetchCategories();
      } catch (error) {
        alert("Lỗi khi xóa danh mục.");
      }
    }
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <AdminSidebar />
      <div className="flex-grow p-6 md:p-10">
        <div className="mb-10">
          <h1 className="text-3xl font-black text-gray-800 uppercase tracking-tighter">Quản trị hệ thống</h1>
          <p className="text-gray-500 font-bold text-xs uppercase tracking-widest mt-1">Admin Control Center</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8">
          <button 
            onClick={() => setActiveTab('users')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black uppercase tracking-tighter text-sm transition-all ${activeTab === 'users' ? 'bg-red-700 text-white shadow-lg shadow-red-200' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
          >
            <Users size={18} /> Quản lý Người dùng
          </button>
          <button 
            onClick={() => setActiveTab('categories')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-black uppercase tracking-tighter text-sm transition-all ${activeTab === 'categories' ? 'bg-red-700 text-white shadow-lg shadow-red-200' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
          >
            <Tag size={18} /> Quản lý Danh mục
          </button>
        </div>

        {/* Content */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          {activeTab === 'users' ? (
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-gray-400 uppercase text-[10px] font-black tracking-widest border-b border-gray-100">
                  <th className="px-8 py-5">Người dùng</th>
                  <th className="px-8 py-5">Email</th>
                  <th className="px-8 py-5">Vai trò</th>
                  <th className="px-8 py-5 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-8 py-5 font-bold text-gray-800">{user.username}</td>
                    <td className="px-8 py-5 text-gray-500">{user.email}</td>
                    <td className="px-8 py-5">
                      <div className="flex gap-1">
                        {user.roles.map(role => (
                          <span key={role.id} className="bg-red-50 text-red-700 px-2 py-1 rounded text-[10px] font-black uppercase">
                            {role.name.replace('ROLE_', '')}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      {user.username !== currentUser.username && (
                        <button onClick={() => handleDeleteUser(user.id)} className="text-gray-400 hover:text-red-600 p-2">
                          <Trash2 size={18} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-8">
              <form onSubmit={handleAddCategory} className="flex gap-4 mb-8">
                <input 
                  type="text" 
                  placeholder="Tên danh mục mới..." 
                  className="flex-grow px-4 py-3 bg-gray-50 border-2 border-gray-100 rounded-xl focus:border-red-700 outline-none font-bold"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                />
                <button type="submit" className="bg-red-700 text-white px-6 py-3 rounded-xl font-black uppercase tracking-tighter flex items-center gap-2">
                  <Plus size={18} /> Thêm
                </button>
              </form>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.map(cat => (
                  <div key={cat.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="font-bold text-gray-700 uppercase text-sm">{cat.name}</span>
                    <button onClick={() => handleDeleteCategory(cat.id)} className="text-gray-400 hover:text-red-600 p-2">
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
