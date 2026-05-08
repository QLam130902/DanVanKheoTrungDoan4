import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/auth.service';
import Layout from '../components/Layout';

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    AuthService.login(username, password).then(
      (data) => {
        if (data.roles.includes("ROLE_ADMIN")) {
          navigate("/admin");
        } else {
          navigate("/");
        }
        window.location.reload();
      },
      (error) => {
        const resMessage =
          (error.response &&
            error.response.data &&
            error.response.data.message) ||
          error.message ||
          error.toString();

        setLoading(false);
        setMessage(resMessage);
      }
    );
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto mt-20 p-8 bg-white shadow-2xl border-t-8 border-red-700 rounded-lg">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 text-red-700 rounded-full mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04kM12 21.48l.342-1.31M12 21.48l-.342-1.31M12 21.48c-.39-.015-.77-.035-1.139-.061m1.139.061c.39-.015.77-.035 1.139-.061m0 0a10.5 10.5 0 00-1.139-.061m0 0a10.5 10.5 0 001.139.061m0 0c.442-.007.88-.024 1.315-.052m-1.315.052c-.442-.007-.88-.024-1.315-.052m0 0a10.5 10.5 0 001.315.052m0 0a10.5 10.5 0 00-1.315.052" />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-gray-800 uppercase tracking-tighter">Đăng nhập</h2>
          <p className="text-gray-500 font-medium">Hệ thống Dân vận khéo TĐ4</p>
        </div>
        
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-black text-gray-700 mb-1.5 uppercase tracking-wider">Tên đăng nhập</label>
            <input
              type="text"
              className="w-full px-4 py-3 border-2 border-gray-100 rounded-lg focus:outline-none focus:border-red-700 transition-all bg-gray-50 font-medium"
              placeholder="Nhập tài khoản..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-xs font-black text-gray-700 mb-1.5 uppercase tracking-wider">Mật khẩu</label>
            <input
              type="password"
              className="w-full px-4 py-3 border-2 border-gray-100 rounded-lg focus:outline-none focus:border-red-700 transition-all bg-gray-50 font-medium"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-red-700 text-white font-black py-4 rounded-lg hover:bg-red-800 transition-all uppercase tracking-tighter shadow-lg shadow-red-200 active:transform active:scale-[0.98]"
            disabled={loading}
          >
            {loading ? "Đang xác thực..." : "Vào hệ thống"}
          </button>

          {message && (
            <div className="mt-4 p-2 bg-red-100 text-red-700 text-center text-sm border border-red-200">
              {message}
            </div>
          )}
        </form>
      </div>
    </Layout>
  );
};

export default Login;
