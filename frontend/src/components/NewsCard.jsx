import React from 'react';
import { Link } from 'react-router-dom';

const NewsCard = ({ id, title, summary, category, date, image, size = 'small' }) => {
  const content = size === 'large' ? (
    <div className="group cursor-pointer mb-8">
      <div className="overflow-hidden mb-4 aspect-video bg-gray-200 rounded-lg">
        <img src={image || 'https://via.placeholder.com/800x450?text=Tin+Tiêu+Điểm'} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
      </div>
      <span className="text-red-700 font-bold uppercase text-xs mb-2 block">{category}</span>
      <h2 className="text-2xl md:text-3xl font-bold group-hover:text-red-700 leading-tight mb-3">
        {title}
      </h2>
      <p className="text-gray-600 line-clamp-3 mb-2">{summary}</p>
      <span className="text-gray-400 text-xs">{date}</span>
    </div>
  ) : (
    <div className="flex gap-4 group cursor-pointer mb-6 border-b border-gray-100 pb-6 last:border-0">
      <div className="w-1/3 aspect-video bg-gray-200 overflow-hidden rounded-md">
        <img src={image || 'https://via.placeholder.com/300x200?text=Tin+Tức'} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
      </div>
      <div className="w-2/3">
        <span className="text-red-700 font-bold uppercase text-[10px] mb-1 block">{category}</span>
        <h3 className="font-bold group-hover:text-red-700 leading-tight text-sm md:text-base line-clamp-2">
          {title}
        </h3>
        <span className="text-gray-400 text-[10px] block mt-2">{date}</span>
      </div>
    </div>
  );

  return <Link to={`/posts/${id}`}>{content}</Link>;
};

export default NewsCard;
