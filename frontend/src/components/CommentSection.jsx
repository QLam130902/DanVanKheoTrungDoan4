import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AuthService from '../services/auth.service';
import { Send, User as UserIcon, MessageSquare } from 'lucide-react';
import { formatDateTimeVN } from '../utils/dateFormatter';

const CommentSection = ({ postId }) => {
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const currentUser = AuthService.getCurrentUser();

  const fetchComments = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/comments/post/${postId}`);
      setComments(response.data);
    } catch (error) {
      console.error("Error fetching comments:", error);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setLoading(true);
    try {
      const token = currentUser?.token;
      await axios.post(
        `http://localhost:8080/api/comments/post/${postId}`,
        { content: newComment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewComment("");
      fetchComments();
    } catch (error) {
      console.error("Error posting comment:", error);
      alert("Không thể gửi bình luận. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-12 bg-white rounded-xl shadow-lg p-6 md:p-8 border border-gray-100">
      <div className="flex items-center gap-3 mb-8">
        <MessageSquare className="text-red-700" size={24} />
        <h3 className="text-2xl font-black text-gray-800 uppercase tracking-tighter">Bình luận ({comments.length})</h3>
      </div>

      {/* Form bình luận */}
      {currentUser ? (
        <form onSubmit={handleSubmit} className="mb-10">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-700 font-bold shrink-0">
              {currentUser.username.charAt(0).toUpperCase()}
            </div>
            <div className="flex-grow">
              <textarea
                className="w-full px-4 py-3 border-2 border-gray-100 rounded-lg focus:outline-none focus:border-red-700 transition-all bg-gray-50 font-medium min-h-[100px]"
                placeholder="Chia sẻ ý kiến của bạn về bài viết này..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
              />
              <div className="mt-3 flex justify-end">
                <button
                  type="submit"
                  disabled={loading || !newComment.trim()}
                  className="bg-red-700 text-white font-black py-2.5 px-6 rounded-lg hover:bg-red-800 transition-all uppercase tracking-tighter flex items-center gap-2 disabled:opacity-50"
                >
                  {loading ? "Đang gửi..." : "Gửi bình luận"}
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : (
        <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl p-6 text-center mb-10">
          <p className="text-gray-600 font-medium mb-3">Vui lòng đăng nhập để tham gia thảo luận</p>
          <a href="/login" className="text-red-700 font-black uppercase tracking-tighter hover:underline">Đăng nhập ngay</a>
        </div>
      )}

      {/* Danh sách bình luận */}
      <div className="space-y-6">
        {fetching ? (
          <div className="py-10 text-center text-gray-400">Đang tải bình luận...</div>
        ) : comments.length > 0 ? (
          comments.map((comment) => (
            <div key={comment.id} className="flex gap-4 pb-6 border-b border-gray-50 last:border-0">
              <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold shrink-0 border border-gray-200">
                {comment.author?.fullName?.charAt(0).toUpperCase() || <UserIcon size={18} />}
              </div>
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <span className="font-black text-gray-800 text-sm">{comment.author?.fullName || comment.author?.username}</span>
                  <span className="text-[10px] text-gray-400 font-medium">{formatDateTimeVN(comment.createdAt)}</span>
                </div>
                <p className="text-gray-700 leading-relaxed text-sm font-medium">
                  {comment.content}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="py-10 text-center text-gray-400 italic">Chưa có bình luận nào. Hãy là người đầu tiên!</div>
        )}
      </div>
    </div>
  );
};

export default CommentSection;
