import React from 'react';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { useTheme } from "@/hooks/useTheme";
import { motion } from "framer-motion";
import { articles } from "@/mock/articles";
import { useContext, useState } from "react";
import { AuthContext } from "@/contexts/authContext";
import { Link } from "react-router-dom";
import { toast } from "sonner";

export default function Favorites() {
  const { isDark } = useTheme();
  const { user, isAuthenticated } = useContext(AuthContext);
  const [favoriteArticles, setFavoriteArticles] = useState<any[]>([]);
  
  // 获取用户的收藏文章
  const getFavoriteArticles = () => {
    if (!user) return [];
    
    const userId = user.id;
    const savedFavorites = localStorage.getItem(`favorites_${userId}`);
    const favorites = savedFavorites ? JSON.parse(savedFavorites) : [];
    
    // 根据收藏的文章ID查找完整的文章信息
    return favorites.map((fav: any) => {
      const article = articles.find(a => a.id === fav.articleId);
      if (article) {
        return {
          ...article,
          addedAt: fav.addedAt
        };
      }
      return null;
    }).filter((article: any) => article !== null);
  };
  
  // 取消收藏功能
  const handleUnfavorite = (articleId: string) => {
    if (!user) return;
    
    const userId = user.id;
    const savedFavorites = localStorage.getItem(`favorites_${userId}`);
    
    if (savedFavorites) {
      let favorites = JSON.parse(savedFavorites);
      // 过滤掉要取消收藏的文章
      favorites = favorites.filter((fav: any) => fav.articleId !== articleId);
      // 更新本地存储
      localStorage.setItem(`favorites_${userId}`, JSON.stringify(favorites));
      // 更新状态
      setFavoriteArticles(getFavoriteArticles());
      // 显示提示
      toast.success("已取消收藏");
    }
  };
  
  // 组件加载时获取收藏文章
  React.useEffect(() => {
    setFavoriteArticles(getFavoriteArticles());
  }, [user]);
  
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        duration: 0.5
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    }
  };
  
  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'bg-gray-950' : 'bg-gray-50'}`}>
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* 页面标题 */}
          <div className="mb-8">
            <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              <i className="fa-solid fa-bookmark text-yellow-500 mr-2"></i>我的收藏
            </h1>
            <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              共 {favoriteArticles.length} 篇收藏文章
            </p>
          </div>
          
          {/* 收藏文章列表 */}
          {isAuthenticated ? (
            favoriteArticles.length > 0 ? (
              <motion.div 
                className="grid grid-cols-1 gap-6"
                variants={sectionVariants}
                initial="hidden"
                animate="visible"
              >
                {favoriteArticles.map((article: any) => (
                  <motion.div 
                    key={article.id} 
                    variants={itemVariants}
                    className={`overflow-hidden rounded-xl transition-all duration-300 ${
                      isDark 
                        ? 'bg-gray-800 hover:bg-gray-750 shadow-md' 
                        : 'bg-white hover:bg-gray-50 shadow hover:shadow-md'
                    } relative`}
                  >
                    {/* 取消收藏按钮 */}
                    <button
                      onClick={() => handleUnfavorite(article.id)}
                      className={`absolute top-4 right-4 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isDark 
                          ? 'bg-gray-700/80 text-gray-300 hover:bg-red-600 hover:text-white' 
                          : 'bg-white/80 text-gray-700 hover:bg-red-600 hover:text-white'
                      } backdrop-blur-sm shadow`}
                      title="取消收藏"
                    >
                      <i className="fa-solid fa-trash-alt"></i>
                    </button>
                    
                    <Link to={`/article/${article.id}`} className="block">
                      <div className="flex flex-col md:flex-row">
                        {/* 文章图片 */}
                        <div className="md:w-1/3 h-48 overflow-hidden">
                          <img 
                            src={article.imageUrl} 
                            alt={article.title}
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </div>
                        
                        {/* 文章内容 */}
                        <div className="p-4 md:w-2/3 flex flex-col">
                          {/* 文章分类 */}
                          <div className={`inline-block mb-2 text-xs font-medium px-2 py-1 rounded-full ${
                            isDark 
                              ? 'bg-blue-900/30 text-blue-400' 
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {article.category}
                          </div>
                          
                          {/* 文章标题 */}
                          <h3 className={`font-bold mb-2 ${
                            isDark ? 'text-white' : 'text-gray-900'
                          } hover:text-blue-600 dark:hover:text-blue-400 transition-colors`}>
                            {article.title}
                          </h3>
                          
                          {/* 文章摘要 */}
                          <p className={`mb-4 ${isDark ? 'text-gray-400' : 'text-gray-600'} line-clamp-2`}>
                            {article.excerpt}
                          </p>
                          
                          {/* 收藏时间和阅读信息 */}
                          <div className="flex items-center justify-between mt-auto">
                            <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                              收藏于 {article.addedAt}
                            </span>
                            <div className="flex items-center text-sm">
                              <span className={`flex items-center ${isDark ? 'text-gray-400' : 'text-gray-600'} mr-4`}>
                                <i className="fa-solid fa-eye mr-1"></i>
                                {article.views}
                              </span>
                              <span className={`flex items-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                <i className="fa-solid fa-clock mr-1"></i>
                                {article.readTime}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className={`py-16 text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                <i className="fa-solid fa-bookmark text-4xl mb-4 text-blue-600 dark:text-blue-400"></i>
                <h3 className="text-xl font-medium mb-2">暂无收藏文章</h3>
                <p className="mb-6">浏览文章时点击收藏按钮添加到您的收藏夹</p>
                <Link to="/articles">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    浏览文章
                  </button>
                </Link>
              </div>
            )
          ) : (
            <div className="flex h-full items-center justify-center py-16">
              <div className="text-center">
                <i className="fa-solid fa-lock text-4xl mb-4 text-blue-600 dark:text-blue-400"></i>
                <h3 className="text-xl font-medium mb-2">请先登录</h3>
                <p className="mb-6">登录后查看您的收藏文章</p>
                <Link to="/login">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                    去登录
                  </button>
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}