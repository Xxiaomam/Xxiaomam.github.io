import React from 'react';
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Article } from "@/mock/articles";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const { isDark } = useTheme();
  
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };
  
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <Link 
        to={`/article/${article.id}`}
        onClick={() => {
          // 更新阅读计数
          const userId = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user') || '').id : 'test';
          const savedReadCount = localStorage.getItem(`readCount_${userId}`);
          const readCount = savedReadCount ? parseInt(savedReadCount) + 1 : 1;
          localStorage.setItem(`readCount_${userId}`, readCount.toString());
          
          // 记录阅读历史
          const readHistory = JSON.parse(localStorage.getItem(`readHistory_${userId}`) || '[]');
          const existingIndex = readHistory.findIndex((item: any) => item.id === article.id);
          
          const now = new Date();
          const formattedDate = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          const dateLabel = now.toDateString() === new Date().toDateString() 
            ? `今天 ${formattedDate}` 
            : `${now.getMonth() + 1}月${now.getDate()}日`;
          
          const historyItem = {
            id: article.id,
            title: article.title,
            date: dateLabel
          };
          
          if (existingIndex !== -1) {
            readHistory[existingIndex] = historyItem;
          } else {
            readHistory.unshift(historyItem);
            if (readHistory.length > 20) {
              readHistory.pop();
            }
          }
          
          localStorage.setItem(`readHistory_${userId}`, JSON.stringify(readHistory));
        }}
        className={`block overflow-hidden rounded-2xl transition-all duration-300 group ${
          isDark 
            ? 'bg-gray-900 border border-gray-800/50 hover:border-blue-500/30' 
            : 'bg-white border border-gray-100 hover:border-blue-300'
        } hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 hover:scale-[1.02]`}
       >
        <div className={`${featured ? '' : 'flex flex-col md:flex-row'} mx-auto`}>
          {/* 文章图片 */}
          <div className={`${featured ? 'h-56' : 'md:w-1/3 h-44'} overflow-hidden relative`}>
            <img 
              src={article.imageUrl} 
              alt={article.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
               {article.isVIP && (
                 <div className="absolute top-3 right-3 bg-amber-500/90 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full flex items-center shadow-sm">
                   <i className="fa-solid fa-crown mr-1.5 text-[10px]"></i>VIP
                 </div>
               )}
               {article.isHot && (
                 <div className="absolute top-3 left-3 bg-red-500/90 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full flex items-center shadow-sm">
                <i className="fa-solid fa-fire mr-1.5 text-[10px]"></i>热门
              </div>
            )}
          </div>
          
          {/* 文章内容 */}
          <div className={`${featured ? 'p-5' : 'p-4 md:w-2/3'}`}>
            {/* 文章分类 */}
            <div className={`inline-block mb-2.5 text-xs font-medium px-2.5 py-0.5 rounded-full ${
              isDark 
                ? 'bg-blue-500/10 text-blue-400' 
                : 'bg-blue-50 text-blue-600'
            }`}>
              {article.category}
            </div>
            
            {/* 文章标题 */}
            <h3 className={`font-semibold mb-2 line-clamp-2 ${
              featured 
                ? 'text-lg md:text-xl' 
                : 'text-base'
            } ${isDark ? 'text-white' : 'text-gray-900'} group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors`}>
              {article.title}
            </h3>
            
            {/* 文章摘要 */}
            <p className={`text-sm mb-3 line-clamp-2 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
              {article.excerpt}
            </p>
            
            {/* 标签 */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {article.tags.slice(0, 3).map((tag, index) => (
                <span 
                  key={index}
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    isDark 
                      ? 'bg-gray-800 text-gray-400' 
                      : 'bg-gray-50 text-gray-500'
                  }`}
                >
                  {tag}
                </span>
              ))}
              {article.tags.length > 3 && (
                <span 
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    isDark 
                      ? 'bg-gray-800 text-gray-400' 
                      : 'bg-gray-50 text-gray-500'
                  }`}
                >
                  +{article.tags.length - 3}
                </span>
              )}
            </div>
            
            {/* 文章元信息 */}
            <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100 dark:border-gray-800">
              <div className="flex items-center">
                <div className={`w-5 h-5 rounded-full mr-2 ${
                  isDark ? 'bg-blue-500/20' : 'bg-blue-50'
                } flex items-center justify-center`}>
                  <span className={`text-[10px] font-medium ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                    {article.author.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  {article.author}
                </span>
              </div>
              <div className="flex items-center text-xs space-x-3">
                <span className={`flex items-center ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  <i className="fa-regular fa-calendar mr-1 text-[10px]"></i>
                  {article.publishDate}
                </span>
                <span className={`flex items-center ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  <i className="fa-regular fa-eye mr-1 text-[10px]"></i>
                  {article.views}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}