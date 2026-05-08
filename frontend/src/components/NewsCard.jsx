import React from 'react';
import { Link } from 'react-router-dom';

const NewsCard = ({ id, title, summary, category, date, image, size = 'small' }) => {
  const content = size === 'large' ? (
    <div className="group cursor-pointer mb-8 bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100">
      <div className="overflow-hidden aspect-video relative">
        <img src={image || 'https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0'} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
        <div className="absolute top-4 left-4 bg-red-700 text-white font-black text-[10px] uppercase px-3 py-1 rounded shadow-lg tracking-widest">
          {category || 'Tiêu điểm'}
        </div>
      </div>
      <div className="p-8">
        <h2 className="text-2xl md:text-4xl font-black group-hover:text-red-700 leading-tight mb-4 tracking-tighter transition-colors">
          {title}
        </h2>
        <p className="text-gray-600 line-clamp-3 mb-6 font-medium text-lg leading-relaxed">{summary}</p>
        <div className="flex items-center gap-2 text-gray-400 font-bold text-[10px] uppercase tracking-widest">
            <span>{date}</span>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <span>Trung đoàn 4</span>
        </div>
      </div>
    </div>
  ) : (
    <div className="flex gap-6 group cursor-pointer mb-8 last:mb-0 transition-all">
      <div className="w-2/5 aspect-video bg-gray-100 overflow-hidden rounded-xl shadow-md shrink-0 border border-gray-100">
        <img src={image || 'https://images.unsplash.com/photo-1590402444811-bfee29d1df90'} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
      </div>
      <div className="w-3/5 py-1">
        <span className="text-red-700 font-black uppercase text-[10px] mb-2 block tracking-widest">{category || 'Tin tức'}</span>
        <h3 className="font-black text-gray-800 group-hover:text-red-700 leading-tight text-base md:text-lg line-clamp-2 transition-colors tracking-tighter">
          {title}
        </h3>
        <p className="text-gray-500 text-xs line-clamp-2 mt-2 font-medium leading-relaxed">{summary}</p>
        <span className="text-gray-400 font-bold text-[10px] uppercase tracking-widest block mt-3">{date}</span>
      </div>
    </div>
  );

  return <Link to={`/posts/${id}`}>{content}</Link>;
};

export default NewsCard;
