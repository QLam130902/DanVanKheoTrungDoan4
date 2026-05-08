import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import AdminSidebar from '../components/AdminSidebar';

const CreatePost = () => {
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('');

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }, { 'indent': '-1' }, { 'indent': '+1' }],
      ['link', 'image'],
      ['clean']
    ],
  };

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <AdminSidebar />
      <div className="flex-grow p-10 max-w-5xl">
        <h1 className="text-2xl font-bold text-army-dark uppercase border-b-4 border-army-red pb-2 mb-10">
          Soạn thảo tin bài mới
        </h1>

        <div className="space-y-6 bg-white p-8 rounded-lg shadow-sm border">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Tiêu đề bài viết</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-army-red focus:border-transparent outline-none font-bold text-lg"
              placeholder="Nhập tiêu đề bài viết..."
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Chuyên mục</label>
              <select className="w-full border border-gray-300 rounded-md p-3 outline-none">
                <option>Quân sự</option>
                <option>Chính trị</option>
                <option>Dân vận</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Hình ảnh tiêu đề</label>
              <input type="file" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-bold file:bg-army-red file:text-white hover:file:bg-army-dark" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 uppercase">Nội dung bài viết</label>
            <div className="h-80 mb-12">
              <ReactQuill 
                theme="snow" 
                value={content} 
                onChange={setContent} 
                modules={modules}
                className="h-full"
              />
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-10">
            <button className="px-6 py-2 border border-gray-300 rounded-md font-bold text-gray-600 hover:bg-gray-50">Lưu nháp</button>
            <button className="px-6 py-2 bg-army-red text-white rounded-md font-bold hover:bg-army-dark shadow-md transition-all">Đăng bài</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
