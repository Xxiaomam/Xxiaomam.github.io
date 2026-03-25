import React from 'react';
import { useTheme } from "@/hooks/useTheme";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { categories } from "@/mock/articles";

export function CategoryNav() {
  const { isDark } = useTheme();
  const location = useLocation();
  
  // 从当前URL获取激活的分类ID
  const getActiveCategory = () => {
    const pathParts = location.pathname.split('/');
    if (pathParts.length >= 3 && pathParts[1] === 'category') {
      return pathParts[2];
    }
    // 如果在首页或其他页面，默认为全部文章
    if (location.pathname === '/' || location.pathname === '/articles') {
      return 'all';
    }
    return '';
  };
  
  const activeCategory = getActiveCategory();
  
  return (
    <div className={`mb-8 p-1 rounded-xl ${
      isDark ? 'bg-gray-800' : 'bg-gray-100'
    }`}>
      <nav className="flex overflow-x-auto hide-scrollbar">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/category/${category.id}`}
            className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-300 ${
              activeCategory === category.id
                ? isDark
                  ? 'bg-blue-900/50 text-blue-400 shadow-md shadow-blue-500/10'
                  : 'bg-white text-blue-600 shadow-md shadow-blue-500/5'
                : isDark
                ? 'text-gray-400 hover:text-white hover:bg-gray-700 hover:-translate-y-0.5 hover:scale-[1.02]'
                : 'text-gray-700 hover:text-gray-900 hover:bg-gray-200 hover:-translate-y-0.5 hover:scale-[1.02]'
            }`}
          >
            <i className={`fa-solid mr-2 ${category.icon}`}></i>
            <span>{category.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}