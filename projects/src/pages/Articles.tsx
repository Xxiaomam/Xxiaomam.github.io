import React from 'react';
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArticleCard } from "@/components/ArticleCard";
import { CategoryNav } from "@/components/CategoryNav";
import { articles } from "@/mock/articles";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function Articles() {
  const { isDark } = useTheme();
  const { categoryId, tag } = useParams<{ categoryId?: string, tag?: string }>();
  
  // 从localStorage获取最新的文章数据（包含置顶信息）
  const [allArticles, setAllArticles] = useState(articles);
  
  useEffect(() => {
    const storedArticles = localStorage.getItem('mockArticles');
    if (storedArticles) {
      setAllArticles(JSON.parse(storedArticles));
    }
  }, []);
  
  const [filteredArticles, setFilteredArticles] = useState(allArticles);
  const [displayedCount, setDisplayedCount] = useState(8); // 初始显示8篇文章
  
  // 根据分类或标签过滤文章
  useEffect(() => {
    // 优先考虑标签过滤
    if (tag) {
      // 解码URL编码的标签
      const decodedTag = decodeURIComponent(tag);
      setFilteredArticles(allArticles.filter(article => 
        article.tags.includes(decodedTag)
      ));
      return;
    }
    
    // 如果没有标签参数，则按分类过滤
    if (categoryId && categoryId !== "all") {
      const categoryMap: Record<string, string> = {
        "industry": "行业动态",
        "development": "开发安全",
        "enterprise": "企业安全",
        "personal": "个人安全",
        "tools": "安全工具",
        "tech": "技术前沿"
      };
      
      const categoryName = categoryMap[categoryId] || categoryId;
      setFilteredArticles(allArticles.filter(article => article.category === categoryName));
    } else {
      setFilteredArticles(allArticles);
    }
  }, [categoryId, tag, allArticles]);
  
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
          <CategoryNav />
          
           {/* 页面标题 */}
           <div className="mb-8">
             <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
               {tag ? 
                 `标签：${decodeURIComponent(tag)}` : 
                 (categoryId && categoryId !== "all" ? 
                   `${getCategoryName(categoryId)}文章` : 
                   "全部文章"
                 )
               }
             </h1>
             <p className={`mt-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
               共 {filteredArticles.length} 篇文章
             </p>
           </div>
          
           {/* 文章列表 */}
          {filteredArticles.length > 0 ? (
            <motion.div 
              className="grid grid-cols-1 gap-6 max-w-4xl mx-auto"
              variants={sectionVariants}
              initial="hidden"
              animate="visible"
            >
                {/* 先按置顶排序，再按日期排序 */}
                {[...filteredArticles]
                  .sort((a, b) => {
                    // 置顶文章排在前面
                    if (a.isPinned && !b.isPinned) return -1;
                    if (!a.isPinned && b.isPinned) return 1;
                    // 其他按发布日期排序
                    return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
                  })
                  .slice(0, displayedCount)
                  .map((article, index) => (
                   <motion.div key={article.id} variants={itemVariants}>
                     <div className="relative">
                       <ArticleCard 
                         article={article} 
                         featured={index === 0}
                       />
                       {article.isPinned && (
                         <span className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full z-10">
                           <i className="fa-solid fa-thumbtack mr-1"></i>置顶
                         </span>
                       )}
                     </div>
                   </motion.div>
                 ))}
                
                {/* 显示更多按钮 */}
                {filteredArticles.length > 8 && (
                  <motion.div variants={itemVariants} className="text-center mt-8">
                     <button 
                       className={`px-6 py-3 rounded-lg font-medium transition-colors inline-flex items-center
                         ${isDark ? 'bg-gray-800 hover:bg-gray-700 text-white' : 'bg-white hover:bg-gray-50 text-gray-800 shadow-sm border border-gray-200 dark:border-gray-700'}`}
                       onClick={() => {
                         // 增加显示的文章数量
                         setDisplayedCount(prev => {
                           // 如果已经显示了所有文章，则滚动到底部
                           if (prev >= filteredArticles.length) {
                             window.scrollTo({
                               top: document.body.scrollHeight,
                               behavior: 'smooth'
                             });
                             return prev;
                           }
                           // 否则增加显示数量
                           return Math.min(prev + 8, filteredArticles.length);
                         });
                       }}
                     >
                       {displayedCount >= filteredArticles.length ? '已显示全部文章' : '显示更多文章'}
                       <i className={`fa-solid ml-2 ${displayedCount >= filteredArticles.length ? 'fa-check' : 'fa-arrow-down'}`}></i>
                     </button>
                  </motion.div>
                )}
            </motion.div>
          ) : (
            <div className={`py-16 text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              <i className="fa-solid fa-search text-4xl mb-4"></i>
              <p className="text-lg">没有找到相关文章</p>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}

// 辅助函数：获取分类名称
function getCategoryName(categoryId: string): string {
  const categoryMap: Record<string, string> = {
    "industry": "行业动态",
    "development": "开发安全",
    "enterprise": "企业安全",
    "personal": "个人安全",
    "tools": "安全工具",
    "tech": "技术前沿"
  };
  
  return categoryMap[categoryId] || "分类";
}